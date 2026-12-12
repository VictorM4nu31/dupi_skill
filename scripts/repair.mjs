import { randomUUID, createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { constants, copyFileSync, existsSync, readFileSync, realpathSync, unlinkSync, writeFileSync } from 'node:fs';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const advice = {
  reflow: 'Revisa el ancho, el contenido y los límites del contenedor indicado.',
  recursos: 'Contrasta las anclas y rutas de imágenes con el proyecto.',
  correo: 'Confirma el destino visible con el brief.',
  acción: 'Revisa el nombre accesible, el foco, las capas y el destino.',
  axe: 'Revisa la regla y los elementos que señala axe.',
  'revisión-manual': 'Revisa los resultados incompletos antes de aceptar.',
  ejecución: 'Resuelve el error de herramienta y repite la medición.'
};

function feedback(report) {
  return report.checks.filter(c => c.status !== 'aprobado').map(c => ({
    ...c, next: advice[c.id] ?? 'Revisar manualmente.'
  }));
}

function propose(report, previousRules) {
  const selectors = new Set();
  for (const check of report.checks) {
    if (check.id !== 'reflow' || check.status !== 'fallido') continue;
    for (const item of check.observed.offenders) {
      if (!item.unique || !/^[a-zA-Z_][a-zA-Z0-9_-]*$/.test(item.id)) continue;
      if (!['div','main','section','article','aside','header','footer','p','h1','h2','h3','img','video','pre'].includes(item.tag)) continue;
      if (item.longText || item.width > check.width) selectors.add('#' + item.id);
    }
  }
  for (const selector of selectors) {
    const box = selector + ' { box-sizing: border-box; max-width: 100%; min-width: 0; }';
    const wrap = selector + ' { overflow-wrap: anywhere; }';
    const textOverflow = report.checks.some(c => c.id === 'reflow' && c.status === 'fallido' &&
      c.observed.offenders.some(item => '#' + item.id === selector && item.longText));
    const rule = textOverflow ? wrap : box;
    if (!previousRules.includes(rule)) return rule;
  }
}

function compare(before, after) {
  const key = c => c.id + '/' + c.width;
  const current = new Map(after.checks.map(c => [key(c), c]));
  const regressions = [];
  let progress = false;
  for (const check of before.checks) {
    const next = current.get(key(check));
    if (!next || (check.status === 'aprobado' && next.status !== 'aprobado')) {
      regressions.push(key(check));
    } else if (check.id === 'reflow') {
      if (next.observed.content > check.observed.content) regressions.push(key(check));
      if (next.observed.content < check.observed.content) progress = true;
    }
  }
  return { progress, regressions };
}

export async function repair(file, output, measure) {
  const source = realpathSync(file);
  const destination = resolve(output);
  const parent = dirname(source);
  if (realpathSync(dirname(destination)) !== parent || !/\.html?$/i.test(destination)) {
    throw new Error('Indica un archivo HTML nuevo junto al original para conservar las rutas relativas.');
  }
  if (existsSync(destination)) throw new Error('La salida ya existe.');
  const bytes = readFileSync(source);
  const html = bytes.toString('utf8');
  const initial = await measure(source);
  const result = {
    schemaVersion: 1, mode: 'repair', file, sourceHash: digest(bytes), initial,
    attempts: [], output: null, status: initial.status, feedback: feedback(initial)
  };
  function finish(reason) {
    result.reason = reason;
    return result;
  }
  if (initial.status === 'aprobado') return finish('sin-defectos');
  if (result.feedback.some(c => c.id !== 'reflow')) return finish('requiere-revisión');
  if (!Buffer.from(html).equals(bytes) || !/<\/head\s*>/i.test(html)) return finish('requiere-html-utf8-con-head');

  let before = initial;
  const rules = [];
  for (let attempt = 1; attempt <= 2; attempt++) {
    const rule = propose(before, rules);
    if (!rule) return finish('sin-regla-segura');
    rules.push(rule);
    const style = '<style data-wdi-repair>\n' + rules.join('\n') + '\n</style>\n';
    const candidate = html.replace(/<\/head\s*>/i, match => style + match);
    const temp = join(parent, '.wdi-' + randomUUID() + '.html');
    writeFileSync(temp, candidate, {flag:'wx'});
    try {
      const after = await measure(temp);
      const { progress, regressions } = compare(before, after);
      result.attempts.push({ attempt, rule, report: after, regressions });
      if (regressions.length) return finish('regresión');
      if (after.checks.some(c => c.status === 'pendiente')) return finish('validación-incompleta');
      if (!progress) return finish('sin-progreso');
      if (after.status === 'aprobado') {
        if (!readFileSync(source).equals(bytes) || digest(readFileSync(temp)) !== digest(candidate)) {
          return finish('archivo-modificado');
        }
        copyFileSync(temp, destination, constants.COPYFILE_EXCL);
        result.output = output;
        result.outputHash = digest(candidate);
        result.status = 'aprobado';
        result.feedback = [];
        return finish('copia-verificada');
      }
      before = after;
    } finally {
      unlinkSync(temp);
    }
  }
  return finish('límite-de-intentos');
}
