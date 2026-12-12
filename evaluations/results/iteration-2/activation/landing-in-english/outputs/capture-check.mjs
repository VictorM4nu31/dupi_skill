import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const dir = "C:/Users/Viktors/AppData/Local/Temp/opencode/wdi-activation-2/runs/landing-in-english";
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new", "--disable-gpu", "--hide-scrollbars",
  "--remote-debugging-port=9223",
  `--user-data-dir=${dir}/.chrome-profile2`,
  "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(1500);

const targets = await (await fetch("http://127.0.0.1:9223/json/list")).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}) => new Promise((res) => {
  const mid = ++id; pending.set(mid, res);
  ws.send(JSON.stringify({ id: mid, method, params }));
});
const evaluate = async (expression) => {
  const res = await send("Runtime.evaluate", { expression, returnByValue: true });
  return res.result?.result?.value;
};
const shot = async (name, clip) => {
  const res = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...clip, scale: 1 } });
  await writeFile(path.join(dir, name), Buffer.from(res.result.data, "base64"));
  console.log("saved", name, clip.width + "x" + clip.height);
};

await send("Page.enable");
await send("Runtime.enable");

for (const w of [320, 390, 768, 1440]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 760 });
  await send("Page.navigate", { url: `file://${dir}/index.html` });
  await sleep(700);
  const info = await evaluate(`(() => ({
    vw: innerWidth,
    docScrollW: document.documentElement.scrollWidth,
    overflowEls: [...document.querySelectorAll("*")].filter((el) => {
      if (el.classList.contains("skip")) return false;
      const r = el.getBoundingClientRect();
      return r.width && (r.right > innerWidth + 1 || r.left < -1);
    }).length,
  }))()`);
  console.log(`width ${w}:`, JSON.stringify(info));
}

async function fullShot(width, name) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 760 });
  await send("Page.navigate", { url: `file://${dir}/index.html` });
  await sleep(700);
  const h = await evaluate("document.documentElement.scrollHeight");
  await shot(name, { x: 0, y: 0, width, height: h });
  // contacto section clip
  const rect = await evaluate(`(() => { const el = document.getElementById("contacto"); const r = el.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height }; })()`);
  await shot(name.replace(".png", "-contacto.png"), { x: 0, y: rect.y, width, height: Math.ceil(rect.h) });
}

await fullShot(390, "shot-mobile-390.png");
await fullShot(320, "shot-mobile-320.png");
await fullShot(1440, "shot-desktop-1440.png");

ws.close();
chrome.kill();
process.exit(0);
