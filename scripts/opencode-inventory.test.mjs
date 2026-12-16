import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inventoryReady} from './opencode-inventory.mjs';
import {webPrompt} from './web-prompt.mjs';
import {readFileSync} from 'node:fs';

test('La ayuda opcional de selección conserva el encargo y no añade instrucciones dos veces',()=>{
  const prompt=JSON.parse(readFileSync(new URL('../evaluations/results/mimo-098-telar/attempts.json',import.meta.url))).prompt;
  const assisted=webPrompt(prompt);
  assert.ok(assisted.endsWith(prompt));
  assert.ok(assisted.includes('web-design-intelligence'));
  assert.ok(assisted.includes('art-direction.md'));
  assert.equal(webPrompt(assisted),assisted);
  for(const request of ['Corrige el menú móvil','Por favor, crea una landing','Rediseña la página web']){
    assert.ok(webPrompt(request).includes('web-design-intelligence'));
    assert.ok(!webPrompt(request).includes('art-direction.md'));
  }
  for(const request of ['Implementa el backend de la landing','Diseña el ERP de un sitio web',
    'Crea una página web en 3D','Crea una landing sin skills','No implementes la página de presentación',
    'Traduce este ejemplo. Diseña una página web','Crea una consulta SQL','Explica cómo se diseña una landing']){
    assert.equal(webPrompt(request),request);
  }
});

test('El inventario exige estabilidad y separa presencia de duplicados y control',()=>{
  const sample=(...ids)=>[0,700,1400].map(ms=>({ms,ids}));
  const id='web-design-intelligence';
  const local=sample('opencode',id);
  assert.ok(inventoryReady(local,true));
  assert.ok(inventoryReady(sample('opencode'),false));
  assert.ok(!inventoryReady(local,false));
  assert.ok(!inventoryReady(sample('opencode'),true));
  assert.ok(!inventoryReady(sample(),false));
  assert.ok(!inventoryReady(sample(id,id),true));
  assert.ok(!inventoryReady(local.slice(1),true));
  assert.ok(!inventoryReady(local.map(s=>({...s,ms:s.ms/2})),true));
  assert.ok(!inventoryReady([sample('opencode')[0],...local.slice(1)],true));
});

test('Telar móvil mantiene juntas las piezas de lino incluso si el texto obliga a apilarlas',{
  skip:!process.env.WDI_BROWSER&&!process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const page=await browser.newPage({offline:true,javaScriptEnabled:false});
  await page.goto(new URL('../evaluations/results/mimo-098-inventory/mobile/index.html',import.meta.url).href);
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:700});
    for(const size of [16,32]){
      const data=await page.evaluate(size=>{
        document.documentElement.style.fontSize=size+'px';
        const first=document.querySelectorAll('.gridA article');
        const groups=[...document.querySelectorAll('.propB section')];
        const pieces=groups.flatMap(g=>[...g.querySelectorAll('figure')]);
        const y=el=>el.getBoundingClientRect().top;
        return {width:document.documentElement.scrollWidth,
          first:[...first].map(el=>y(el)),
          second:pieces.map(el=>y(el)),
          names:groups.map(g=>[g.querySelector('h3').innerText,...[...g.querySelectorAll('b')].map(el=>el.innerText)]),
          patterns:pieces.map(el=>getComputedStyle(el.querySelector('.sw')).backgroundImage)};
      },size);
      assert.equal(data.width,width);
      assert.deepEqual(data.names,[['Lino','Cala','Delta'],['Algodón','Bruma']]);
      assert.equal(new Set(data.patterns).size,3);
      assert.ok(!data.patterns.includes('none'));
      assert.ok(data.second[2]>data.second[1]);
      if(width===320){
        assert.equal(new Set(data.first).size,3);
        assert.equal(data.second[0]===data.second[1],size===16);
      }
    }
  }
});
