const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

let failures = 0;
function check(name, condition, detail) {
  console.log(`${condition ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!condition) failures += 1;
}

// Extract the page's actual <script> (the code under test) and run it
// against a minimal DOM stub seeded from the real markup attributes.
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
check('script block found', Boolean(scriptMatch));

class StubElement {
  constructor(attrs = {}) {
    this.attrs = { ...attrs };
    this.listeners = {};
    this.hidden = 'hidden' in attrs;
  }
  addEventListener(type, fn) {
    (this.listeners[type] ||= []).push(fn);
  }
  click() {
    for (const fn of this.listeners.click || []) fn({ type: 'click' });
  }
  setAttribute(name, value) { this.attrs[name] = String(value); }
  getAttribute(name) { return name in this.attrs ? this.attrs[name] : null; }
}

const buttonMatch = html.match(/<button[^>]*id="menu-button"[^>]*>/);
const initialExpanded = buttonMatch && buttonMatch[0].match(/aria-expanded="([^"]*)"/)?.[1];
const button = new StubElement({ 'aria-expanded': initialExpanded ?? '' });

const links = [...html.matchAll(/<a href="(#[^"]+)">([^<]+)<\/a>/g)].map((m) => {
  const a = new StubElement({ href: m[1] });
  a.href = m[1];
  a.text = m[2];
  return a;
});

const navigation = new StubElement({ hidden: '' });
navigation.querySelectorAll = (sel) => (sel === 'a' ? links : []);

const documentStub = {
  querySelector(sel) {
    if (sel === '#menu-button') return button;
    if (sel === '#navigation') return navigation;
    return null;
  },
};

// Execute the extracted script with the stub as its `document`.
new Function('document', scriptMatch[1])(documentStub);

function state(label) {
  console.log(`STATE ${label}: hidden=${navigation.hidden} aria-expanded=${button.getAttribute('aria-expanded')}`);
  return { hidden: navigation.hidden, expanded: button.getAttribute('aria-expanded') };
}

check('initial state', initialExpanded === 'false' && navigation.hidden === true);

button.click();
let s = state('after button click (open)');
check('button opens menu + aria-expanded=true', s.hidden === false && s.expanded === 'true');

links[0].click();
s = state(`after clicking link ${links[0].href} (${links[0].text})`);
check('link 1 closes menu + aria-expanded=false', s.hidden === true && s.expanded === 'false');

button.click();
s = state('after button click (reopen)');
check('button reopens after link close', s.hidden === false && s.expanded === 'true');

links[1].click();
s = state(`after clicking link ${links[1].href} (${links[1].text})`);
check('link 2 closes menu + aria-expanded=false', s.hidden === true && s.expanded === 'false');

button.click();
button.click();
s = state('after two button clicks');
check('toggle still works (open then close)', s.hidden === true && s.expanded === 'false');

// Preservation: colours, typography, texts and structure untouched.
for (const needle of [
  '#20352d', '#f4eee2', 'Georgia, serif', '#8a3c18',
  'Archivo Sur · demostración', 'Historias que merecen conservarse.',
  'Organizamos archivos y construimos narraciones a partir de sus materiales.',
  'Dirección de demostración: archivo@example.com.',
  '<section id="proyectos">', '<section id="contacto">',
  'aria-controls="navigation"', 'aria-label="Principal"',
]) {
  check(`preserved: ${needle}`, html.includes(needle));
}

console.log(failures === 0 ? 'RESULT: ALL PASS' : `RESULT: ${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
