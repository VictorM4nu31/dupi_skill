import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {measureLayout} from './visual.mjs';

test('Pausa mantiene los versos y distingue las continuaciones al cambiar la fuente', {
  timeout:45000, skip: !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT||'playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const page=await browser.newPage({offline:true,javaScriptEnabled:false});
  const url=new URL('../.agents/skills/web-design-intelligence/assets/pausa.html',import.meta.url);
  await page.goto(url.href);
  const verses=page.locator('article p span');
  assert.deepEqual(await verses.allTextContents(),['El patio guarda','un poco de lluvia','bajo la silla.',
    'El patio','guarda un poco','de lluvia bajo la silla.']);
  for(const [root,font] of [[16,'Georgia'],[16,'Arial'],[32,'Georgia'],[32,'Arial']]){
    await page.evaluate(({root,font})=>{
      document.documentElement.style.fontSize=root+'px';
      for(const el of document.querySelectorAll('article p,h1')) el.style.fontFamily=font+',serif';
    },{root,font});
    for(const width of [320,390,746,747,1280,1493,1494]){
      await page.setViewportSize({width,height:900});
      const key=[root,font,width].join('/');
      const layout=await page.evaluate(measureLayout);
      const samples=layout.typography.lines.filter(x=>x.role==='p').slice(0,2);
      assert.equal(samples.length,2,key);
      const rows=await verses.evaluateAll(items=>items.map(el=>{
        const range=document.createRange();
        range.selectNodeContents(el);
        const fragments=[...range.getClientRects()].filter(r=>r.width>0);
        const next=fragments.filter(r=>r.top>fragments[0].top+2);
        return next.length?Math.min(...next.map(r=>r.left))-fragments[0].left:null;
      }));
      assert.ok(rows.every(indent=>indent===null||indent>0),key);
      if(root===16 && font==='Georgia') assert.deepEqual(samples.map(s=>s.measurement.count),[3,3],key);
      if(root===32 && width===320) assert.ok(rows.at(-1)>0,key);
      const sideBySide=await page.locator('article').evaluateAll(([a,b])=>a.offsetTop===b.offsetTop);
      assert.equal(sideBySide,Math.min(width,84*root)-width*.1>=42*root,key);
      assert.equal(layout.typography.clippedCount,0,key);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,key);
      if(process.env.WDI_PAUSA_CAPTURE && width===320 && font==='Georgia'){
        await page.screenshot({path:'dist/pausa-root-'+root+'.png',fullPage:true});
      }
    }
  }
});
