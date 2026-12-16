import {test} from 'node:test';
import assert from 'node:assert/strict';
import {measurePatterns} from './patterns.mjs';

const url = new URL('../.agents/skills/web-design-intelligence/assets/relieve.html',import.meta.url);

test('Relieve mantiene las obras al cambiar de tarea y funciona sin conexión', {
  skip: !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
}, async t => {
  const {chromium} = await import('playwright');
  const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true});
  const drawings = () => page.locator('path.base').evaluateAll(paths => paths.map(p=>p.getAttribute('d')));
  const fits = () => page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth);
  const works = page.locator('figure:visible');
  let originals;
  for (const width of [320,390,768,1280]) {
    await page.setViewportSize({width,height:800});
    await page.goto(url.href);
    originals ??= await drawings();
    assert.equal(new Set(originals).size,3);
    assert.equal(await works.count(),1);
    assert.ok(await fits());
    const solo = await page.evaluate(measurePatterns);
    const large = await page.locator('svg:visible').boundingBox();
    const crater = page.getByRole('button',{name:/Cráter/});
    await crater.press('Enter');
    assert.equal(await crater.getAttribute('aria-pressed'),'true');
    await page.getByRole('button',{name:'En gris'}).press('Space');
    assert.equal(await page.locator('main').evaluate(el=>getComputedStyle(el).filter),'grayscale(1)');
    const compare = page.getByRole('button',{name:'Comparar'});
    await compare.press('Enter');
    assert.ok(await compare.evaluate(el=>el===document.activeElement));
    assert.equal(await works.count(),3);
    assert.ok(await fits());
    const grid = await page.evaluate(measurePatterns);
    assert.notEqual(grid.typography.mixedFamilies,solo.typography.mixedFamilies);
    const boxes = await page.locator('svg').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().toJSON()));
    assert.ok(boxes[0].width < large.width);
    assert.ok(width < 761 ? boxes[0].bottom <= boxes[1].top : boxes[0].right <= boxes[1].left);
    assert.equal(await page.locator('path.detail:visible').count(),0);
    assert.deepEqual(await drawings(),originals);
    await page.getByRole('button',{name:'Estampa'}).press('Enter');
    assert.match(await works.innerText(),/Cráter/);
  }
  const fallback = await browser.newPage({javaScriptEnabled:false,offline:true,viewport:{width:320,height:800}});
  await fallback.goto(url.href);
  assert.equal(await fallback.locator('figure:visible').count(),3);
  assert.equal(await fallback.locator('button:visible').count(),0);
});
