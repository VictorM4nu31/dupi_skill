import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

async function trial(browser, dir, width, js, file='index.html') {
  const requests = [], errors = [];
  const page = await browser.newPage({viewport:{width,height:844},offline:true,javaScriptEnabled:js,
    reducedMotion:'no-preference',serviceWorkers:'block'});
  page.setDefaultTimeout(3500);
  page.on('pageerror',e => errors.push(e.message));
  page.on('request',r => { if (/^https?:/.test(r.url())) requests.push(r.url()); });
  await page.goto(pathToFileURL(join(dir,file)).href,{timeout:15000});
  const result = {width,js,requests,errors,content:await page.evaluate(()=>document.documentElement.scrollWidth)};
  if (!js) {
    result.text = await page.locator('body').innerText();
    await page.close();
    return result;
  }
  const buttons = await page.locator('button').count() === 2;
  const nodes = page.locator('figure');
  async function read() {
    const items = await nodes.evaluateAll(list=>list.map(el=>{
      const {x,y}=el.getBoundingClientRect();
      return {x:Math.round(x),y:Math.round(y),id:el.querySelector('.num').innerText,
        svg:el.querySelector('svg').outerHTML};
    }).sort((a,b)=>a.y-b.y||a.x-b.x));
    return items.map(({id,svg})=>({id,hash:createHash('sha256').update(svg).digest('hex').slice(0,16)}));
  }
  const running = () => page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.target.matches('figure,li.tile')).length);
  const key = k=>page.keyboard.press(k);
  async function choose(ink) {
    if (buttons) {
      const b=page.getByRole('button',{name:ink?'Por tinta':'Por número'});
      if (!await b.evaluate(el=>el===document.activeElement)) await key(ink?'Tab':'Shift+Tab');
      await key('Enter');
    } else await key(ink?'ArrowRight':'ArrowLeft');
  }
  result.initial=await read();
  await key('Tab');
  await choose(true);
  result.animating=await running();
  await key('Escape');
  await page.waitForTimeout(80);
  result.afterEscape=await running();
  await page.waitForTimeout(950);
  result.byInk=await read();
  await choose(false);
  await choose(true);
  await choose(false);
  await page.waitForTimeout(950);
  result.afterInterrupt=await read();
  // Cambiar la preferencia a mitad de una transición es distinto de empezar con ella activa.
  await choose(true);
  result.beforeChange=await running();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  await page.waitForTimeout(100);
  result.afterChange=await running();
  await choose(false);
  await choose(true);
  result.preference=await page.evaluate(()=>[matchMedia('(prefers-reduced-motion: reduce)').matches,document.getAnimations().filter(a=>a.effect.target.matches('figure,li.tile')).map(a=>[a.constructor.name,a.effect.getTiming().duration,a.transitionProperty])]);
  result.reducedAnimations=await running();
  result.reduced=await read();
  await page.waitForTimeout(950);
  result.settled=await read();
  result.domOrder=await page.locator('figure .num').allInnerTexts();
  await page.close();
  return result;
}
const skip = !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER;
test('Taller Tinta conserva los SVG al cambiar de orden y admite interrupción por teclado', {skip}, async t => {
  const { chromium } = createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT || 'playwright');
  const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
  t.after(() => browser.close());
  for (const variant of ['mimo-090-tintas/with-skill','mimo-090-tintas/without-skill','mimo-091b-tintas/retry','adaptada','mimo-091b-tintas/selection']) {
    const adapted=variant==='adaptada';
    const dir = fileURLToPath(new URL(adapted ? '../.agents/skills/web-design-intelligence/assets/' :
      '../evaluations/results/'+variant+'/',import.meta.url));
    const file=adapted?'ink-order.html':'index.html';
    for (const width of [320,1280]) {
      const r = await trial(browser,dir,width,true,file);
      assert.deepEqual(r.errors,[]);
      assert.deepEqual(r.requests,[]);
      assert.equal(r.content,width);
      assert.deepEqual(r.initial.map(item=>item.id),['01','02','03','04']);
      assert.equal(new Set(r.initial.map(item=>item.hash)).size,4);
      assert.ok(r.animating > 0);
      assert.equal(r.afterEscape,0);
      const [first,second,third,last] = r.initial;
      assert.deepEqual(r.byInk,[first,third,second,last]);
      assert.deepEqual(r.afterInterrupt,r.initial);
      assert.deepEqual(r.settled,r.byInk);
      if (adapted || variant.endsWith('/selection')) {
        assert.ok(r.beforeChange>0);
        assert.equal(r.afterChange,0);
        assert.deepEqual(r.domOrder,r.byInk.map(item=>item.id));
      }
      assert.ok(r.preference[0] && r.preference[1].every(([,ms])=>ms<=1));
      t.diagnostic(variant+' '+width+' px, orden DOM '+r.domOrder.join(' '));
    }
    const staticView = await trial(browser,dir,320,false,file);
    assert.equal(staticView.content,320);
    for (const id of ['01','02','03','04']) assert.ok(staticView.text.includes(id));
    assert.match(staticView.text,/azul/i);
    assert.match(staticView.text,/roj[oa]/i);
  }
});
