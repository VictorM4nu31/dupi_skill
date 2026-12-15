// Diagnóstico del ensayo editorial. Los dos originales se conservan sin retoques.
import {createRequire} from 'node:module';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.WDI_PLAYWRIGHT || 'playwright');
const variants=['reference','with-skill','without-skill'];
if(process.argv[2] && !variants.includes(process.argv[2])) throw Error('Variante desconocida');
const browser=await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
const lines=['El patio guarda','un poco de lluvia','bajo la silla.',
  'El patio','guarda un poco','de lluvia bajo la silla.'];
try {
  for(const variant of variants){
    if(process.argv[2] && process.argv[2]!==variant) continue;
    const dir=resolve('evaluations/results/mimo-093-pausa',variant);
    const data=[];
    for(const width of [320,390,760,761,1024,1280]){
      const page=await browser.newPage({offline:true,javaScriptEnabled:false,viewport:{width,height:900}});
      const url=pathToFileURL(resolve(dir,'index.html')).href;
      await page.route('**/*',route=>route.request().url()===url?route.continue():route.abort());
      await page.goto(url);
      if(width===320 || width===1280) await page.screenshot({path:resolve(dir,'pausa-'+width+'.png'),fullPage:true});
      const measure=()=>page.evaluate(lines=>{
        // Las palabras de cada verso deben coincidir sobre una sola línea visual.
        const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
        const words=[];
        const range=document.createRange();
        for(let node; (node=walker.nextNode());){
          for(const match of node.data.matchAll(/\S+/gu)){
            range.setStart(node,match.index);
            range.setEnd(node,match.index+match[0].length);
            const box=range.getBoundingClientRect();
            if(box.width && box.height) words.push({word:match[0],y:Math.round(box.top)});
          }
        }
        const text=lines.slice(0,3).join(' ');
        const count=text.split(' ').length;
        const starts=words.flatMap((_,i)=>words.slice(i,i+count).map(w=>w.word).join(' ')===text?[i]:[]);
        const expected=[lines.slice(0,3),lines.slice(3)].map(verse=>verse.map(s=>s.split(' ').length));
        const samples=starts.map(i=>{
          const groups=[];
          for(const {word,y} of words.slice(i,i+count)){
            if(!groups.length || Math.abs(groups.at(-1).y-y)>2) groups.push({y,words:[]});
            groups.at(-1).words.push(word);
          }
          return groups.map(g=>g.words.length);
        });
        return {scrollWidth:document.documentElement.scrollWidth,samples,
          matches:expected.map(pattern=>samples.some(s=>s.join()===pattern.join()))};
      },lines);
      const metrics=await measure();
      const link=page.locator('a[href^="#"]').first();
      if(variant==='reference'){
        const marks=()=>page.locator('article b').evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).textDecorationLine));
        await page.keyboard.press('Tab');
        for(const [step,expected] of ['underline','none','underline'].entries()){
          if(step) await page.keyboard.press('Space');
          if((await marks()).join()!==Array(4).fill(expected).join()) throw Error('Marcado de cortes a '+width);
        }
        if(!metrics.matches.every(Boolean)||metrics.scrollWidth!==width) throw Error('Versos a '+width);
      }
      let note=false;
      if(await link.count()){
        for(let i=0;i<10;i++){
          await page.keyboard.press('Tab');
          if(!await link.evaluate(el=>el===document.activeElement)) continue;
          await page.keyboard.press('Enter');
          note=await page.evaluate(()=>!!document.querySelector(':target')?.innerText.trim());
          break;
        }
      }
      if(variant==='reference' && !note) throw Error('Enlace de la nota a '+width);
      if(variant==='without-skill'){
        metrics.views={};
        for(const mode of ['aire','eco','dos']){
          await page.locator('label[for="v-'+mode+'"]').click();
          metrics.views[mode]=(await measure()).matches;
        }
      }
      data.push({width,...metrics,note});
      await page.close();
    }
    writeFileSync(resolve(dir,'layout.json'),JSON.stringify({browser:browser.version(),data},null,2)+'\n');
    console.log(variant,JSON.stringify(data));
  }
} finally {await browser.close()}
