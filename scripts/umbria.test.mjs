import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const base=new URL('../evaluations/results/release-1.0.0/',import.meta.url);
const read=name=>JSON.parse(readFileSync(new URL(name,base),'utf8'));

test('La distribución de Umbría coincide en los dos inventarios y registra activación y lectura',()=>{
  const {control,treatment}=read('opencode.json');
  const {rows}=read('codex.json');
  assert.equal(control.sha256,null);
  assert.match(treatment.sha256,/^[a-f0-9]{64}$/);
  assert.equal(treatment.sha256,rows.find(r=>r.condition==='with-skill').matches[0].hash);
  assert.equal(rows.find(r=>r.condition==='without-skill').matches.length,0);
  const {version,attempts}=read('attempts.json');
  assert.equal(version,'1.0.0');
  const last=attempts.at(-1);
  assert.equal(last.status,'completed');
  const success=last.tools.filter(t=>t.status==='completed');
  assert.ok(success.some(t=>t.tool==='skill'&&t.target==='web-design-intelligence'));
  assert.ok(success.some(t=>t.tool==='read'&&t.target==='art-direction.md'));
  const file=readFileSync(new URL('with-skill/index.html',base),'utf8').replaceAll('\r\n','\n');
  assert.equal([...file].length,last.characters);
  assert.ok(last.characters<=4400);
});

test('Las dos lecturas de Umbría conservan la escala y agrupan correctamente a 320 px y en escritorio',{
  skip:!process.env.WDI_BROWSER&&!process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const page=await browser.newPage({offline:true,javaScriptEnabled:false});
  await page.goto(new URL('with-skill/index.html',base).href);
  const sizes={nube:18,junco:42,faro:28};
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:844});
    const result=await page.evaluate(()=>({
      width:document.documentElement.scrollWidth,
      sections:[...document.querySelectorAll('section')].map(section=>
        [...section.querySelectorAll('.pl')].map(el=>{
          const rect=el.getBoundingClientRect();
          const line=el.nextElementSibling.getBoundingClientRect();
          const box=el.closest('figure,.row');
          return {name:el.classList[1],text:box.innerText.toLowerCase(),height:rect.height,
            shelf:rect.bottom-line.bottom,top:box.getBoundingClientRect().top,
            painted:getComputedStyle(el).backgroundImage!=='none'&&rect.width>0};
        }))
    }));
    assert.equal(result.width,width);
    const [a,b]=result.sections;
    assert.deepEqual(a.map(p=>p.name),['nube','junco','faro']);
    assert.deepEqual(b.map(p=>p.name),['nube','faro','junco']);
    assert.equal(new Set(a.map(p=>p.top)).size,3);
    assert.equal(b[0].top,b[1].top);
    assert.ok(b[2].top>b[1].top);
    for(const item of [...a,...b]){
      const cm=sizes[item.name];
      assert.ok(item.painted&&item.text.includes(item.name)&&item.text.includes(cm+' cm'));
      assert.equal(item.height*30,item.shelf*cm);
      assert.equal(item.height<=item.shelf,cm<=30);
    }
  }
});
