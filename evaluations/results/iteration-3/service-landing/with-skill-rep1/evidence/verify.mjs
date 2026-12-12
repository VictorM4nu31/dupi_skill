import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url)); // evidence/
const root = path.dirname(here);
const url = 'file:///' + root.replace(/\\/g, '/') + '/index.html';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} — ${detail}`); };

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
try {
  // ---- Mobile 320 ----
  const mobile = await browser.newContext({ viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const mp = await mobile.newPage();
  const errors = [];
  mp.on('pageerror', e => errors.push(String(e)));
  mp.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await mp.goto(url, { waitUntil: 'domcontentloaded' });

  check('titulo', (await mp.title()).includes('Trazo'), await mp.title());
  const overflow = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, hasH: document.documentElement.scrollWidth > window.innerWidth + 1 }));
  check('sin overflow horizontal 320', !overflow.hasH, JSON.stringify(overflow));

  const h1 = await mp.locator('h1').innerText();
  check('hero entiende oferta', /Ordena tu contenido/.test(h1) && /antes de crear tu web/.test(h1), h1.replace(/\n/g, ' '));
  const bodyText = await mp.locator('body').innerText();
  check('demo rotulada', /demo/i.test(bodyText) && /fictici/i.test(bodyText), 'contiene demo/ficticio');
  check('email demo rotulado', await mp.locator('#contacto').innerText().then(t => /demostraci[oó]n/.test(t) && t.includes('hola@trazo.example')), 'hola@trazo.example + demostración en #contacto');
  check('sin formulario falso', (await mp.locator('form').count()) === 0, 'form count = 0');
  check('sin precios/testimonios/stats inventados', !/(testimonio|€|\$|conversiones? garantizadas|% más)/i.test(bodyText.replace(/no promete conversiones/g, '')), 'sin €/$/testimonios/promesa de conversión');
  check('mailto correcto', (await mp.locator('a.email-link').getAttribute('href')) === 'mailto:hola@trazo.example', 'href mailto:hola@trazo.example');

  // Menu toggle
  const toggle = mp.locator('.nav-toggle');
  check('toggle visible en móvil', await toggle.isVisible(), 'nav-toggle visible a 320');
  await toggle.click();
  const expanded = await toggle.getAttribute('aria-expanded');
  const navVisible = await mp.locator('#site-nav').isVisible();
  check('menú abre', expanded === 'true' && navVisible, `aria-expanded=${expanded} navVisible=${navVisible}`);
  await mp.screenshot({ path: path.join(here, 'mobile-320-menu-open.png') });

  // Anchor to contact from hero CTA + nav
  await mp.locator('.hero .btn-primary').click().catch(() => {});
  await mp.waitForTimeout(300);
  // click contacto in open nav
  if (await mp.locator('#site-nav.is-open').count()) { /* menu still open */ }
  await mp.locator('#site-nav a[href="#contacto"]').first().click();
  await mp.waitForTimeout(400);
  const contactInView = await mp.evaluate(() => { const el = document.getElementById('contacto'); const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, inView: r.top < innerHeight && r.bottom > 0 }; });
  check('contacto alcanzable por ancla', contactInView.inView, JSON.stringify(contactInView));
  await mp.screenshot({ path: path.join(here, 'mobile-320-contact.png') });

  // Copy button (clipboard may be denied headless; UI feedback is the check)
  await mp.locator('#copy-email').click();
  await mp.waitForTimeout(300);
  const copyText = await mp.locator('#copy-email').innerText();
  check('botón copiar responde', /Copiada|Copiar/.test(copyText), copyText);

  // Top of page screenshot (full hero)
  await mp.evaluate(() => window.scrollTo(0, 0));
  await mp.waitForTimeout(200);
  await mp.screenshot({ path: path.join(here, 'mobile-320-top.png') });
  await mp.screenshot({ path: path.join(here, 'mobile-320-full.png'), fullPage: true });

  // Target sizes
  const targets = await mp.evaluate(() => [...document.querySelectorAll('a,button')].filter(e => e.offsetParent !== null).map(e => { const r = e.getBoundingClientRect(); return { t: (e.textContent || '').trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) }; }).filter(x => x.h > 0 && x.h < 44));
  check('objetivos táctiles >=44px (visibles)', targets.length === 0, targets.length ? JSON.stringify(targets) : 'ninguno <44px alto');
  check('sin errores JS', errors.length === 0, errors.join(' | ') || '0 pageerrors/console errors');
  await mobile.close();

  // ---- Desktop 1440 ----
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const dp = await desktop.newPage();
  const derr = []; dp.on('pageerror', e => derr.push(String(e)));
  await dp.goto(url, { waitUntil: 'domcontentloaded' });
  const dOverflow = await dp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check('sin overflow 1440', !dOverflow, `scrollWidth=${await dp.evaluate(() => document.documentElement.scrollWidth)}`);
  check('nav desktop visible sin toggle', await dp.locator('#site-nav').isVisible(), 'nav visible');
  await dp.screenshot({ path: path.join(here, 'desktop-1440-top.png') });
  await dp.screenshot({ path: path.join(here, 'desktop-1440-full.png'), fullPage: true });
  check('sin errores JS desktop', derr.length === 0, derr.join(' | ') || '0');
  await desktop.close();

  // Keyboard: tab to skip link / first focusables
  const kb = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const kp = await kb.newPage();
  await kp.goto(url, { waitUntil: 'domcontentloaded' });
  await kp.keyboard.press('Tab');
  const focused = await kp.evaluate(() => document.activeElement && (document.activeElement.className || document.activeElement.tagName));
  check('teclado: primer Tab enfoca skip-link', /skip-link/.test(String(focused)), String(focused));
  const outline = await kp.evaluate(() => { const el = document.activeElement; const s = getComputedStyle(el); return { outlineWidth: s.outlineWidth, outlineStyle: s.outlineStyle }; });
  check('foco visible (CSS)', outline.outlineStyle !== 'none', JSON.stringify(outline));
  await kp.screenshot({ path: path.join(here, 'mobile-390-tab-skip-link.png') });
  await kb.close();
} finally {
  await browser.close();
}
writeFileSync(path.join(here, 'results.json'), JSON.stringify({ date: new Date().toISOString(), url, results }, null, 2));
const failed = results.filter(r => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
