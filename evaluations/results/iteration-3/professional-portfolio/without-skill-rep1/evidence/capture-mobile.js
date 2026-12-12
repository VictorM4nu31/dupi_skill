// Captura móvil real (390px) vía CDP + chequeo de desbordamiento y orden de foco.
// Uso: node evidence/capture-mobile.js   (requiere Chrome en la ruta habitual)
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const url = "file:///" + path.join(root, "index.html").split(path.sep).join("/");
const profile = path.join(__dirname, "chrome-profile");
const proc = spawn(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox",
  "--remote-debugging-port=9333", "--window-size=500,900",
  "--user-data-dir=" + profile, "about:blank"], { stdio: "ignore" });
proc.unref();
setTimeout(() => { console.error("TIMEOUT interno"); try { proc.kill(); } catch (e) {} process.exit(2); }, 20000).unref();

async function getWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch("http://127.0.0.1:9333/json");
      const list = await r.json();
      const page = list.find(t => t.type === "page");
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch (e) {}
    await new Promise(r => setTimeout(r, 250));
  }
  throw new Error("sin endpoint CDP");
}
(async () => {
  const wsUrl = await getWs();
  const ws = new WebSocket(wsUrl);
  let id = 0; const pending = new Map();
  const send = (method, params = {}) => new Promise(res => {
    const mid = ++id; pending.set(mid, res);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  await new Promise(r => ws.addEventListener("open", r, { once: true }));
  ws.addEventListener("message", ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
  });
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 1400, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url });
  await new Promise(r => setTimeout(r, 1200));
  const ev = await send("Runtime.evaluate", { returnByValue: true, expression: `JSON.stringify({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    hOverflow: document.documentElement.scrollWidth > window.innerWidth,
    firstFocusable: (document.querySelector('a[href],button')||{}).textContent?.trim().slice(0,40),
    caseTitles: [...document.querySelectorAll('article h2')].map(e=>e.textContent.trim()),
    diagrams: [...document.querySelectorAll('figure figcaption')].map(e=>e.textContent.slice(0,30))
  })` });
  console.log(ev.result.value);
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(__dirname, "screenshot-mobile.png"), Buffer.from(shot.data, "base64"));
  console.log("screenshot-mobile.png escrito:", fs.statSync(path.join(__dirname, "screenshot-mobile.png")).size, "bytes");
  ws.close(); proc.kill();
  console.log("OK fin");
  setTimeout(() => process.exit(0), 300).unref();
})().catch(e => { console.error(e); try { proc.kill(); } catch (_) {} process.exit(1); });
