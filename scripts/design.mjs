#!/usr/bin/env node
import { createRequire } from 'node:module';
import { realpathSync, statSync, readFileSync, writeFileSync, existsSync, accessSync, constants } from 'node:fs';
import { compact, detail } from './context.mjs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { summarizePair } from './summarize-pair.mjs';
import { repair } from './repair.mjs';
import { measureLayout, measureContrast, suggestForeground, sharedColors } from './visual.mjs';
import { measurePatterns, compareReports } from './patterns.mjs';

const require = createRequire(import.meta.url);
const modes = ['inspect', 'responsive', 'accessibility', 'visual', 'validate', 'repair', 'report', 'compare'];
const usage = 'design <inspect|responsive|accessibility|visual|validate|repair> archivo.html [--widths 320,390,768,1440] [--cta "Contactar" --href "#contacto"] [--email correo] [repair: --output copia.html] | design report carpeta-del-par';

function widthsFor(input) {
  const widths = input.split(',').map(Number);
  if (widths.length > 16 || widths.some(n => !Number.isInteger(n) || n < 240 || n > 4096)) {
    throw new Error('Indica entre 1 y 16 anchos enteros de 240 a 4096 px');
  }
  return [...new Set(widths)];
}

async function inspect(page) {
  return page.evaluate(() => {
    const broken = [];
    for (const link of document.querySelectorAll('a[href^="#"]')) {
      if (!link.hash) continue;
      try {
        const id = decodeURIComponent(link.hash.slice(1));
        if (!document.getElementById(id) && !document.getElementsByName(id).length) broken.push(link.hash);
      } catch {
        broken.push(link.hash);
      }
    }
    return {
      title: document.title, broken,
      missingImages: Array.from(document.images).filter(img => img.complete && !img.naturalWidth)
        .map(img => img.getAttribute('src')?.split('?')[0]),
      links: document.links.length
    };
  });
}

async function geometry(page) {
  return page.evaluate(() => {
    const root = document.documentElement;
    const offenders = [];
    if (root.scrollWidth > root.clientWidth) {
      for (const element of document.body.querySelectorAll('*')) {
        const box = element.getBoundingClientRect();
        const longText = element.children.length === 0 && element.textContent.trim().length > 0 &&
          element.scrollWidth > element.clientWidth && getComputedStyle(element).overflowX === 'visible';
        if (box.right > root.clientWidth + 0.5 || box.left < -0.5 || longText) {
          const unique = element.id && document.querySelectorAll('#' + CSS.escape(element.id)).length === 1;
          offenders.push({ tag: element.localName, id: element.id, right: Math.round(box.right),
            unique: Boolean(unique), longText, width: Math.round(box.width) });
          if (offenders.length === 5) break;
        }
      }
    }
    return { content: root.scrollWidth, viewport: root.clientWidth, offenders };
  });
}

export async function keyboardReachable(page, locator) {
  for (let step = 1; step <= 60; step++) {
    await page.keyboard.press('Tab');
    if (await locator.evaluate(el => el === document.activeElement)) return step;
  }
  return null;
}

async function checkAction(page, options) {
  const link = page.getByRole('link', { name: options.cta, exact: true });
  const count = await link.count();
  if (count !== 1) return { count, reason: 'Se esperaba un único enlace visible con ese nombre' };
  const href = await link.getAttribute('href');
  const tabs = await keyboardReachable(page, link);
  let actionable = true;
  try {
    // Playwright comprueba la recepción de eventos sin abrir ni enviar el enlace.
    await link.click({ trial: true, timeout: 900 });
  } catch (error) {
    if (error.name !== 'TimeoutError') throw error;
    actionable = false;
  }
  let targetVisible = true;
  if (href?.startsWith('#')) {
    targetVisible = await link.evaluate(el => {
      try {
        return !!document.getElementById(decodeURIComponent(el.hash.slice(1)))?.checkVisibility({
          visibilityProperty: true, opacityProperty: true
        });
      } catch {
        return false;
      }
    });
  }
  let matches = href === options.href;
  if (href?.startsWith('#') && options.href.startsWith('#')) {
    try {
      matches = decodeURIComponent(href) === decodeURIComponent(options.href);
    } catch {
      matches = false;
    }
  }
  return { href, expected: options.href, matches, tabs, actionable, targetVisible };
}

async function accessibility(page) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  return page.evaluate(async () => {
    const results = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] },
      resultTypes: ['violations', 'incomplete']
    });
    const compact = rules => rules.map(rule => ({
      id: rule.id, help: rule.help, impact: rule.impact, targets: rule.nodes.map(node => node.target)
    }));
    return { engine: results.testEngine.version, violations: compact(results.violations),
      incomplete: compact(results.incomplete) };
  });
}

