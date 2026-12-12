// Captura complementaria: página recién cargada + primer Tab -> enlace de salto.
// Uso: node evidence/verify-focus.mjs
import { spawn } from "node:child_process";
import { writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

const evidenceDir = dirname(fileURLToPath(import.meta.url));
const fileUrl = new URL("../index.html", import.meta.url).href;
const PORT = 9344;
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const profile = join(tmpdir(), "wdi-edge-profile-rep3-9344");
rmSync(profile, { recursive: true, force: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const edge = spawn(EDGE, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--window-size=1440,1000", fileUrl,
], { stdio: "ignore" });

let wsUrl;
for (let i = 0; i < 60 && !wsUrl; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl;
  } catch {}
  if (!wsUrl) await sleep(250);
}
if (!wsUrl) throw new Error("Sin target de página");

const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.addEventListener("open", res, { once: true }); ws.addEventListener("error", rej, { once: true }); });
let id = 1;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise((res) => { const i = id++; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true })).result.value;

await send("Page.enable");
await sleep(900);
for (const type of ["keyDown", "keyUp"]) {
  await send("Input.dispatchKeyEvent", { type, key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
}
await sleep(300);
const state = await evaluate(`(() => { const a = document.activeElement; const cs = getComputedStyle(a); const r = a.getBoundingClientRect(); return { cls: a.className, text: a.textContent.trim(), href: a.getAttribute('href'), outline: cs.outlineWidth + ' ' + cs.outlineStyle, rect: { x: r.x, y: r.y, w: r.width, h: r.height } }; })()`);
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
writeFileSync(join(evidenceDir, "keyboard-first-tab-skip-link.png"), Buffer.from(shot.data, "base64"));
console.log(JSON.stringify(state, null, 2));
ws.close();
edge.kill();
