/**
 * Verificación de la landing de Trazo (demo) con navegador real (Edge del sistema).
 * Uso: node evidence/verify.mjs
 * Resuelve playwright-core desde: instalación local, PLAYWRIGHT_CORE_PATH,
 * o la caché de npx (`npx playwright`). Lanza Edge vía executablePath.
 * Guarda capturas y results.json en evidence/ (no borra nada previo).
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const pageUrl = pathToFileURL(path.join(root, "index.html")).href;
const edgeCandidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];
const executablePath = edgeCandidates.find((p) => fs.existsSync(p));

function loadPlaywrightCore() {
  const req = createRequire(import.meta.url);
  const candidates = [];
  if (process.env.PLAYWRIGHT_CORE_PATH) candidates.push(process.env.PLAYWRIGHT_CORE_PATH);
  candidates.push("playwright-core", "playwright");
  const npxCache = path.join(process.env.LOCALAPPDATA || "", "npm-cache", "_npx");
  if (fs.existsSync(npxCache)) {
    for (const dir of fs.readdirSync(npxCache)) {
      candidates.push(path.join(npxCache, dir, "node_modules", "playwright-core"));
      candidates.push(path.join(npxCache, dir, "node_modules", "playwright"));
    }
  }
  for (const c of candidates) {
    try { return req(c); } catch { /* siguiente candidato */ }
  }
  throw new Error("No se encontró playwright/playwright-core (local, PLAYWRIGHT_CORE_PATH o caché npx)");
}

