import { realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCatalog } from './validate-catalog.mjs';
import { validateRuns } from './summarize-pair.mjs';

const conditions = ['with-skill','core-only','without-skill'];
const text = v => typeof v === 'string' && v.trim().length > 0;
const strings = v => Array.isArray(v) && v.every(text);

function metrics(run, counts, version) {
  const {condition, tokens, cost, retries, referencesRead, startedAt, finishedAt} = run;
  if (!text(run.model) || !text(run.client) || !strings(run.tools) ||
      run.skillVersion !== (condition === 'without-skill' ? null : version)) {
    throw new Error('Perfil o versión incoherente');
  }
  if ([tokens,retries].some(v => v !== null && (!Number.isSafeInteger(v) || v < 0)) ||
      (cost !== null && (!Number.isFinite(cost) || cost < 0)) ||
      (referencesRead !== null && (!strings(referencesRead) || (condition !== 'with-skill' && referencesRead.length)))) {
    throw new Error('Telemetría inválida');
  }
  const ms = Date.parse(finishedAt) - Date.parse(startedAt);
  if (![startedAt,finishedAt].every(t => text(t) && /T.*(Z|[+-]\d\d:\d\d)$/.test(t)) ||
      !Number.isFinite(ms) || ms < 0) throw new Error('Intervalo inválido');
  const timeout = run.timeout ?? false;
  if (typeof timeout !== 'boolean') throw new Error('Indicador de tiempo inválido');
  const status = counts.fallido ? 'fallido' : timeout || counts.pendiente || !counts.aprobado ? 'pendiente' : 'aprobado';
  return {condition,status,timeout,counts,tokens,costUSD:cost,retries,ms,references:referencesRead?.length ?? null};
}

// Compara sólo ejecuciones del mismo caso, iteración y perfil ya validados.
export function pairedResults(rows) {
  const cases=new Map();
  for (const row of rows) {
    const key=JSON.stringify([row.iteration,row.caseId,row.client,row.model]);
    if (!cases.has(key)) cases.set(key,new Map());
    const group=cases.get(key);
    if (!conditions.includes(row.condition) || group.has(row.condition)) throw new Error('Condición desconocida o repetida');
    group.set(row.condition,row);
  }
  const result=[];
  for (const group of cases.values()) {
    if (group.size!==conditions.length) throw new Error('Faltan condiciones del caso');
    const {iteration,caseId,client,model}=group.get('with-skill');
    for (const [i,condition] of conditions.entries()) {
      for (const baseline of conditions.slice(i+1)) {
        const a=group.get(condition), b=group.get(baseline);
        const pending=[a,b].some(r=>r.timeout || r.status==='pendiente');
        const outcome=pending?'pendiente':a.status===b.status?'empate':
          a.status==='aprobado'?'mejora':'retroceso';
        const delta=field=>pending || a[field]==null || b[field]==null ? null : a[field]-b[field];
        result.push({iteration,caseId,client,model,condition,baseline,
          status:a.status,baselineStatus:b.status,outcome,
          deltaMs:delta('ms'),deltaTokens:delta('tokens'),deltaCostUSD:delta('costUSD')});
      }
    }
  }
  return result;
}

export function matrix(paths, root = fileURLToPath(new URL('..',import.meta.url))) {
  const iterations = paths.map(path => realpathSync(path));
  if (!iterations.length || new Set(iterations).size !== iterations.length) throw new Error('Indica iteraciones distintas');
  const cases = loadCatalog(root).cases.filter(c => c.kind === 'paired');
  let version, tools;
  const rows = [];
  for (const iteration of iterations) {
    let profile;
    for (const {id} of cases) {
      const {counts,runs} = validateRuns(join(iteration,id),root,conditions);
      version ??= runs[0].skillVersion;
      if (!text(version)) throw new Error('Falta versión de la skill');
      for (const run of runs) {
        const sample = metrics(run,counts[run.condition],version);
        const key = JSON.stringify([run.client,run.model]);
        profile ??= key;
        const current = [...run.tools].sort();
        tools ??= current;
        if (profile !== key || JSON.stringify(current) !== JSON.stringify(tools)) {
          throw new Error('Perfil mezclado o herramientas distintas');
        }
        rows.push({iteration:iterations.indexOf(iteration)+1,caseId:id,client:run.client,model:run.model,...sample});
      }
    }
  }
  const groups = new Map();
  for (const row of rows) {
    const key = JSON.stringify([row.client,row.model,row.condition]);
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(row);
  }
  const profiles = Array.from(groups.values(), samples => {
    const {client,model,condition} = samples[0];
    const total = key => samples.some(s => s[key] === null) ? null : samples.reduce((n,s) => n+s[key],0);
    const tasks = Object.fromEntries(['aprobado','fallido','pendiente'].map(status =>
      [status,samples.filter(s => s.status === status).length]));
    return {client,model,condition,n:samples.length,tasks,tokens:total('tokens'),costUSD:total('costUSD'),
      ms:total('ms'),retries:total('retries'),references:total('references')};
  });
  return {version,tools,profiles,rows,pairs:pairedResults(rows)};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(matrix(process.argv.slice(2)),null,2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
