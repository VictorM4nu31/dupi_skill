import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {gallery} from './gallery-110.mjs';
import {checkHtmlBudget} from './html-budget.mjs';

const base=new URL('../evaluations/results/mimo-110-longitud/',import.meta.url);
const options={skip:!process.env.WDI_BROWSER&&!process.env.WDI_TEST_BROWSER};
test('La comparación funciona sin JavaScript ni acceso a las carpetas de capturas',options,async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const p=await browser.newPage({offline:true,javaScriptEnabled:false});
  const src=readFileSync(new URL('revision.html',base),'utf8');
  assert.ok(src.replaceAll('\r\n','\n')===gallery().replaceAll('\r\n','\n'));
  await p.setContent(src);
  const images=await p.evaluate(async()=>{
    await Promise.all([...document.images].map(i=>i.decode()));
    return [...document.images].map(i=>[i.src.startsWith('data:image/png;base64,'),i.naturalWidth]);
  });
  assert.ok(images.length>=14);
  images.forEach(([embedded,width],i)=>assert.ok(embedded&&width===(i%2?1280:320)));
  for(const href of await p.locator('figure a').evaluateAll(a=>a.map(x=>x.getAttribute('href'))))assert.ok(existsSync(new URL(href,base)));
  for(const width of [320,820,1280]){
    await p.setViewportSize({width,height:800});
    for(const id of ['wide','gray','real']){
      await p.click('#'+id);
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
    }
  }
});

test('Las dos propuestas Codex muestran las tres opciones en la primera pantalla móvil',options,async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const p=await browser.newPage({offline:true,javaScriptEnabled:false});
  for(const name of ['orbita','salina']){
    const url=new URL(name+'/codex/index.html',base);
    assert.ok(checkHtmlBudget(readFileSync(url,'utf8'),4400).ok);
    await p.goto(url.href);
    assert.equal(await p.locator('article').count(),3);
    assert.equal(await p.locator('a').count(),name==='orbita'?2:3);
    for(const width of [320,390,767,768,799,800,1280]){
      await p.setViewportSize({width,height:800});
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
      if(width===320)assert.ok(await p.locator('article').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().bottom<=800)));
    }
  }
});
