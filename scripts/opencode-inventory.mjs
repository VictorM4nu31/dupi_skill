// Prueba local con OpenCode 2.5.1. --inspect no envía encargos al modelo.
import {spawn,execFileSync} from 'node:child_process';
import {createHash,randomBytes} from 'node:crypto';
import {cpSync,mkdtempSync,readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as wait} from 'node:timers/promises';
import {generate,permissions,runRonda} from './run-ronda.mjs';
import {webPrompt} from './web-prompt.mjs';

const root=fileURLToPath(new URL('..',import.meta.url));
const skill='web-design-intelligence';
const source=join(root,'.agents/skills',skill);
const exe=process.env.WDI_OPENCODE || (process.platform==='win32'
  ? join(process.env.APPDATA,'npm/node_modules/@opencode/cli/bin/opencode.exe'):'opencode');

export function inventoryReady(samples,installed){
  const last=samples.slice(-3);
  return last.length===3 && last[2].ms-last[0].ms>=1200 &&
    last.every(s=>s.ids.length>0 && s.ids.filter(id=>id===skill).length===Number(installed) &&
      JSON.stringify(s.ids)===JSON.stringify(last[0].ids));
}

export async function inspect(installed,action,rule,coreOnly=false,packageDir=source){
  const cwd=mkdtempSync(join(tmpdir(),'wdi-catalog-'));
  const target=join(cwd,'.agents/skills',skill);
  if(installed && coreOnly) cpSync(join(packageDir,'SKILL.md'),join(target,'SKILL.md'));
  else if(installed) cpSync(packageDir,target,{recursive:true});
  if(rule)writeFileSync(join(cwd,'AGENTS.md'),rule,{flag:'wx'});
  const password=randomBytes(32).toString('hex');
  const auth={OPENCODE_SERVER_PASSWORD:password,OPENCODE_SERVER_USERNAME:'opencode'};
  const child=spawn(exe,['serve','--hostname','127.0.0.1','--port','0'],{
    cwd,windowsHide:true,env:{...process.env,...auth,OPENCODE_CONFIG_CONTENT:JSON.stringify({permission:permissions})}
  });
  let output='',failure;
  child.once('error',error=>{failure=error});
  for(const stream of [child.stdout,child.stderr]) stream.on('data',d=>{if(output.length<8192)output+=d});
  try{
    for(let i=0;i<80 && !failure && !/127\.0\.0\.1:\d+/.test(output);i++)await wait(125);
    if(failure)throw failure;
    const address=output.match(/127\.0\.0\.1:\d+/)?.[0];
    if(!address)throw Error('OpenCode no anunció un puerto local');
    const url='http://'+address;
    const start=Date.now(), samples=[];
    for(let i=0;i<12;i++){
      const response=await fetch(url+'/api/skill',{redirect:'error',signal:AbortSignal.timeout(5000),
        headers:{authorization:'Basic '+Buffer.from('opencode:'+password).toString('base64')}});
      if(!response.ok)throw Error('Inventario HTTP '+response.status);
      const {location,data}=await response.json();
      if(resolve(location.directory)!==resolve(cwd))throw Error('Directorio inesperado');
      const ids=data.map(item=>item.id).sort();
      samples.push({ms:Date.now()-start,ids});
      if(!installed && ids.includes(skill))throw Error('Control contaminado');
      if(inventoryReady(samples,installed)){
        const match=data.find(item=>item.id===skill);
        if(installed && resolve(match.path)!==join(target,'SKILL.md'))throw Error('Origen inesperado de la skill');
        const sha256=installed?createHash('sha256').update(readFileSync(match.path)).digest('hex'):null;
        return action({installed,sha256,samples},{cwd,server:{url,auth}});
      }
      await wait(700);
    }
    throw Error('Inventario sin estabilizar');
  }finally{child.kill()}
}

async function main(){
  const [mode,destination]=process.argv.slice(2);
  if(!['--inspect','--run','--guided','--assisted'].includes(mode)||!destination)throw Error('Usa --inspect, --run, --guided o --assisted y una carpeta nueva');
  const folder=resolve(destination);
  if(existsSync(folder))throw Error('El destino ya existe');
  const rule=mode==='--guided'?readFileSync(join(root,'docs/opencode-project-rule.txt'),'utf8'):null;
  const client=execFileSync(exe,['--version'],{encoding:'utf8',windowsHide:true}).trim();
  const version=readFileSync(join(source,'SKILL.md'),'utf8').match(/^  version: "([^"]+)"/m)[1];
  const control=await inspect(false,record=>record,rule);
  await inspect(true,(record,{cwd,server})=>{
    mkdirSync(folder,{recursive:true});
    const save=(name,value)=>writeFileSync(join(folder,name),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
    save('inventory.json',{method:'GET /api/skill',timestamp:new Date().toISOString(),control,treatment:record,rule,client,version});
    if(mode==='--inspect')return;
    const prior=JSON.parse(readFileSync(join(root,'evaluations/results/mimo-098-telar/attempts.json'),'utf8'));
    const prompt=mode==='--assisted'?webPrompt(prior.prompt):prior.prompt;
    save('attempts.json',{client,version,model:prior.model,prompt,attempts:[]});
    const result=runRonda(folder,source,({prompt})=>generate({cwd,server,prompt}),['with-skill']);
    console.log(result.status);
    if(result.status!=='completed')process.exitCode=2;
  },rule);
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
