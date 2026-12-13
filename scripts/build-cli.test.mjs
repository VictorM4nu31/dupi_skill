import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { buildCli } from './build-cli.mjs';
import { preparePilot } from './prepare-pilot.mjs';

test('El evaluador aislado incluye el catálogo y resuelve report sin instalar Playwright', t => {
  const parent = mkdtempSync(join(tmpdir(),'wdi cli '));
  t.after(() => rmSync(parent,{recursive:true,force:true}));
  const root = buildCli(join(parent,'copia independiente'));
  const read = path => readFileSync(join(root,path),'utf8');
  const save = (path,data) => writeFileSync(join(root,path),JSON.stringify(data));
  const run = (...args) => execFileSync(process.execPath,['scripts/design.mjs',...args],{cwd:root,encoding:'utf8'});
  for (const line of read('SHA256SUMS').trimEnd().split('\n')) {
    const [hash,path] = line.split('  ');
    assert.equal(createHash('sha256').update(readFileSync(join(root,path))).digest('hex'),hash);
  }
  for (const path of ['scripts/node_modules','evaluations/results','.agents','investigacion','scripts/design.test.mjs']) {
    assert.equal(existsSync(join(root,path)),false);
  }
  assert.throws(() => buildCli(root),/ya existe/);
  assert.match(run('--help'),/compact/);
  const [folder] = preparePilot(root, 'piloto').map(path => relative(root,path));
  for (const condition of ['with-skill','without-skill']) {
    const dir = join(folder,condition);
    const manifest = join(dir,'run.json');
    save(manifest,{...JSON.parse(read(manifest)),model:'demo',client:'demo',tools:[],inventoryEvidence:'inventory.json'});
    save(join(dir,'inventory.json'),{skills:condition === 'with-skill' ? ['web-design-intelligence'] : []});
  }
  const report = JSON.parse(run('report',folder,'--compact','evidence.json'));
  assert.ok(report.findings.length > 0);
  assert.equal(JSON.parse(run('detail','evidence.json',report.findings[0].ref)).status,'pendiente');
});
