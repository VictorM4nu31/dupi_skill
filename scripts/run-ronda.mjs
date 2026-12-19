// Ejecución manual. No instala dependencias, no programa reintentos.
import {spawnSync} from 'node:child_process';
import {cpSync,existsSync,mkdirSync,mkdtempSync,readFileSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename,join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const root=fileURLToPath(new URL('..',import.meta.url));
export const mimoFree='opencode/mimo-v2.6-flash-free';
const defaultModel=mimoFree;
export const deepSeekFree='opencode/deepseek-v4.1-flash-free#low';
function requireFreeModel(model){
  if(model!==defaultModel&&model!==deepSeekFree)throw Error('Modelo fuera del piloto gratuito');
}
const timeoutMs=900000;
const conditions=['without-skill','with-skill','core-only'];
const skill='web-design-intelligence';
export const permissions={'*':'deny',skill:{'*':'deny',[skill]:'allow'},
  read:{'*':'deny',['.agents/skills/'+skill+'/*']:'allow',['**/.agents/skills/'+skill+'/**']:'allow'}};

function toolSummary(events){
  return events.filter(e=>e?.type==='tool_use' && e.part?.state).map(({part:p})=>{
    const input=p.state.input??{};
    const target=basename(String(input.id??input.name??input.path??input.filePath??''));
    return {tool:p.tool,status:p.state.status,target};
  });
}

export function partialToolSummary(stdout){
  // La última línea puede estar truncada. Conserva sólo metadatos de eventos completos.
  return toolSummary(stdout.split(/\r?\n/).flatMap(line=>{
    try {return [JSON.parse(line)]} catch {return []}
  }));
}

export function generate({cwd,prompt,server,timeout=timeoutMs,model=defaultModel}){
  requireFreeModel(model);
  if(!Number.isSafeInteger(timeout)||timeout<1||timeout>1800000) throw Error('Tiempo de generación inválido');
  const exe=process.env.WDI_OPENCODE || (process.platform==='win32'
    ? join(process.env.APPDATA,'npm/node_modules/@opencode/cli/bin/opencode.exe'):'opencode');
  const connection=server ? ['--server',server.url] : ['--standalone'];
  const result=spawnSync(exe,['run',...connection,'--archived','--format','json','-m',model,prompt],{
    cwd,windowsHide:true,encoding:'utf8',timeout,maxBuffer:16*1024*1024,
    env:{...process.env,...server?.auth,OPENCODE_CONFIG_CONTENT:JSON.stringify({permission:permissions})}
  });
  if(result.error) {
    if(result.error.code==='ETIMEDOUT'){
      result.error.timeoutMs=timeout;
      result.error.partialTools=partialToolSummary(result.stdout??'');
    }
    throw result.error;
  }
  const events=result.stdout.trim().split(/\r?\n/).filter(Boolean).map(line=>JSON.parse(line));
  if(result.status!==0 && !events.some(e=>e.type==='error')) throw Error('OpenCode terminó sin respuesta válida');
  return events;
}

export function parseReply(text){
  const fenced=/^```html\s*/i.test(text);
  const body=text.replace(/^```html\s*/i,'');
  const block=fenced ? body.match(/^([\s\S]*?)\r?\n```[ \t]*(?:\r?\n|$)/) : null;
  const html=block?block[1].trim():body.trim();
  return {html,fenced,extraText:block?!!body.slice(block[0].length).trim():false};
}

export function runRonda(folder,source,execute=generate,selected=conditions,model=defaultModel){
  requireFreeModel(model);
  if(!selected.length || selected.some(name=>!conditions.includes(name))) throw Error('Condición de Ronda desconocida');
  const file=join(folder,'attempts.json');
  const record=JSON.parse(readFileSync(file,'utf8'));
  const version=readFileSync(join(source,'SKILL.md'),'utf8').match(/^  version: "([^"]+)"/m)?.[1];
  if(record.model!==model || record.version!==version) throw Error('Modelo o versión incompatibles');
  const last=record.attempts.at(-1);
  if(last?.retryAfterMs && Date.now()<last.timestamp+last.retryAfterMs){
    throw Error('Espera indicada por el proveedor hasta '+new Date(last.timestamp+last.retryAfterMs).toISOString());
  }
  const fullResponse=model===deepSeekFree||record.captureRaw===true;
  const attempt='r'+(1+Math.max(fullResponse?0:1,...record.attempts.map(a=>Number(a.attempt?.slice(1)??1))));
  for(const condition of selected){
    const output=join(folder,condition,'index.html');
    if(record.attempts.some(a=>a.condition===condition&&a.status==='completed')){
      if(!existsSync(output)) throw Error('Falta el HTML registrado en '+condition);
      continue;
    }
    if(existsSync(output)) throw Error('Existe un HTML sin registrar en '+condition);
    const cwd=mkdtempSync(join(tmpdir(),'wdi-ronda-'));
    const target=join(cwd,'.agents/skills',skill);
    if(condition==='with-skill') cpSync(source,target,{recursive:true});
    if(condition==='core-only') cpSync(join(source,'SKILL.md'),join(target,'SKILL.md'));
    let events;
    try {
      events=execute({cwd,prompt:record.prompt,condition,model});
    } catch(error) {
      if(error.code!=='ETIMEDOUT') throw error;
      const entry={condition,attempt,timestamp:Date.now(),status:'timeout',error:error.code,timeoutMs:error.timeoutMs??timeoutMs};
      if(error.partialTools) entry.partialTools=error.partialTools;
      record.attempts.push(entry);
      writeFileSync(file,JSON.stringify(record,null,2)+'\n');
      return entry;
    }
    const failure=events.find(e=>e.type==='error');
    const end=failure??events.at(-1);
    if(!end) throw Error('No se recibieron eventos');
    const entry={condition,attempt,timestamp:end.timestamp};
    if(failure){
      const {type,status,retryAfterMs}=failure.error;
      Object.assign(entry,{status:'blocked',http:status,error:type,retryAfterMs});
      if(fullResponse)entry.partialTools=toolSummary(events);
    }else{
      if(end.part?.reason!=='stop') throw Error('Respuesta incompleta en '+condition);
      const raw=events.filter(e=>e.type==='text').map(e=>e.part.text).join('\n');
      const text=raw.trim();
      const {html,fenced,extraText}=parseReply(text);
      if(!/<html\b/i.test(html)||/<script|<iframe|<object|<embed|https?:|javascript:|\son\w+=|url\(|@import|http-equiv/i.test(html)){
        writeFileSync(join(cwd,'respuesta.txt'),text,{flag:'wx'});
        throw Error('Revisa la respuesta sin ejecutar en '+cwd);
      }
      const tools=toolSummary(events);
      mkdirSync(join(folder,condition),{recursive:true});
      if(fullResponse)writeFileSync(join(folder,condition,'response.txt'),raw,{flag:'wx'});
      if(fenced) writeFileSync(join(folder,condition,'response.md'),text,{flag:'wx'});
      writeFileSync(output,html,{flag:'wx'});
      Object.assign(entry,{status:'completed',elapsedMs:end.timestamp-events[0].timestamp,
        characters:[...html].length,fenced,extraText,tools});
    }
    record.attempts.push(entry);
    writeFileSync(file,JSON.stringify(record,null,2)+'\n');
    if(failure) return entry;
  }
  return {status:'completed'};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const version=process.argv[3]??'0.9.5';
  if(!['0.9.5','0.9.6'].includes(version)) throw Error('Versión de Ronda desconocida');
  const folder=join(root,'evaluations/results',version==='0.9.5'?'mimo-095-ronda':'mimo-096-ronda');
  const selected=version==='0.9.5'?conditions:['with-skill'];
  const run=process.argv[2]==='--run';
  if(!run&&process.argv[2]!=='--inspect') throw Error('Usa --run para MiMo o --inspect para inspección local');
  const result=run?runRonda(folder,join(root,'.agents/skills',skill),generate,selected):null;
  if(result && result.status!=='completed'){console.error(result);process.exitCode=2}
  for(const name of selected){
    const dir=join(folder,name);
    if(!existsSync(join(dir,'index.html'))){console.log(name,'sin HTML');continue}
    const child=spawnSync(process.execPath,[join(root,'scripts/inspect-ronda.mjs'),dir],{stdio:'inherit'});
    if(child.status!==0) process.exitCode=1;
  }
}
