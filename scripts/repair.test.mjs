import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { repair } from './repair.mjs';
import { audit } from './design.mjs';

function setup(t) {
  const root = mkdtempSync(join(tmpdir(), 'wdi repair '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = join(root,'index.html');
  const output = join(root,'fixed.html');
  writeFileSync(file, '<html><head></head><body></body></html>');
  return { root, file, output };
}

function sample(content, id = 'item') {
  const status = content > 320 ? 'fallido' : 'aprobado';
  return {status, checks: [
    { id:'reflow', width:320, status, observed:{ content, offenders:[{id, tag:'div', unique:true, width:content}] } },
    { id:'axe', width:320, status:'aprobado' }
  ]};
}

test('Detiene cambios sin progreso, regresiones, diagnósticos pendientes y reglas inseguras', async t => {
  const {root,file,output} = setup(t);
  const pending = sample(320);
  pending.status = 'pendiente';
  pending.checks.push({id:'revisión-manual',status:'pendiente'});
  for (const [reason, reports] of [
    ['sin-defectos', [sample(320)]],
    ['sin-progreso', [sample(500),sample(500)]],
    ['regresión', [sample(500),sample(600)]],
    ['validación-incompleta', [sample(500), pending]],
    ['sin-regla-segura', [sample(500, 'x</style>')]],
    ['límite-de-intentos', [sample(500),sample(450,'second'),sample(420,'third')]]
  ]) {
    const result = await repair(file,output,() => reports.shift());
    assert.equal(result.reason, reason);
    assert.equal(result.output,null);
    assert.deepEqual(readdirSync(root), ['index.html']);
  }
  await assert.rejects(repair(file,file,() => sample(320)), /ya existe/);
});

test('Conserva cambios concurrentes y limpia copias al fallar una medición', async t => {
  const {root,file,output} = setup(t);
  const result = await repair(file,output,path => {
    if (path === file) return sample(500);
    writeFileSync(file,'editado');
    return sample(320);
  });
  assert.equal(result.reason,'archivo-modificado');
  assert.equal(readFileSync(file,'utf8'),'editado');
  writeFileSync(file,'<head></head>');
  await assert.rejects(repair(file,output,path => {
    if (path === file) return sample(500);
    throw new Error('interrumpida');
  }), /interrumpida/);
  assert.deepEqual(readdirSync(root), ['index.html']);
});

test('Chrome verifica la copia de dos defectos y preserva el original', {
  skip: !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
}, async t => {
  const { file,output } = setup(t);
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Ejemplo</title>
    <style>#panel{width:900px} body{font:18px sans-serif}</style></head>
    <body><main id="panel"><h1>Catálogo</h1><p id="codigo">${'a'.repeat(70)}</p></main></body></html>`;
  writeFileSync(file,html);
  const {chromium} = await import('playwright');
  const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
  t.after(() => browser.close());
  const measure = path => audit(browser,'validate',path,{widths:'320,390,1440'});
  const result = await repair(file,output,measure);
  assert.equal(result.reason,'copia-verificada',JSON.stringify(result.feedback));
  assert.equal(result.attempts.length,2);
  assert.equal(readFileSync(file,'utf8'),html);
  assert.equal((await measure(output)).status,'aprobado');
});
