import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviewChecks} from './verify-110.mjs';
import {readFileSync} from 'node:fs';
import {checkHtmlBudget} from './html-budget.mjs';
import {focusFeedback} from './deepseek-110.mjs';

test('Un fallo sólo con foco conserva la medición inicial y genera una crítica específica',()=>{
  const r=report();
  for(const s of r.samples)s.focusChecks=[{failed:{nodes:0,pairs:[]}}];
  assert.deepEqual(reviewChecks(r,'orbita').failed,[]);
  assert.equal(focusFeedback(r),'');
  r.samples[0].focusChecks[0].failed={nodes:1,pairs:[
    {foreground:'#191713',background:'#c9603a',ratio:4.44,expected:'4.5:1'}
  ]};
  assert.deepEqual(reviewChecks(r,'orbita').failed,['focusContrast']);
  assert.match(focusFeedback(r),/4\.44:1.*#191713.*#c9603a.*4\.5:1/);
  r.samples[0].focusChecks=[];
  assert.deepEqual(reviewChecks(r,'orbita').failed,['focusContrast']);
});

function report(){
  const coreHash='a'.repeat(64);
  return {
    promptMatches:true,coreHash,inventory:{control:{sha256:null},treatment:{sha256:coreHash}},
    attempt:{tools:[{tool:'skill',status:'completed',target:'web-design-intelligence'}],fenced:false,extraText:false},
    budget:{characters:4400,issues:[]},
    samples:[320,390,768,1280].map(width=>({width,scroll:width,tabs:[
      {href:'mailto:visitas@orbita.example?subject=Luna',visible:true}
    ]})),
    accessibility:{checks:[320,1280].map(width=>({width,id:'axe',status:'aprobado'}))}
  };
}

test('La verificación distingue activación, presupuesto y formato de la entrega',()=>{
  const r=report();
  assert.deepEqual(reviewChecks(r,'orbita').failed,[]);
  r.attempt.tools=[];
  r.attempt.fenced=true;
  r.budget.characters++;
  assert.deepEqual(reviewChecks(r,'orbita').failed,['activated','htmlOnly','length']);
  assert.equal(reviewChecks(r,'orbita').rules.installed,true);
});

test('Los anchos faltantes, el correo equivocado y las revisiones pendientes quedan explícitos',()=>{
  const r=report();
  assert.deepEqual(reviewChecks(r,'salina').failed,['keyboard']);
  r.samples.pop();
  r.accessibility.checks.pop();
  r.accessibility.checks.push({id:'revisión-manual',width:320,status:'pendiente'});
  const result=reviewChecks(r,'orbita');
  assert.deepEqual(result.failed,['fits','keyboard','axe']);
  assert.deepEqual(result.incomplete,[320]);
});

test('Una revisión con el borrador adjunto se distingue de una repetición literal',()=>{
  const r={...report(),revision:true};
  const result=reviewChecks(r,'orbita');
  assert.equal(result.rules.samePrompt,undefined);
  assert.equal(result.rules.originalBriefAndDraft,true);
  r.promptMatches=false;
  assert.deepEqual(reviewChecks(r,'orbita').failed,['originalBriefAndDraft']);
});

test('La copia compacta de Órbita conserva capturas, texto y destinos de la revisión de MiMo',{
  skip:!process.env.WDI_BROWSER&&!process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined,
    args:['--disable-gpu','--disable-lcd-text']});
  t.after(()=>browser.close());
  const documents=[];
  const p=await browser.newPage({offline:true,javaScriptEnabled:false});
  for(const folder of ['with-skill','compacto']){
    const url=new URL('../evaluations/results/mimo-110-verificacion/orbita-revision/'+folder+'/index.html',import.meta.url);
    const html=readFileSync(url,'utf8');
    assert.equal(checkHtmlBudget(html,4400).ok,folder==='compacto');
    documents.push(html);
  }
  for(const width of [320,390,768,1280]){
    const results=[];
    await p.setViewportSize({width,height:800});
    for(const html of documents){
      await p.setContent(html);
      await p.evaluate(()=>document.fonts.ready);
      results.push({
        text:await p.locator('body').innerText(),
        links:await p.locator('a').evaluateAll(items=>items.map(el=>el.href)),
        image:await p.screenshot({fullPage:true})
      });
    }
    assert.ok(results[0].image.equals(results[1].image),'Diferencia visual a '+width+' px');
    assert.equal(results[0].text,results[1].text);
    assert.deepEqual(results[0].links,results[1].links);
  }
});
