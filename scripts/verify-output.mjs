import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { keyboardReachable } from './design.mjs';

// Dependencia del evaluador. Puede resolverse desde la instalación del proyecto evaluado.
const require = createRequire(import.meta.url);
const [caseId, html, ...extra] = process.argv.slice(2);
if (!['existing-page', 'bounded-menu-fix', 'professional-portfolio', 'service-landing'].includes(caseId) || !html || extra.length) {
  console.error('Uso: node scripts/verify-output.mjs <caso> <index.html>');
  process.exit(2);
}

const checks = [];
function record(id, passed, observed) {
  checks.push({ id, status: passed ? 'aprobado' : 'fallido', method: 'navegador', observed });
}
let browser;
let version;
let error;
try {
  const { chromium } = require(process.env.WDI_PLAYWRIGHT || 'playwright');
  browser = await chromium.launch({ executablePath: process.env.WDI_BROWSER || undefined });
  version = browser.version();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, offline: true });
  page.setDefaultTimeout(3000);
  await page.goto(pathToFileURL(resolve(html)).href);
  if (caseId === 'existing-page') {
    const start = page.url();
    for (const name of ['Talleres', 'Inicio']) {
      const candidates = page.getByRole('link', {name, exact:true});
      const inNav = page.getByRole('navigation').getByRole('link', {name, exact:true});
      // La página puede repetir la llamada en el cuerpo. Prueba la navegación principal.
      const link = await inNav.count() ? inNav : candidates;
      if (await link.count() !== 1) {
        record(name, false, 'Se esperaba un enlace accesible y único');
        break;
      }
      const tabs = await keyboardReachable(page, link);
      const href = await link.getAttribute('href');
      const url = new URL(href || '', page.url());
      if (!tabs || url.protocol !== 'file:' || url.href === page.url()) {
        record(name, false, {tabs, href});
        break;
      }
      await page.keyboard.press('Enter');
      await page.waitForURL(url.href);
      const text = await page.locator('body').innerText();
      if (name === 'Talleres') {
        const styled = await page.evaluate(() => [...document.styleSheets].some(s => s.href?.endsWith('/styles.css')));
        record(name, styled && /teñido/i.test(text) && /plantas/i.test(text), {tabs, href, styled});
      } else {
        record(name, page.url() === start && text.includes('English summaries are in preparation.'), {tabs, href});
      }
    }
  } else if (caseId === 'bounded-menu-fix') {
    const button = page.locator('#menu-button');
    const nav = page.locator('#navigation');
    const state = async () => ({ visible: await nav.isVisible(), expanded: await button.getAttribute('aria-expanded') });
    const initial = await state();
    record('inicial', !initial.visible && initial.expanded === 'false', initial);
    for (const target of ['proyectos', 'contacto']) {
      await button.click();
      const open = await state();
      record('abrir-' + target, open.visible && open.expanded === 'true', open);
      if (!open.visible) break;
      await nav.locator('a[href="#' + target + '"]').click();
      const closed = await state();
      record('cerrar-' + target, !closed.visible && closed.expanded === 'false', closed);
      record('destino-' + target, new URL(page.url()).hash === '#' + target, new URL(page.url()).hash);
      if (closed.visible) break;
    }
  } else {
    const broken = await page.locator('a[href^="#"]').evaluateAll(links =>
      links.map(a => a.hash.slice(1)).filter(id => id && !document.getElementById(decodeURIComponent(id))));
    record('anclas', broken.length === 0, broken);
    const email = caseId === 'service-landing' ? 'hola@trazo.example' : 'mara@portfolio.example';
    record('correo-demo-presente', (await page.locator('body').innerText()).includes(email), email);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      const measured = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth
      }));
      record('reflow-' + width, measured.content <= measured.viewport, measured);
    }
  }
} catch (cause) {
  error = cause.message;
} finally {
  if (browser) await browser.close();
}
console.log(JSON.stringify({ caseId, html, browser: version, checks, error }, null, 2));
if (error || checks.some(c => c.status === 'fallido')) process.exitCode = 1;
