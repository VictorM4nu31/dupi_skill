import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { audit } from './design.mjs';
import { suggestForeground, sharedColors } from './visual.mjs';

test('El color común conserva los pares ya aprobados o descarta la propuesta', () => {
  const failed = {distinct:2, pairs:[
    {foreground:'#c75b39',background:'#f7f3ea',expected:'4.5:1'},
    {foreground:'#ffffff',background:'#c75b39',expected:'4.5:1'}
  ]};
  const passed = {distinct:0,pairs:[]};
  assert.equal(sharedColors({failed,passed})[0].change.color,'#b35233');
  const conflict = {foreground:'#c75b39',background:'#000000',expected:'4.5:1'};
  assert.deepEqual(sharedColors({failed,passed:{distinct:1,pairs:[conflict]}}),[]);
});

test('Un par repetido propone el texto común y protege sus otros fondos', () => {
  const pair = {foreground:'#7a746a',background:'#f2efe8',expected:'4.5:1',count:18};
  const failed = {distinct:1,pairs:[pair]};
  const passed = {distinct:0,pairs:[]};
  const suggestions = sharedColors({failed,passed});
  assert.equal(suggestions.length,1);
  const [s] = suggestions;
  assert.equal(s.original,pair.foreground);
  assert.equal(s.affectedNodes,18);
  assert.equal(s.affectedPairs,1);
  assert.ok(s.change.minimumRatio >= 4.5);
  assert.deepEqual(sharedColors({failed,passed:{distinct:1,pairs:[{...pair,background:'#000000'}]}}),[]);
  assert.deepEqual(sharedColors({failed:{distinct:1,pairs:[{...pair,count:1}]},passed}),[]);
});

test('Contraste propone texto en ambos sentidos y descarta fondos desconocidos', () => {
  const pair = {foreground:'#777777',background:'#ffffff',expected:'4.5:1'};
  assert.equal(suggestForeground(pair).foreground,'#767676');
  assert.equal(suggestForeground({...pair,foreground:'#444444',background:'#000000'}).toward,'white');
  assert.equal(suggestForeground({...pair,background:null}),null);
});

test('Visual separa geometría, jerarquía y contraste en dos tamaños', {
  skip: !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
}, async t => {
  const { chromium } = await import('playwright');
  const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
  t.after(() => browser.close());
  const dir = mkdtempSync(join(tmpdir(),'wdi visual '));
  t.after(() => rmSync(dir,{recursive:true,force:true}));
  const file = join(dir,'index.html');
  const run = html => {
    writeFileSync(file,html);
    return audit(browser,'visual',file,{widths:'320,1440'});
  };
  const html = `<!doctype html><html lang="es"><head><title>Prueba</title><style>
    body {margin:0;background:white;color:black}
    main {display:grid;gap:24px}
    h1,p {margin:0;font:16px Arial}
    #corto {width:50px;overflow:hidden;white-space:nowrap}
    @media(min-width:800px) {h1{font-size:32px}main{grid-template-columns:1fr 1fr}}
    </style></head><body><main><h1>Encabezado</h1><p id="corto">Contenido de prueba</p>
    <p hidden style="color:red;font-size:90px">Oculto</p></main></body></html>`;
  const report = await run(html);
  assert.equal(report.status,'aprobado',JSON.stringify(report.checks));
  const [mobile, desktop] = report.checks.filter(c => c.id === 'composición').map(c => c.observed);
  assert.equal(mobile.composition.verticalGaps.top[0].value,24);
  assert.equal(mobile.reducedMotion,true);
  assert.equal(desktop.composition.verticalGaps.distinct,0);
  assert.equal(desktop.composition.leftEdges.distinct,2);
  assert.equal(mobile.typography.elements,2);
  assert.equal(mobile.typography.h1ToParagraph,1);
  assert.equal(desktop.typography.h1ToParagraph,2);
  assert.equal(mobile.typography.clipped[0].id,'corto');
  assert.equal(mobile.typography.lines[1].measurement.count,1);
  const verse=await run('<!doctype html><style>p{font:20px monospace;width:9ch}@media(min-width:800px){p{width:30ch}}</style><p>El <b>patio</b> guarda<br>lluvia</p>');
  const counts=verse.checks.filter(c=>c.id==='composición').map(c=>c.observed.typography.lines[0].measurement);
  assert.deepEqual(counts.map(m=>m.count),[3,2]);
  assert.ok(counts[1].longestPx>counts[0].longestPx);
  assert.equal(counts[0].lastPx,counts[1].lastPx);
  assert.equal(mobile.colors.distinct,1);
  assert.ok(mobile.observations.includes('h1-sin-mayor-escala'));
  assert.ok(!desktop.observations.includes('h1-sin-mayor-escala'));
  assert.equal(report.checks[1].observed.passed.pairs[0].ratio,21);
  const bad = await run(html.replace('color:black','color:#aaa'));
  assert.equal(bad.status,'fallido');
  assert.ok(bad.checks[1].observed.failed.pairs.some(p => p.ratio < 3));
  const color = bad.checks[1].observed.failed.pairs[0].suggestion.foreground;
  assert.equal((await run(html.replace('color:black','color:' + color))).status,'aprobado');
  const blank = await run('<!doctype html><html><body></body></html>');
  assert.equal(blank.status,'pendiente');
});
