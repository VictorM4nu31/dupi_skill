// Revisión local del piloto. No invoca modelos, no altera el HTML ni envía correos.
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {checkHtmlBudget} from './html-budget.mjs';
import {audit} from './design.mjs';
import {deepSeekFree,mimoFree,parseReply} from './run-ronda.mjs';
import {createRequire} from 'node:module';
import {measureContrast} from './visual.mjs';

const results=fileURLToPath(new URL('../evaluations/results/',import.meta.url));
const addresses={salina:'pedidos@salina.example',orbita:'visitas@orbita.example',nudo:'taller@nudo.example'};
const read=file=>JSON.parse(readFileSync(file,'utf8'));
const widths=[320,390,768,1280];

export function inventoryForAttempt(count){
  if(!Number.isSafeInteger(count)||count<1)throw Error('Intento inválido');
  if(count===1)return 'opencode.json';
  return count===2?'opencode-retry.json':'opencode-retry-'+(count-1)+'.json';
}

export function reviewChecks({budget,attempt,inventory,coreHash,promptMatches,samples,accessibility,revision=false,origin},name){
  const local=origin==='estudio-local'||origin==='corrección-local';
  const modelRules=local?{}:{
    [revision?'originalBriefAndDraft':'samePrompt']:promptMatches===true,
    installed:inventory.control.sha256===null && /^[a-f0-9]{64}$/.test(coreHash) &&
      inventory.treatment.sha256===coreHash,
    activated:attempt.tools?.some(t=>t.tool==='skill'&&t.target==='web-design-intelligence'&&t.status==='completed')===true,
  };
  const rules={
    ...modelRules,
    htmlOnly:(local||(attempt.fenced===false && attempt.extraText===false)) &&
      !budget.issues.some(issue=>issue==='start'||issue==='end'),
    length:budget.characters<=4400,
    fits:widths.every(w=>samples.some(s=>s.width===w&&s.scroll<=w)),
    keyboard:widths.every(w=>samples.some(s=>s.width===w&&s.tabs.every(t=>t.visible)&&
      s.tabs.some(t=>t.href?.split('?')[0]===('mailto:'+addresses[name])))),
    axe:[320,1280].every(w=>accessibility.checks.some(c=>c.width===w&&c.id==='axe'&&c.status==='aprobado'))
  };
  if(samples.some(s=>s.textures))rules.textures=widths.every(w=>samples.some(s=>
    s.width===w&&s.textures?.count===3&&s.textures.distinct===3));
  if(samples.some(s=>s.focusChecks))rules.focusContrast=[320,1280].every(w=>samples.some(s=>
    s.width===w&&s.focusChecks?.length>0&&s.focusChecks.length===s.tabs.length&&
    s.focusChecks.every(c=>c.failed.nodes===0)));
  return {rules,failed:Object.keys(rules).filter(key=>!rules[key]),
    incomplete:accessibility.checks.filter(c=>c.status==='pendiente').map(c=>c.width)};
}

