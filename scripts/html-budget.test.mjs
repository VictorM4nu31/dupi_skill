import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {checkHtmlBudget,budgetFeedback} from './html-budget.mjs';

test('La devolución de longitud incluye el exceso real y conserva margen al revisar',()=>{
  const html='<!doctype html><html>🌕</html>';
  assert.equal(budgetFeedback(html,[...html].length),null);
  const feedback=budgetFeedback(html+' '.repeat(5060-[...html].length),4400);
  assert.match(feedback,/5060 caracteres/);
  assert.match(feedback,/por 660/);
  assert.match(feedback,/3740 caracteres/);
  assert.match(feedback,/1320/);
  assert.doesNotMatch(budgetFeedback('~~~'+html+'~~~',4400),/Excede/);
});

test('Cuenta puntos de código, conserva espacios y permite el límite exacto', () => {
  const html = '<!DOCTYPE html><html>🌕</html>\r\n';
  const size = [...html].length;
  assert.equal(checkHtmlBudget(html,size).remaining,0);
  assert.ok(checkHtmlBudget(html,size).ok);
  assert.deepEqual(checkHtmlBudget(html,size-1).issues,['length']);
  assert.throws(()=>checkHtmlBudget(html,0));
});

test('La respuesta completa debe empezar y terminar en HTML', () => {
  const html = '<!doctype html><html></html>';
  assert.deepEqual(checkHtmlBudget('~~~html\n'+html+'\n~~~',100).issues,['start','end']);
  assert.deepEqual(checkHtmlBudget(html+' Explicación',100).issues,['end']);
  assert.deepEqual(checkHtmlBudget('Aquí va '+html,100).issues,['start']);
});

test('Órbita original excede el presupuesto y la respuesta incluye delimitadores', () => {
  const path = name=>fileURLToPath(new URL(name,import.meta.url));
  const run = (name,max)=>spawnSync(process.execPath,[path('./html-budget.mjs'),
    path('../evaluations/results/mimo-110/orbita/1.1.0/with-skill/'+name),max],{encoding:'utf8'});
  const html = run('index.html','4400');
  assert.equal(html.status,1);
  assert.deepEqual(JSON.parse(html.stdout).issues,['length']);
  assert.deepEqual(JSON.parse(run('response.md','4400').stdout).issues,['length','start','end']);
  assert.equal(run('index.html','abc').status,2);
  assert.equal(run('index.html','10000').status,0);
});
