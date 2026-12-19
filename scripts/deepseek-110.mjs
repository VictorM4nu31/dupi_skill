// Piloto manual. No hace llamadas al importar ni cambia de modelo al agotar la cuota.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {deepSeekFree,generate,runRonda} from './run-ronda.mjs';
import {inspect} from './opencode-inventory.mjs';
import {usage} from './run-lumbre.mjs';
import {budgetFeedback,checkHtmlBudget} from './html-budget.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
const results=join(root,'evaluations/results');
const source=join(root,'.agents/skills/web-design-intelligence');
const limit=4400;
const rule='Este entorno sólo permite leer la skill. El evaluador externo cuenta los caracteres. Sin contador, estima por bloques una sola vez. Evita contar a mano o ensayar versiones sucesivas. Tras activar la skill, entrega directamente un HTML breve con margen.';
const timeout=1800000;
const names=['orbita','nudo','salina'];
const read=file=>JSON.parse(readFileSync(file,'utf8'));
const save=(dir,name,data)=>writeFileSync(join(dir,name+'.json'),JSON.stringify(data,null,2)+'\n',{flag:'wx'});

export function brief(name){
  if(!names.includes(name))throw Error('Encargo desconocido');
  return read(join(results,name==='nudo'?'mimo-110-lectura/nudo/brief.json':'mimo-110/'+name+'/1.1.0/attempts.json')).prompt;
}

async function run(name,client,revision){
  const initial=join(results,'deepseek-110',name);
  const dir=revision?initial+'-revision':initial;
  let prompt=brief(name);
  if(revision){
    const raw=readFileSync(join(initial,'with-skill/response.txt'),'utf8');
    const feedback=budgetFeedback(raw,limit);
    if(!feedback)return true;
    prompt+=' '+feedback+' Borrador: '+raw;
  }
  if(existsSync(join(dir,'attempts.json')))throw Error('Ya existe un registro en '+dir);
  const core=readFileSync(join(source,'SKILL.md'));
  const coreHash=createHash('sha256').update(core).digest('hex');
  const version=core.toString().match(/^  version: "([^"]+)"/m)[1];
  const control=await inspect(false,record=>record);
  let status;
  await inspect(true,(treatment,{cwd,server})=>{
    if(treatment.sha256!==coreHash)throw Error('Núcleo distinto del solicitado');
    mkdirSync(dir,{recursive:true});
    save(dir,'attempts',{client,version,model:deepSeekFree,prompt,rule,timeoutMs:timeout,coreHash,limit,attempts:[]});
    save(dir,'opencode',{client,control,treatment,method:'GET /api/skill',timestamp:new Date().toISOString()});
    status=runRonda(dir,source,({model,prompt})=>{
      const events=generate({cwd,server,prompt,model,timeout});
      save(dir,'usage',usage(events));
      return events;
    },['with-skill'],deepSeekFree);
  },rule,false,source);
  console.log(name,revision?'revisión':'inicial',status);
  if(status.status!=='completed')return false;
  const budget=checkHtmlBudget(readFileSync(join(dir,'with-skill/response.txt'),'utf8'),limit);
  save(dir,'budget',budget);
  console.log(budget);
  return true;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [mode,...selected]=process.argv.slice(2);
  if(!['--run','--review'].includes(mode)||!selected.length||selected.some(n=>!names.includes(n))){
    throw Error('Uso: node scripts/deepseek-110.mjs --run|--review orbita nudo salina');
  }
  const exe=process.env.WDI_OPENCODE||(process.platform==='win32'
    ?join(process.env.APPDATA,'npm/node_modules/@opencode/cli/bin/opencode.exe'):'opencode');
  const client=execFileSync(exe,['--version'],{encoding:'utf8',windowsHide:true}).trim();
  console.log(client,deepSeekFree);
  for(const name of selected){
    if(!await run(name,client,mode==='--review')){process.exitCode=2;break}
  }
}
