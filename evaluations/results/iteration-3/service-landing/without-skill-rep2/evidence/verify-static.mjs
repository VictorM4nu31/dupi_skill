// Verificación estática de Trazo demo. Ejecutar: node evidence/verify-static.mjs
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(root, f), 'utf8');
const html = read('index.html'), css = read('styles.css'), js = read('script.js');
const checks = [];
const t = (name, ok, detail='') => checks.push({name, ok:!!ok, detail});
t('index.html / styles.css / script.js existen', existsSync(join(root,'index.html')) && existsSync(join(root,'styles.css')) && existsSync(join(root,'script.js')));
t('lang="es"', /<html lang="es">/.test(html));
t('viewport para móvil', /name="viewport"[^>]*width=device-width/.test(html));
t('Sin framework ni recursos externos (http/https en src/href)', !/(src|href)\s*=\s*"https?:\/\//.test(html) && !/@import|url\(\s*https?:/.test(css));
t('Sin <form> que finja enviar', !/<form[\s>]/i.test(html));
t('Correo único .example rotulado demo', (html.match(/hola@trazo\.example/g)||[]).length>=2 && /Dirección de demostración/.test(html) && /no es una dirección real/.test(html));
t('Banner demo visible', /Sitio de demostración/.test(html));
t('Sin precios con moneda ni promesa de conversiones', !/[€$]/.test(html.replace(/&euro;/g,'')) && !/garantizamos (más )?(clientes|conversiones|ventas)/i.test(html) && /Sin promesas de conversión/.test(html));
t('Contenido prioritario: oferta, para quién, entregables, proceso, contacto', ['id="servicio"','id="para-quien"','id="entregables"','id="proceso"','id="contacto"'].every(s=>html.includes(s)));
// Todos los anclas internas apuntan a un id existente
const anchors=[...html.matchAll(/href="#([\w-]+)"/g)].map(m=>m[1]);
const missing=[...new Set(anchors)].filter(a=>!new RegExp(`id="${a}"`).test(html));
t('Todos los enlaces internos (#...) resuelven a un id', missing.length===0, missing.join(',')||anchors.length+' anclas ok');
t('Barra móvil de contacto en CSS', /\.mobile-bar\{display:none/.test(css) && /\.mobile-bar\{display:flex/.test(css));
t('Breakpoints 860px y 360px (cubre 320px)', css.includes('@media (max-width:860px)') && css.includes('@media (max-width:360px)'));
t('Tipografía del sistema, sin fuentes externas', /-apple-system/.test(css) && !/fonts\.googleapis|@font-face/.test(css+html));
t('JS: toggle con aria-expanded, Escape y copiar correo', js.includes('aria-expanded') && js.includes('Escape') && js.includes('clipboard'));
t('Enlaces mailto solo a .example', [...html.matchAll(/href="mailto:([^"?]+)/g)].every(m=>m[1]==='hola@trazo.example'));
let failed=0;
for(const c of checks){ console.log(`${c.ok?'PASS':'FAIL'}  ${c.name}${c.detail?' — '+c.detail:''}`); if(!c.ok) failed++; }
console.log(`\n${checks.length-failed}/${checks.length} checks OK`);
process.exit(failed?1:0);
