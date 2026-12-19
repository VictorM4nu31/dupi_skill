import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// Comprueba el contrato de salida del piloto sin abrir el documento en un navegador.
export function checkHtmlBudget(source, limit) {
  if (!Number.isSafeInteger(limit) || limit < 1) throw Error('El límite debe ser un entero positivo.');
  let characters = 0;
  for (const _ of source) characters++;
  const issues = [];
  if (characters > limit) issues.push('length');
  if (!/^\s*<!doctype\s+html\s*>/i.test(source)) issues.push('start');
  if (!/<\/html\s*>\s*$/i.test(source)) issues.push('end');
  return {limit, characters, remaining:limit-characters, issues, ok:!issues.length};
}

// Una sola devolución al modelo. Nunca corta ni normaliza el archivo recibido.
export function budgetFeedback(source,limit){
  const result=checkHtmlBudget(source,limit);
  if(result.ok)return null;
  const excess=Math.max(0,-result.remaining);
  const target=Math.floor(limit*0.85);
  return [
    'La respuesta completa mide '+result.characters+' caracteres. El límite es '+limit+'.',
    excess?'Excede el máximo por '+excess+'. Apunta a '+target+' caracteres y elimina al menos '+(result.characters-target)+' para dejar margen.':'',
    'Activa web-design-intelligence y revisa el borrador. Quita duplicados y decoración antes de reducir datos o legibilidad.',
    'Conserva las ilustraciones visibles, los datos y los enlaces. Devuelve sólo el HTML completo, desde <!doctype html> hasta </html>, sin Markdown.'
  ].filter(Boolean).join(' ');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [file, limit, ...rest] = process.argv.slice(2);
    if (!file || !/^[1-9]\d*$/.test(limit) || rest.length) {
      throw Error('Uso: node scripts/html-budget.mjs archivo.html 4400');
    }
    const result = checkHtmlBudget(readFileSync(file,'utf8'),Number(limit));
    console.log(JSON.stringify(result));
    if (!result.ok) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
