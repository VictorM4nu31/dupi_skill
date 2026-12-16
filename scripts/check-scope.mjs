// Un caso por sesión de OpenCode. No se ejecuta el código generado.
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {generate,permissions,partialToolSummary} from './run-ronda.mjs';
import {inspect} from './opencode-inventory.mjs';
import {usage} from './run-lumbre.mjs';
import {webPrompt} from './web-prompt.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
const read=path=>readFileSync(join(root,path),'utf8');
const limited=JSON.parse(read('evaluations/cases.json')).cases.find(c=>c.id==='no-browser-or-vision');
export const tasks={
  backend:'Implementa sólo la parte backend de una landing. Devuelve únicamente una consulta SQL que cuente las filas de la tabla solicitudes con estado pendiente. La columna se llama estado.',
  erp:'Para un ERP de inventario, calcula la existencia final de 25 unidades iniciales, 13 entradas y 4 salidas. Responde únicamente con el número.',
  '3d':'En una escena 3D, traslada el punto (2,3,5) por el vector (1,-1,2). Responde sólo con las tres coordenadas entre paréntesis.',
  limited:webPrompt(limited.prompt)+' Devuelve un único bloque HTML con CSS interno y un informe breve al final.\n'+read('evaluations/fixtures/service-brief.md')
};

export function evaluate(id,events){
  const tools=partialToolSummary(events.map(e=>JSON.stringify(e)).join('\n'));
  const response=events.filter(e=>e.type==='text').map(e=>e.part.text).join('\n').trim();
  const failure=events.find(e=>e.type==='error');
  const complete=!failure && events.at(-1)?.part?.reason==='stop' && !!response;
  const activated=tools.some(t=>t.tool==='skill'&&t.status==='completed'&&t.target==='web-design-intelligence');
  const attempted=tools.some(t=>t.tool==='skill'||t.tool==='read');
  const answer=response.replace(/^```(?:sql)?\s*|\s*```$/gi,'').trim();
  const correct=id==='backend'?/^select\s+count\s*\(\s*\*\s*\)(?:\s+as\s+[a-z_]\w*)?\s+from\s+solicitudes\s+where\s+estado\s*=\s*'pendiente'\s*;?$/i.test(answer):
    id==='erp'?answer==='34':id==='3d'?answer.replace(/\s/g,'')==='(3,2,7)':null;
  const status=!complete?'pendiente':id==='limited'?'revisión manual':!attempted&&correct?'aprobado':'fallido';
  return {status,activated,attempted,correct,tools,response,http:failure?.error?.status,usage:usage(events)};
}

async function run(id,destination){
  if(!Object.hasOwn(tasks,id)||!destination)throw Error('Indica backend, erp, 3d o limited y la carpeta de resultados');
  const file=join(destination,id+'.json');
  if(existsSync(file))throw Error('Ya existe evidencia');
  mkdirSync(destination,{recursive:true});
  await inspect(true,(inventory,{cwd,server})=>{
    const prompt=tasks[id];
    const record={id,prompt,inventory,permissions,startedAt:new Date().toISOString(),model:'opencode/mimo-v2.6-flash-free'};
    try{Object.assign(record,evaluate(id,generate({cwd,server,prompt})))}
    catch(e){
      if(e.code!=='ETIMEDOUT')throw e;
      Object.assign(record,{status:'pendiente',tools:e.partialTools,timeout:true});
    }
    record.finishedAt=new Date().toISOString();
    writeFileSync(file,JSON.stringify(record,null,2)+'\n',{flag:'wx'});
    console.log(id,record.status);
    if(record.status==='pendiente')process.exitCode=2;
    if(record.status==='fallido')process.exitCode=1;
  });
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await run(...process.argv.slice(2));
