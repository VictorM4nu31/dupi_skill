import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {inspect} from './opencode-inventory.mjs';
import {generate,runRonda} from './run-ronda.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
const base=join(root,'evaluations/results/mimo-099-lumbre');
const source=join(root,'.agents/skills/web-design-intelligence');
export const conditions=['without-skill','core-only','with-skill'];

export function usage(events){
  const steps=events.filter(e=>e.type==='step_finish').map(({part})=>({
    tokens:part?.tokens??null,cost:part?.cost??null
  }));
  function total(get){
    const values=steps.map(get);
    return values.length && values.every(n=>Number.isFinite(n)&&n>=0)?values.reduce((a,b)=>a+b,0):null;
  }
  return {steps,input:total(s=>s.tokens?.input),output:total(s=>s.tokens?.output),
    cacheRead:total(s=>s.tokens?.cache?.read),cacheWrite:total(s=>s.tokens?.cache?.write),
    reasoning:total(s=>s.tokens?.reasoning),cost:total(s=>s.cost)};
}

async function run(condition,destination){
  if(!conditions.includes(condition))throw Error('Selecciona '+conditions.join(', '));
  const brief=JSON.parse(readFileSync(join(base,'brief.json')));
  const {model,prompt}=brief;
  const version=readFileSync(join(source,'SKILL.md'),'utf8').match(/^  version: "([^"]+)"/m)?.[1];
  if(!version||(!destination&&version!==brief.version))throw Error('Indica un destino nuevo para otra versión de la skill');
  const folder=join(destination?resolve(destination):base,condition);
  mkdirSync(folder,{recursive:true});
  const save=(name,data)=>writeFileSync(join(folder,name+'.json'),JSON.stringify(data,null,2)+'\n',{flag:'wx'});
  const file=join(folder,'attempts.json');
  const exe=process.env.WDI_OPENCODE || (process.platform==='win32'
    ? join(process.env.APPDATA,'npm/node_modules/@opencode/cli/bin/opencode.exe'):'opencode');
  const client=execFileSync(exe,['--version'],{windowsHide:true,encoding:'utf8'}).trim();
  if(!existsSync(file))save('attempts',{client,version,model,prompt,attempts:[]});
  const prior=JSON.parse(readFileSync(file));
  if(prior.prompt!==prompt||prior.client!==client||prior.model!==model||prior.version!==version)throw Error('Cambió el ensayo');
  if(prior.attempts.some(a=>a.status==='completed'))throw Error('Ya se completó esta condición');
  const runId='r'+(1+Math.max(1,...prior.attempts.map(a=>Number(a.attempt.slice(1)))));
  await inspect(condition!=='without-skill',(inventory,{cwd,server})=>{
    const result=runRonda(folder,source,()=>{
      save('inventory-'+runId,{...inventory,condition,client,timestamp:new Date().toISOString()});
      const startedAt=new Date().toISOString();
      let events;
      try{
        events=generate({cwd,server,prompt});
        return events;
      }finally{
        save('usage-'+runId,{startedAt,finishedAt:new Date().toISOString(),...usage(events??[])});
      }
    },[condition]);
    console.log(condition,result.status);
    if(result.status!=='completed')process.exitCode=2;
  },null,condition==='core-only');
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url))await run(process.argv[2],process.argv[3]);
