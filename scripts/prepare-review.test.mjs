import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {prepareReview,dimensions} from './prepare-review.mjs';
import {summarizeReview,summarizePreference} from './summarize-review.mjs';

test('La preferencia de Lumbre se resuelve por ficha sin inventar puntuaciones',()=>{
  const read=name=>JSON.parse(readFileSync(new URL('../evaluations/results/mimo-099-lumbre/review/'+name,import.meta.url)));
  const key=read('clave.json');
  const response=read('preferencia-53172047.json');
  assert.deepEqual(summarizePreference(key,response),{id:response.id,choice:'with-skill'});
  const other=Object.keys(key).find(id=>id!==response.id);
  assert.equal(summarizePreference(key,{...response,id:other}).choice,'without-skill');
  assert.throws(()=>summarizePreference(key,{...response,id:'otra'}));
  assert.throws(()=>summarizeReview(key,[response]));
});

test('El resumen respeta el orden invertido, incluye ceros y separa los pendientes',()=>{
  const key={uno:{A:'with-skill',B:'without-skill'},dos:{A:'without-skill',B:'with-skill'}};
  function sample(id,preferencia) {
    const datos={preferencia};
    for(const label of ['A','B']) dimensions.forEach((dimension,i)=>{
      datos[label+'-s'+i]='Pendiente';
      datos[label+'-e'+i]='No observable en esta prueba';
    });
    return {id,rubrica:dimensions,datos};
  }
  const first=sample('uno','A'), second=sample('dos','B');
  first.datos['A-s0']='0';
  second.datos['B-s0']='4';
  second.datos['A-s1']='3';
  const {summary,preferences,rows}=summarizeReview(key,[second,first]);
  assert.deepEqual(preferences.map(p=>p.choice),['with-skill','with-skill']);
  assert.equal(rows.length,24);
  assert.equal(summary[0].mean,2);
  assert.equal(summary[0].difference,4);
  assert.equal(summary[1].mean,null);
  const single=summary.find(s=>s.n===1);
  assert.equal(single.mean,3);
  assert.equal(single.difference,null);
  assert.throws(()=>summarizeReview(key,[first,first]),/identificadores/);
  assert.throws(()=>summarizeReview({uno:key.uno,dos:key.uno},[first,second]),/clave/);
  assert.throws(()=>summarizeReview(key,[first,{...second,rubrica:[]}]),/Rúbrica/);
  for(const invalid of [{'B-s0':'5'},{'A-e2':' '},{'A-s1':null}]){
    assert.throws(()=>summarizeReview(key,[first,{...second,datos:{...second.datos,...invalid}}]),/evidencia/);
  }
});

test('La revisión local invierte el orden, mantiene las páginas operables y exporta ambas fichas',{
  skip:!process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
},async t=>{
  const root=mkdtempSync(join(tmpdir(),'wdi review '));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const dest=join(root,'review');
  const [id,other]=prepareReview(dest);
  assert.throws(()=>prepareReview(dest),/EEXIST/);
  const map=JSON.parse(readFileSync(join(dest,'clave.json')));
  assert.equal(map[id].A,map[other].B);
  assert.notEqual(map[id].A,map[other].A);
  const {chromium}=createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT||'playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  for(const reviewId of [id,other]) await checkPage(browser,dest,reviewId);
  const current=join(root,'current');
  assert.throws(()=>prepareReview(current,'otra'),/desconocida/);
  const ids=prepareReview(current,'0.9.1');
  const key=JSON.parse(readFileSync(join(current,'clave.json')));
  const {paths}=JSON.parse(readFileSync(join(current,'origen.json')));
  assert.deepEqual(paths,['mimo-091b-tintas/retry','mimo-090-tintas/without-skill']);
  for(const reviewId of ids) {
    const html=readFileSync(join(current,reviewId+'.html'),'utf8');
    const first=readFileSync(new URL('../evaluations/results/'+paths[Number(key[reviewId].A==='without-skill')]+'/index.html',import.meta.url),'utf8');
    assert.ok(html.includes('title="Propuesta A" sandbox="allow-scripts" srcdoc="'+first.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'"'));
    await checkPage(browser,current,reviewId);
  }
  const poem=join(root,'poem');
  const reviewers=prepareReview(poem,'0.9.3');
  const origin=JSON.parse(readFileSync(join(poem,'origen.json')));
  assert.deepEqual(origin.paths,['mimo-093-pausa/with-skill','mimo-093-pausa/without-skill']);
  for(const id of reviewers) await checkPage(browser,poem,id,true);
});

