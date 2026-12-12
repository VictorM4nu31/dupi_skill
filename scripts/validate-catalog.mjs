import { readFileSync, realpathSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';

const reserved = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i;
export function validId(value) {
  return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && !reserved.test(value);
}

export function inputName(file) {
  return file === 'fixtures/menu/index.html' ? 'index.html' : file.slice('fixtures/'.length);
}

const text = value => typeof value === 'string' && value.trim().length > 0;
const textList = value => Array.isArray(value) && value.length > 0 && value.every(text);

export function loadCatalog(root) {
  const base = join(realpathSync(root), 'evaluations');
  if (realpathSync(base) !== base) throw new Error('Directorio de evaluación redirigido.');
  const catalog = JSON.parse(readFileSync(join(base, 'cases.json'), 'utf8'));
  if (catalog?.schemaVersion !== 1 || catalog.skill !== 'web-design-intelligence' ||
      !Array.isArray(catalog.cases) || !catalog.cases.length) {
    throw new Error('Contrato del catálogo inválido');
  }
  const errors = [];
  const ids = new Set();
  for (const c of catalog.cases) {
    if (!c || !validId(c.id) || ids.has(c.id)) {
      errors.push('ID inválido o duplicado: ' + c?.id);
      continue;
    }
    ids.add(c.id);
    if (!['paired', 'activation', 'capability'].includes(c.kind) || !text(c.prompt) ||
        !textList(c.expected) || !Array.isArray(c.files)) {
      errors.push('Caso incompleto: ' + c.id);
      continue;
    }
    if (c.kind === 'paired' && !textList(c.assertions)) errors.push('Aserciones inválidas: ' + c.id);
    if (c.kind === 'activation' && typeof c.shouldActivate !== 'boolean') errors.push('Activación no definida: ' + c.id);
    const destinations = new Set();
    for (const file of c.files) {
      const parts = typeof file === 'string' ? file.split('/') : [];
      if (parts.length < 2 || parts.shift() !== 'fixtures' ||
          parts.some(p => !/^[\w-][\w. -]*$/.test(p) || /[. ]$/.test(p) || reserved.test(p))) {
        errors.push('Ruta de fixture inválida: ' + file);
        continue;
      }
      const path = resolve(base, file);
      try {
        if (realpathSync(path) !== path || !statSync(path).isFile()) throw new Error();
      } catch {
        errors.push('Fixture inaccesible: ' + file);
      }
      const name = inputName(file).toLowerCase();
      if (destinations.has(name)) errors.push('Destino de fixture duplicado: ' + name);
      destinations.add(name);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return catalog;
}
