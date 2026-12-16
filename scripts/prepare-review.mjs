import { randomInt, randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rubric = [
  ['Adecuación', '¿Las tramas identifican la obra de un taller de impresión?'],
  ['Jerarquía', '¿Se entiende cómo cambiar el orden y cuál está activo?'],
  ['Composición', '¿Se pueden comparar las cuatro muestras sin perder sus identificadores?'],
  ['Responsive', '¿Se leen las fichas y se alcanzan los controles a 320 y 1280 px?'],
  ['Tarea', 'Prueba teclado y una interrupción rápida. ¿Llegas al orden 01, 03, 02, 04?'],
  ['Alcance y honestidad', '¿Queda claro el carácter ficticio de la pieza y qué representa?']
];

export const dimensions = rubric.map(([name])=>name);
const editorial=[
  '¿Qué rasgo del diseño comunica que se trata de una microeditorial de poesía?',
  '¿El primer vistazo permite encontrar el poema y distinguir Aire de Eco?',
  '¿La disposición ayuda a identificar las palabras que cierran cada verso?',
  '¿Se conservan los tres versos de cada versión a 320 y 1280 px?',
  'Intenta comparar las dos versiones y llegar a la nota con teclado. ¿Qué ocurrió?',
  '¿La nota explica el efecto de la pausa sin atribuir una autoría inventada?'
];

const photo=[
  '¿Qué detalle visual identifica a un laboratorio de fotografía analógica?',
  'Quieres JPG en un máximo de tres días. ¿Qué servicio cuesta menos y cuánto cuesta?',
  'Necesitas los negativos al día siguiente. ¿Qué servicio eliges y qué dato te ayudó?',
  '¿Qué cambia al comparar los servicios a 320 y 1280 px? Anota si se pierde información.',
  'Abre Cómo entregar con el teclado. ¿Qué debes escribir y dónde se entrega el rollo?',
  '¿Hay promesas, acciones o servicios que resulten confusos? Cita un ejemplo o indica qué queda claro.'
];

function render(id, pages, poem, lumbre) {
  const title=lumbre?'Lumbre':poem?'Pausa':'Taller Tinta';
  const task=lumbre?'Elige un servicio para un rollo de 35 mm y averigua cómo entregarlo.':
    poem?'Localiza Aire y Eco, compara sus cortes de verso y abre la nota.':
    'Ordena las impresiones por tinta y vuelve al orden numérico.';
  const fields = rubric.map(([title,question],i)=>`
    <label>${title}<select name="s${i}" required>
      <option value="">Puntuar</option><option>Pendiente</option>
      ${[0,1,2,3,4].map(n=>'<option>'+n+'</option>').join('')}
    </select></label>
    <label class="question">${lumbre?photo[i]:poem?editorial[i]:question}
      <textarea name="e${i}" rows="2" required placeholder="Evidencia o motivo del pendiente"></textarea>
    </label>`).join('');
  // Los documentos sólo se insertan en srcdoc. No interpolar HTML de las propuestas en el script.
  const frames = pages.map((html,i)=>{
    // Un fragmento relativo en srcdoc toma por base el formulario exterior.
    const local = poem ? html.replaceAll('href="#','href="about:srcdoc#') : html;
    const src = local.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
    return `<section id="v${i}" ${i?'hidden':''}>
      <iframe title="Propuesta ${'AB'[i]}" sandbox="${lumbre?'':'allow-scripts'}" srcdoc="${src}" width="320" height="844"></iframe>
    </section>`;
  }).join('');
  return `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; frame-src 'self' about:; base-uri 'none'; form-action 'none'">
<title>Revisión · ${title}</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#e6e9e5;color:#152e2c;font:15px/1.5 system-ui}
header,nav,main{padding:16px 3vw}header{background:#123631;color:white}
h1{font:normal 32px Georgia;margin:0}p{margin:.45em 0}nav{display:flex;gap:.5rem;flex-wrap:wrap;background:white}
button,select,textarea{font:inherit;color:inherit;background:white;border:1px solid #839490;border-radius:5px;padding:8px}
button{cursor:pointer}button[aria-pressed=true],button[type=submit]{background:#123631;color:white}
main{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:20px}
section{overflow:auto}iframe{display:block;margin:auto;background:white;border:0}
form{background:white;padding:16px;border-radius:8px}fieldset{border:0;margin:0;padding:0}
legend{font-weight:bold;margin-bottom:.7rem}label{display:flex;align-items:center;justify-content:space-between;gap:6px;font-weight:600}
.question{display:block;font-weight:400;margin:6px 0 18px;font-size:14px}
textarea{display:block;width:100%;margin-top:5px}button[type=submit]{width:100%;margin-top:16px}
:focus-visible{outline:3px solid #bb5723;outline-offset:2px}
@media(max-width:840px){main{grid-template-columns:minmax(0,1fr)}iframe{height:75vh}}
</style>
<header><h1>${title}</h1><p>Compara las dos propuestas a ambos anchos. ${task}</p></header>
<nav aria-label="Vista de evaluación">
<button data-view="0" aria-pressed="true">Propuesta A</button><button data-view="1" aria-pressed="false">Propuesta B</button>
<button data-width="320" aria-pressed="true">320 px</button><button data-width="1280" aria-pressed="false">1280 px</button>
</nav>
<main><div style="min-width:0">${frames}</div>
<form novalidate><p>0 indica ausencia y 4 indica cumplimiento sólido. Si falta evidencia, marca Pendiente. Descarga el registro antes de cerrar.</p>
${['A','B'].map((v,i)=>'<fieldset '+(i?'hidden':'')+'><legend>Propuesta '+v+'</legend>'+fields.replaceAll('name="','name="'+v+'-')+'</fieldset>').join('')}
<label>Preferencia<select required name="preferencia"><option value="">Elige</option><option>A</option><option>B</option><option>Empate</option><option>Pendiente</option></select></label>
<p id="quick" aria-live="polite">Para comunicar sólo tu preferencia, elige una opción y comparte el código que aparecerá aquí.</p>
<button type="submit">Descargar evaluación</button><p role="status"></p></form></main>
<script>
const all=s=>[...document.querySelectorAll(s)];
const preference=document.querySelector('[name=preferencia]');
const quick=document.querySelector('#quick'), hint=quick.textContent;
preference.onchange=()=>quick.textContent=preference.value
  ? 'Ficha ${id.slice(0,8)} · '+preference.value : hint;
function view(i){
  for(const s of ['section','fieldset'])all(s).forEach((el,j)=>el.hidden=i!==j);
  all('[data-view]').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
}
all('[data-view]').forEach((el,i)=>el.onclick=()=>view(i));
all('[data-width]').forEach(el=>el.onclick=()=>{
  all('iframe').forEach(frame=>frame.width=el.dataset.width);
  all('[data-width]').forEach(b=>b.setAttribute('aria-pressed',b===el));
});
document.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const form=e.target;
  for(const input of all('select,textarea')){
    if(!input.value.trim()){
      if(input.closest('fieldset'))view(input.name.startsWith('B-')?1:0);
      input.focus();document.querySelector('[role=status]').textContent='Completa el campo marcado.';return;
    }
  }
  const record={id:'${id}',rubrica:${JSON.stringify(dimensions)},datos:Object.fromEntries(new FormData(form))};
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));
  link.download='revision-${id}.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  document.querySelector('[role=status]').textContent='Registro generado en este dispositivo.';
};
</script></html>`;
}

// Cada ensayo usa sólo los dos originales de su encargo.
export function prepareReview(destination,version='0.9.0') {
  if (!['0.9.0','0.9.1','0.9.3','0.9.9'].includes(version)) throw new Error('Versión de ensayo desconocida');
  const lumbre=version==='0.9.9';
  const poem=version==='0.9.3';
  const source = fileURLToPath(new URL('../evaluations/results/',import.meta.url));
  const variants = ['with-skill','without-skill'];
  const treatment=version==='0.9.1'?'mimo-091b-tintas/retry':'mimo-090-tintas/with-skill';
  const paths=lumbre?variants.map(v=>'mimo-099-lumbre/'+v+'/'+v):
    poem?variants.map(v=>'mimo-093-pausa/'+v):[treatment,'mimo-090-tintas/without-skill'];
  const pages = paths.map(v=>readFileSync(join(source,v,'index.html'),'utf8'));
  const first = randomInt(2);
  mkdirSync(destination);
  const key = {};
  for (const index of [first,1-first]) {
    const id = randomUUID();
    key[id] = {A:variants[index],B:variants[1-index]};
    writeFileSync(join(destination,id+'.html'),render(id,[pages[index],pages[1-index]],poem,lumbre),{flag:'wx'});
  }
  writeFileSync(join(destination,'clave.json'),JSON.stringify(key,null,2)+'\n',{flag:'wx'});
  writeFileSync(join(destination,'origen.json'),JSON.stringify({version,paths},null,2)+'\n',{flag:'wx'});
  return Object.keys(key);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if(![3,4].includes(process.argv.length)) throw new Error('Indica una carpeta nueva y opcionalmente 0.9.0, 0.9.1, 0.9.3 o 0.9.9');
  const ids=prepareReview(process.argv[2],process.argv[3]);
  console.log(ids.map(id=>join(realpathSync(process.argv[2]),id+'.html')).join('\n'));
}