export function measureReading(){
  const root=document.body;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const sizes=[];
  const dataSizes=[];
  const range=document.createRange();
  for(let node=walker.nextNode();node;node=walker.nextNode()){
    if(!node.textContent.trim())continue;
    range.selectNodeContents(node);
    if(!range.getClientRects().length||!node.parentElement.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue;
    const size=parseFloat(getComputedStyle(node.parentElement).fontSize);
    sizes.push(size);
    if(/\d+\s*(g\b|pesos|minutos|plazas|páginas|rayadas|lisas|punteadas)|\d{1,2}:\d\d|agotad[ao]|ensaladas|pescado|\bpan\b/i.test(node.textContent))dataSizes.push(size);
  }
  return {
    minTextPx:sizes.length?Math.min(...sizes):null,
    minTaskPx:dataSizes.length?Math.min(...dataSizes):null,
    taskNodes:dataSizes.length
  };
}

// Se comprueban los motivos CSS, no sólo las dimensiones de sus cajas.
export function measureTextures(selector){
  const backgrounds=[...document.querySelectorAll(selector)].map(el=>{
    const {width,height}=el.getBoundingClientRect();
    const style=getComputedStyle(el);
    return width>0&&height>0&&el.checkVisibility({visibilityProperty:true,opacityProperty:true})&&
      style.backgroundImage.includes('gradient(')?style.backgroundImage:null;
  });
  return {count:backgrounds.length,painted:backgrounds.filter(Boolean).length,
    distinct:new Set(backgrounds.filter(Boolean)).size};
}

async function verify(name,revision,round,study,fix,codex){
  if(!Object.hasOwn(addresses,name)) throw Error('Elige salina, orbita o nudo');
  const deep=round==='deepseek-110';
  const lengthRound=round==='mimo-110-longitud';
  const fullResponse=deep||lengthRound;
  if(name==='nudo'&&!fullResponse&&(round!=='mimo-110-lectura'||revision))throw Error('Usa nudo --lectura, --longitud o --deepseek');
  const initial=join(results,round,name);
  const dir=revision?initial+'-revision':initial;
  const original=name==='nudo'?read(join(results,'mimo-110-lectura/nudo/brief.json')):read(join(results,'mimo-110',name,'1.1.0','attempts.json'));
  const record=study?null:read(join(dir,'attempts.json'));
  const attempt=record?.attempts.at(-1);
  if(!study&&attempt?.status!=='completed') throw Error('Sin entrega completa');
  const folder=join(dir,codex?'codex':fix?'corregido':study?'estudio':'with-skill');
  const file=join(folder,'index.html');
  const html=readFileSync(file,'utf8');
  const raw=fullResponse&&!study?readFileSync(join(folder,'response.txt'),'utf8'):
    attempt?.fenced?readFileSync(join(folder,'response.md'),'utf8'):html;
  const report={budget:checkHtmlBudget(raw,4400),samples:[]};
  if(fullResponse&&!study&&parseReply(raw.trim()).html!==html)throw Error('El HTML difiere de la respuesta original');
  if(study)report.origin=fix?'corrección-local':'estudio-local';
  else{
    const matches=revision
      ? record.prompt.startsWith(original.prompt+' ') &&
        record.prompt.endsWith(fullResponse?readFileSync(join(initial,'with-skill','response.txt'),'utf8'):
          readFileSync(join(initial,'with-skill','index.html'),'utf8').replaceAll('\r\n','\n'))
      : original.prompt===record.prompt;
    const inventoryFile=inventoryForAttempt(record.attempts.length);
    Object.assign(report,{attempt,revision,coreHash:record.coreHash,inventory:read(join(dir,inventoryFile)),
      promptMatches:matches&&(deep?deepSeekFree:lengthRound?mimoFree:original.model)===record.model&&
        (!lengthRound||record.rule===null)});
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
      if(round==='mimo-110-lectura'||fullResponse)sample.reading=await page.evaluate(measureReading);
      if(round==='mimo-110-lectura'){
        if(name==='salina')sample.textures=await page.evaluate(measureTextures,study&&!fix?'figure div':'.sw');
        if(name==='nudo')sample.textures=await page.evaluate(measureTextures,'.cub');
      }
      if(lengthRound&&name==='nudo')sample.textures=await page.evaluate(measureTextures,'.tapa');
      if(lengthRound&&name==='salina'&&!revision)sample.textures=await page.evaluate(measureTextures,codex?'article i span':'.muestra');
      if(width===320||width===1280){
        await page.screenshot({path:join(folder,width+'.png'),fullPage:true});
        await page.evaluate(()=>document.documentElement.style.setProperty('filter','grayscale(1)','important'));
        if(await page.evaluate(()=>getComputedStyle(document.documentElement).filter)!=='grayscale(1)'){
          throw Error('No se pudo revisar en gris');
        }
        await page.screenshot({path:join(folder,width+'-gris.png'),fullPage:true});
        await page.setContent(html);
      }
      let focusPage;
      if(lengthRound&&(width===320||width===1280)){
        focusPage=await browser.newPage({offline:true,viewport:{width,height:800},serviceWorkers:'block'});
        await focusPage.route('**/*',r=>r.abort());
        const policy=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">`;
        await focusPage.setContent(html.replace(/<!doctype html>/i,'$&'+policy));
        await focusPage.evaluate(readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'),'utf8'));
        sample.focusChecks=[];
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
        if(focusPage){
          await focusPage.keyboard.press('Tab');
          const href=await focusPage.evaluate(()=>document.activeElement.getAttribute('href'));
          if(href!==tab.href)throw Error('El orden de foco difiere entre las dos vistas');
          const {failed,incomplete}=await focusPage.evaluate(measureContrast);
          sample.focusChecks.push({failed,incomplete});
        }
      }
      if(focusPage)await focusPage.close();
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
  const fix=flags.includes('--corregido');
  const codex=flags.includes('--codex');
  if(codex&&(!flags.includes('--longitud')||fix||flags.includes('--estudio')||process.argv[2]==='nudo'))throw Error('Estudio desconocido');
  const study=flags.includes('--estudio')||fix||codex;
  const reading=flags.includes('--lectura');
  const deep=flags.includes('--deepseek');
  const lengthRound=flags.includes('--longitud');
  if(lengthRound&&(deep||(study&&!fix&&!codex)||reading||flags.includes('--arte')))throw Error('Modo de longitud incompatible');
  if(deep&&(study||reading||flags.includes('--arte')))throw Error('Modo de DeepSeek incompatible');
  if(fix&&(!(reading&&process.argv[2]==='salina'||lengthRound&&process.argv[2]==='orbita')||flags.includes('--estudio')))throw Error('Corrección local desconocida');
  if(flags.some(flag=>!['--revision','--arte','--estudio','--lectura','--corregido','--deepseek','--longitud','--codex'].includes(flag))||
     (study&&flags.includes('--revision'))||(reading&&flags.includes('--arte')))throw Error('Modo de revisión desconocido');
  const round=lengthRound?'mimo-110-longitud':deep?'deepseek-110':reading?'mimo-110-lectura':flags.includes('--arte')||study?'mimo-110-arte':'mimo-110-verificacion';
  await verify(process.argv[2],flags.includes('--revision')||(fix&&reading),round,study,fix,codex);
}
