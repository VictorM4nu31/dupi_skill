import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {audit} from './design.mjs';
import {comparePatterns, compareReports} from './patterns.mjs';

const sample = {
  opening:{ alignment:'start', left:1, width:6 },
  sequence:['title+text','heading+media','heading+list','action'],
  colors:['red','blue'], scale:2, truncated:false
};

test('Comparación conserva orden y exige más que una paleta común', () => {
  const extra = {...sample, colors:['green'], sequence:['media', ...sample.sequence]};
  const result = comparePatterns(sample,extra);
  assert.equal(result.common,4);
  assert.equal(result.paletteOverlap,0);
  assert.equal(result.repeated,true);
  const reversed = comparePatterns(sample,{...sample,sequence:[...sample.sequence].reverse()});
  assert.equal(reversed.paletteOverlap,1);
  assert.equal(reversed.repeated,false);
  assert.equal(comparePatterns(sample,{...sample,truncated:true}).enough,false);
  assert.equal(comparePatterns(sample,{...sample,sequence:['title']}).enough,false);
});

test('Una sola coincidencia móvil no dispara revisión y una medición ausente queda pendiente', () => {
  const checks = [390,1440].map(width => ({id:'patrones',width,observed:sample}));
  const a = {widths:[390,1440],checks};
  const b = structuredClone(a);
  b.checks[1].observed = {...sample,opening:{...sample.opening,width:2}};
  const pair = () => compareReports([a,b],'cross-project').pairs[0];
  assert.equal(pair().finding,'sin-coincidencia-sostenida');
  b.checks.pop();
  assert.equal(pair().finding,'insuficiente');
});

test('Dos páginas con textos distintos comparten estructura y el alcance cambia la interpretación', {
  skip: !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
}, async t => {
  const {chromium} = await import('playwright');
  const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
  t.after(() => browser.close());
  const dir = mkdtempSync(join(tmpdir(),'wdi compare '));
  t.after(() => rmSync(dir,{recursive:true,force:true}));
  const reports = [];
  for (const name of ['texto-uno','texto-dos','texto-tres']) {
    const path = join(dir,name + '.html');
    writeFileSync(path, `<!doctype html><main><section><h1>${name}</h1></section>
      <section hidden><h2>Oculto</h2></section>
      <section><h2>Fichas</h2><ul><li>A</li><li>B</li><li>C</li></ul></section>
      <section><a href="#inicio">Inicio</a></section></main>`);
    reports.push(await audit(browser,'compare',path,{widths:'390,1440'}));
  }
  const comparison = compareReports(reports,'cross-project');
  assert.equal(comparison.pairs.length,3);
  assert.ok(comparison.pairs.every(p => p.finding === 'revisar-repetición'));
  const measured = reports[0].checks[0].observed;
  assert.deepEqual(measured.sequence,['title','heading+list+group-3','action']);
  assert.ok(!JSON.stringify(measured).includes('texto-uno'));
  assert.equal(compareReports(reports,'same-site').pairs[0].finding,'continuidad-estructural');
});
