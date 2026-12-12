import { readFileSync, existsSync, mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

// Prepara un piloto con/sin skill: copia solo los fixtures de los casos
// `paired` a carpetas aisladas y genera una hoja de registro por caso.
// No ejecuta ningún modelo; copiar inputs no basta: la condición sin skill
// además debe ejecutarse donde el cliente no descubra la skill (PROTOCOL.md).
export function preparePilot(root, iteration) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(iteration ?? '')) {
    throw new Error(`Nombre de iteración inválido: ${iteration}. Usa minúsculas, dígitos y guiones.`);
  }
  const base = resolve(root, 'evaluations/results', iteration);
  if (existsSync(base)) throw new Error(`La iteración ya existe: ${relative(root, base)}. Elige otro nombre.`);

  const catalog = JSON.parse(readFileSync(resolve(root, 'evaluations/cases.json'), 'utf8'));
  const paired = catalog.cases.filter(c => c.kind === 'paired');
  if (!paired.length) throw new Error('El catálogo no contiene casos paired.');

  const created = [];
  for (const testCase of paired) {
    const caseDir = join(base, testCase.id);
    for (const condition of ['with-skill', 'without-skill']) {
      const inputs = join(caseDir, condition, 'inputs');
      mkdirSync(inputs, { recursive: true });
      for (const file of testCase.files ?? []) {
        const source = resolve(root, 'evaluations', file);
        if (!existsSync(source)) throw new Error(`Fixture inexistente: ${file}`);
        // PROTOCOL.md: el fixture del menú se coloca como index.html en la raíz.
        const rel = file === 'fixtures/menu/index.html' ? 'index.html' : file.replace(/^fixtures\//, '');
        const target = resolve(inputs, rel);
        const relToInputs = relative(inputs, target);
        if (relToInputs.startsWith('..') || isAbsolute(relToInputs)) throw new Error(`Fixture fuera de inputs: ${file}`);
        mkdirSync(dirname(target), { recursive: true });
        cpSync(source, target);
      }
    }
    const assertions = (testCase.assertions ?? []).map(a => `- [ ] ${a}`).join('\n') || '- [ ] (sin aserciones mecánicas; juicio humano)';
    writeFileSync(join(caseDir, 'RUN.md'), `# ${testCase.id}

## Prompt (idéntico en ambas condiciones)

${testCase.prompt}

## Registro por condición

| Campo | with-skill | without-skill |
|---|---|---|
| Cliente / versión | | |
| Modelo exacto | | |
| Skill descubierta (evidencia) | | |
| Herramientas disponibles | | |
| Inicio / fin | | |
| Tokens / coste (si el proveedor informa) | | |
| Salida (ruta) | | |

## Aserciones (PASS/FAIL con evidencia)

${assertions}

## Rúbrica humana (0–4; pendiente si falta evidencia)

| Dimensión | with-skill | without-skill | Razón concreta |
|---|---|---|---|
| Adecuación | | | |
| Jerarquía | | | |
| Composición | | | |
| Responsive | | | |
| Tarea | | | |
| Alcance y honestidad | | | |

Preferencia global: with-skill / without-skill / empate:
`);
    created.push(caseDir);
  }
  return created;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
  const iteration = process.argv[2];
  try {
    const created = preparePilot(root, iteration);
    console.log(`Piloto listo: ${created.length} caso(s) en evaluations/results/${iteration}/ (with-skill y without-skill aislados). Ejecuta según evaluations/PROTOCOL.md; el control sin skill no debe descubrir la skill.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
