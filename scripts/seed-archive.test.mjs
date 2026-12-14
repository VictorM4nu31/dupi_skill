import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const demo = new URL('../.agents/skills/web-design-intelligence/assets/seed-archive.html',import.meta.url);
const options = {skip:!process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER};

test('Archivo de semillas conserva identidad, foco y orden al interrumpir el movimiento', options, async t => {
  const {chromium} = require(process.env.WDI_PLAYWRIGHT || 'playwright');
  const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true,reducedMotion:'no-preference'});
  const errors = [];
  page.on('pageerror',e => errors.push(e.message));
  await page.goto(demo.href);
  const shapes = page.locator('#drawing > g');
  const figures = () => shapes.evaluateAll(nodes => nodes.map(n => n.innerHTML));
  const initial = await figures();
  assert.equal(initial.length,6);
  await page.reload();
  assert.deepEqual(await figures(),initial);
  const order = () => shapes.evaluateAll(nodes => nodes.map(n => {
    const {e,f} = new DOMMatrix(getComputedStyle(n).transform);
    return {slot:f*1000+e,id:n.dataset.id};
  }).sort((a,b) => a.slot-b.slot).map(x=>x.id).join(''));
  assert.equal(await order(),'231456');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.ok(await page.evaluate(() => document.getAnimations().length > 0));
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(() => document.getAnimations().length === 0);
  assert.equal(await order(),'123456');
  assert.equal(await page.locator(':focus').textContent(),'Por número');
  assert.equal(await page.locator(':focus').getAttribute('aria-pressed'),'true');
  await page.getByText('Por forma',{exact:true}).click();
  assert.equal(await page.evaluate(() => document.getAnimations().length),0);
  assert.equal(await order(),'231456');
  assert.deepEqual(await figures(),initial);
  // Al desplazar la lámina, se deben pausar los mismos efectos, sin duplicarlos.
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.addStyleTag({content:'body { padding-bottom: 200vh }'});
  await page.getByText('Por número',{exact:true}).click();
  const effects = await page.evaluateHandle(() => {
    const active = document.getAnimations();
    for (const effect of active) effect.playbackRate = 0.1;
    window.scrollTo(0,document.body.scrollHeight);
    return active;
  });
  await page.waitForFunction(list => list.length > 0 && list.every(a => a.playState === 'paused'),effects);
  await page.evaluate(() => window.scrollTo(0,0));
  await page.waitForFunction(list => list.every(a => a.playState === 'running'),effects);
  assert.ok(await page.evaluate(list => {
    const active = document.getAnimations();
    return list.length === active.length && list.every(a => active.includes(a));
  },effects));
  await page.evaluate(list => list.forEach(a => a.finish()),effects);
  await effects.dispose();
  assert.equal(await order(),'123456');
  for(const width of [320,390,768,831,1440]) {
    await page.setViewportSize({width,height:844});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth),width);
    assert.equal(await page.locator('.groups').evaluate(el => el.scrollWidth <= el.clientWidth),true);
  }
  assert.deepEqual(errors,[]);
  const staticPage = await browser.newPage({offline:true,javaScriptEnabled:false});
  await staticPage.goto(demo.href);
  assert.equal(await staticPage.locator('button').first().isVisible(),false);
  assert.match(await staticPage.locator('figcaption').innerText(),/Aladas.*espinosas.*plumosas/);
});
