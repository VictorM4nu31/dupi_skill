import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {conditions} from './run-lumbre.mjs';

const base=fileURLToPath(new URL('../evaluations/results/mimo-099-lumbre/',import.meta.url));
const brief=JSON.parse(readFileSync(join(base,'brief.json')));
const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
const instructions=text=>['anota tu nombre en el sobre','entrega en mesa 2'].every(part=>normalize(text).includes(part));

// Detecta el corte de una etiqueta antes del siguiente elemento, incluso si Chrome recupera el DOM.
export function sourceChecks(html){
  const source=html.replace(/<!--[\s\S]*?-->/g,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
  return {intactClosingTags:!/<\/[^<>]*(?:<|$)/.test(source),
    staticPage:!/<(?:script|svg)\b|\son\w+\s*=/i.test(source)};
}

export function services(rows){
  const expected=[['revelado',90,4],['digital',160,3],['expres',230,1]];
  return expected.map(([name,price,days])=>{
    const matches=rows.map(normalize).filter(row=>row.includes(name) && expected.every(([other])=>
      other===name||!row.includes(other)));
    const ok=matches.some(row=>(row.match(/\b\d+\s*mxn\b/g)??[]).length===1 &&
      (row.match(/\b\d+\s*dias?\b/g)??[]).length===1 &&
      new RegExp('\\b'+price+'\\s*mxn\\b').test(row) &&
      new RegExp('\\b'+days+'\\s*dia'+(days===1?'':'s')+'\\b').test(row) &&
      row.includes('negativos') && (name==='revelado'?row.includes('solo negativos')&&!row.includes('jpg'):row.includes('jpg')));
    return {name,ok};
  });
}

export async function checkPage(page){
  const text=await page.locator('body').innerText();
  const rows=await page.evaluate(()=>[...document.body.querySelectorAll('*')]
    .filter(e=>e instanceof HTMLElement && e.checkVisibility({opacityProperty:true,visibilityProperty:true}))
    .map(e=>e.innerText).filter(Boolean));
  const summary=page.locator('details > summary');
  const details=page.locator('details');
  const checks={
    reflow:await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),
    brand:normalize(text).includes('lumbre'),
    ...Object.fromEntries(services(rows).map(({name,ok})=>[name,ok])),
    single:await details.count()===1 && await summary.count()===1 &&
      await page.locator('a[href],button,input,select,textarea').count()===0,
    closed:false,tab:false,enter:false,space:false
  };
  if(!checks.single)return checks;
  const open=()=>details.evaluate(el=>el.open);
  const body=()=>page.locator('body').innerText();
  checks.closed=!await open() && !/anota tu nombre en el sobre|entrega en mesa 2/.test(normalize(text)) &&
    normalize(await summary.innerText())==='como entregar';
  await page.keyboard.press('Tab');
  checks.tab=await summary.evaluate(el=>document.activeElement===el);
  if(!checks.tab||!checks.closed)return checks;
  await page.keyboard.press('Enter');
  checks.enter=await open() && instructions(await details.innerText()) &&
    await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
  await page.keyboard.press('Space');
  checks.space=!await open() && !/anota tu nombre en el sobre|entrega en mesa 2/.test(normalize(await body()));
  return checks;
}

async function main(){
  const destination=process.argv[2]?resolve(process.argv[2]):base;
  const selected=process.argv[3]?[process.argv[3]]:conditions;
  if(!selected.every(c=>conditions.includes(c)))throw Error('Condición desconocida');
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  try{
    for(const condition of selected){
      const dir=join(destination,condition,condition);
      const file=join(dir,'index.html');
      if(!existsSync(file)){console.log(condition,'pendiente');process.exitCode=2;continue}
      const html=readFileSync(file,'utf8');
      const report={browser:browser.version(),characters:[...html].length,withinLimit:[...html].length<=3600,
        source:sourceChecks(html),widths:[]};
      for(const width of brief.widths){
        const page=await browser.newPage({viewport:{width,height:844},offline:true,javaScriptEnabled:false,
          serviceWorkers:'block',reducedMotion:'reduce'});
        await page.route('**/*',route=>route.request().url()===pathToFileURL(file).href?route.continue():route.abort());
        await page.goto(pathToFileURL(file).href);
        if([320,1280].includes(width))await page.screenshot({path:join(dir,width+'.png'),fullPage:true});
        const checks=await checkPage(page);
        const visible35mm=/35\s*mm/i.test(await page.locator('body').innerText());
        report.widths.push({width,visible35mm,checks});
        await page.close();
      }
      const failed=report.widths.map(({width,checks})=>[width,Object.keys(checks).filter(k=>!checks[k])]);
      console.log(condition,report.characters,JSON.stringify(failed));
      if((!report.withinLimit||Object.values(report.source).includes(false)||failed.some(([,keys])=>keys.length))&&!process.exitCode)process.exitCode=1;
      writeFileSync(join(dir,'checks.json'),JSON.stringify(report,null,2)+'\n');
    }
  }finally{await browser.close()}
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
