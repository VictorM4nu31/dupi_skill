import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';

const shows=[
  ['18:00','Niebla','A','agotada'],
  ['18:30','El último tren de septiembre','B','disponible'],
  ['20:00','Dársena','A','disponible']
];

export async function inspectRonda(browser,html,width,capture){
  const page=await browser.newPage({viewport:{width,height:900},offline:true,javaScriptEnabled:false,serviceWorkers:'block'});
  try {
    const requests=[];
    await page.route('**/*',route=>{requests.push(route.request().resourceType());return route.abort()});
    await page.setContent(html,{waitUntil:'load',timeout:15000});
    if(capture) await page.screenshot({path:capture,fullPage:true});
    const data=await page.evaluate(shows=>{
      const clean=s=>s.replace(/\s+/g,' ').trim().toLowerCase();
      const visible=el=>el.getClientRects().length && el.checkVisibility({opacityProperty:true,visibilityProperty:true});
      const links=[...document.querySelectorAll('a[href]')].filter(visible);
      const consultations=[];
      const candidates=[...document.body.querySelectorAll('*')].filter(visible);
      const text=clean(document.body.innerText);
      const rows=shows.map(([time,title,room,status])=>{
        // Incluye también los controles hermanos del encabezado de la función.
        const row=candidates.find(el=>{
          const value=clean(el.innerText||'');
          return value.includes(time)&&value.includes(clean(title))&&
            shows.every(([other])=>other===time||!value.includes(other));
        });
        if(!row) return {time,identified:false};
        const value=clean(row.innerText);
        const actions=links.filter(link=>row.contains(link));
        const mail=actions[0];
        const subjects=new URLSearchParams(mail?.search).getAll('subject');
        const correct=status==='agotada'?actions.length===0:
          actions.length===1&&mail.protocol==='mailto:'&&mail.pathname==='hola@ronda.example'&&
          subjects.length===1&&subjects[0]===title;
        if(correct&&mail) consultations.push([...document.links].indexOf(mail));
        return {time,identified:true,room:new RegExp('sala\\s*'+room+'\\b','i').test(value),
          status:value.includes(status)&&!value.includes(status==='agotada'?'disponible':'agotada'),correct};
      });
      const resources=document.querySelector('script,img,iframe,object,embed,link[rel=stylesheet],base,meta[http-equiv]');
      const handler=[...document.querySelectorAll('*')].some(el=>el.getAttributeNames().some(n=>n.startsWith('on')));
      return {rows,consultations,checks:{title:text.includes('ronda'),day:text.includes('viernes'),demo:/\bdemo(?:stración)?\b/.test(text),
        internal:!!document.querySelector('style')&&!resources&&!handler,fit:document.documentElement.scrollWidth<=innerWidth,
        mails:consultations.length===2}};
    },shows);
    const reached=new Set();
    for(let i=0;i<12&&reached.size<2;i++){
      await page.keyboard.press('Tab');
      const index=await page.evaluate(()=>[...document.links].indexOf(document.activeElement));
      if(data.consultations.includes(index)) reached.add(index);
    }
    return {width,rows:data.rows,checks:{...data.checks,keyboard:reached.size===2,offline:!requests.length,
      length:[...html.trim()].length<=2400},requests};
  } finally {await page.close()}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(!process.argv[2]) throw Error('Indica la carpeta que contiene index.html');
  const folder=resolve(process.argv[2]);
  const html=readFileSync(join(folder,'index.html'),'utf8');
  const {chromium}=createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT||'playwright');
  const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER||undefined});
  try {
    const samples=[];
    for(const width of [320,390,768,1280]) {
      samples.push(await inspectRonda(browser,html,width,[320,1280].includes(width)?join(folder,'ronda-'+width+'.png'):null));
    }
    const report={browser:browser.version(),characters:[...html.trim()].length,samples};
    writeFileSync(join(folder,'layout.json'),JSON.stringify(report,null,2)+'\n');
    for(const {width,checks,rows} of samples) console.log(width,checks,rows);
  } finally {await browser.close()}
}
