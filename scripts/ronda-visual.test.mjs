import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const url=new URL('../.agents/skills/web-design-intelligence/assets/ronda.html',import.meta.url);
test('Las tres composiciones de Ronda conservan datos, acciones y foco incluso en gris',{
  skip:!process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT||'playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const page=await browser.newPage({offline:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url.href);
  const list=page.locator('article');
  const data=()=>list.evaluateAll(els=>els.map(el=>[el.innerText,el.querySelector('a')?.href]).sort());
  const original=await data();
  assert.equal(original.length,3);
  const buttons=page.locator('button');
  const grey=page.getByRole('checkbox');
  for(const width of [320,390,740,741,1280]){
    await page.setViewportSize({width,height:900});
    for(const [i,order] of [['18:00','18:30','20:00'],['20:00','18:30','18:00'],['18:00','20:00','18:30']].entries()){
      await buttons.nth(i).press('Enter');
      assert.equal(await buttons.nth(i).getAttribute('aria-pressed'),'true');
      assert.ok(await buttons.nth(i).evaluate(b=>b===document.activeElement));
      assert.deepEqual(await page.locator('time').allTextContents(),order);
      assert.deepEqual(await data(),original);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      assert.equal(await page.locator('section').count(),i===2?2:0);
      const rects=()=>list.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().toJSON()));
      const before=await rects();
      if(i===2) assert.equal(before[0].x===before[2].x,width<=740);
      if(process.env.WDI_RONDA_CAPTURE && [320,1280].includes(width)){
        await page.screenshot({path:'dist/ronda-'+width+'-'+i+'.png',fullPage:true});
      }
      await grey.press('Space');
      assert.equal(await page.locator('main').evaluate(el=>getComputedStyle(el).filter),'grayscale(1)');
      assert.deepEqual(await rects(),before);
      await grey.press('Space');
    }
  }
  assert.deepEqual(errors,[]);
  const fallback=await browser.newPage({javaScriptEnabled:false,offline:true});
  await fallback.goto(url.href);
  assert.equal(await fallback.locator('nav:visible').count(),0);
  assert.equal(await fallback.locator('article:visible').count(),3);
  assert.equal(await fallback.locator('a:visible').count(),2);
});
