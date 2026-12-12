import { test } from 'node:test';
import fs from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { syncBuiltinESMExports } from 'node:module';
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

test('Rechaza catálogos inválidos antes de crear resultados y permite reintentar', t => {
  const root = mkdtempSync(join(tmpdir(), 'wdi contract '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const catalogPath = join(root, 'evaluations/cases.json');
  mkdirSync(join(root, 'evaluations/fixtures'), { recursive: true });
  writeFileSync(join(root, 'evaluations/fixtures/a.md'), 'entrada');
  const good = { id: 'primero', kind: 'paired', files: ['fixtures/a.md'], prompt: 'Diseña', expected: ['Página'], assertions: ['Contacto visible'] };
  const save = cases => writeFileSync(catalogPath, JSON.stringify({ schemaVersion: 1, skill: 'web-design-intelligence', cases }));
  for (const invalid of [
    { id: 42 }, { id: 'no válido' }, { id: 'con' }, { assertions: undefined }, { assertions: 'texto' },
    { assertions: [] }, { files: ['fixtures/falta.md'] }, { files: ['fixtures/a.md', 'fixtures/a.md'] }
  ]) {
    save([good, { ...good, id: 'segundo', ...invalid }]);
    assert.throws(() => preparePilot(root, 'nuevo'));
    assert.equal(existsSync(join(root, 'evaluations/results')), false);
  }
  save([good]);
  const [dir] = preparePilot(root, 'nuevo');
  for (const condition of ['with-skill', 'without-skill']) {
    const manifest = JSON.parse(readFileSync(join(dir, condition, 'run.json')));
    assert.equal(manifest.condition, condition);
    assert.equal(manifest.assertions[0].status, 'pendiente');
    assert.equal(manifest.inventoryEvidence, null);
  }
});

test('Un fallo durante la copia permite repetir la misma iteración', t => {
  const root = mkdtempSync(join(tmpdir(), 'wdi retry '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'evaluations/fixtures'), { recursive: true });
  writeFileSync(join(root, 'evaluations/fixtures/brief.md'), 'entrada');
  const c = { id: 'pagina', kind: 'paired', prompt: 'Página', files: ['fixtures/brief.md'], expected: ['ok'], assertions: ['contacto'] };
  writeFileSync(join(root, 'evaluations/cases.json'), JSON.stringify({ schemaVersion: 1, skill: 'web-design-intelligence', cases: [c] }));
  const copy = t.mock.method(fs, 'copyFileSync', () => { throw new Error('Copia interrumpida'); });
  syncBuiltinESMExports();
  try {
    assert.throws(() => preparePilot(root, 'intento'), /Copia interrumpida/);
    assert.deepEqual(fs.readdirSync(join(root, 'evaluations/results')), []);
  } finally {
    copy.mock.restore();
    syncBuiltinESMExports();
  }
  assert.equal(preparePilot(root, 'intento').length, 1);
});

test('Dos preparaciones simultáneas conservan una única iteración completa', async t => {
  const root = mkdtempSync(join(tmpdir(), 'wdi concurrent '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = fileURLToPath(new URL('../evaluations/', import.meta.url));
  mkdirSync(join(root, 'evaluations'));
  fs.cpSync(join(source, 'fixtures'), join(root, 'evaluations/fixtures'), { recursive: true });
  fs.copyFileSync(join(source, 'cases.json'), join(root, 'evaluations/cases.json'));
  const moduleUrl = new URL('./prepare-pilot.mjs', import.meta.url).href;
  const script = 'import { preparePilot } from ' + JSON.stringify(moduleUrl) + '; preparePilot(process.argv[1], "misma");';
  const start = () => promisify(execFile)(process.execPath, ['--input-type=module', '-e', script, root]);
  const attempts = await Promise.allSettled([start(), start()]);
  assert.equal(attempts.filter(a => a.status === 'fulfilled').length, 1);
  assert.deepEqual(fs.readdirSync(join(root, 'evaluations/results')), ['misma']);
  const copied = join(root, 'evaluations/results/misma/existing-page/without-skill/inputs/existing-page/DESIGN.md');
  assert.equal(readFileSync(copied, 'utf8'), readFileSync(join(source, 'fixtures/existing-page/DESIGN.md'), 'utf8'));
});
