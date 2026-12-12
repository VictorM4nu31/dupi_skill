import { spawn } from 'node:child_process';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const url = pathToFileURL(path.join(root, 'index.html')).href;
const profile = path.join(here, '.chrome-profile');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const freePort = () => new Promise((res, rej) => {
  const s = createServer();
  s.once('error', rej);
  s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); });
});

const port = await freePort();
await mkdir(profile, { recursive: true });
const proc = spawn(chrome, [
  '--headless=new', '--disable-gpu', '--no-first-run',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  '--window-size=390,844', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const page = list.find(t => t.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('CDP endpoint not available');
}

let id = 0;
const pending = new Map();
let loadWaiter = null;
const wsUrl = await getWs();
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) rej(new Error(JSON.stringify(msg.error))); else res(msg.result);
  }
  if (msg.method === 'Page.loadEventFired' && loadWaiter) { const w = loadWaiter; loadWaiter = null; w(); }
};
const send = (method, params = {}) => new Promise((res, rej) => {
  const mid = ++id; pending.set(mid, { res, rej });
  ws.send(JSON.stringify({ id: mid, method, params }));
});
const evaluate = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + JSON.stringify(r.exceptionDetails.exception?.description || ''));
  return r.result.value;
};
const shot = async (name) => {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  await writeFile(path.join(here, name), Buffer.from(r.data, 'base64'));
};
const state = () => evaluate(`(() => {
  const b = document.querySelector('#menu-button');
  const n = document.querySelector('#navigation');
  return { hidden: n.hidden, ariaExpanded: b.getAttribute('aria-expanded'),
           navDisplay: getComputedStyle(n).display, hash: location.hash,
           viewport: [innerWidth, innerHeight] };
})()`);

const results = { url, method: 'Chrome headless via CDP (no Playwright installed)', steps: {} };
try {
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const loaded = new Promise(r => { loadWaiter = r; });
  await send('Page.navigate', { url });
  await Promise.race([loaded, sleep(5000)]);

  results.steps.initial = await state();
  await evaluate(`document.querySelector('#menu-button').click()`);
  results.steps.afterOpenClick = await state();
  await shot('menu-open.png');

  await evaluate(`document.querySelector('#navigation a[href=\"#proyectos\"]').click()`);
  results.steps.afterProyectosLink = await state();
  await shot('menu-closed-after-proyectos.png');

  await evaluate(`document.querySelector('#menu-button').click()`);
  results.steps.afterReopen = await state();
  await evaluate(`document.querySelector('#navigation a[href=\"#contacto\"]').click()`);
  results.steps.afterContactoLink = await state();
  await shot('menu-closed-after-contacto.png');

  results.checks = {
    open_sets_aria_true: results.steps.afterOpenClick.ariaExpanded === 'true' && results.steps.afterOpenClick.hidden === false,
    proyectos_closes_and_aria_false: results.steps.afterProyectosLink.hidden === true && results.steps.afterProyectosLink.ariaExpanded === 'false' && results.steps.afterProyectosLink.hash === '#proyectos',
    contacto_closes_and_aria_false: results.steps.afterContactoLink.hidden === true && results.steps.afterContactoLink.ariaExpanded === 'false' && results.steps.afterContactoLink.hash === '#contacto',
  };
  results.allPassed = Object.values(results.checks).every(Boolean);
} finally {
  try { ws.close(); } catch {}
  proc.kill();
  await sleep(500);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
await writeFile(path.join(here, 'verification.json'), JSON.stringify(results, null, 2) + '\n');
console.log(JSON.stringify(results, null, 2));
if (!results.allPassed) process.exitCode = 1;
