import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {inspectRonda} from './inspect-ronda.mjs';

test('Ronda distingue horarios, estados, destinatarios y acciones de teclado',{
  skip:!process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
},async t=>{
  const {chromium}=createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT||'playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  t.after(()=>browser.close());
  const html=readFileSync(new URL('../evaluations/results/mimo-095-ronda/reference/index.html',import.meta.url),'utf8');
  for (const width of [320,390,768,1280]){
    const {checks,rows}=await inspectRonda(browser,html,width);
    assert.ok(Object.values(checks).every(Boolean),JSON.stringify(checks));
    assert.ok(rows.every(row=>row.identified&&row.status&&row.correct&&row.room));
  }
  const extra=html.replace('<footer>','<footer><a href="mailto:hola@ronda.example">Contacto</a>');
  assert.ok((await inspectRonda(browser,extra,320)).checks.mails);
  const skipped=extra.replace('<a aria','<a tabindex="-1" aria');
  assert.equal((await inspectRonda(browser,skipped,320)).checks.keyboard,false);
  const changed=html.replace('Sala B','Sala A').replace('<b>Agotada</b>','<a href="#x">Agotada</a>')
    .replace('subject=D%C3%A1rsena','subject=Niebla').replace('Agotada','Disponible')
    .replace('demostración','contacto').replace('<a aria','<a tabindex="-1" aria');
  const {checks,rows}=await inspectRonda(browser,changed,320);
  assert.equal(rows[0].correct,false);
  assert.equal(rows[0].status,false);
  assert.equal(rows[1].room,false);
  assert.equal(rows[2].correct,false);
  assert.equal(checks.demo,false);
  assert.equal(checks.keyboard,false);
});
