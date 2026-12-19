// Piloto manual. No hace llamadas al importar ni cambia de modelo al agotar la cuota.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {deepSeekFree,mimoFree,generate,runRonda} from './run-ronda.mjs';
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

export function focusFeedback(audit){
  const pair=audit?.samples?.flatMap(s=>s.focusChecks??[])
    .flatMap(c=>c.failed.pairs).find(p=>p.foreground&&p.background&&p.expected);
  if(!pair)return '';
  return 'Activa web-design-intelligence. Al recorrer la página con teclado, axe midió '+pair.ratio+
    ':1 entre '+pair.foreground+' y '+pair.background+'. Se requiere '+pair.expected+
    '. Corrige el contraste en reposo, con foco y con puntero. Conserva el indicador de foco, los dibujos, los datos y los enlaces esenciales. Devuelve sólo HTML completo.';
}

async function run(name,client,revision,model){
  const initial=join(results,model===mimoFree?'mimo-110-longitud':'deepseek-110',name);
  const instruction=model===mimoFree?null:rule;
  const dir=revision?initial+'-revision':initial;
  let prompt=brief(name);
  if(revision){
    const raw=readFileSync(join(initial,'with-skill/response.txt'),'utf8');
    const audit=join(initial,'with-skill/audit.json');
    const feedback=[budgetFeedback(raw,limit),model===mimoFree&&existsSync(audit)?focusFeedback(read(audit)):'']
      .filter(Boolean).join(' ');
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
    save(dir,'attempts',{client,version,model,prompt,rule:instruction,captureRaw:true,timeoutMs:timeout,coreHash,limit,attempts:[]});
    save(dir,'opencode',{client,control,treatment,method:'GET /api/skill',timestamp:new Date().toISOString()});
    status=runRonda(dir,source,({model,prompt})=>{
      const events=generate({cwd,server,prompt,model,timeout});
      save(dir,'usage',usage(events));
      return events;
    },['with-skill'],model);
  },instruction,false,source);
  console.log(name,revision?'revisión':'inicial',status);
  if(status.status!=='completed')return false;
  const budget=checkHtmlBudget(readFileSync(join(dir,'with-skill/response.txt'),'utf8'),limit);
  save(dir,'budget',budget);
  console.log(budget);
  return true;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const args=process.argv.slice(2);
  const model=args[0]==='--mimo'?mimoFree:deepSeekFree;
  if(model===mimoFree)args.shift();
  const [mode,...selected]=args;
  if(!['--run','--review'].includes(mode)||!selected.length||selected.some(n=>!names.includes(n))){
    throw Error('Uso: node scripts/deepseek-110.mjs [--mimo] --run|--review orbita nudo salina');
  }
  const exe=process.env.WDI_OPENCODE||(process.platform==='win32'
    ?join(process.env.APPDATA,'npm/node_modules/@opencode/cli/bin/opencode.exe'):'opencode');
  const client=execFileSync(exe,['--version'],{encoding:'utf8',windowsHide:true}).trim();
  console.log(client,model);
  for(const name of selected){
    if(!await run(name,client,mode==='--review',model)){process.exitCode=2;break}
  }
}
