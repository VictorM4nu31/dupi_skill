import { existsSync, mkdirSync, mkdtempSync, realpathSync, renameSync, rmSync, copyFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { loadCatalog, validId, inputName } from './validate-catalog.mjs';
import { fileURLToPath } from 'node:url';

// Prepara un piloto con/sin skill: copia solo los fixtures de los casos
// `paired` a carpetas aisladas y genera una hoja de registro por caso.
// No ejecuta ningún modelo; copiar inputs no basta: la condición sin skill
// además debe ejecutarse donde el cliente no descubra la skill (PROTOCOL.md).
export function preparePilot(root, iteration, includeCore = false) {
  if (!validId(iteration)) throw new Error('Nombre de iteración inválido: ' + iteration);
  const paired = loadCatalog(root).cases.filter(c => c.kind === 'paired');
  if (!paired.length) throw new Error('El catálogo no contiene casos paired.');
  const results = join(realpathSync(root), 'evaluations', 'results');
  mkdirSync(results, { recursive: true });
  if (realpathSync(results) !== results) throw new Error('Directorio de resultados redirigido.');
  const final = join(results, iteration);
  if (existsSync(final)) throw new Error('La iteración ya existe: ' + iteration);
  const staging = mkdtempSync(join(results, '.preparando-'));
  try {
    writeCases(root, staging, paired, includeCore);
    renameSync(staging, final);
  } finally {
    // Sólo la carpeta privada creada por mkdtempSync; el destino publicado se conserva.
    if (dirname(staging) === results) rmSync(staging, { recursive: true, force: true });
  }
  return paired.map(c => join(final, c.id));
}

function writeCases(root, base, paired, includeCore) {
  const conditions = ['with-skill', 'without-skill'];
  if (includeCore) conditions.push('core-only');
  for (const testCase of paired) {
    const caseDir = join(base, testCase.id);
    for (const condition of conditions) {
      const inputs = join(caseDir, condition, 'inputs');
      mkdirSync(inputs, { recursive: true });
      for (const file of testCase.files) {
        const target = join(inputs, inputName(file));
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(join(root, 'evaluations', file), target);
      }
      const manifest = {
        caseId: testCase.id, condition, prompt: testCase.prompt, fixtures: testCase.files,
        client: null, model: null, skillVersion: null, inventoryEvidence: null,
        tools: null, referencesRead: null, startedAt: null, finishedAt: null,
        tokens: null, cost: null, retries: null, output: null,
        assertions: testCase.assertions.map((description, i) => ({
          id: testCase.id + '-' + (i + 1), description, status: 'pendiente', method: null, evidence: null
        }))
      };
      writeFileSync(join(caseDir, condition, 'run.json'), JSON.stringify(manifest, null, 2) + '\n');
    }
    const assertions = testCase.assertions.map(a => '- [ ] ' + a).join('\n');
    const dimensions = ['Adecuación','Jerarquía','Composición','Responsive','Tarea','Alcance y honestidad'];
    const rubric = dimensions.map(d => '| ' + d + ' |' + ' |'.repeat(conditions.length + 1)).join('\n');
    writeFileSync(join(caseDir, 'RUN.md'), `# ${testCase.id}

## Prompt (idéntico en ambas condiciones)

${testCase.prompt}

## Registro por condición

Completa run.json en ${conditions.join(', ')} con los inventarios, herramientas, salidas y evidencia por aserción. Registra aquí la revisión ciega posterior.

## Aserciones (PASS/FAIL con evidencia)

${assertions}

## Rúbrica humana (0–4; pendiente si falta evidencia)

| Dimensión | ${conditions.join(' | ')} | Razón concreta |
|${'---|'.repeat(conditions.length + 2)}
${rubric}

Preferencia global: ${conditions.join(' / ')} / empate:
`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
  const iteration = process.argv[2];
  try {
    if (process.argv.length > 4 || (process.argv[3] && process.argv[3] !== '--core')) {
      throw new Error('Uso: node scripts/prepare-pilot.mjs iteración [--core]');
    }
    const created = preparePilot(root, iteration, process.argv[3] === '--core');
    console.log(`Piloto listo: ${created.length} caso(s) en evaluations/results/${iteration}/. Comprueba el aislamiento de los clientes según evaluations/PROTOCOL.md.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
