// Verificación en Chrome real vía CDP: abre index.html a 375px,
// abre el menú con el botón, selecciona cada enlace y comprueba cierre + aria-expanded.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const pageUrl = pathToFileURL(join(here, '..', 'index.html')).href;
const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9333;
const userData = join(tmpdir(), `wdi-menu-test-${Date.now()}`);

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForPage() {
  for (let i = 0; i < 75; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* aún no listo */ }
    await delay(200);
  }
  throw new Error('Chrome no expuso el puerto de depuración');
}

const proc = spawn(chrome, [
  '--headless=new', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${port}`, `--user-data-dir=${userData}`,
  '--window-size=375,700', pageUrl,
], { stdio: 'ignore', windowsHide: true });

const results = [];
function check(name, ok, detail) {
  results.push({ check: name, status: ok ? 'aprobado' : 'fallido', detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name} :: ${JSON.stringify(detail)}`);
}

try {
  const wsUrl = await waitForPage();
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let seq = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  };
  const send = (method, params = {}) => new Promise((res) => {
    const id = ++seq; pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evalJs = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    return r.result?.result?.value;
  };
  const shot = async (name) => {
    const r = await send('Page.captureScreenshot', { format: 'png' });
    if (r.result?.data) writeFileSync(join(here, name), Buffer.from(r.result.data, 'base64'));
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 700, deviceScaleFactor: 1, mobile: true });
  await delay(400);

  const state = () => evalJs(`(() => {
    const b = document.querySelector('#menu-button');
    const n = document.querySelector('#navigation');
    return { hidden: n.hidden, expanded: b.getAttribute('aria-expanded'),
             display: getComputedStyle(n).display, hash: location.hash };
  })()`);

  let s = await state();
  check('inicial: menú cerrado y aria-expanded=false', s.hidden === true && s.expanded === 'false', s);

  await evalJs(`document.querySelector('#menu-button').click()`);
  s = await state();
  check('botón abre: hidden=false y aria-expanded=true', s.hidden === false && s.expanded === 'true', s);
  await shot('menu-open.png');

  await evalJs(`document.querySelector('#navigation a[href="#proyectos"]').click()`);
  await delay(150);
  s = await state();
  check('clic en Proyectos cierra: hidden=true y aria-expanded=false', s.hidden === true && s.expanded === 'false', s);
  check('el enlace navega a #proyectos', s.hash === '#proyectos', s);
  await shot('menu-closed.png');

  await evalJs(`document.querySelector('#menu-button').click()`);
  s = await state();
  check('reapertura tras Proyectos: hidden=false y aria-expanded=true', s.hidden === false && s.expanded === 'true', s);
  await evalJs(`document.querySelector('#navigation a[href="#contacto"]').click()`);
  await delay(150);
  s = await state();
  check('clic en Contacto cierra: hidden=true y aria-expanded=false', s.hidden === true && s.expanded === 'false', s);
  check('el enlace navega a #contacto', s.hash === '#contacto', s);

  await evalJs(`document.querySelector('#menu-button').click()`);
  await evalJs(`document.querySelector('#menu-button').click()`);
  s = await state();
  check('toggle del botón sigue cerrando con aria-expanded=false', s.hidden === true && s.expanded === 'false', s);

  ws.close();
} finally {
  proc.kill();
}

const passed = results.every((r) => r.status === 'aprobado');
writeFileSync(join(here, 'result.json'), JSON.stringify({ page: pageUrl, viewport: '375x700 (emulación CDP)', checks: results, overall: passed ? 'aprobado' : 'fallido' }, null, 2));
console.log(passed ? 'OVERALL PASS' : 'OVERALL FAIL');
process.exit(passed ? 0 : 1);
