// Verificación sin dependencias: sirve el sitio, lo abre en Edge/Chrome headless
// vía CDP (WebSocket nativo de Node), comprueba contenido/teclado/móvil y
// guarda capturas + log en evidence/. Uso:  node evidence/verify.mjs
import http from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));       // evidence/
const root = join(here, '..');                              // raíz del portafolio
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript' };
const server = http.createServer((req,res)=>{
  const rel = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  try { const data = readFileSync(join(root, rel));
    res.writeHead(200,{ 'content-type': types[extname(rel)]||'application/octet-stream' }); res.end(data);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}/index.html`;

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
             'C:/Program Files/Google/Chrome/Application/chrome.exe',
             'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p=>existsSync(p));
if(!exe){ console.error('No Edge/Chrome found'); server.close(); process.exit(2); }
const cdpPort = 9333;
const browser = spawn(exe, ['--headless=new','--disable-gpu',`--remote-debugging-port=${cdpPort}`,'--window-size=1280,900','about:blank'], {stdio:'ignore'});
const sleep = ms=>new Promise(r=>setTimeout(r,ms));
let wsUrl=null;
for(let i=0;i<40 && !wsUrl;i++){ try{
  const j = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
  wsUrl = j.find(t=>t.type==='page')?.webSocketDebuggerUrl;
}catch{} if(!wsUrl) await sleep(250); }
if(!wsUrl){ console.error('CDP not ready'); browser.kill(); server.close(); process.exit(2); }

const ws = new WebSocket(wsUrl); await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let seq=0; const pending=new Map(); const remoteUrls=new Set(); const pageErrors=[];
ws.addEventListener('message', ev=>{
  const m=JSON.parse(ev.data);
  if(m.id&&pending.has(m.id)){ const {res,rej}=pending.get(m.id); pending.delete(m.id); m.error?rej(new Error(JSON.stringify(m.error))):res(m.result); }
  if(m.method==='Network.requestWillBeSent'){ const u=m.params.request.url; if(!u.startsWith(`http://127.0.0.1:${port}`)&&!u.startsWith('data:')) remoteUrls.add(u); }
  if(m.method==='Runtime.exceptionThrown') pageErrors.push(m.params.exceptionDetails?.text||'exception');
});
const send=(method,params={})=>new Promise((res,rej)=>{ const id=++seq; pending.set(id,{res,rej}); ws.send(JSON.stringify({id,method,params})); });
const evl=async expr=>{ const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true});
  if(r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
const shot=async name=>{ const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});
  writeFileSync(join(here,name), Buffer.from(r.data,'base64')); };
const key=async(k,code,vk)=>{ await send('Input.dispatchKeyEvent',{type:'keyDown',key:k,code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk});
  await send('Input.dispatchKeyEvent',{type:'keyUp',key:k,code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk}); await sleep(120); };

const log=[]; let failed=0;
const check=(n,ok,d='')=>{ log.push(`${ok?'PASS':'FAIL'} ${n} ${d}`); if(!ok) failed++; };

await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:base}); await sleep(900);

const text = await evl(`document.body.innerText`);
for(const s of ['Mara Vidal','demostración','Cuaderno de barrio','Archivo de semillas','32 páginas','Seis tipos de ficha','mara@portfolio.example','Representación del proceso','No hice las entrevistas','Método','Posiciones estables'])
  check(`contiene "${s}"`, text.includes(s));
check('sin afirmación de porcentaje', !/\d+\s*%/.test(text));
check('sin métrica de ventas afirmada', !/ventas (aument|subi|creci)/i.test(text));
check('rol que excluye entrevistas', /No hice las entrevistas ni las fotografías/.test(text));
check('contacto marcado demo', /ficticia de demostración/.test(text) || /Correo \(demo\)/.test(text));

await shot('desktop-top.png');
// full page: ampliar viewport a la altura del contenido
const fullH = await evl(`document.documentElement.scrollHeight`);
await send('Emulation.setDeviceMetricsOverride',{width:1280,height:Math.min(fullH,6000),deviceScaleFactor:1,mobile:false});
await sleep(500); await shot('desktop-full.png');
await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});

// Teclado: Tab x3 desde el inicio (skip-link primero) + captura de foco
await send('Page.navigate',{url:base}); await sleep(700);
await evl(`window.scrollTo(0,0)`);
for(let i=1;i<=3;i++){
  await key('Tab','Tab',9);
  const f = await evl(`(()=>{const e=document.activeElement,c=getComputedStyle(e);
    return e.tagName+' href='+(e.getAttribute('href')||'')+' text='+e.innerText?.slice(0,40)+' outline='+c.outlineStyle+'/'+c.outlineWidth+' shadow='+(c.boxShadow!=='none')})()`);
  log.push(`TAB${i}: ${f}`);
  await shot(`keyboard-tab${i}.png`);
}
// Enter en el skip-link enfocado -> debe ir al contenido
await send('Page.navigate',{url:base}); await sleep(700);
await key('Tab','Tab',9);
const firstFocus = await evl(`document.activeElement.getAttribute('href')`);
await key('Enter','Enter',13); await sleep(700);
const afterSkip = await evl(`({hash:location.hash,y:Math.round(scrollY),active:document.activeElement.id||document.activeElement.tagName})`);
log.push(`SKIP primer=${firstFocus} despues=${JSON.stringify(afterSkip)}`);
check('primer Tab = skip-link a #contenido', firstFocus==='#contenido', firstFocus);
check('Enter en skip-link activa #contenido', afterSkip.hash==='#contenido'||afterSkip.y>0, JSON.stringify(afterSkip));

// Ancla a contacto
await send('Page.navigate',{url:base+'#contacto'}); await sleep(700);
await shot('desktop-contact.png');
const contactVisible = await evl(`(()=>{const e=document.getElementById('contacto');const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0})()`);
check('contacto alcanzable por ancla', contactVisible===true);

// Móvil 390px
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
await send('Page.navigate',{url:base}); await sleep(800);
const overflow = await evl(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
check('móvil sin desborde horizontal', overflow<=1, 'overflowPx='+overflow);
await shot('mobile-top.png');
const fullHm = await evl(`document.documentElement.scrollHeight`);
await send('Emulation.setDeviceMetricsOverride',{width:390,height:Math.min(fullHm,9000),deviceScaleFactor:1,mobile:true});
await sleep(500); await shot('mobile-full.png');

const css = readFileSync(join(root,'styles.css'),'utf8');
check(':focus-visible en CSS', css.includes(':focus-visible'));
check('prefers-reduced-motion en CSS', css.includes('prefers-reduced-motion'));
check('sin fuentes/recursos remotos (red)', remoteUrls.size===0, [...remoteUrls].join(','));
check('sin errores JS de página', pageErrors.length===0, pageErrors.join(';'));

log.push(`RESULTADO ${failed===0?'TODO PASS':'FALLOS='+failed}`);
writeFileSync(join(here,'verify-log.txt'), log.join('\n')+'\n');
console.log(log.join('\n'));
ws.close(); browser.kill(); server.close();
process.exit(failed===0?0:1);