const { chromium } = loadPlaywrightCore();
const results = [];
const consoleErrors = [];
function check(name, ok, detail = "") {
  results.push({ check: name, status: ok ? "aprobado" : "fallido", detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
}
async function shot(page, name) {
  const file = path.join(here, name);
  await page.screenshot({ path: file });
  console.log(`captura: evidence/${name}`);
  return file;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({ executablePath, headless: true });
try {
  /* ---------- 320 / 390 / 768 / 1440: overflow y estructura ---------- */
  for (const vp of [
    { width: 320, height: 700, name: "320" },
    { width: 390, height: 844, name: "390" },
    { width: 768, height: 1024, name: "768" },
    { width: 1440, height: 900, name: "1440" },
  ]) {
    const ctx = await browser.newContext({ viewport: vp, userAgent: "Mozilla/5.0 TrazoVerify" });
    await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[${vp.name}] ${m.text()}`); });
    page.on("pageerror", (e) => consoleErrors.push(`[${vp.name}] pageerror: ${e.message}`));
    await page.goto(pageUrl, { waitUntil: "load" });
    await sleep(500);

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`sin overflow horizontal a ${vp.name}px`, overflow <= 1, `diff=${overflow}px`);

    const structure = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      h1: document.querySelector("h1")?.textContent.trim().slice(0, 60),
      hasForm: !!document.querySelector("form"),
      mailto: document.querySelector('#contacto a[href^="mailto:"]')?.getAttribute("href") || "",
      demoText: document.body.innerText.includes("demostración"),
      contactInDom: !!document.getElementById("contacto"),
    }));
    check(`estructura y demo a ${vp.name}px`,
      structure.lang === "es" && structure.hasForm === false &&
      structure.mailto.startsWith("mailto:hola@trazo.example") &&
      structure.demoText && structure.contactInDom,
      `h1="${structure.h1}" mailto=${structure.mailto.slice(0, 40)} form=${structure.hasForm}`);

    if (vp.name === "320") await shot(page, "mobile-320-top.png");
    if (vp.name === "390") await shot(page, "mobile-390-top.png");
    if (vp.name === "768") {
      await page.locator("#entregables").scrollIntoViewIfNeeded();
      await sleep(600);
      await shot(page, "tablet-768-entregables.png");
    }
    if (vp.name === "1440") await shot(page, "desktop-1440-top.png");
    await ctx.close();
  }

  /* ---------- Móvil 390: menú, ejemplo interactivo, FAQ, copiar, CTA fija ---------- */
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`[390] ${m.text()}`); });
  page.on("pageerror", (e) => consoleErrors.push(`[390] pageerror: ${e.message}`));
  await page.goto(pageUrl, { waitUntil: "load" });
  await sleep(400);

  const navInitiallyHidden = await page.locator(".main-nav").isHidden();
  await page.getByRole("button", { name: /Menú/ }).click();
  await sleep(200);
  const expanded = await page.getByRole("button", { name: /Menú/ }).getAttribute("aria-expanded");
  const navVisible = await page.locator(".main-nav").isVisible();
  check("menú móvil: cerrado al inicio y se abre con el botón",
    navInitiallyHidden && expanded === "true" && navVisible,
    `hidden=${navInitiallyHidden} aria-expanded=${expanded} visible=${navVisible}`);
  await shot(page, "mobile-390-menu-open.png");

  await page.locator('.main-nav a[href="#proceso"]').click();
  await sleep(900);
  const afterNav = await page.evaluate(() => ({
    hash: location.hash,
    expanded: document.getElementById("nav-toggle").getAttribute("aria-expanded"),
    procesoTop: document.getElementById("proceso").getBoundingClientRect().top,
    headerBottom: document.querySelector(".site-header").getBoundingClientRect().bottom,
  }));
  check("enlace Proceso del menú: navega, cierra el menú y no queda tapado por el header",
    afterNav.hash === "#proceso" && afterNav.expanded === "false" &&
    afterNav.procesoTop >= afterNav.headerBottom - 4,
    `hash=${afterNav.hash} top=${Math.round(afterNav.procesoTop)} headerBottom=${Math.round(afterNav.headerBottom)}`);

  await page.locator("[data-map-tab]", { hasText: "Secciones" }).scrollIntoViewIfNeeded();
  await page.locator("[data-map-tab]", { hasText: "Secciones" }).click();
  await sleep(250);
  const panelTitle = await page.locator("#map-panel-title").innerText();
  check("ejemplo interactivo: pestaña Secciones actualiza el panel", panelTitle === "Las secciones", panelTitle);

  await page.locator("details summary", { hasText: "¿Necesito tener" }).scrollIntoViewIfNeeded();
  await page.locator("details summary", { hasText: "¿Necesito tener" }).click();
  await sleep(200);
  const faqOpen = await page.evaluate(() =>
    document.querySelector("details")?.open === true &&
    document.querySelector("details p")?.textContent.includes("dispersos"));
  check("FAQ con <details>: se abre y muestra la respuesta", faqOpen);

  await page.locator("#copy-email").scrollIntoViewIfNeeded();
  await page.locator("#copy-email").click();
  await sleep(400);
  const copyText = await page.locator("#copy-status").innerText();
  check("copiar dirección demo: feedback en aria-live",
    /copiada|Copia manualmente/.test(copyText), copyText);

  /* CTA fija móvil y llegada a contacto */
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(300);
  const ctaVisibleTop = await page.locator("#mobile-cta a").isVisible();
  await page.locator("#mobile-cta a").click();
  await sleep(1000);
  const atContact = await page.evaluate(() => ({
    hash: location.hash,
    ctaHidden: document.getElementById("mobile-cta").classList.contains("is-hidden"),
    title: document.getElementById("contacto-title").textContent.trim(),
    email: document.querySelector('#contacto a[href^="mailto:"]').textContent.trim(),
  }));
  check("CTA fija móvil lleva a #contacto y se oculta al llegar",
    ctaVisibleTop && atContact.hash === "#contacto" && atContact.ctaHidden &&
    atContact.email === "hola@trazo.example",
    `hash=${atContact.hash} ctaHidden=${atContact.ctaHidden} email=${atContact.email}`);
  await shot(page, "mobile-390-contacto.png");

  /* Foco de teclado: primer Tab = enlace de salto (página recién cargada,
     sin foco previo de la interacción anterior) */
  await page.goto(pageUrl, { waitUntil: "load" });
  await sleep(400);
  await page.keyboard.press("Tab");
  await sleep(150);
  const focused = await page.evaluate(() => document.activeElement?.className || "");
  check("teclado: primer Tab enfoca el enlace de salto", focused.includes("skip-link"), focused);
  await ctx.close();

  /* ---------- prefers-reduced-motion ---------- */
  const ctxR = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const pageR = await ctxR.newPage();
  await pageR.goto(pageUrl, { waitUntil: "load" });
  await pageR.locator("#entregables").scrollIntoViewIfNeeded();
  await sleep(400);
  const rmOpacity = await pageR.evaluate(() => {
    const el = document.querySelector("#entregables .reveal");
    return el ? getComputedStyle(el).opacity : "sin-elemento";
  });
  check("reduced-motion: el contenido es visible sin animación", rmOpacity === "1", `opacity=${rmOpacity}`);
  await ctxR.close();

  /* ---------- Sin JS: contenido y navegación accesibles ---------- */
  const ctxN = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const pageN = await ctxN.newPage();
  await pageN.goto(pageUrl, { waitUntil: "load" });
  await sleep(300);
  const nojs = await pageN.evaluate(() => ({
    navVisible: !!document.querySelector('.main-nav a[href="#contacto"]') &&
      getComputedStyle(document.querySelector(".main-nav")).display !== "none",
    h1Visible: getComputedStyle(document.querySelector("h1")).opacity,
    panelText: document.getElementById("map-panel-text").textContent.slice(0, 30),
  }));
  check("sin JavaScript: menú visible, H1 visible y panel con contenido por defecto",
    nojs.navVisible && nojs.h1Visible === "1" && nojs.panelText.length > 10,
    JSON.stringify(nojs));
  await shot(pageN, "mobile-390-nojs.png");
  await ctxN.close();

  check("sin errores de consola ni pageerror en las rutas recorridas", consoleErrors.length === 0,
    consoleErrors.join(" | ") || "ninguno");
} finally {
  await browser.close();
}

const summary = {
  fecha: new Date().toISOString(),
  url: pageUrl,
  navegador: executablePath ? "Microsoft Edge (headless, sistema)" : "Chromium (Playwright)",
  total: results.length,
  aprobados: results.filter((r) => r.status === "aprobado").length,
  fallidos: results.filter((r) => r.status === "fallido").length,
  resultados: results,
  erroresConsola: consoleErrors,
};
fs.writeFileSync(path.join(here, "results.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(`\nResumen: ${summary.aprobados}/${summary.total} aprobados -> evidence/results.json`);
process.exit(summary.fallidos > 0 ? 1 : 0);
