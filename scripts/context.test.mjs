import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { compact, detail } from './context.mjs';

const audit = {mode:'validate', widths:[320], status:'fallido', checks:[
  {id:'recursos', status:'aprobado', width:320},
  {id:'axe', status:'fallido', width:320, observed:{violations:[{id:'color-contrast'}]}},
  {id:'revisión-manual', status:'pendiente', width:320, observed:['label']}
]};

test('Las referencias conservan los índices originales incluso en intentos y comparaciones', () => {
  const repair = {mode:'repair', initial:audit, attempts:[{report:audit, regressions:[]}]};
  const summary = compact(repair,'a.json');
  for (const r of [summary.initial,summary.attempts[0].report]) {
    assert.deepEqual(r.counts,{aprobado:1,fallido:1,pendiente:1});
    assert.deepEqual(r.findings.map(f => detail(repair,f.ref)),audit.checks.slice(1));
    assert.deepEqual(r.findings[0].signal,['color-contrast']);
  }
  const comparison = {mode:'compare',reports:[audit],pairs:[{finding:'insuficiente'}]};
  const result = compact(comparison,'b.json');
  assert.equal(detail(comparison,result.pairs[0].ref),comparison.pairs[0]);
  assert.equal(detail(comparison,result.reports[0].findings[1].ref),audit.checks[2]);
  const report = {rows:[{status:'aprobado'},{status:'pendiente'}]};
  assert.equal(detail(report,compact(report,'c.json').findings[0].ref),report.rows[1]);
  assert.throws(() => detail(report,'/constructor'));
  assert.throws(() => detail(report,'/rows/8'));
});

const cli = (...args) => spawnSync(process.execPath, [
  fileURLToPath(new URL('./design.mjs',import.meta.url)), ...args
], {encoding:'utf8'});

test('CLI conserva el fallo, recupera evidencia y evita sobrescrituras', {
  skip:!process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER
}, t => {
  const dir = mkdtempSync(join(tmpdir(),'wdi compact '));
  t.after(() => rmSync(dir,{recursive:true,force:true}));
  const file = join(dir,'index.html');
  const evidence = join(dir,'datos.json');
  writeFileSync(file,'<!doctype html><main style="width:600px">Demo</main>');
  const args = ['responsive',file,'--widths','320,800'];
  const normal = cli(...args);
  const run = cli(...args,'--compact',evidence);
  assert.equal(run.status,1,run.stderr);
  assert.equal(normal.status,run.status);
  assert.deepEqual(JSON.parse(readFileSync(evidence)),JSON.parse(normal.stdout));
  const {findings} = JSON.parse(run.stdout);
  assert.equal(findings.length,1);
  assert.deepEqual(JSON.parse(cli('detail',evidence,findings[0].ref).stdout),JSON.parse(normal.stdout).checks[0]);
  assert.equal(cli(...args,'--compact',evidence).status,2);
  assert.deepEqual(JSON.parse(readFileSync(evidence)),JSON.parse(normal.stdout));
});
