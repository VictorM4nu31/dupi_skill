import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, rmSync, appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkPackage } from './check-package.mjs';

const source = fileURLToPath(new URL('..', import.meta.url));

test('El paquete funciona aislado, incluso bajo una ruta con espacios', t => {
  const parent = resolve(tmpdir());
  const root = mkdtempSync(join(parent, 'wdi package test '));
  t.after(() => {
    const rel = relative(parent, root);
    if (!rel || rel.startsWith('..') || isAbsolute(rel)) throw new Error('Ruta temporal fuera del destino esperado');
    rmSync(root, { recursive: true, force: true });
  });
  cpSync(join(source, '.agents'), join(root, '.agents'), { recursive: true });
  cpSync(join(source, 'evaluations/fixtures'), join(root, 'evaluations/fixtures'), { recursive: true });
  cpSync(join(source, 'evaluations/cases.json'), join(root, 'evaluations/cases.json'));
  assert.deepEqual(checkPackage(root), []);

  const entry = join(root, '.agents/skills/web-design-intelligence/SKILL.md');
  appendFileSync(entry, '\n[recurso perdido](references/missing.md)\n');
  assert.ok(checkPackage(root).some(x => x.includes('Referencia inexistente')));
  appendFileSync(entry, '\n[recurso externo](../../outside.md)\n');
  assert.ok(checkPackage(root).some(x => x.includes('fuera del paquete')));

  const catalogPath = join(root, 'evaluations/cases.json');
  const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
  catalog.cases[0].files = ['fixtures/missing.md'];
  catalog.cases.push(catalog.cases[0]);
  writeFileSync(catalogPath, JSON.stringify(catalog));
  const errors = checkPackage(root);
  assert.ok(errors.some(x => x.includes('Fixture inaccesible')));
  assert.ok(errors.some(x => x.includes('duplicado')));
});
