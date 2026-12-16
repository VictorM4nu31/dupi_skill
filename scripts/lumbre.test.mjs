import {test} from 'node:test';
import assert from 'node:assert/strict';
import {usage} from './run-lumbre.mjs';
import {services,checkPage,sourceChecks} from './inspect-lumbre.mjs';

test('Lumbre detecta un cierre cortado aunque el navegador recupere el documento',()=>{
  const html='<div class="spr"></div>\n<div class="rebate">35 mm</div>';
  assert.ok(sourceChecks(html).intactClosingTags);
  assert.ok(!sourceChecks(html.replace('</div>','</')).intactClosingTags);
  assert.ok(!sourceChecks(html.slice(0,-1)).intactClosingTags);
  assert.ok(!sourceChecks(html+'<script></script>').staticPage);
});

test('El consumo separa caché, conserva ceros y deja sin total los campos incompletos',()=>{
  const step=(input,output)=>({type:'step_finish',part:{tokens:{input,output,cache:{read:50}},cost:0}});
  const metrics=usage([step(10,5),{type:'text'},step(20,undefined)]);
  assert.equal(metrics.input,30);
  assert.equal(metrics.output,null);
  assert.equal(metrics.cacheRead,100);
  assert.equal(metrics.cacheWrite,null);
  assert.equal(metrics.cost,0);
  assert.equal(usage([]).input,null);
});

const rows=['Revelado 90 MXN 4 días sólo negativos','Digital 160 MXN 3 días negativos y JPG',
  'Exprés 230 MXN 1 día negativos y JPG'];
test('Lumbre rechaza cruces de precios, plazos, formatos y listas sin agrupación',()=>{
  const valid=items=>services(items).every(item=>item.ok);
  assert.ok(valid(rows));
  assert.ok(!valid([rows.join(' ')]));
  for(const [a,b] of [['90 MXN','190 MXN'],['160 MXN','230 MXN'],['3 días','1 día'],
    ['4 días','4 días 2 días'],['sólo negativos','sólo negativos y JPG'],[' y JPG','']]){
    assert.ok(!valid(rows.map(s=>s.replace(a,b))));
  }
});

test('El recorrido detecta entrega expuesta, datos omitidos, foco perdido y desbordamiento',{
  skip:!process.env.WDI_BROWSER&&!process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const html='<!doctype html><h1>Lumbre</h1>'+rows.map(row=>'<article>'+row+'</article>').join('')+
    '<details><summary>Cómo entregar</summary>Anota tu nombre en el sobre. Entrega en mesa 2</details>';
  for(const [input,key] of [[html,null],[html.replace('<details>','<details open>'),'closed'],
    [html.replace('<summary>','<summary tabindex="-1">'),'tab'],[html.replace('mesa 2','mesa 3'),'enter'],
    [html.replace('<article>','<article style="width:500px">'),'reflow'],
    [html.replace('Digital','Escaneo'),'digital'],[html+'<button>Más</button>','single']]){
    const page=await browser.newPage({offline:true,javaScriptEnabled:false,viewport:{width:320,height:844}});
    await page.setContent(input);
    const checks=await checkPage(page);
    if(key)assert.equal(checks[key],false,key);
    else assert.ok(Object.values(checks).every(Boolean),JSON.stringify(checks));
    await page.close();
  }
});
