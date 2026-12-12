import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, relative, isAbsolute } from 'node:path';
import { preparePilot } from './prepare-pilot.mjs';

test('Prepara casos paired aislados con RUN.md y rechaza repeticiones', t => {
  const parent = resolve(tmpdir());
  const root = mkdtempSync(join(parent, 'wdi pilot test '));
  t.after(() => {
    const rel = relative(parent, root);
    if (!rel || rel.startsWith('..') || isAbsolute(rel)) throw new Error('Ruta temporal fuera del destino esperado');
    rmSync(root, { recursive: true, force: true });
  });
  mkdirSync(join(root, 'evaluations/fixtures/menu'), { recursive: true });
  writeFileSync(join(root, 'evaluations/fixtures/menu/index.html'), '<html>fixture</html>');
  writeFileSync(join(root, 'evaluations/fixtures/brief.md'), 'brief');
  writeFileSync(join(root, 'evaluations/cases.json'), JSON.stringify({
    schemaVersion: 1, skill: 'web-design-intelligence',
    cases: [
      { id: 'paired-case', kind: 'paired', prompt: 'Haz la página.', files: ['fixtures/menu/index.html', 'fixtures/brief.md'], expected: ['ok'], assertions: ['Existe el HTML'] },
      { id: 'skip-me', kind: 'activation', shouldActivate: true, prompt: 'No.', files: [], expected: ['ok'] },
    ],
  }));

  const created = preparePilot(root, 'iteration-1');
  assert.equal(created.length, 1);
  assert.ok(existsSync(join(root, 'evaluations/results/iteration-1/paired-case/with-skill/inputs/index.html')), 'el menú queda como index.html en la raíz de inputs/');
  assert.ok(!existsSync(join(root, 'evaluations/results/iteration-1/paired-case/with-skill/inputs/menu/index.html')));
  assert.ok(existsSync(join(root, 'evaluations/results/iteration-1/paired-case/without-skill/inputs/brief.md')));
  const run = readFileSync(join(root, 'evaluations/results/iteration-1/paired-case/RUN.md'), 'utf8');
  assert.match(run, /Existe el HTML/);
  assert.match(run, /kind|with-skill/);
  assert.ok(!existsSync(join(root, 'evaluations/results/iteration-1/skip-me')), 'Los casos no paired no se preparan');

  assert.throws(() => preparePilot(root, 'iteration-1'), /ya existe/);
  assert.throws(() => preparePilot(root, '../fuera'), /inválido/);
});