// Para filas regulares con bordes superiores alineados, sin inferir la intención del diseño.
function measureRows(selector) {
  const boxes = [...document.querySelectorAll(selector)]
    .filter(el => el.checkVisibility({visibilityProperty:true, opacityProperty:true}))
    .map(el => el.getBoundingClientRect())
    .filter(rect => rect.width && rect.height)
    .sort((a,b) => a.top - b.top || a.left - b.left);
  const rows = [];
  let overlap = false;
  for (const box of boxes) {
    let row = rows.at(-1);
    if (!row || box.top - row.top > 1) {
      if (row && row.bottom > box.top) overlap = true;
      row = {top:box.top, bottom:box.bottom, items:[]};
      rows.push(row);
    }
    row.items.push(box);
    row.bottom = Math.max(row.bottom,box.bottom);
  }
  for (const {items} of rows) {
    items.sort((a,b) => a.left - b.left);
    if (items.some((box,i) => i && items[i-1].right > box.left)) overlap = true;
  }
  return {visible:boxes.length, rows:rows.map(row => row.items.length), overlap};
}

export async function audit(browser, mode, file, options = {}) {
  const html = realpathSync(file);
  if (!/\.html?$/i.test(html) || !statSync(html).isFile()) throw new Error('Se requiere un archivo HTML local');
  const widths = widthsFor(options.widths ?? (mode === 'inspect' ? '390' : '320,390,480,580,768,1104,1440'));
  const columns = options.columns?.split(',').map(Number);
  if (options.items !== undefined || columns !== undefined) {
    if (mode !== 'responsive' || !options.items?.trim() || !options.widths ||
        widths.length !== options.widths.split(',').length || columns?.length !== widths.length ||
        columns.some(n => !Number.isSafeInteger(n) || n < 1)) {
      throw new Error('Usa responsive --items "selector CSS" --widths 320,700 --columns 1,3 con una cantidad positiva por ancho único');
    }
  }
  const checks = [];
  for (const width of widths) {
    const page = await browser.newPage({ offline: true, viewport: { width, height: 844 }, serviceWorkers: 'block' });
    page.setDefaultTimeout(5000);
    const record = (id, passed, observed) => checks.push({
      id, width, method: 'navegador', status: passed ? 'aprobado' : 'fallido', observed
    });
    try {
      const visual = mode === 'visual' || mode === 'compare';
      if (visual || columns) await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(pathToFileURL(html).href);
      if (visual) {
        await page.evaluate(() => document.fonts.ready.then(() => true));
        const layout = await page.evaluate(measureLayout);
        if (mode === 'compare') {
          const observed = await page.evaluate(measurePatterns);
          observed.colors = layout.colors.top.map(entry => entry.value);
          observed.scale = layout.typography.h1ToParagraph;
          checks.push({id:'patrones', width, method:'DOM', status:'informativo', observed});
          continue;
        }
        checks.push({ id:'composición', width, method:'DOM', status:'informativo', observed:layout });
        await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
        const contrast = await page.evaluate(measureContrast);
        contrast.sharedColors = sharedColors(contrast);
        for (const group of [contrast.failed, contrast.passed, contrast.incomplete]) {
          group.pairs = group.pairs.slice(0,12);
        }
        for (const pair of contrast.failed.pairs) pair.suggestion = suggestForeground(pair);
        const status = contrast.failed.nodes ? 'fallido'
          : contrast.incomplete.nodes || !contrast.passed.nodes ? 'pendiente' : 'aprobado';
        checks.push({ id:'contraste', width, method:'axe', status, observed:contrast });
      }
      if (mode === 'inspect' || mode === 'validate') {
        const info = await inspect(page);
        record('recursos', !info.broken.length && !info.missingImages.length, info);
      }
      if (mode === 'responsive' || mode === 'validate') {
        if (columns) await page.evaluate(() => document.fonts.ready.then(() => true));
        const size = await geometry(page);
        record('reflow', size.content <= size.viewport, size);
        if (columns) {
          const expected = columns[widths.indexOf(width)];
          const result = await page.evaluate(measureRows, options.items);
          const passed = !result.overlap && result.visible >= expected &&
            result.rows.every((count,i) => count === expected || (i === result.rows.length-1 && count < expected));
          record('columnas',passed,{selector:options.items, expected, ...result});
        }
      }
      if (mode === 'validate' && options.email) {
        const matches = await page.locator('a[href^="mailto:" i]').evaluateAll((links, email) =>
          links.filter(el => el.getAttribute('href').split('?')[0].slice(7) === email &&
            el.getClientRects().length && el.checkVisibility({ visibilityProperty: true, opacityProperty: true })).length,
          options.email);
        record('correo', matches > 0, { matches });
      }
      if (mode === 'validate' && options.cta) {
        const action = await checkAction(page, options);
        record('acción', action.matches && action.tabs && action.actionable && action.targetVisible, action);
      }
      if (mode === 'validate' || mode === 'accessibility') {
        const result = await accessibility(page);
        record('axe', !result.violations.length, result);
        if (result.incomplete.length) {
          checks.push({id:'revisión-manual', width, method:'axe', status:'pendiente', observed:result.incomplete.map(r => r.id)});
        }
      }
    } catch (error) {
      checks.push({id:'ejecución', width, status:'pendiente', observed:error.message});
    } finally {
      await page.close();
    }
  }
  const status = checks.some(c => c.status === 'fallido') ? 'fallido'
    : checks.some(c => c.status === 'pendiente') ? 'pendiente' : 'aprobado';
  return { schemaVersion: 1, mode, file, browser: browser.version(), widths, status, checks };
}

