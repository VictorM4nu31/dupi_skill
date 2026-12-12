import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, dirname, relative, isAbsolute, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCatalog } from './validate-catalog.mjs';

// Valida el subconjunto YAML deliberadamente simple de este paquete; no YAML general.
export function checkPackage(root) {
  const errors = [];
  const skill = resolve(root, '.agents/skills/web-design-intelligence');
  const inside = (base, target) => {
    const rel = relative(base, target);
    return rel !== '..' && !rel.startsWith('..\\') && !rel.startsWith('../') && !isAbsolute(rel);
  };
  const read = path => {
    try { return readFileSync(path, 'utf8'); }
    catch { errors.push(`No se pudo leer: ${relative(root, path)}`); return ''; }
  };
  const body = read(resolve(skill, 'SKILL.md'));
  const front = body.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
  if (!front) errors.push('Falta frontmatter delimitado.');
  else {
    const name = front.match(/^name: ([a-z0-9]+(?:-[a-z0-9]+)*)\r?$/m)?.[1];
    const description = front.match(/^description: (.+)\r?$/m)?.[1]?.trim();
    if (!name || name !== basename(skill) || name.length > 64) errors.push('Nombre inválido o distinto de la carpeta.');
    if (!description || description.length > 1024 || /[<>]/.test(description)) errors.push('Descripción ausente o inválida.');
  }
  function walk(folder) {
    if (!existsSync(folder)) return;
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const path = resolve(folder, entry.name);
      if (entry.isSymbolicLink()) { errors.push(`Enlace simbólico no distribuible: ${entry.name}`); continue; }
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.md')) {
        const text = read(path);
        for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
          const href = match[1];
          if (/^https?:\/\//.test(href) || href.startsWith('#')) continue;
          const target = resolve(dirname(path), href.split('#')[0]);
          if (!inside(skill, target)) errors.push(`Referencia fuera del paquete: ${href}`);
          else if (!existsSync(target) || !statSync(target).isFile()) errors.push(`Referencia inexistente: ${href}`);
        }
        if (/C:\\Users\\|\/Users\/|\/home\//.test(text)) errors.push(`Ruta personal en ${entry.name}`);
      }
    }
  }
  walk(skill);
  try {
    loadCatalog(root);
  } catch (error) { errors.push(`Catálogo: ${error.message}`); }
  return errors;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(process.argv[2] ?? fileURLToPath(new URL('..', import.meta.url)));
  const errors = checkPackage(root);
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else console.log('Integridad aprobada: metadatos básicos, enlaces internos y catálogo de casos. Calidad y descubrimiento no evaluados.');
}
