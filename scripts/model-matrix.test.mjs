import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { preparePilot } from './prepare-pilot.mjs';
import { matrix,pairedResults } from './model-matrix.mjs';

test('Los pares respetan el caso, el perfil y la incertidumbre de cada medición',()=>{
  const rows=['with-skill','core-only','without-skill'].map((condition,i)=>({
    iteration:1,caseId:'x',client:'cli',model:'m',condition,
    status:i===1?'fallido':'aprobado',ms:10+i,tokens:i===2?null:i,costUSD:0
  }));
  const pairs=pairedResults([...rows].reverse());
  assert.deepEqual(pairs.map(p=>p.outcome),['mejora','empate','retroceso']);
  assert.equal(pairs[0].deltaTokens,-1);
  assert.equal(pairs[1].deltaTokens,null);
  assert.equal(pairs[1].deltaMs,-2);
  assert.equal(pairs[1].deltaCostUSD,0);
  assert.throws(()=>pairedResults([...rows,rows[0]]),/repetida/);
  for(const patch of [{iteration:2},{caseId:'y'},{model:'z'},{client:'otro'}]){
    assert.throws(()=>pairedResults([{...rows[0],...patch},...rows.slice(1)]),/Faltan/);
  }
  for(const patch of [{timeout:true},{status:'pendiente'}]){
    const pair=pairedResults([{...rows[0],...patch},...rows.slice(1)])[0];
    assert.equal(pair.outcome,'pendiente');
    assert.equal(pair.deltaMs,null);
  }
});

test('Matriz separa perfiles, conserva datos ausentes y rechaza controles contaminados', t => {
  const root = mkdtempSync(join(tmpdir(),'wdi matrix '));
  t.after(() => rmSync(root,{recursive:true,force:true}));
  const source = fileURLToPath(new URL('../evaluations/',import.meta.url));
  for (const name of ['cases.json','fixtures']) cpSync(join(source,name),join(root,'evaluations',name),{recursive:true});
  const read = file => JSON.parse(readFileSync(file));
  const save = (file,data) => writeFileSync(file,JSON.stringify(data));
  const paths = [];
  for (const model of ['demo-a','demo-b']) {
    const folders = preparePilot(root,model,true);
    paths.push(join(root,'evaluations/results',model));
    for (const dir of folders) {
      for (const variant of ['core-only','with-skill','without-skill']) {
        const folder = join(dir,variant);
        const file = join(folder,'run.json');
        const control = variant === 'without-skill';
        save(join(folder,'inventory.json'),{variant,skills:control ? [] : ['web-design-intelligence']});
        const run = read(file);
        if (run.caseId === 'existing-page') {
          for (const a of run.assertions) Object.assign(a,{status:'aprobado',method:'manual',evidence:'review.json'});
          save(join(folder,'review.json'),{demo:true});
        }
        save(file,{...run,model,client:'demo',tools:[],skillVersion:control ? null : '0.8.0',
          inventoryEvidence:'inventory.json',startedAt:'2026-12-12T10:00:00Z',finishedAt:'2026-12-12T10:00:02Z',
          cost:0,retries:0,referencesRead:[],tokens:control ? null : 100});
      }
    }
  }
  const {profiles,rows} = matrix(paths,root);
  assert.equal(rows.length,24);
  assert.equal(profiles.length,6);
  for (const p of profiles) {
    assert.equal(p.tokens,p.condition === 'without-skill' ? null : 400);
    assert.equal(p.costUSD,0);
    assert.equal(p.ms,8000);
    assert.deepEqual(p.tasks,{aprobado:1,pendiente:3,fallido:0});
  }
  assert.throws(() => matrix([paths[0],paths[0]],root),/distintas/);
  const timed = join(paths[0],'existing-page/with-skill/run.json');
  save(timed,{...read(timed),timeout:true});
  const row = matrix(paths,root).rows.find(r => r.timeout);
  assert.equal(row.status,'pendiente');
  assert.equal(row.counts.aprobado,4);
  const core = join(paths[0],'service-landing/core-only/run.json');
  const original = read(core);
  for (const patch of [{tokens:-1},{model:'otro'},{referencesRead:['validation.md']},{finishedAt:'ayer'}]) {
    save(core,{...original,...patch});
    assert.throws(() => matrix(paths,root));
  }
  save(core,original);
  const inventory = join(paths[0],'service-landing/without-skill/inventory.json');
  save(inventory,{variant:'without-skill',skills:['web-design-intelligence']});
  assert.throws(() => matrix(paths,root),/Aislamiento/);
});