async function main() {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    widths: { type: 'string' }, cta: { type: 'string' }, href: { type: 'string' },
    items: { type: 'string' }, columns: { type: 'string' },
    email: { type: 'string' }, output: { type: 'string' }, help: { type: 'boolean' },
    scope: { type: 'string' }, compact: { type: 'string' }
  } });
  const compareUsage = 'design compare a.html b.html [...] --scope same-site|cross-project [--widths 390,1440]';
  const detailUsage = 'design detail evidencia.json /checks/0';
  if (values.help) return console.log([usage, compareUsage, 'responsive archivo.html --items ".ficha" --widths 320,700 --columns 1,3', 'Opción común: --compact evidencia.json', detailUsage].join('\n'));
  const [mode, file] = positionals;
  const files = positionals.slice(1);
  if (mode === 'detail') {
    if (files.length !== 2 || Object.keys(values).length) throw new Error(detailUsage);
    return console.log(JSON.stringify(detail(JSON.parse(readFileSync(file,'utf8')), files[1]), null, 2));
  }
  if (mode === 'compare') {
    if (files.length < 2 || files.length > 16 || !['same-site','cross-project'].includes(values.scope) ||
        new Set(files.map(path => realpathSync(path))).size !== files.length) throw new Error(compareUsage);
    values.widths ??= '390,1440';
  } else if (values.scope !== undefined || files.length !== 1) throw new Error(usage);
  if (!modes.includes(mode) ||
      (mode !== 'responsive' && (values.items !== undefined || values.columns !== undefined)) ||
      (mode === 'report' && values.widths !== undefined) ||
      (mode === 'repair') !== Boolean(values.output) ||
      (!['validate', 'repair'].includes(mode) && [values.cta, values.href, values.email].some(v => v !== undefined)) ||
      Object.values(values).some(v => typeof v === 'string' && !v.trim()) ||
      Boolean(values.cta) !== Boolean(values.href)) throw new Error(usage);
  if (values.compact) {
    if (!/\.json$/i.test(values.compact) || existsSync(values.compact)) {
      throw new Error('Indica un archivo .json nuevo para la evidencia');
    }
    accessSync(dirname(values.compact), constants.W_OK);
  }
  function emit(report) {
    const full = JSON.stringify(report, null, 2);
    if (!values.compact) return console.log(full);
    writeFileSync(values.compact, full, {flag:'wx'});
    console.log(JSON.stringify(compact(report, values.compact)));
  }
  if (mode === 'report') return emit(summarizePair(resolve(file)));
  const { chromium } = require(process.env.WDI_PLAYWRIGHT || 'playwright');
  const browser = await chromium.launch({ executablePath: process.env.WDI_BROWSER || undefined });
  try {
    if (mode === 'compare') {
      const reports = [];
      for (const path of files) reports.push(await audit(browser, mode, path, values));
      const comparison = compareReports(reports, values.scope);
      emit(comparison);
      if (comparison.status === 'pendiente') process.exitCode = 2;
      return;
    }
    const result = mode === 'repair'
      ? await repair(file, values.output, path => audit(browser, 'validate', path, values))
      : await audit(browser, mode, file, values);
    emit(result);
    if (result.status !== 'aprobado') process.exitCode = result.status === 'fallido' ? 1 : 2;
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(JSON.stringify({status:'pendiente', error:error.message}));
    process.exitCode = 2;
  });
}
