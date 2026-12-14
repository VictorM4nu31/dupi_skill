import { readFileSync, realpathSync } from 'node:fs';
import { basename, sep, join, relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCatalog } from './validate-catalog.mjs';
import { menuStatus } from './derive-status.mjs';

const statuses = ['aprobado', 'fallido', 'pendiente', 'no aplicable'];

function localEvidence(dir, file) {
  if (typeof file !== 'string' || !file.trim() || isAbsolute(file)) throw new Error('Falta evidencia local');
  const target = realpathSync(resolve(dir, file));
  const rel = relative(realpathSync(dir), target);
  if (!rel || rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) throw new Error('Evidencia fuera de la ejecución');
  return readFileSync(target);
}

export function summarizePair(caseDir, root = fileURLToPath(new URL('..', import.meta.url))) {
  const {caseId,counts,rows} = validateRuns(caseDir, root, ['with-skill','without-skill']);
  return {caseId,counts,rows};
}

export function validateRuns(caseDir, root, conditions) {
  const spec = loadCatalog(root).cases.find(c => c.id === basename(caseDir) && c.kind === 'paired');
  if (!spec) throw new Error('Caso ausente del catálogo');
  const rows = [];
  const runs = [];
  for (const condition of conditions) {
    const dir = join(caseDir, condition);
    const run = JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8'));
    if (run.condition !== condition || run.caseId !== basename(caseDir)) throw new Error('Identidad de ejecución incoherente');
    const inventory = JSON.parse(localEvidence(dir, run.inventoryEvidence));
    if (!Array.isArray(inventory.skills) || !inventory.skills.every(s => typeof s === 'string')) throw new Error('Inventario inválido');
    if (inventory.skills.includes('web-design-intelligence') !== (condition !== 'without-skill')) throw new Error('Aislamiento inválido: ' + condition);
    if (conditions.includes('core-only') && inventory.variant !== condition) throw new Error('Variante de inventario incorrecta');
    if (!run.client || !run.model || !Array.isArray(run.tools) || !run.prompt || !Array.isArray(run.fixtures)) throw new Error('Configuración de ejecución incompleta');
    if (run.prompt !== spec.prompt || JSON.stringify(run.fixtures) !== JSON.stringify(spec.files) ||
        !Array.isArray(run.assertions) || run.assertions.length !== spec.assertions.length ||
        run.assertions.some((a, i) => a?.id !== spec.id + '-' + (i + 1) || a.description !== spec.assertions[i])) {
      throw new Error('El manifiesto difiere del catálogo: ' + condition);
    }
    const ids = new Set();
    for (const a of run.assertions) {
      if (!a.id || ids.has(a.id) || !a.description || !statuses.includes(a.status)) throw new Error('Aserción inválida');
      ids.add(a.id);
      if (a.status !== 'pendiente') {
        const evidence = localEvidence(dir, a.evidence);
        if (!a.method || !evidence.length) throw new Error('Resultado sin método o evidencia: ' + a.id);
        if (['bounded-menu-fix-1', 'bounded-menu-fix-2'].includes(a.id)) {
          if (a.method !== 'navegador') throw new Error('La interacción del menú requiere navegador');
          if (menuStatus(JSON.parse(evidence)) !== a.status) throw new Error('Veredicto incompatible con el recorrido del menú');
        }
      }
      rows.push({ ...a, condition });
    }
    runs.push(run);
  }
  const comparable = r => JSON.stringify([r.client, r.model, [...r.tools].sort(), r.prompt, r.fixtures, r.assertions.map(a => [a.id, a.description])]);
  if (runs.some(r => comparable(runs[0]) !== comparable(r))) throw new Error('Las condiciones del par difieren');
  const counts = {};
  for (const condition of conditions) {
    counts[condition] = Object.fromEntries(statuses.map(s => [s, rows.filter(r => r.condition === condition && r.status === s).length]));
  }
  return { caseId: runs[0].caseId, counts, rows, runs };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (!process.argv[2]) throw new Error('Uso: node scripts/summarize-pair.mjs <carpeta del caso>');
    console.log(JSON.stringify(summarizePair(resolve(process.argv[2])), null, 2));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
