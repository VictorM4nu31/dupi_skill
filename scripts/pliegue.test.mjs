import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const url=new URL('../.agents/skills/web-design-intelligence/assets/pliegue.html',import.meta.url);
test('Pliegue permite comparar y ampliar las mismas costuras sin perder el foco', {
  skip: !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
}, async t=>{
  const {chromium}=createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT || 'playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
  t.after(()=>browser.close());
  for(const width of [320,1280]) for(const javaScriptEnabled of [true,false]){
    const page=await browser.newPage({viewport:{width,height:900},offline:true,javaScriptEnabled});
    const issues=[];
    page.on('pageerror',e=>issues.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url())) issues.push(r.url())});
    await page.goto(url.href);
    const art=page.locator('figure svg');
    const drawings=()=>art.evaluateAll(items=>items.map(item=>item.outerHTML));
    const initial=await drawings();
    assert.equal(new Set(initial).size,3);
    assert.deepEqual(await page.locator('h2').allTextContents(),['Recta','Escalera','Zigzag']);
    const fits=async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    await fits();
    const selected=page.locator('button[aria-pressed=true]');
    if(javaScriptEnabled){
      assert.equal(await selected.innerText(),width===320?'Ver detalle':'Comparar');
      if(process.env.WDI_PLIEGUE_CAPTURE) await page.screenshot({path:'dist/pliegue-'+width+'.png'});
      const sizes=[];
      for(const name of ['Comparar','Ver detalle']){
        await page.keyboard.press('Tab');
        await page.keyboard.press('Enter');
        assert.equal(await selected.innerText(),name);
        assert.equal(await page.locator(':focus').innerText(),name);
        await fits();
        assert.deepEqual(await drawings(),initial);
        sizes.push((await art.first().boundingBox()).width);
      }
      assert.ok(sizes[1]>sizes[0]);
    }else{
      assert.equal(await page.locator('button:visible').count(),0);
      assert.equal(await page.locator('figure:visible').count(),3);
    }
    assert.deepEqual(issues,[]);
    await page.close();
  }
});
