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
