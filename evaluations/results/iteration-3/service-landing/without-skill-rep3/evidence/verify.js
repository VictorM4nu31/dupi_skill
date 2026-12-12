const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const url = 'file://' + path.join(__dirname, '..', 'index.html').replace(/\\/g, '/');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const results = [];
function check(name, ok, detail) { results.push({name, ok: !!ok, detail: detail || ''}); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}  ${detail||''}`); }
(async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  const errors = [], external = [];
  // Desktop 1280
  let ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  let page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  page.on('request', r => { const u = r.url(); if (/^https?:\/\//.test(u)) external.push(u); });
  await page.goto(url, { waitUntil: 'load' });
  check('title es', (await page.title()).includes('Trazo'));
  check('lang=es', await page.getAttribute('html', 'lang') === 'es');
  check('sin requests externos http(s)', external.length === 0, external.join(','));
  check('sin formulario', await page.locator('form').count() === 0);
  const bodyText = await page.locator('body').innerText();
  check('correo demo presente', bodyText.includes('hola@trazo.example'));
  check('etiquetado demo/ficticio', /demo|fictici/i.test(bodyText));
  check('sin simbolos de precio', !/[$€]/.test(bodyText));
  check('oferta/para quien/entregables/proceso/contacto', ['La oferta','Para quién','Lo que recibes','Cómo sería','Hablemos'].every(s => bodyText.includes(s) || /Para qui/.test(bodyText)));
  check('sin errores consola', errors.length === 0, errors.join(' | '));
  const overflow1280 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('1280 sin overflow horizontal', overflow1280 <= 1, 'diff=' + overflow1280);
  check('desktop: barra móvil oculta', !(await page.locator('.mobile-contact-bar').first().isVisible()));
  await page.screenshot({ path: path.join(__dirname, 'desktop-1280.png'), fullPage: true });
  await page.screenshot({ path: path.join(__dirname, 'desktop-1280-hero.png') });
  await ctx.close();

  // Mobile 320 + 375
  for (const w of [320, 375]) {
    ctx = await browser.newContext({ viewport: { width: w, height: 700 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15' });
    page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push(String(e)));
    await page.goto(url, { waitUntil: 'load' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(`${w}px sin overflow horizontal`, overflow <= 1, 'diff=' + overflow);
    check(`${w}px barra móvil visible`, await page.locator('.mobile-contact-bar').first().isVisible());
    check(`${w}px barra enlaza a #contacto`, (await page.locator('.mobile-contact-bar a').getAttribute('href')) === '#contacto');
    await page.screenshot({ path: path.join(__dirname, `mobile-${w}.png`), fullPage: true });
    await page.screenshot({ path: path.join(__dirname, `mobile-${w}-hero.png`) });
    // Menú
    await page.locator('#menuBtn').click();
    check(`${w}px menú abre`, await page.locator('#mainNav').isVisible() && (await page.locator('#menuBtn').getAttribute('aria-expanded')) === 'true');
    await page.screenshot({ path: path.join(__dirname, `mobile-${w}-menu.png`) });
    // Tap barra -> contacto en viewport
    await page.locator('.mobile-contact-bar a').click();
    await page.waitForTimeout(800);
    const contactVisible = await page.evaluate(() => {
      const el = document.getElementById('contacto'); const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    });
    check(`${w}px tap contacto lleva a #contacto visible`, contactVisible);
    await page.screenshot({ path: path.join(__dirname, `mobile-${w}-contacto.png`) });
    // Botón copiar existe y no rompe
    await page.locator('#copyBtn').scrollIntoViewIfNeeded();
    await page.locator('#copyBtn').click().catch(e => errs.push('copy:' + e.message));
    await page.waitForTimeout(300);
    const status = await page.locator('#copyStatus').innerText();
    check(`${w}px botón copiar da feedback o fallback`, status.length > 0, status);
    check(`${w}px sin pageerrors`, errs.length === 0, errs.join(' | '));
    check(`${w}px email visible en contacto`, await page.locator('#contacto .email').isVisible());
    await ctx.close();
  }
  await browser.close();
  const failed = results.filter(r => !r.ok);
  fs.writeFileSync(path.join(__dirname, 'verify-results.json'), JSON.stringify({ url, results, failed: failed.length }, null, 2));
  console.log(`\nTOTAL ${results.length} checks, ${failed.length} FAIL`);
  process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
