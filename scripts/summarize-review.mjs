import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {dimensions} from './prepare-review.mjs';

const variants = ['with-skill','without-skill'];
const choices = ['A','B','Empate','Pendiente'];
const scores = ['0','1','2','3','4','Pendiente'];

function validateKey(key) {
  const ids = Object.keys(key);
  if (ids.length !== 2 || !ids.every(id=>id && variants.includes(key[id]?.A) &&
      variants.includes(key[id]?.B) && key[id].A !== key[id].B) ||
      key[ids[0]].A !== key[ids[1]].B) throw new Error('La clave debe invertir las dos propuestas');
  return ids;
}

// Una preferencia breve no constituye una rúbrica rellenada.
export function summarizePreference(key, review) {
  const ids=validateKey(key);
  if(!ids.includes(review?.id)||!choices.includes(review.preferencia))throw new Error('Ficha o preferencia desconocida');
  const {id,preferencia}=review;
  return {id,choice:['A','B'].includes(preferencia)?key[id][preferencia]:preferencia};
}

export function summarizeReview(key, reviews) {
  const ids=validateKey(key);
  if (reviews.length !== 2 || !ids.every(id=>reviews.some(r=>r?.id===id))) {
    throw new Error('Falta una ficha o hay identificadores ajenos o repetidos');
  }
  const rows = [];
  const preferences = [];
  for (const id of ids) {
    const {rubrica,datos} = reviews.find(r=>r.id===id);
    if (JSON.stringify(rubrica)!==JSON.stringify(dimensions) || !choices.includes(datos?.preferencia)) {
      throw new Error('Rúbrica o preferencia inválida');
    }
    preferences.push(summarizePreference(key,{id,preferencia:datos.preferencia}));
    for (const label of ['A','B']) {
      dimensions.forEach((dimension,i)=>{
        const raw = datos[label+'-s'+i];
        const evidence = datos[label+'-e'+i];
        if (!scores.includes(raw) || typeof evidence!=='string' || !evidence.trim()) {
          throw new Error('Puntuación o evidencia inválida en '+dimension);
        }
        rows.push({id,variant:key[id][label],dimension,score:raw==='Pendiente'?null:Number(raw),evidence});
      });
    }
  }
  const summary = variants.flatMap(variant=>dimensions.map(dimension=>{
    const values = rows.filter(r=>r.variant===variant && r.dimension===dimension && r.score!==null).map(r=>r.score);
    const n = values.length;
    return {variant,dimension,n,pending:2-n,mean:n?values.reduce((a,b)=>a+b,0)/n:null,
      difference:n===2?Math.abs(values[0]-values[1]):null};
  }));
  return {preferences,summary,rows};
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length!==5) throw new Error('Uso: node scripts/summarize-review.mjs clave.json ficha1.json ficha2.json');
    const quick=process.argv[2]==='--preference';
    const [key,...reviews] = process.argv.slice(quick?3:2).map(path=>JSON.parse(readFileSync(path,'utf8')));
    console.log(JSON.stringify(quick?summarizePreference(key,reviews[0]):summarizeReview(key,reviews),null,2));
  } catch (e) {
    console.error(e.message);
    process.exitCode=1;
  }
}
