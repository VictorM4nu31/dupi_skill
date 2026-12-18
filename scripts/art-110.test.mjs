import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkHtmlBudget} from './html-budget.mjs';
import {inventoryForAttempt} from './verify-110.mjs';

test('Cada revisión conserva el inventario de su intento aunque haya un timeout y un bloqueo',()=>{
  assert.deepEqual([1,2,3].map(inventoryForAttempt),[
    'opencode.json','opencode-retry.json','opencode-retry-2.json'
  ]);
  assert.throws(()=>inventoryForAttempt(0),/Intento inválido/);
});

const study=name=>new URL('../evaluations/results/mimo-110-arte/'+name+'/estudio/index.html',import.meta.url);

test('Los estudios de dirección de la 1.1 respetan el presupuesto original',()=>{
  for(const name of ['salina','orbita']){
    assert.ok(checkHtmlBudget(readFileSync(study(name),'utf8'),4400).ok);
  }
});

test('La lámina y el recorrido conservan sus relaciones espaciales con texto ampliado',{
  skip:!process.env.WDI_BROWSER&&!process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  for(const name of ['salina','orbita']){
    const page=await browser.newPage({offline:true,javaScriptEnabled:false});
    await page.goto(study(name).href);
    for(const width of [320,390,560,768,820,821,1280]){
      await page.setViewportSize({width,height:800});
      for(const percent of [100,150]){
        const result=await page.evaluate(percent=>{
          document.documentElement.style.fontSize=percent+'%';
          const boxes=selector=>[...document.querySelectorAll(selector)].map(el=>{
            const {top,left,bottom,right,width,height}=el.getBoundingClientRect();
            return {top,left,bottom,right,width,height,cx:left+width/2};
          });
          return {scroll:document.documentElement.scrollWidth,samples:boxes('figure div'),
            objects:boxes('section i'),times:boxes('time'),links:boxes('a')};
        },percent);
        const msg=name+' a '+width+' px y '+percent+' %';
        assert.equal(result.scroll,width,msg);
        assert.ok(result.links.every(link=>link.width>0&&link.height>0),msg);
        if(percent===100&&[320,1280].includes(width)){
          const marks=[...result.samples,...result.objects];
          assert.equal(marks.length,3,msg);
          assert.ok([...marks,...result.links].every(box=>box.top>=0&&box.bottom<=800),msg);
        }
        if(name==='salina'){
          const [a,b,c]=result.samples;
          assert.equal(a.top,c.top,msg);
          assert.ok(Math.abs(a.right-b.left)<1&&Math.abs(b.right-c.left)<1,msg);
          assert.ok(a.width>80&&Math.abs(a.width-c.width)<1,msg);
        }else{
          assert.equal(result.times.length,3,msg);
          assert.equal(result.links.length,2,msg);
          for(const [i,object] of result.objects.entries()){
            assert.ok(object.right<result.times[i].left,msg);
            assert.ok(object.bottom>result.times[i].top-60,msg);
            if(i)assert.ok(object.top>result.objects[i-1].bottom,msg);
          }
          assert.ok(Math.abs(result.objects[0].cx-result.objects[1].cx)<1,msg);
        }
      }
    }
  }
});
