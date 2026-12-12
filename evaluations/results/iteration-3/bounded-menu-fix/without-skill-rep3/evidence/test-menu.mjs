import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!script) throw new Error('script not found');

function makeEl() {
  const listeners = {};
  return {
    hidden: true,
    attrs: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return this.attrs[k]; },
    addEventListener(type, fn) { (listeners[type] ??= []).push(fn); },
    click() { (listeners.click ?? []).forEach((fn) => fn()); },
  };
}
const button = makeEl();
button.attrs = { 'aria-expanded': 'false' };
const nav = makeEl();
nav.hidden = true;
const links = [makeEl(), makeEl()];
nav.querySelectorAll = (sel) => (sel === 'a' ? links : []);

const documentMock = {
  querySelector(sel) {
    if (sel === '#menu-button') return button;
    if (sel === '#navigation') return nav;
    throw new Error(`unexpected selector ${sel}`);
  },
};

new Function('document', script)(documentMock);

const results = [];
function check(name, cond) {
  results.push(`${cond ? 'PASS' : 'FAIL'}: ${name}`);
  if (!cond) process.exitCode = 1;
}

check('initial: hidden=true, aria-expanded=false', nav.hidden === true && button.getAttribute('aria-expanded') === 'false');
button.click();
check('after button click: hidden=false, aria-expanded=true', nav.hidden === false && button.getAttribute('aria-expanded') === 'true');
links[0].click();
check('after link 1 click: hidden=true, aria-expanded=false', nav.hidden === true && button.getAttribute('aria-expanded') === 'false');
button.click();
check('reopen: hidden=false, aria-expanded=true', nav.hidden === false && button.getAttribute('aria-expanded') === 'true');
links[1].click();
check('after link 2 click: hidden=true, aria-expanded=false', nav.hidden === true && button.getAttribute('aria-expanded') === 'false');

// Preservation checks (static, exact strings from original)
const preserved = [
  'color: #20352d', 'background: #f4eee2', 'font-family: Georgia, serif',
  'Archivo Sur · demostración', 'Historias que merecen conservarse.',
  'Organizamos archivos y construimos narraciones a partir de sus materiales.',
  'Dirección de demostración: archivo@example.com.',
  'href="#proyectos"', 'href="#contacto"',
];
for (const s of preserved) check(`preserved: ${JSON.stringify(s)}`, html.includes(s));

console.log(results.join('\n'));
