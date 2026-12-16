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
  assert.equal(result.similarTypography,null);
  const reversed = comparePatterns(sample,{...sample,sequence:[...sample.sequence].reverse()});
  assert.equal(reversed.paletteOverlap,1);
  assert.equal(reversed.repeated,false);
  assert.equal(comparePatterns(sample,{...sample,truncated:true}).enough,false);
  assert.equal(comparePatterns(sample,{...sample,sequence:['title']}).enough,false);
});

test('Grupos incompletos, ambiguos o sin correspondencia quedan pendientes', () => {
  const group = {block:2,kind:'li',layout:['row','stack']};
  const a = {...sample,groups:[group]};
  for (const update of [{groupsTruncated:true},{groups:undefined},{groups:[]},{truncated:true},
    ...[{block:1},{kind:'article'},{layout:['row','stack','row']},{layout:['overlap','stack']},
      {layout:[null,'row']}].map(change => ({groups:[{...group,...change}]}))]) {
    assert.equal(comparePatterns(a,{...a,...update}).sameGroupLayout,null);
  }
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
  const variants = [];
  for (const factor of [2,4,3]) {
    const file = join(dir,'type-' + factor + '.html');
    const title = '<h1>Secret</h1>';
    writeFileSync(file,`<!doctype html><style>h1{font:2em PrivateFamily,serif}
      @media(min-width:700px){h1{font-size:${factor}em}}</style>
      <header>${title}</header>
      <main><section>${factor===3?'<h1 style="font-size:5em">Local</h1>':'<h2>Intro</h2>'}</section>
      <p hidden>Hidden</p><p>Private</p><a href="#">Go</a></main>`);
    variants.push(await audit(browser,'compare',file,{widths:'390,1440'}));
  }
  const typePair = compareReports(variants,'cross-project').pairs[0];
  assert.equal(variants[2].checks[0].observed.typography.contrast,5);
  assert.deepEqual(typePair.widths.map(w=>w.similarTypography),[true,false]);
  assert.equal(typePair.finding,'revisar-repetición');
  assert.doesNotMatch(JSON.stringify(variants[0].checks[0].observed),/Secret|Private/);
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
  assert.deepEqual(measured.layout,['stack','stack']);
  const path=join(dir,'columns.html');
  writeFileSync(path,`<!doctype html><style>main{display:grid;grid-template-columns:1fr 1fr}
    section:first-child{grid-column:1/-1}
    @media(max-width:600px){main{display:block}}</style>
    <main><section><h1>Otro</h1></section>
    <section><h2>Fichas</h2><ul><li>A</li><li>B</li><li>C</li></ul></section>
    <section><a href="#inicio">Inicio</a></section></main>`);
  const columns=await audit(browser,'compare',path,{widths:'390,1440'});
  const pair=compareReports([reports[0],columns],'cross-project').pairs[0];
  assert.deepEqual(pair.widths.map(w=>w.sameLayout),[true,false]);
  assert.deepEqual(pair.widths.map(w=>w.sameGroupLayout),[true,true]);
  const gallery = join(dir,'gallery.html');
  writeFileSync(gallery,`<!doctype html><style>@media(min-width:601px){ul{display:flex;gap:2rem}}</style>
    <main><h1>Otro</h1><section><h2>Galería</h2><ul id="texto-uno">
    <li>A</li><li hidden>Invisible</li><li>B</li><li>C</li></ul></section><button>Inicio</button></main>`);
  const grid = await audit(browser,'compare',gallery,{widths:'390,1440'});
  const widths = compareReports([reports[0],grid],'cross-project').pairs[0].widths;
  assert.deepEqual(widths.map(w=>w.sameLayout),[true,true]);
  assert.deepEqual(widths.map(w=>w.sameGroupLayout),[true,false]);
  assert.deepEqual(grid.checks[1].observed.groups,[{block:1,kind:'li',layout:['row','row']}]);
  assert.equal(comparePatterns(measured,{...measured,layout:['overlap','stack']}).sameLayout,null);
  assert.equal(comparePatterns(measured,{...measured,sequence:['title','list','action']}).sameLayout,null);
});
