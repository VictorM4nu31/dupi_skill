import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const base=new URL('../evaluations/results/mimo-110-longitud/',import.meta.url);
const read=path=>readFileSync(new URL(path,base));
const projects=[
 ['salina','Salina','¿Qué sal usarías para pan y cuánto cuesta?'],
 ['orbita','Órbita','¿Cuál es la última sesión con plazas?'],
 ['nudo','Nudo','¿Qué cuaderno tiene hojas sin pauta?']
];
function view(path,label){
 const audit=JSON.parse(read(path+'/audit.json'));
 const image=w=>'<img width="'+w+'" class="w'+w+'" alt="'+label+' a '+w+' px" src="data:image/png;base64,'+read(path+'/'+w+'.png').toString('base64')+'">';
 return '<figure><figcaption><b>'+label+'</b><span>'+audit.budget.characters+' caracteres</span></figcaption><div tabindex="0">'+image(320)+image(1280)+'</div><a href="'+path+'/index.html">Abrir página completa ↗</a></figure>';
}
export function gallery(){
 const blocks=projects.map(([id,title,task])=>{
  const original=view(id+'/with-skill','MiMo · Inicial');
  const alternative=id==='nudo'?view('nudo-revision/with-skill','MiMo · Revisión'):view(id+'/codex','Codex · Propuesta propia');
  const extra=id==='orbita'?'<details><summary>Ver otras correcciones de Órbita</summary><section>'+view('orbita/corregido','Ajuste local de MiMo')+
   (existsSync(new URL('orbita-revision/with-skill/audit.json',base))?view('orbita-revision/with-skill','MiMo · Revisión'):'')+'</section></details>':'';
  return '<article id="'+id+'"><h2>'+title+'</h2><p>'+task+'</p><section>'+original+alternative+'</section>'+extra+'</article>';
 }).join('');
 return `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MiMo y Codex · Comparación visual</title>
<style>
*{box-sizing:border-box}
body{background:#e9e8e4;color:#18332e;margin:0 auto;padding:clamp(12px,3vw,32px);max-width:1460px;font:16px/1.4 system-ui}
h1,h2{margin:0;font:normal clamp(2rem,5vw,3.7rem)/1.1 Georgia;letter-spacing:-.045em}
h2{font-size:2.3rem}p{margin:.4rem 0 1rem}
nav,figcaption{display:flex;gap:.6rem;flex-wrap:wrap;align-items:center}
a,summary,label{color:inherit;cursor:pointer;text-underline-offset:4px;padding:.5em 0}
nav{margin:.6rem 0;border-block:1px solid;gap:1.5rem}
label{margin-right:1em;display:inline-block}
input{accent-color:#18332e;width:1.2rem;height:1.2rem;vertical-align:middle}
article{max-width:680px;margin:2rem auto 4rem;scroll-margin:16px}
section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,2vw,28px)}
figure{margin:0;min-width:0}figcaption{justify-content:space-between;padding:.6rem 0;border-top:2px solid}span{font-size:.83rem}
div{overflow:auto;height:min(800px,75vh);background:#d8d6ce}
img{display:block;max-width:100%;height:auto;margin:auto}
.w1280,#wide:checked~main .w320{display:none}
#wide:checked~main .w1280{display:block}
#wide:checked~main article{max-width:none}
#wide:checked~main div{height:auto;max-height:75vh}
#gray:checked~main img{filter:grayscale(1)}
#real:checked~main img{max-width:none}
figure a{display:inline-block;font-size:.88rem}
:focus-visible{outline:3px solid #ce4218;outline-offset:2px}
@media(max-width:670px){section{grid-template-columns:1fr}figure{max-width:320px;width:100%;margin:auto}#wide:checked~main figure{max-width:none}}
</style>
<h1>MiMo y Codex</h1><nav><a href="#salina">Salina</a><a href="#orbita">Órbita</a><a href="#nudo">Nudo</a></nav>
<input type="checkbox" id="wide"><label for="wide">Escritorio · 1280 px</label>
<input type="checkbox" id="gray"><label for="gray">En gris</label>
<input type="checkbox" id="real"><label for="real">Tamaño real</label>
<p>Vista inicial de 320 px. Desplaza cada captura para ver el resto de la página.</p>
<main>${blocks}</main></html>`;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 writeFileSync(new URL('revision.html',base),gallery());
}
