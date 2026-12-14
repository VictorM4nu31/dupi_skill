/* Verificación mínima del sitio de demostración (no forma parte de la entrega) */
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');

const problems = [];

// 1. Etiquetas de bloque balanceadas (aproximado, sin auto-cierre)
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr','path','rect','line','circle','use','stop','polyline','polygon','ellipse']);
const stack = [];
const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/g;
let m;
while ((m = tagRe.exec(html))) {
  const [, close, name, attrs, selfClose] = m;
  const tag = name.toLowerCase();
  if (VOID.has(tag) || selfClose === '/') continue;
  if (close === '/') {
    const top = stack.pop();
    if (top !== tag) problems.push(`Etiqueta desbalanceada: se cierra </${tag}> pero lo abierto era <${top}>`);
  } else {
    stack.push(tag);
  }
}
if (stack.length) problems.push(`Sin cerrar: ${stack.join(', ')}`);

// 2. Ids duplicados
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]);
const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
if (dup.length) problems.push(`Ids duplicados: ${[...new Set(dup)].join(', ')}`);

// 3. Destinos de ancla existentes
const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map(x => x[1]);
[...new Set(hrefs)].forEach(h => { if (!ids.includes(h)) problems.push(`Ancla rota: #${h}`); });

// 4. Etiquetas dentro de SVG con id referenciadas por aria-labelledby
const labelled = [...html.matchAll(/aria-labelledby="([^"]+)"/g)]
  .flatMap(x => x[1].split(/\s+/));
labelled.forEach(id => { if (!ids.includes(id)) problems.push(`aria-labelledby roto: ${id}`); });

// 5. Etiquetas de encabezado en orden
const headings = [...html.matchAll(/<h([1-6])[\s>]/g)].map(x => Number(x[1]));
let prev = 0;
headings.forEach((h, i) => {
  if (prev && h > prev + 1) problems.push(`Salto de encabezado h${prev} -> h${h} en posición ${i}`);
  prev = h;
});

// 6. Sin fuentes remotas
if (/https?:\/\/(?!www\.w3\.org)/.test(html)) problems.push('Hay URL remotas en HTML');
if (/@import|url\(\s*['"]?https?:/.test(css)) problems.push('Hay recursos remotos en CSS');
if (/@font-face/.test(css)) problems.push('Hay @font-face en CSS (el brief prohíbe fuentes remotas)');

// 7. JavaScript: sintaxis
try { new Function(js); } catch (e) { problems.push('Error de sintaxis en script.js: ' + e.message); }

// 8. Sintaxis CSS: llaves balanceadas
const opens = (css.match(/\{/g) || []).length;
const closes = (css.match(/\}/g) || []).length;
if (opens !== closes) problems.push(`CSS: ${opens} llaves abiertas vs ${closes} cerradas`);

// 9. Requisitos del brief presentes en el texto
const must = [
  'portafolio de demostración', 'Cuaderno de barrio', 'Archivo de semillas',
  'Arquitectura editorial y maquetación', 'Fuera de mi rol', '32 páginas',
  'Seis tipos de ficha', 'mara@portfolio.example', 'Representación del proceso',
  'Posiciones estables', 'entrevistas largas'
];
must.forEach(phrase => {
  if (!html.toLowerCase().includes(phrase.toLowerCase())) problems.push('Falta contenido del brief: ' + phrase);
});

// 10. Navegación por teclado
['skip-link', 'tabindex="-1"', 'aria-current', 'focus-visible', 'role="status"']
  .forEach(token => {
    if (!(html.includes(token) || css.includes(token) || js.includes(token))) {
      problems.push('Falta recurso de navegación por teclado: ' + token);
    }
  });

if (problems.length) {
  console.log('PROBLEMAS:');
  problems.forEach(p => console.log(' - ' + p));
  process.exitCode = 1;
} else {
  console.log('OK · sin problemas detectados en la verificación automatizada.');
  console.log(`Encabezados: ${headings.join(' → ')}`);
  console.log(`Anclas internas: ${[...new Set(hrefs)].length} · Ids: ${ids.length}`);
}
