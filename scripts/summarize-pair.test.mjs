import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { summarizePair } from './summarize-pair.mjs';
import { menuStatus } from './derive-status.mjs';

test('Los seis recorridos históricos pasan y sus 36 mutaciones impiden aprobar', () => {
  const reports = JSON.parse(readFileSync(new URL('../evaluations/results/iteration-3/browser-recheck.json', import.meta.url)));
  const menus = reports.filter(r => r.caseId === 'bounded-menu-fix');
  assert.equal(menus.length, 6);
  for (const report of menus) {
    assert.equal(menuStatus(report), 'aprobado');
    const checks = report.checks;
    assert.equal(menuStatus({...report, checks: checks.slice(0,-1)}), 'pendiente');
    assert.equal(menuStatus({...report, browser: null}), 'pendiente');
    assert.throws(() => menuStatus({...report, checks: [...checks, checks[0]]}), /Secuencia/);
    const copy = structuredClone(report);
    copy.checks[0].method = 'simulado';
    assert.throws(() => menuStatus(copy), /método/);
    copy.checks[0].method = 'navegador';
    copy.checks[2].observed.visible = true;
    assert.throws(() => menuStatus(copy), /contradictoria/);
    copy.checks[2].status = 'fallido';
    assert.equal(menuStatus(copy), 'fallido');
  }
});

test('El resumen exige inventarios por condición y evidencia del método declarado', t => {
  const root = mkdtempSync(join(tmpdir(), 'wdi pair '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const folder = join(root, 'bounded-menu-fix');
  const save = (condition, name, data) => writeFileSync(join(folder, condition, name), JSON.stringify(data));
  const spec = JSON.parse(readFileSync(new URL('../evaluations/cases.json', import.meta.url))).cases.find(c => c.id === 'bounded-menu-fix');
  const run = {
    caseId: spec.id, prompt: spec.prompt, fixtures: spec.files, client: 'cliente de prueba',
    model: 'modelo de prueba', tools: ['navegador'], inventoryEvidence: 'inventory.json',
    assertions: spec.assertions.map((description,i) => ({id: spec.id + '-' + (i+1), description, status:'pendiente'}))
  };
  for (const condition of ['with-skill', 'without-skill']) {
    mkdirSync(join(folder, condition), { recursive: true });
    save(condition, 'run.json', { ...run, condition });
    save(condition, 'inventory.json', { skills: ['web-design-intelligence'] });
  }
  assert.throws(() => summarizePair(folder), /Aislamiento/);
  save('without-skill', 'inventory.json', { skills: [] });
  assert.equal(summarizePair(folder).counts['without-skill'].pendiente, 4);
  const check = run.assertions[0];
  Object.assign(check, { status: 'aprobado', method: 'DOM simulado', evidence: 'log.json' });
  save('with-skill', 'log.json', { observed: 'cerrado' });
  save('with-skill', 'run.json', { ...run, condition: 'with-skill' });
  assert.throws(() => summarizePair(folder), /requiere navegador/);
  check.method = 'navegador';
  save('with-skill', 'run.json', { ...run, condition: 'with-skill' });
  assert.throws(() => summarizePair(folder), /inválido/);
  const reports = JSON.parse(readFileSync(new URL('../evaluations/results/iteration-3/browser-recheck.json', import.meta.url)));
  const report = reports.find(r => r.caseId === spec.id);
  save('with-skill', 'log.json', report);
  assert.equal(summarizePair(folder).counts['with-skill'].aprobado, 1);
  report.checks[2].observed.visible = true;
  save('with-skill', 'log.json', report);
  assert.throws(() => summarizePair(folder), /contradictoria/);
  run.assertions.pop();
  for (const condition of ['with-skill','without-skill']) save(condition, 'run.json', {...run, condition});
  assert.throws(() => summarizePair(folder), /catálogo/);
});
