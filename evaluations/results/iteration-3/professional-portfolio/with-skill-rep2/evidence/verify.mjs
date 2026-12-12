// Verificación con Chrome headless vía CDP (sin dependencias externas).
// Uso: node evidence/verify.mjs   (desde la raíz del proyecto)
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const url = "file:///" + root.replaceAll("\\", "/") + "/index.html";
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const port = 10000 + Math.floor(Math.random() * 20000);
const profile = path.join(os.tmpdir(), "wdi-chrome-profile-" + Date.now());
const proc = spawn(chrome, [
  "--headless=new", "--disable-gpu", "--no-sandbox",
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  "--window-size=1440,1000", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function waitTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const t = list.find(x => x.type === "page");
      if (t) return t;
    } catch {}
    await sleep(250);
  }
  throw new Error("CDP sin destino");
}

const results = { url, date: new Date().toISOString(), checks: [], errors: [] };
function check(name, ok, detail) {
  results.checks.push({ name, status: ok ? "aprobado" : "fallido", detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name} — ${detail}`);
}

let ws, seq = 0; const pending = new Map();
function send(method, params = {}) {
  const id = ++seq;
  return new Promise((res, rej) => {
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function ev(expr) {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 500));
  return r.result.value;
}
async function key(type, keyName, code, vk) {
  await send("Input.dispatchKeyEvent", { type, key: keyName, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
}
async function pressTab() { await key("rawKeyDown", "Tab", "Tab", 9); await key("keyUp", "Tab", "Tab", 9); await sleep(60); }
async function pressEnter() { await key("rawKeyDown", "Enter", "Enter", 13); await key("keyUp", "Enter", "Enter", 13); await sleep(150); }
async function pressSpace() { await key("rawKeyDown", " ", "Space", 32); await key("keyUp", " ", "Space", 32); await sleep(150); }

try {
  const target = await waitTarget();
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      const p = pending.get(d.id); pending.delete(d.id);
      if (d.error) p.rej(new Error(JSON.stringify(d.error))); else p.res(d.result);
    } else if (d.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(d.params.type)) {
      results.errors.push(d.params.type + ": " + (d.params.args || []).map(a => a.value || a.description || "").join(" "));
    } else if (d.method === "Runtime.exceptionThrown") {
      results.errors.push("exception: " + (d.params.exceptionDetails?.text || ""));
    }
  };
  await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable").catch(() => {});
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url });
  await sleep(900);

  const basics = await ev(`({
    title: document.title, lang: document.documentElement.lang,
    h1: document.querySelectorAll('h1').length,
    main: !!document.querySelector('main'), header: !!document.querySelector('header'), footer: !!document.querySelector('footer'),
    navs: document.querySelectorAll('nav').length,
    firstFocusable: (()=>{const e=document.querySelector('.skip-link'); return e ? e.getAttribute('href') : null})(),
    remote: [...document.querySelectorAll('[src],[href]')].map(e=>e.getAttribute('src')||e.getAttribute('href')).filter(u=>u && /^https?:\\/\\//.test(u)),
    imgs: document.images.length,
    demoText: document.body.innerText.includes('ficticios'),
    rol1: document.body.innerText.includes('No') && document.body.innerText.includes('realicé las entrevistas'),
    mailto: [...document.querySelectorAll('a[href^=mailto]')].map(a=>a.getAttribute('href')),
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  })`);
  check("Título/lang/h1/landmarks", basics.lang === "es" && basics.h1 === 1 && basics.main && basics.header && basics.footer, JSON.stringify(basics));
  check("Sin recursos remotos ni imágenes fingidas", basics.remote.length === 0 && basics.imgs === 0, `remotos=${JSON.stringify(basics.remote)} imgs=${basics.imgs}`);
  check("Identificación demo + rol con exclusión explícita", basics.demoText && basics.rol1, "contiene 'ficticios' y 'No realicé las entrevistas'");
  check("Contacto demo mailto .example", basics.mailto.some(u => u.includes("mara@portfolio.example")), JSON.stringify(basics.mailto));
  check("scroll-behavior suave (sin expresión reducida)", basics.scrollBehavior === "smooth", basics.scrollBehavior);

  // --- Recorrido por teclado real (Tab) ---
  await ev(`document.body.focus(); window.scrollTo(0,0);`);
  const stops = [];
  for (let i = 0; i < 90; i++) {
    await pressTab();
    const a = await ev(`(()=>{const e=document.activeElement; if(!e||e===document.body) return null;
      return {tag:e.tagName, text:(e.innerText||e.getAttribute('aria-label')||e.value||'').trim().slice(0,60), href:e.getAttribute&&e.getAttribute('href'),
        pressed:e.getAttribute&&e.getAttribute('aria-pressed'),
        outline:getComputedStyle(e).outlineStyle+'/'+getComputedStyle(e).outlineWidth, id:e.id||null}})()`);
    if (!a) { stops.push({ tag: "BODY-END" }); break; }
    stops.push(a);
    const ids = stops.map(s => s.id);
    // Seguir hasta ver ambos botones de la ficha: son el control interactivo más profundo
    if (ids.includes("btn-ficha-corta") && ids.includes("btn-ficha-larga")) { await pressTab(); break; }
  }
  results.tabStops = stops;
  const seqText = stops.map(s => s.href || s.id || s.tag).join(" > ");
  check("Primer Tab = skip link a #contenido", stops[0]?.href === "#contenido", seqText.slice(0, 220));
  const navIdx = ["#proyectos", "#metodo", "#contacto"].map(h => stops.findIndex(s => s.href === h));
  check("Nav alcanzable en orden Proyectos→Método→Contacto", navIdx.every((v, i) => v >= 0 && (i === 0 || v > navIdx[i - 1])), navIdx.join(","));
  const focusVisible = stops.slice(0, 6).every(s => s.outline && !s.outline.startsWith("none"));
  check("Foco visible (outline no none tras Tab)", focusVisible, stops.slice(0, 6).map(s => s.outline).join(" | "));
  const allButtons = await ev(`[...document.querySelectorAll('button')].map(b=>b.id)`);
  const seenButtons = stops.filter(s => s.tag === "BUTTON").map(s => s.id);
  check("Botones de ficha alcanzables por Tab", allButtons.every(id => seenButtons.includes(id)), `vistos=${seenButtons.join(",")} esperados=${allButtons.join(",")}`);

  // --- Ficha interactiva con teclado (foco + Space) ---
  await ev(`document.getElementById('btn-ficha-corta').focus()`);
  await pressSpace();
  const ficha = await ev(`({name: document.querySelector('[data-ficha-name]').textContent,
    short: document.getElementById('btn-ficha-corta').getAttribute('aria-pressed'),
    long: document.getElementById('btn-ficha-larga').getAttribute('aria-pressed'),
    status: document.getElementById('ficha-status').textContent,
    extraHidden: [...document.querySelectorAll('[data-extra-line]')].every(e=>e.hidden)})`);
  check("Ficha: Space en 'Nombre corto' actualiza nombre/aria-pressed/estado", ficha.name === "Tomate" && ficha.short === "true" && ficha.long === "false" && ficha.extraHidden, JSON.stringify(ficha));
  await ev(`document.getElementById('btn-ficha-larga').focus()`); await pressSpace();
  const ficha2 = await ev(`document.querySelector('[data-ficha-name]').textContent`);
  check("Ficha: vuelve a nombre largo", ficha2.includes("Corazón de la Sierra"), ficha2);

  // --- Ancla principal con Enter ---
  // Con movimiento reducido el scroll es instantáneo: así se prueba el destino
  // sin depender de la duración de la animación suave en headless (ya verificada arriba).
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await ev(`window.scrollTo(0,0); document.querySelector('a[href="#proyectos"]').focus()`);
  await pressEnter();
  for (let i = 0; i < 25; i++) { await sleep(200); const t = await ev(`document.getElementById('proyectos').getBoundingClientRect().top`); if (t >= 0 && t < 220) break; }
  await send("Emulation.setEmulatedMedia", { features: [] });
  const anchor = await ev(`({hash: location.hash, y: Math.round(scrollY),
    targetTop: Math.round(document.getElementById('proyectos').getBoundingClientRect().top),
    marginTop: getComputedStyle(document.getElementById('proyectos')).scrollMarginTop})`);
  check("Enter en 'Proyectos' lleva a #proyectos sin tapar por header sticky", anchor.hash === "#proyectos" && anchor.targetTop >= 0 && anchor.targetTop < 220, JSON.stringify(anchor));

  // --- Overflow y captura a varios anchos ---
  async function shot(width, height, file, mobile) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    await ev(`window.scrollTo(0,0)`); await sleep(250);
    const ov = await ev(`({sw: document.scrollingElement.scrollWidth, iw: window.innerWidth, cw: document.scrollingElement.clientWidth,
      bad: [...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(e).position!=='fixed').slice(0,5).map(e=>e.tagName+'.'+(e.className||''))})`);
    const ok = ov.sw <= width + 1;
    check(`Sin overflow horizontal a ${width}px`, ok, `scrollWidth=${ov.sw} inner=${ov.iw} elementos=${JSON.stringify(ov.bad)}`);
    await ev(`window.scrollTo(0,0)`); await sleep(150);
    const s = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: Math.min(height * 3, 3200), scale: 1 } });
    writeFileSync(path.join(here, file), Buffer.from(s.data, "base64"));
    return ov;
  }
  await shot(1440, 1000, "desktop-1440.png", false);
  await shot(390, 844, "mobile-390.png", true);
  await shot(320, 700, "mobile-320.png", true);

  // --- Contraste (pares calculados desde computed styles) ---
  const contrast = await ev(`(()=>{
    function lum(rgb){const m=rgb.match(/[\\d.]+/g).map(Number).slice(0,3).map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*m[0]+0.7152*m[1]+0.0722*m[2]}
    function ratio(fg,bg){const a=lum(fg),b=lum(bg);return ((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)).toFixed(2)}
    function bgOf(e){while(e){const c=getComputedStyle(e).backgroundColor; if(c && c!=='rgba(0, 0, 0, 0)' && c!=='transparent') return c; e=e.parentElement} return 'rgb(255,255,255)'}
    const sels=['body','h1','.lede','.section-head p','.fact p','.role-fact .not-role','.case-tag','.site-footer p','.ficha-controls p'];
    return sels.map(s=>{const e=document.querySelector(s); if(!e) return {s,missing:true};
      const cs=getComputedStyle(e); return {s, fg:cs.color, bg:bgOf(e), ratio:ratio(cs.color,bgOf(e)), size:cs.fontSize}});
  })()`);
  results.contrast = contrast;
  const worst = contrast.filter(c => !c.missing).sort((a, b) => a.ratio - b.ratio)[0];
  check("Contraste texto/fondo ≥4.5 (muestra)", contrast.filter(c => !c.missing).every(c => Number(c.ratio) >= 4.5), `peor=${JSON.stringify(worst)}`);

  // --- Movimiento reducido ---
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await sleep(200);
  const rm = await ev(`getComputedStyle(document.documentElement).scrollBehavior`);
  check("prefers-reduced-motion → scroll auto", rm === "auto", rm);
  await send("Emulation.setEmulatedMedia", { features: [] });

  results.errorsFiltered = results.errors;
  check("Sin errores de consola/excepciones", results.errors.length === 0, results.errors.join(" | ") || "ninguno");
  const failed = results.checks.filter(c => c.status === "fallido").length;
  results.summary = `${results.checks.length - failed}/${results.checks.length} checks aprobados; ${failed} fallidos`;
  console.log("\n" + results.summary);
  writeFileSync(path.join(here, "verification.json"), JSON.stringify(results, null, 2));
} catch (e) {
  console.error("ERROR verify:", e);
  results.fatal = String(e);
  writeFileSync(path.join(here, "verification.json"), JSON.stringify(results, null, 2));
  process.exitCode = 1;
} finally {
  try { ws && ws.close(); } catch {}
  proc.kill();
}
