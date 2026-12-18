// Revisión local del piloto. No invoca modelos, no altera el HTML ni envía correos.
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {checkHtmlBudget} from './html-budget.mjs';
import {audit} from './design.mjs';

const results=fileURLToPath(new URL('../evaluations/results/',import.meta.url));
const addresses={salina:'pedidos@salina.example',orbita:'visitas@orbita.example'};
const read=file=>JSON.parse(readFileSync(file,'utf8'));
const widths=[320,390,768,1280];

export function inventoryForAttempt(count){
  if(!Number.isSafeInteger(count)||count<1)throw Error('Intento inválido');
  if(count===1)return 'opencode.json';
  return count===2?'opencode-retry.json':'opencode-retry-'+(count-1)+'.json';
}

export function reviewChecks({budget,attempt,inventory,coreHash,promptMatches,samples,accessibility,revision=false,origin},name){
  const modelRules=origin==='estudio-local'?{}:{
    [revision?'originalBriefAndDraft':'samePrompt']:promptMatches===true,
    installed:inventory.control.sha256===null && /^[a-f0-9]{64}$/.test(coreHash) &&
      inventory.treatment.sha256===coreHash,
    activated:attempt.tools?.some(t=>t.tool==='skill'&&t.target==='web-design-intelligence'&&t.status==='completed')===true,
  };
  const rules={
    ...modelRules,
    htmlOnly:(origin==='estudio-local'||(attempt.fenced===false && attempt.extraText===false)) &&
      !budget.issues.some(issue=>issue==='start'||issue==='end'),
    length:budget.characters<=4400,
    fits:widths.every(w=>samples.some(s=>s.width===w&&s.scroll<=w)),
    keyboard:widths.every(w=>samples.some(s=>s.width===w&&s.tabs.every(t=>t.visible)&&
      s.tabs.some(t=>t.href?.split('?')[0]===('mailto:'+addresses[name])))),
    axe:[320,1280].every(w=>accessibility.checks.some(c=>c.width===w&&c.id==='axe'&&c.status==='aprobado'))
  };
  return {rules,failed:Object.keys(rules).filter(key=>!rules[key]),
    incomplete:accessibility.checks.filter(c=>c.status==='pendiente').map(c=>c.width)};
}

async function verify(name,revision,art,study){
  if(!Object.hasOwn(addresses,name)) throw Error('Elige salina u orbita');
  const initial=join(results,art?'mimo-110-arte':'mimo-110-verificacion',name);
  const dir=revision?initial+'-revision':initial;
  const original=read(join(results,'mimo-110',name,'1.1.0','attempts.json'));
  const record=study?null:read(join(dir,'attempts.json'));
  const attempt=record?.attempts.at(-1);
  if(!study&&attempt?.status!=='completed') throw Error('Sin entrega completa');
  const folder=join(dir,study?'estudio':'with-skill');
  const file=join(folder,'index.html');
  const html=readFileSync(file,'utf8');
  const raw=attempt?.fenced?readFileSync(join(folder,'response.md'),'utf8'):html;
  const report={budget:checkHtmlBudget(raw,4400),samples:[]};
  if(study)report.origin='estudio-local';
  else{
    const matches=revision
      ? record.prompt.startsWith(original.prompt+' ') &&
        record.prompt.endsWith(readFileSync(join(initial,'with-skill','index.html'),'utf8').replaceAll('\r\n','\n'))
      : original.prompt===record.prompt;
    const inventoryFile=inventoryForAttempt(record.attempts.length);
    Object.assign(report,{attempt,revision,coreHash:record.coreHash,inventory:read(join(dir,inventoryFile)),
      promptMatches:matches&&original.model===record.model});
  }
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  try{
    for(const width of widths){
      const page=await browser.newPage({offline:true,javaScriptEnabled:false,viewport:{width,height:800}});
      await page.route('**/*',route=>route.abort());
      await page.setContent(html);
      const sample=await page.evaluate(()=>({
        width:innerWidth,scroll:document.documentElement.scrollWidth,
        height:document.documentElement.scrollHeight,tabs:[]
      }));
      if(width===320||width===1280){
        await page.screenshot({path:join(folder,width+'.png'),fullPage:true});
        await page.evaluate(()=>document.documentElement.style.setProperty('filter','grayscale(1)','important'));
        if(await page.evaluate(()=>getComputedStyle(document.documentElement).filter)!=='grayscale(1)'){
          throw Error('No se pudo revisar en gris');
        }
        await page.screenshot({path:join(folder,width+'-gris.png'),fullPage:true});
        await page.setContent(html);
      }
      for(let i=0;i<30;i++){
        await page.keyboard.press('Tab');
        const tab=await page.evaluate(()=>{
          const el=document.activeElement;
          if(el===document.body)return null;
          const box=el.getBoundingClientRect();
          return {href:el.getAttribute('href'),outline:getComputedStyle(el).outline,
            visible:box.width>0&&box.height>0&&box.top>=0&&box.bottom<=innerHeight&&box.left>=0&&box.right<=innerWidth};
        });
        if(!tab)break;
        sample.tabs.push(tab);
      }
      report.samples.push(sample);
      await page.close();
    }
    report.accessibility=await audit(browser,'accessibility',file,{widths:'320,1280'});
    report.patterns=await audit(browser,'compare',file,{widths:'320,1280'});
    for(const part of [report.accessibility,report.patterns])part.file='index.html';
    report.review=reviewChecks(report,name);
    writeFileSync(join(folder,'audit.json'),JSON.stringify(report,null,2)+'\n');
    console.log(name,report.budget,report.review);
    if(report.review.failed.length)process.exitCode=1;
  }finally{await browser.close()}
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const flags=process.argv.slice(3);
  const study=flags.includes('--estudio');
  if(flags.some(flag=>!['--revision','--arte','--estudio'].includes(flag))||
     (study&&flags.length!==1))throw Error('Modo de revisión desconocido');
  await verify(process.argv[2],flags.includes('--revision'),flags.includes('--arte')||study,study);
}
