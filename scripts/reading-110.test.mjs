import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {measureReading,measureTextures} from './verify-110.mjs';
import {checkHtmlBudget} from './html-budget.mjs';

const base=new URL('../evaluations/results/',import.meta.url);
const options={skip:!process.env.WDI_BROWSER&&!process.env.WDI_TEST_BROWSER};

test('Órbita local muestra la jornada y permite reservar sólo las sesiones disponibles',options,async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const page=await browser.newPage({offline:true,javaScriptEnabled:false});
  const url=new URL('mimo-110-longitud/orbita/corregido/index.html',base);
  assert.ok(checkHtmlBudget(readFileSync(url,'utf8'),4400).ok);
  await page.goto(url.href);
  const expected=[['19:30','Luna','40 minutos','6 plazas'],['21:00','Saturno','50 minutos','Agotada'],['22:30','Gemelas','30 minutos','4 plazas']];
  for(const [i,values] of expected.entries()){
    const row=page.locator('li').nth(i);
    for(const value of values)assert.ok((await row.innerText()).includes(value));
    assert.equal(await row.locator('a').count(),i===1?0:1);
    if(i!==1)assert.equal(decodeURIComponent(await row.locator('a').getAttribute('href')),
      'mailto:visitas@orbita.example?subject=Reserva '+values[1]+' '+values[0]);
  }
  for(const width of [320,390,831,832,1280]){
    await page.setViewportSize({width,height:800});
    for(const percent of [100,150,200]){
      await page.evaluate(n=>document.documentElement.style.fontSize=n+'%',percent);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      if(percent===100)assert.ok(await page.locator('.art,a').evaluateAll(nodes=>
        nodes.every(n=>n.getBoundingClientRect().bottom<=innerHeight)));
    }
  }
});

test('La ficha de lectura carga los tres estudios, sus cuatro capturas y sus enlaces locales',options,async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const page=await browser.newPage({offline:true});
  await page.goto(new URL('deepseek-110/revision.html',base).href);
  for(const width of [320,1280]){
    await page.setViewportSize({width,height:800});
    await page.click('[data-size="'+width+'"]');
    for(const name of ['nudo','salina','orbita']){
      await page.click('[data-project="'+name+'"]');
      const dir=new URL('mimo-110-lectura/'+name+'/estudio/',base);
      assert.equal(await page.locator('a').evaluate(a=>a.href),new URL('index.html',dir).href);
      for(const suffix of ['-gris','']){
        await page.click('[data-gray]');
        const src=await page.locator('img').evaluate(async i=>{await i.decode();return i.src});
        assert.equal(src,new URL(width+suffix+'.png',dir).href);
        await page.click('[data-real]');
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      }
    }
  }
});

test('Salina detecta fondos multicapa descartados aunque las cajas tengan dimensiones',options,async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const p=await browser.newPage({offline:true,javaScriptEnabled:false});
  for(const width of [320,1280]){
    await p.setViewportSize({width,height:800});
    for(const [folder,n] of [['with-skill',0],['corregido',3]]){
      await p.goto(new URL('mimo-110-lectura/salina-revision/'+folder+'/index.html',base).href);
      assert.deepEqual(await p.evaluate(measureTextures,'.sw'),{count:3,painted:n,distinct:n});
      assert.ok((await p.evaluate(measureReading)).minTaskPx>=16);
    }
  }
});

test('La muestra de lectura distingue datos visibles, adornos y datos ausentes',options,async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const p=await browser.newPage({offline:true,javaScriptEnabled:false});
  await p.setContent('<small style="font-size:10px">Colección</small><span hidden>4 plazas</span>');
  assert.deepEqual(await p.evaluate(measureReading),{minTextPx:10,minTaskPx:null,taskNodes:0});
  await p.setContent('<span style="font-size:11px">150 g</span><b>85 pesos</b>');
  assert.deepEqual(await p.evaluate(measureReading),{minTextPx:11,minTaskPx:11,taskNodes:2});
});

test('Las adaptaciones de lectura conservan los datos y el tamaño de letra sin desbordamiento',options,async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  for(const name of ['orbita','salina','nudo']){
    const page=await browser.newPage({offline:true,javaScriptEnabled:false,viewport:{width:320,height:800}});
    const url=new URL('mimo-110-lectura/'+name+'/estudio/index.html',base);
    assert.ok(checkHtmlBudget(readFileSync(url,'utf8'),4400).ok);
    await page.goto(url.href);
    const rows=await page.locator('li').allInnerTexts();
    const expected=name==='nudo'
      ? [['Trenza','96 páginas rayadas','180 pesos'],['Marea','120 páginas lisas','230 pesos'],['Patio','80 páginas punteadas','160 pesos']]
      : name==='salina'
      ? [['Flor','ensaladas','80 g','95 pesos'],['Bruma','pescado','250 g','120 pesos'],['Alba','pan','150 g','85 pesos']]
      : [['19:30','Luna','40 minutos','6 plazas'],['21:00','Saturno','50 minutos','Agotada'],['22:30','Gemelas','30 minutos','4 plazas']];
    assert.equal(rows.length,expected.length);
    for(const [i,values] of expected.entries())for(const value of values)assert.ok(rows[i].includes(value),value);
    if(name==='nudo'){
      assert.equal(await page.getByRole('link',{name:'Pedir Marea'}).getAttribute('href'),'mailto:taller@nudo.example?subject=Marea');
      assert.deepEqual(await page.evaluate(measureTextures,'.cub'),{count:3,painted:3,distinct:3});
      assert.ok(await page.locator('.cub').evaluateAll(els=>els.every(el=>el.getBoundingClientRect().bottom<=innerHeight)));
    }
    for(const width of [320,390,759,760,895,896,1280]){
      await page.setViewportSize({width,height:800});
      for(const percent of [100,150,200]){
        await page.evaluate(size=>document.documentElement.style.fontSize=size+'%',percent);
        const data=await page.evaluate(measureReading);
        assert.ok(data.minTaskPx>=16&&data.taskNodes>=3);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,name+' '+width+' '+percent);
      }
    }
  }
});
