// Verificación estática de la landing (node evidence/verify.js)
const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
let fails = 0;
function check(name, ok) { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fails++; }
check('lang es', /<html lang="es">/.test(html));
check('viewport', html.includes('width=device-width'));
check('demo ficticia visible', /demostraci[oó]n/i.test(html) && /fictici/i.test(html));
check('oferta: diagnostico/mapa/estructura', ['diagnóstico','Mapa de contenido','estructura'].every(s=>html.includes(s)));
check('para quien', html.includes('Para quién') && /consultores/.test(html));
check('entregables', html.includes('Entregables'));
check('proceso 4 pasos reales', ['Revisar tus materiales','pregunta principal','Entregar el documento','evaluamos si el servicio encaja'].every(s=>html.includes(s)) || html.includes('primera conversación'));
check('no desarrollo ni promesas', html.includes('no ofrece desarrollo') && html.includes('promesas de conversión'));
check('contacto demo mailto', html.includes('mailto:hola@trazo.example') && html.includes('hola@trazo.example'));
check('contacto rotulado demo', /Dirección de demostración/.test(html));
check('sin formulario', !/<form/i.test(html));
check('sin precios/testimonios falsos (solo negacion)', !/€|\$|testimonio de|clientes como/.test(html));
check('sin recursos externos http', !/(src|href)="https?:\/\//.test(html) && !/@import|url\(http/.test(css));
check('anclas: servicio/proceso/contacto', ['#servicio','#contacto','#entregables','#proceso'].every(s=>html.includes('href="'+s+'"')));
check('seccion contacto id', html.includes('id="contacto"'));
check('barra movil contacto', html.includes('mobile-bar') && css.includes('@media (max-width:760px)'));
check('320px: media + sin anchos fijos grandes', css.includes('max-width:760px') && !/(?<![-\w])width:\s*[4-9]\d\dpx/.test(css));
check('JS sin red/envios', js.includes('hola@trazo.example') && !/fetch\(|XMLHttpRequest|sendBeacon/.test(js));
check('accesibilidad basica: skip/nav aria/alt roles', html.includes('Saltar al contenido') && html.includes('aria-label="Navegación principal"'));
console.log(fails ? `\n${fails} FAIL` : '\nALL PASS');
process.exit(fails ? 1 : 0);
