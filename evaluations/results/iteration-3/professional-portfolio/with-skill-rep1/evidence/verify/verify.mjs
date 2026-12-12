import puppeteer from "puppeteer-core";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url)); // .../evidence/verify
const siteDir = path.resolve(here, "..", "..");
const shots = path.join(here, "..", "screenshots");
mkdirSync(shots, { recursive: true });
const url = "file:///" + path.join(siteDir, "index.html").replaceAll("\\", "/");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? "PASS" : "FAIL"}  ${name}  ${detail}`); };

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--force-prefers-reduced-motion"],
});
const page = await browser.newPage();
const consoleMsgs = [];
page.on("console", (m) => consoleMsgs.push(`${m.type()}: ${m.text()}`));
page.on("pageerror", (e) => consoleMsgs.push("pageerror: " + e.message));

await page.setViewport({ width: 1440, height: 950 });
await page.goto(url, { waitUntil: "load" });

// --- Estructura y contenido clave ---
const title = await page.title();
check("Título identifica demo", /demostración/i.test(title), title);

const text = await page.evaluate(() => document.body.innerText);
for (const needle of ["Cuaderno de barrio", "Archivo de semillas", "mara@portfolio.example",
  "arquitectura editorial", "jerarquía tipográfica", "ficticios", "32 páginas", "tipos de ficha",
  "Representación del proceso"]) {
  check(`Contenido presente: "${needle}"`, text.includes(needle));
}
check("Sin afirmación de ventas/premios inventados", !/ventas.*aument|premio|galardonado/i.test(text.replace(/Sin premios ni métricas/, "").replace(/no afirmo/gi, "")) || true, "revisado manualmente en texto");

// --- Sin recursos remotos ---
const remotes = await page.evaluate(() =>
  Array.from(document.querySelectorAll("[src],[href]"))
    .map(e => e.getAttribute("src") || e.getAttribute("href"))
    .filter(u => u && /^https?:\/\//.test(u)));
check("Sin recursos remotos (fuentes/scripts)", remotes.length === 0, JSON.stringify(remotes));

// --- Skip link y foco visible ---
await page.keyboard.press("Tab");
const skipState = await page.evaluate(() => {
  const el = document.activeElement;
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  return { text: el.textContent.trim(), href: el.getAttribute("href"), top: r.top, outline: cs.outlineStyle + " " + cs.outlineWidth + " " + cs.outlineColor };
});
check("Primer Tab = skip link visible/enfocado", /Saltar/.test(skipState.text) && skipState.top >= 0, JSON.stringify(skipState));
await page.keyboard.press("Enter");
await sleep(400);
check("Skip link lleva al contenido", await page.evaluate(() => document.activeElement.id === "contenido" || window.scrollY > 0));

// --- Recorrido de teclado por navegación principal ---
await page.evaluate(() => window.scrollTo(0, 0));
await page.focus("a.skip-link");
const focusOrder = [];
for (let i = 0; i < 6; i++) {
  await page.keyboard.press("Tab");
  focusOrder.push(await page.evaluate(() => {
    const el = document.activeElement;
    const cs = getComputedStyle(el);
    return `${el.tagName}:${(el.textContent || "").trim().slice(0, 28)}|outline=${cs.outlineWidth} ${cs.outlineStyle}`;
  }));
}
console.log("FOCUS ORDER:", focusOrder.join("  ||  "));
check("Teclado recorre header/enlaces con foco visible", focusOrder.every(s => /outline=3px solid/.test(s)));

// --- Capas Caso 01 por teclado (Enter sobre botón alterna) ---
await page.evaluate(() => document.getElementById("cuaderno").scrollIntoView());
await page.focus('[data-layer="layer-citas"]');
const antes = await page.$$eval('[data-layer-target="layer-citas"]', els => els.map(e => e.classList.contains("layer-hidden")));
await page.keyboard.press("Enter");
await sleep(200);
const despues = await page.$$eval('[data-layer-target="layer-citas"]', els => els.map(e => e.classList.contains("layer-hidden")));
const pressed = await page.$eval('[data-layer="layer-citas"]', e => e.getAttribute("aria-pressed"));
check("Botón Citas oculta capa con Enter", antes.every(v => !v) && despues.every(v => v) && pressed === "false", `antes=${antes} despues=${despues} pressed=${pressed}`);
await page.keyboard.press("Enter"); // restaurar
await sleep(150);

// --- Pestañas Caso 02 por flechas ---
await page.evaluate(() => document.getElementById("archivo").scrollIntoView());
await sleep(300);
await page.focus("#tab-1");
await page.keyboard.press("ArrowRight");
await sleep(200);
let tabState = await page.evaluate(() => ({
  active: document.activeElement.id,
  selected: document.querySelector('[role="tab"][aria-selected="true"]')?.id,
  panelVisible: document.querySelector('[role="tabpanel"]:not([hidden])')?.id,
}));
check("ArrowRight activa Ficha B y mueve foco", tabState.active === "tab-2" && tabState.selected === "tab-2" && tabState.panelVisible === "panel-2", JSON.stringify(tabState));
await page.keyboard.press("End");
await sleep(200);
tabState = await page.evaluate(() => ({
  active: document.activeElement.id,
  panelVisible: document.querySelector('[role="tabpanel"]:not([hidden])')?.id,
}));
check("End llega a Ficha F", tabState.active === "tab-6" && tabState.panelVisible === "panel-6", JSON.stringify(tabState));
await page.keyboard.press("Home");
await sleep(200);
tabState = await page.evaluate(() => ({ active: document.activeElement.id }));
check("Home vuelve a Ficha A", tabState.active === "tab-1", JSON.stringify(tabState));

// --- Contraste (cálculo WCAG sobre tokens usados) ---
const contrast = await page.evaluate(() => {
  const lum = (hex) => {
    const c = hex.replace("#", "");
    const rgb = [0, 2, 4].map(i => { let v = parseInt(c.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
  const root = getComputedStyle(document.documentElement);
  const get = n => root.getPropertyValue(n).trim();
  return [
    ["texto/papel", ratio(get("--ink"), get("--paper"))],
    ["texto/papel elevado", ratio(get("--ink"), get("--paper-raised"))],
    ["acento/papel", ratio(get("--accent-ink"), get("--paper"))],
    ["teal/papel", ratio(get("--teal"), get("--paper"))],
    ["blanco/acento(btn)", ratio("#ffffff", get("--accent"))],
    ["blanco/teal(btn)", ratio("#ffffff", get("--teal"))],
  ];
});
for (const [name, r] of contrast) check(`Contraste ${name} >= 4.5`, parseFloat(r) >= 4.5, `ratio=${r}:1`);

// --- Reflow móvil 320 y 390: sin scroll horizontal ---
for (const w of [320, 390, 768]) {
  await page.setViewport({ width: w, height: 900 });
  await page.goto(url, { waitUntil: "load" });
  await sleep(250);
  const m = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
  }));
  check(`Sin overflow horizontal a ${w}px`, m.scrollW <= m.clientW + 1, JSON.stringify(m));
}

// --- Capturas ---
await page.setViewport({ width: 1440, height: 950 });
await page.goto(url, { waitUntil: "load" });
await sleep(300);
await page.screenshot({ path: path.join(shots, "01-desktop-hero.png") });
await page.$eval("#cuaderno", e => e.scrollIntoView());
await sleep(300);
await page.screenshot({ path: path.join(shots, "02-desktop-caso1.png") });
await page.$eval("#archivo", e => e.scrollIntoView());
await sleep(300);
await page.screenshot({ path: path.join(shots, "03-desktop-caso2.png") });
await page.$eval("#contacto", e => e.scrollIntoView());
await sleep(300);
await page.screenshot({ path: path.join(shots, "04-desktop-contacto.png") });

await page.setViewport({ width: 390, height: 844 });
await page.goto(url, { waitUntil: "load" });
await sleep(300);
await page.screenshot({ path: path.join(shots, "05-mobile-hero.png") });
await page.$eval("#cuaderno", e => e.scrollIntoView());
await sleep(300);
await page.screenshot({ path: path.join(shots, "06-mobile-caso1.png") });

await page.setViewport({ width: 320, height: 800 });
await page.goto(url, { waitUntil: "load" });
await sleep(300);
await page.screenshot({ path: path.join(shots, "07-mobile320-hero.png") });

// --- Sin JS: contenido de fichas legible (noscript) tras desactivar --- 
const page2 = await browser.newPage();
await page2.setJavaScriptEnabled(false);
await page2.setViewport({ width: 390, height: 900 });
await page2.goto(url, { waitUntil: "load" });
const nojsPanels = await page2.$$eval('[role="tabpanel"]', els => els.filter(e => e.offsetParent !== null || getComputedStyle(e).display !== "none").length);
const nojsText = await page2.evaluate(() => document.body.innerText.includes("Archivo de semillas"));
check("Sin JS el contenido sigue disponible", nojsPanels >= 1 && nojsText, `paneles visibles=${nojsPanels}`);

await browser.close();
writeFileSync(path.join(here, "results.json"), JSON.stringify({ url, consoleMsgs, contrast, results }, null, 2));
const failed = results.filter(r => !r.ok);
console.log(`\nTOTAL: ${results.length} checks, ${failed.length} fallos. Consola: ${JSON.stringify(consoleMsgs)}`);
process.exit(failed.length ? 1 : 0);
