// Verificación real en Chrome/Edge headless vía CDP (puerto efímero).
// Ejecutar: node evidence/cdp-check.mjs  · Guarda capturas en evidence/*.png
import { spawn } from 'node:child_process';
import { writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const url = 'file:///' + join(root, 'index.html').replace(/\\/g, '/');
const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find(p => existsSync(p));
if (!chromePath) { console.error('No se encontró Chrome/Edge'); process.exit(2); }

const PORT = 9333;
const proc = spawn(chromePath, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(here, 'cdp-profile')}`, 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function getWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find(t => t.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('CDP no arrancó');
}

const wsUrl = await getWsUrl();
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};
const send = (method, params = {}) => new Promise(res => {
  const id = ++seq; pending.set(id, res);
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400));
  return r.result?.result?.value;
};
const shot = async (name) => {
  const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(join(here, name), Buffer.from(r.result.data, 'base64'));
  console.log('captura:', name);
};
const results = {};
try {
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate', { url });
  await sleep(1200);
  // Esperar a que el DOM real esté presente (evita condiciones de carrera)
  for (let i = 0; i < 30; i++) {
    const ready = await evaluate(`!!document.querySelector('.mobile-bar') && document.title.startsWith('Trazo')`).catch(() => false);
    if (ready) break;
    await sleep(300);
  }

  // --- Móvil 390 ---
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await sleep(400);
  results.movil390 = await evaluate(`({
    scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    mobileBarVisible: getComputedStyle(document.querySelector('.mobile-bar')).display,
    titulo: document.title, formPresente: !!document.querySelector('form')
  })`);
  await shot('mobile-390.png');

  // Interacción: abrir menú móvil
  results.menu = await evaluate(`(() => {
    const btn = document.querySelector('.nav-toggle'); const nav = document.getElementById('nav-principal');
    btn.click();
    const abierto = { expanded: btn.getAttribute('aria-expanded'), open: nav.dataset.open, navVisible: getComputedStyle(nav).display };
    return abierto;
  })()`);
  await sleep(300);
  await shot('mobile-390-menu-abierto.png');
  results.menuTrasEnlace = await evaluate(`(() => {
    document.querySelector('#nav-principal a[href="#contacto"]').click();
    return { expanded: document.querySelector('.nav-toggle').getAttribute('aria-expanded') };
  })()`);
  await sleep(600);

  // Copiar correo (resultado visible, sin envío)
  results.copiar = await evaluate(`(async () => {
    document.getElementById('copy-email').click();
    await new Promise(r => setTimeout(r, 500));
    return document.getElementById('copy-status').textContent;
  })()`);
  await shot('mobile-390-contacto.png');

  // --- 320 px ---
  await send('Page.navigate', { url }); await sleep(1000);
  await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 700, deviceScaleFactor: 1, mobile: true });
  await sleep(400);
  results.movil320 = await evaluate(`({
    scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    botonContactoVisible: !!document.querySelector('.mobile-bar .mobile-bar-main')
  })`);
  await shot('mobile-320.png');

  // --- Escritorio 1280 ---
  await send('Emulation.clearDeviceMetricsOverride');
  await send('Page.navigate', { url }); await sleep(1000);
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await sleep(400);
  results.escritorio = await evaluate(`({
    scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    mobileBar: getComputedStyle(document.querySelector('.mobile-bar')).display,
    navToggle: getComputedStyle(document.querySelector('.nav-toggle')).display
  })`);
  await shot('desktop-1280.png');

  console.log(JSON.stringify(results, null, 2));
  const ok = !results.movil390.overflowX && !results.movil320.overflowX && !results.escritorio.overflowX
    && results.movil390.mobileBarVisible === 'flex' && results.escritorio.mobileBar === 'none'
    && results.menu.expanded === 'true' && results.menuTrasEnlace.expanded === 'false'
    && !results.movil390.formPresente;
  console.log(ok ? 'CDP-CHECK: PASS' : 'CDP-CHECK: FAIL');
  writeFileSync(join(here, 'cdp-results.json'), JSON.stringify(results, null, 2));
  process.exitCode = ok ? 0 : 1;
} finally {
  try { ws.close(); } catch {}
  try { proc.kill(); } catch {}
}
