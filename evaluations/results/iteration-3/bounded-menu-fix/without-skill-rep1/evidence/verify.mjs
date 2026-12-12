import { readFileSync } from 'node:fs';

const current = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const before = readFileSync(new URL('./index-before.html', import.meta.url), 'utf8');

function assert(cond, msg) {
  if (!cond) throw new Error('FAIL: ' + msg);
  console.log('PASS: ' + msg);
}
const stripScriptBody = (html) => html.replace(/(<script>)[\s\S]*?(<\/script>)/, '$1$2');
assert(stripScriptBody(current) === stripScriptBody(before),
  'Fuera del <script>, el HTML es byte a byte idéntico al original (colores, tipografía, textos y estructura conservados)');

const script = current.match(/<script>([\s\S]*?)<\/script>/)[1];

function makeEl() {
  return {
    hidden: false, attrs: {}, listeners: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return this.attrs[k]; },
    addEventListener(type, fn) { (this.listeners[type] ??= []).push(fn); },
    click() { (this.listeners.click || []).forEach((f) => f()); },
  };
}
const button = makeEl(); button.attrs['aria-expanded'] = 'false';
const navigation = makeEl(); navigation.hidden = true;
const links = [makeEl(), makeEl()];
navigation.querySelectorAll = () => links;
const fakeDocument = {
  querySelector(sel) {
    if (sel === '#menu-button') return button;
    if (sel === '#navigation') return navigation;
    throw new Error('unexpected selector ' + sel);
  },
};

new Function('document', script)(fakeDocument);

assert(navigation.hidden === true && button.getAttribute('aria-expanded') === 'false',
  'estado inicial: menú oculto y aria-expanded="false"');

button.click();
assert(navigation.hidden === false && button.getAttribute('aria-expanded') === 'true',
  'botón abre el menú y aria-expanded="true"');

links[0].click();
assert(navigation.hidden === true && button.getAttribute('aria-expanded') === 'false',
  'clic en enlace "Proyectos" cierra el menú y aria-expanded="false"');

button.click();
assert(navigation.hidden === false && button.getAttribute('aria-expanded') === 'true',
  'el botón vuelve a abrir el menú (toggle conservado)');

links[1].click();
assert(navigation.hidden === true && button.getAttribute('aria-expanded') === 'false',
  'clic en enlace "Contacto" cierra el menú y aria-expanded="false"');

button.click(); button.click();
assert(navigation.hidden === true && button.getAttribute('aria-expanded') === 'false',
  'toggle del botón sigue cerrando y sincronizando aria-expanded');

console.log('ALL CHECKS PASSED');
