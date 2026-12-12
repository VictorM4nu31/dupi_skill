// Verificación con Edge headless vía CDP (sin instalar herramientas).
// Uso: node evidence/verify.mjs
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

const evidenceDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(evidenceDir, "..");
const fileUrl = new URL("../index.html", import.meta.url).href;
const PORT = 9343;
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const profile = join(tmpdir(), "wdi-edge-profile-rep3-9343");
rmSync(profile, { recursive: true, force: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = { fileUrl, startedAt: new Date().toISOString(), checks: {}, consoleErrors: [], screenshots: [] };

const edge = spawn(EDGE, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--window-size=1440,1000", fileUrl,
], { stdio: "ignore" });

async function getTargetWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error("No apareció el target de página de Edge");
}

// --- Cliente CDP mínimo ---
const wsUrl = await getTargetWs();
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.addEventListener("open", res, { once: true }); ws.addEventListener("error", rej, { once: true }); });
let nextId = 1;
const pending = new Map();
const listeners = new Map();
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve: ok, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error))); else ok(msg.result);
  } else if (msg.method) {
    (listeners.get(msg.method) || []).forEach((fn) => fn(msg.params));
  }
});
function send(method, params = {}) {
  const id = nextId++;
  return new Promise((resolveP, rejectP) => {
    pending.set(id, { resolve: resolveP, reject: rejectP });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
function onceEvent(method) {
  return new Promise((res) => {
    const fn = (p) => { res(p); const a = listeners.get(method) || []; listeners.set(method, a.filter((f) => f !== fn)); };
    listeners.set(method, [...(listeners.get(method) || []), fn]);
  });
}
async function evaluate(expr) {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error("Error JS: " + JSON.stringify(r.exceptionDetails).slice(0, 600));
  return r.result.value;
}
async function setViewport(w, h) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  await sleep(350);
}
async function screenshot(name) {
  const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
  const p = join(evidenceDir, name);
  writeFileSync(p, Buffer.from(r.data, "base64"));
  results.screenshots.push(name);
  return p;
}
async function pressTab() {
  for (const type of ["keyDown", "keyUp"]) {
    await send("Input.dispatchKeyEvent", { type, key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
  }
  await sleep(120);
}

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable").catch(() => {});
  listeners.set("Runtime.consoleAPICalled", [(p) => { if (p.type === "error") results.consoleErrors.push(p.args?.map((a) => a.value || a.description).join(" ")); }]);
  listeners.set("Runtime.exceptionThrown", [(p) => results.consoleErrors.push("exception: " + JSON.stringify(p.exceptionDetails).slice(0, 300))]);
  listeners.set("Log.entryAdded", [(p) => { if (p.entry.level === "error") results.consoleErrors.push(p.entry.text); }]);

  const loaded = onceEvent("Page.loadEventFired");
  await send("Page.navigate", { url: fileUrl });
  await Promise.race([loaded, sleep(6000)]);
  await sleep(600);

  // 1) Estructura y contenido
  results.checks.structure = await evaluate(`(() => {
    const q = (s) => document.querySelector(s);
    const qa = (s) => [...document.querySelectorAll(s)];
    const firstFocusable = qa('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')
      .find(el => el.offsetParent !== null || el === document.activeElement);
    return {
      lang: document.documentElement.lang,
      title: document.title,
      h1: q('h1')?.innerText.replace(/\\s+/g,' ').trim(),
      demoNotice: document.body.innerText.includes('demostración'),
      firstFocusable: firstFocusable ? (firstFocusable.className || firstFocusable.tagName) + ' :: ' + firstFocusable.textContent.trim().slice(0,40) : null,
      skipTargetExists: !!q('#contenido'),
      anchorTargets: qa('a[href^="#"]').map(a => a.getAttribute('href')).filter(h => h.length > 1)
        .every(h => !!document.querySelector(h)),
      noRemoteResources: performance.getEntriesByType('resource').every(r => { try { return new URL(r.name).protocol === 'file:'; } catch { return true; } }),
      remoteResources: performance.getEntriesByType('resource').map(r => r.name).filter(n => /^https?:/.test(n)),
      hasNoAltBrokenImages: qa('img').length === 0,
      roleTextPresent: ['Arquitectura editorial y maquetación','Jerarquía tipográfica y diseño de fichas','32 páginas','Seis tipos de ficha','mara@portfolio.example']
        .map(t => document.body.innerText.includes(t)),
      noSuccessMetricsClaimed: !/\\d+\\s*%/.test(document.body.innerText),
      diagramsLabeled: qa('figcaption').map(f => f.innerText.includes('Representación del proceso')),
    };
  })()`);

  // 2) Desbordamiento horizontal por viewport
  results.checks.overflow = {};
  for (const [w, h] of [[320, 700], [390, 844], [768, 1024], [1440, 1000]]) {
    await setViewport(w, h);
    results.checks.overflow[w] = await evaluate(`({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      ok: document.documentElement.scrollWidth <= window.innerWidth + 1
    })`);
  }

  // 3) Contraste calculado (WCAG: luminancia relativa)
  results.checks.contrast = await evaluate(`(() => {
    function lum(rgb) {
      const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
      return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
    }
    function ratio(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
    const parse = (s) => s.match(/[\\d.]+/g).slice(0, 3).map(Number);
    const cs = (sel, prop, el) => getComputedStyle(el || document.querySelector(sel))[prop];
    const ink = parse(cs('body','color')), paper = parse(cs('body','backgroundColor'));
    const accentEl = document.querySelector('.kicker');
    const accent = parse(cs('.kicker','color'));
    const btn = document.querySelector('.button-primary');
    const btnBg = parse(cs(null,'backgroundColor', btn)), btnFg = parse(cs(null,'color', btn));
    const soft = parse(cs('.section-intro','color'));
    const feedback = parse(cs('.copy-feedback','color'));
    const seq = 'body .hero h1';
    return {
      inkOnPaper: +ratio(ink, paper).toFixed(2),
      accentOnPaper: +ratio(accent, paper).toFixed(2),
      softOnPaper: +ratio(soft, paper).toFixed(2),
      buttonText: +ratio(btnFg, btnBg).toFixed(2),
      feedbackOnCard: +ratio(feedback, [255,253,247]).toFixed(2),
      accentSelectorExists: !!accentEl, heroH1: !!document.querySelector(seq)
    };
  })()`);

  // 4) Recorrido por teclado real (Tab) + foco visible
  await setViewport(1440, 1000);
  await evaluate(`window.scrollTo(0,0); document.body.focus && document.body.focus(); if (document.activeElement) document.activeElement.blur();`);
  const tabTrail = [];
  let firstFocusStyle = null;
  for (let i = 0; i < 32; i++) {
    await pressTab();
    const info = await evaluate(`(() => {
      const a = document.activeElement;
      if (!a || a === document.body) return 'SIN FOCO';
      const cs = getComputedStyle(a);
      return { tag: a.tagName, cls: a.className || '', text: (a.textContent || a.getAttribute('aria-label') || '').trim().replace(/\\s+/g,' ').slice(0, 60), href: a.getAttribute('href') || '', outline: cs.outlineWidth + ' ' + cs.outlineStyle };
    })()`);
    tabTrail.push(info);
    if (i === 0 && info && typeof info === "object") firstFocusStyle = info.outline;
    if (info && typeof info === "object" && info.text && info.text.includes("Copiar el correo")) break;
  }
  results.checks.keyboard = {
    firstTab: tabTrail[0], firstTabOutline: firstFocusStyle,
    trail: tabTrail,
    reachedCopyButton: tabTrail.some((t) => t && typeof t === "object" && t.text.includes("Copiar el correo")),
    reachedCase1: tabTrail.some((t) => t && typeof t === "object" && t.href === "#cuaderno-de-barrio"),
    reachedCase2: tabTrail.some((t) => t && typeof t === "object" && t.href === "#archivo-de-semillas"),
  };

  // 5) Navegación por ancla (clic en índice de casos) y desplazamiento
  results.checks.anchorNav = await evaluate(`new Promise((res) => {
    const link = document.querySelector('a[href="#cuaderno-de-barrio"]');
    link.click();
    setTimeout(() => res({ hash: location.hash, scrollY: Math.round(window.scrollY), activeTag: document.activeElement?.tagName, activeId: document.activeElement?.id || '' }), 700);
  })`);
  // 6) Botón copiar correo
  results.checks.copyButton = await evaluate(`new Promise((res) => {
    document.getElementById('copy-email').click();
    setTimeout(() => res({ feedback: document.getElementById('copy-feedback').textContent, liveRegion: document.getElementById('copy-feedback').getAttribute('aria-live') }), 800);
  })`);

  // 7) prefers-reduced-motion
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await sleep(200);
  results.checks.reducedMotionScrollBehavior = await evaluate(`getComputedStyle(document.documentElement).scrollBehavior`);
  await send("Emulation.setEmulatedMedia", { features: [] });

  // 8) Capturas
  await evaluate(`window.scrollTo(0,0)`);
  await setViewport(1440, 1000);
  await screenshot("desktop-1440.png");
  await setViewport(390, 844);
  await evaluate(`window.scrollTo(0,0)`);
  await screenshot("mobile-390.png");
  await setViewport(320, 700);
  await evaluate(`window.scrollTo(0,0)`);
  await screenshot("mobile-320.png");
  // Estado con foco por teclado en el enlace de salto (captura dedicada)
  await setViewport(1440, 1000);
  await evaluate(`window.scrollTo(0,0); if (document.activeElement) document.activeElement.blur();`);
  await pressTab();
  await screenshot("keyboard-focus-skip-link.png");
} catch (err) {
  results.fatalError = String(err && err.stack || err);
} finally {
  results.finishedAt = new Date().toISOString();
  try { ws.close(); } catch {}
  try { edge.kill(); } catch {}
  await sleep(400);
  try { edge.kill("SIGKILL"); } catch {}
  writeFileSync(join(evidenceDir, "verification.json"), JSON.stringify(results, null, 2));
  console.log(JSON.stringify({
    overflow: results.checks.overflow,
    contrast: results.checks.contrast,
    keyboard_first: results.checks.keyboard?.firstTab,
    reachedCopy: results.checks.keyboard?.reachedCopyButton,
    anchorNav: results.checks.anchorNav,
    copyButton: results.checks.copyButton,
    reducedMotion: results.checks.reducedMotionScrollBehavior,
    consoleErrors: results.consoleErrors,
    screenshots: results.screenshots,
    fatalError: results.fatalError || null,
  }, null, 2));
}