test('Lumbre mantiene el desplegable, invierte las etiquetas y exporta respuestas anónimas',{
  skip:!process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
},async t=>{
  const root=mkdtempSync(join(tmpdir(),'wdi lumbre '));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const dest=join(root,'blind');
  const ids=prepareReview(dest,'0.9.9');
  const key=JSON.parse(readFileSync(join(dest,'clave.json')));
  assert.equal(key[ids[0]].A,key[ids[1]].B);
  assert.notEqual(key[ids[0]].A,key[ids[0]].B);
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  for(const id of ids)await checkPage(browser,dest,id,false,true);
});

async function checkPage(browser,dest,id,poem=false,lumbre=false) {
  const page=await browser.newPage({offline:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(4000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const file=join(dest,id+'.html');
  assert.doesNotMatch(readFileSync(file,'utf8'),/with-skill|without-skill/);
  await page.goto(pathToFileURL(file).href,{timeout:15000});
  await page.selectOption('[name=preferencia]','B');
  assert.equal(await page.locator('#quick').innerText(),'Ficha '+id.slice(0,8)+' · B');
  await page.click('button[type=submit]');
  assert.equal(await page.locator(':focus').getAttribute('name'),'A-s0');
  for(const i of [0,1]){
    await page.locator('[data-view]').nth(i).click();
    const frame=page.frameLocator('iframe').nth(i);
    if(lumbre){
      assert.equal(await page.locator('h1').innerText(),'Lumbre');
      assert.equal(await page.locator('iframe').nth(i).getAttribute('sandbox'),'');
      await frame.locator('summary').press('Enter');
      await frame.locator('details[open]').waitFor();
      await frame.locator('summary').press('Space');
      await frame.locator('details:not([open])').waitFor();
    }else if(poem){
      assert.equal(await page.locator('h1').innerText(),'Pausa');
      assert.match(await page.locator('fieldset:visible').innerText(),/tres versos/);
      await frame.locator('a[href$="#nota"]').first().press('Enter');
      await frame.locator('#nota:target').waitFor();
    }else{
      assert.equal(await frame.locator('figure').count(),4);
      await frame.locator('button,label').filter({hasText:'Por tinta'}).click();
      await frame.locator('#estado').filter({hasText:/tinta/i}).waitFor();
    }
    for (const width of [1280,320]) {
      const control=page.locator('[data-width="'+width+'"]');
      await control.press('Enter');
      assert.equal(await control.getAttribute('aria-pressed'),'true');
      await page.waitForFunction(({i,width})=>document.querySelectorAll('iframe')[i].offsetWidth===width,{i,width});
      const child=await (await page.locator('iframe').nth(i).elementHandle()).contentFrame();
      // Lumbre desactiva scripts del documento. Lee el ancho desde Playwright sin temporizadores en el marco.
      if(lumbre){
        const deadline=Date.now()+4000;
        while(Date.now()<deadline && await child.evaluate(()=>innerWidth)!==width)
          await new Promise(done=>setTimeout(done,40));
        assert.equal(await child.evaluate(()=>innerWidth),width);
      }
      else await child.waitForFunction(w=>innerWidth===w,width);
    }
    await page.locator('fieldset:visible select').evaluateAll(items=>items.forEach(el=>el.value='Pendiente'));
    await page.locator('fieldset:visible textarea').evaluateAll(items=>items.forEach(el=>el.value='Ensayo de exportación'));
  }
  await page.selectOption('[name=preferencia]','Pendiente');
  const download=page.waitForEvent('download');
  await page.click('button[type=submit]');
  const report=JSON.parse(readFileSync(await (await download).path()));
  assert.equal(report.id,id);
  assert.equal(Object.keys(report.datos).length,25);
  assert.deepEqual(errors,[]);
  await page.close();
}
