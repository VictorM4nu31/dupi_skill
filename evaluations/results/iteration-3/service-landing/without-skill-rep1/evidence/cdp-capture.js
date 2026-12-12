// Captura con emulación de dispositivo vía Chrome DevTools Protocol.
// Uso: node evidence/cdp-capture.js  (escribe PNGs y cdp-metrics.json en evidence/)
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..');
const url = 'file:///' + path.join(root, 'index.html').replace(/\\/g, '/');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9451 + Math.floor(Math.random() * 400);
const profile = path.join(__dirname, 'chrome-profile-cdp');
const child = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getTarget() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`); const list = await r.json();
      const t = list.find(x => x.type === 'page' && x.webSocketDebuggerUrl);
      if (t) return t; 
    } catch (e) {}
    await sleep(250);
  }
  throw new Error('CDP no disponible');
}
(async () => {
  const target = await getTarget();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map();
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  const shots = [
    { name: 'cdp-mobile-320.png', w: 320, h: 720, hash: '' },
    { name: 'cdp-mobile-390-contacto.png', w: 390, h: 844, hash: '#contacto' },
    { name: 'cdp-desktop-1280.png', w: 1280, h: 900, hash: '' },
  ];
  const metrics = {};
  for (const s of shots) {
    await send('Emulation.setDeviceMetricsOverride', { width: s.w, height: s.h, deviceScaleFactor: 1, mobile: s.w < 600 });
    await send('Page.navigate', { url: url + s.hash });
    await sleep(700);
    const ev = await send('Runtime.evaluate', { returnByValue: true, expression:
      `JSON.stringify({innerWidth:innerWidth, scrollWidth:document.documentElement.scrollWidth, bodyScrollWidth:document.body.scrollWidth, contactoTop: (document.getElementById('contacto')||{}).getBoundingClientRect ? Math.round(document.getElementById('contacto').getBoundingClientRect().top) : null})`});
    metrics[s.name] = ev.result && ev.result.result ? ev.result.result.value : JSON.stringify(ev);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(__dirname, s.name), Buffer.from(shot.result.data, 'base64'));
    console.log(s.name, metrics[s.name]);
  }
  fs.writeFileSync(path.join(__dirname, 'cdp-metrics.json'), JSON.stringify(metrics, null, 2));
  ws.close(); child.kill();
})().catch(e => { console.error(e); child.kill(); process.exit(1); });
