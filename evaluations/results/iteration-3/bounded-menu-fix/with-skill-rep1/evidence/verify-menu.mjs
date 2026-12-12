import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';

const dir = path.dirname(fileURLToPath(import.meta.url));
const pageUrl = 'file://' + path.join(dir, '..', 'index.html').replaceAll('\\', '/');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9333;
const proc = spawn(chrome, [
  '--headless=new', `--remote-debugging-port=${port}`,
  '--disable-gpu', '--no-first-run', '--user-data-dir=' + path.join(os.tmpdir(), 'wdi-menu-fix-chrome-profile'),
  'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function getPage() {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find(t => t.type === 'page');
      if (page) return page;
    } catch {}
    await sleep(200);
  }
  throw new Error('No CDP page endpoint');
}
const page = await getPage();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};
function send(method, params = {}) {
  return new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
}
async function evalJs(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
  return r.result?.result?.value;
}
const results = [];
const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });

try {
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: pageUrl });
  await sleep(600);

  const state = () => evalJs(`(() => ({
    hidden: document.querySelector('#navigation').hidden,
    expanded: document.querySelector('#menu-button').getAttribute('aria-expanded'),
    hash: location.hash,
    navVisible: !!(document.querySelector('#navigation').offsetParent || document.querySelector('#navigation').getClientRects().length),
  }))()`);

  let s = await state();
  check('inicial cerrado', s.hidden === true && s.expanded === 'false', JSON.stringify(s));

  await evalJs(`document.querySelector('#menu-button').click(); true`);
  s = await state();
  check('botón abre', s.hidden === false && s.expanded === 'true', JSON.stringify(s));

  const shot = await send('Page.captureScreenshot', { format: 'png' });
  if (shot.result?.data) writeFileSync(path.join(dir, 'menu-open-mobile.png'), Buffer.from(shot.result.data, 'base64'));

  await evalJs(`document.querySelector('a[href="#proyectos"]').click(); true`);
  await sleep(200);
  s = await state();
  check('clic Proyectos cierra y aria-expanded=false', s.hidden === true && s.expanded === 'false' && s.hash === '#proyectos', JSON.stringify(s));

  await evalJs(`document.querySelector('#menu-button').click(); true`);
  await evalJs(`document.querySelector('a[href="#contacto"]').click(); true`);
  await sleep(200);
  s = await state();
  check('clic Contacto cierra y aria-expanded=false', s.hidden === true && s.expanded === 'false' && s.hash === '#contacto', JSON.stringify(s));

  const shot2 = await send('Page.captureScreenshot', { format: 'png' });
  if (shot2.result?.data) writeFileSync(path.join(dir, 'menu-after-link-mobile.png'), Buffer.from(shot2.result.data, 'base64'));
} finally {
  ws.close(); proc.kill();
}
const failed = results.filter(r => !r.ok);
console.log(JSON.stringify(results, null, 2));
writeFileSync(path.join(dir, 'verification.json'), JSON.stringify({
  date: new Date().toISOString(), browser: 'Chrome headless (CDP)', viewport: '390x844 mobile',
  url: pageUrl, results, summary: failed.length ? `FAIL (${failed.length})` : 'PASS',
}, null, 2));
process.exit(failed.length ? 1 : 0);
