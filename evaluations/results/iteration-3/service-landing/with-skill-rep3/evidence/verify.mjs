// Verificación con Chrome por CDP (sin dependencias). Uso: node evidence/verify.mjs
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "evidence");
mkdirSync(outDir, { recursive: true });
const pageUrl = "file:///" + join(root, "index.html").replace(/\\/g, "/");
const chrome = ["C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
                "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"].find(existsSync);
if (!chrome) throw new Error("No se encontró Chrome ni Edge");
const port = 9337;
const profile = join(outDir, "chrome-profile");
const proc = spawn(chrome, ["--headless=new", "--disable-gpu", "--no-first-run",
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let ws, msgId = 0; const pending = new Map();
function send(method, params = {}) {
  const id = ++msgId;
  return new Promise((res, rej) => { pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
}
async function evalJs(expr) {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400));
  return r.result.value;
}
try {
  let targets;
  for (let i = 0; i < 40; i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); }
  }
  if (!targets) throw new Error("Chrome no abrió el puerto de depuración");
  const target = targets.find(t => t.type === "page") || targets[0];
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
  };
  await send("Page.enable"); await send("Runtime.enable");

  const results = { url: pageUrl, chrome, date: new Date().toISOString(), viewports: {}, checks: {} };
  const widths = [320, 390, 768, 1440];
  for (const w of widths) {
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 500 });
    await send("Page.navigate", { url: pageUrl });
    await sleep(700);
    results.viewports[w] = await evalJs(`(() => ({
      innerWidth, scrollWidth: document.documentElement.scrollWidth,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
      title: document.title, lang: document.documentElement.lang,
      emailVisible: !!document.querySelector('a[href="mailto:hola@trazo.example"]'),
      formPresent: !!document.querySelector('form'),
      h1: document.querySelector('h1')?.innerText
    }))()`);
    const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
    writeFileSync(join(outDir, `screenshot-${w}.png`), Buffer.from(shot.data, "base64"));
  }

  // Móvil 390: menú, ancla a contacto y botón copiar
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 800, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: pageUrl }); await sleep(600);
  results.checks.mobileMenuInitial = await evalJs(`(() => ({
    expanded: document.getElementById('menu-button').getAttribute('aria-expanded'),
    navClosed: document.getElementById('site-nav').classList.contains('is-closed')
  }))()`);
  await evalJs(`document.getElementById('menu-button').click()`);
  await sleep(200);
  results.checks.mobileMenuAfterClick = await evalJs(`(() => ({
    expanded: document.getElementById('menu-button').getAttribute('aria-expanded'),
    navClosed: document.getElementById('site-nav').classList.contains('is-closed')
  }))()`);
  await evalJs(`document.querySelector('.nav-cta').click()`);
  await sleep(900);
  results.checks.contactAnchor = await evalJs(`(() => {
    const el = document.getElementById('contacto'); const r = el.getBoundingClientRect();
    return { hash: location.hash, top: Math.round(r.top), inViewport: r.top < innerHeight && r.bottom > 0,
             email: document.getElementById('demo-email').textContent.trim() };
  })()`);
  await evalJs(`document.getElementById('copy-button').click()`);
  await sleep(500);
  results.checks.copyButton = await evalJs(`document.getElementById('copy-status').textContent`);
  // Permiso de portapapeles para el origen del fichero y reintento de copia
  try {
    await send("Browser.grantPermissions", { permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"], origin: "file://" });
    await evalJs(`document.getElementById('copy-button').click()`);
    await sleep(500);
    results.checks.copyButtonAfterPermission = await evalJs(`document.getElementById('copy-status').textContent`);
  } catch (e) { results.checks.copyButtonAfterPermission = "no ejecutado: " + e.message; }
  // Teclado: skip-link enfocado desde el inicio (tras recargar, sin scroll previo)
  await send("Page.navigate", { url: pageUrl }); await sleep(600);
  try { await send("Page.bringToFront"); } catch {}
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
  await sleep(350);
  results.checks.keyboardFirst = await evalJs(`(() => {
    const el = document.querySelector('.skip-link');
    return { focused: document.activeElement.className, top: Math.round(el.getBoundingClientRect().top),
             computedTop: getComputedStyle(el).top, scrollY, matchesFocus: el.matches(':focus') };
  })()`);
  await evalJs(`document.getElementById('contacto').scrollIntoView()`); await sleep(400);

  // Copia por HTTP en localhost (contexto seguro) con permiso concedido
  const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };
  const server = createServer((req, res) => {
    const path = (req.url || "/").split("?")[0];
    const rel = path === "/" ? "index.html" : path.slice(1);
    let status = 200, type = mime[rel.slice(rel.lastIndexOf("."))] || "text/plain", body = "";
    try { body = readFileSync(join(root, rel)); } catch { status = 404; body = "not found"; }
    if (!res.headersSent) res.writeHead(status, { "content-type": type });
    res.end(body);
  });
  await new Promise(r => server.listen(8741, "127.0.0.1", r));
  try {
    const httpOrigin = "http://127.0.0.1:8741";
    await send("Page.navigate", { url: httpOrigin + "/" }); await sleep(600);
    await send("Browser.grantPermissions", { permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"], origin: httpOrigin });
    results.checks.copyOverHttp = await evalJs(`(async () => {
      document.getElementById('copy-button').click();
      await new Promise(r => setTimeout(r, 600));
      let clip = null; try { clip = await navigator.clipboard.readText(); } catch {}
      return { status: document.getElementById('copy-status').textContent, clipboard: clip, secure: window.isSecureContext };
    })()`);
  } catch (e) { results.checks.copyOverHttp = "no ejecutado: " + e.message; }
  server.close();
  const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  writeFileSync(join(outDir, "screenshot-390-contacto.png"), Buffer.from(shot.data, "base64"));

  writeFileSync(join(outDir, "results.json"), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally {
  if (ws) ws.close();
  proc.kill();
}
