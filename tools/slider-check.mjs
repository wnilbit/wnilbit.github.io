import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.SHOT_PORT ?? 9261);
const W = Number(process.env.SHOT_WIDTH ?? 1440);
const PAGE_URL = process.env.SLIDER_URL ?? 'http://localhost:4330/';
mkdirSync(new URL('./out/', import.meta.url), { recursive: true });
const child = spawn(CHROME, ['--headless=new','--disable-gpu','--no-first-run','--hide-scrollbars','--remote-debugging-port='+PORT,'--user-data-dir='+process.env.TEMP+'\\chrome-slider-'+(process.env.SHOT_WIDTH ?? '1440'),'--window-size='+W+',1000','about:blank'], { stdio: 'ignore' });
const fetchJson = async (p) => (await fetch('http://127.0.0.1:' + PORT + p)).json();
let target;
for (let i = 0; i < 80; i++) { try { const l = await fetchJson('/json/list'); target = l.find(t => t.type === 'page'); if (target) break; } catch {} await sleep(250); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.addEventListener('open', res, { once: true }); ws.addEventListener('error', rej, { once: true }); });
let id = 1; const pending = new Map(); const events = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result); } else if (m.method) { const q = events.get(m.method); if (q && q.length) q.shift()(m.params); } });
const send = (method, params = {}) => { const i = id++; ws.send(JSON.stringify({ id: i, method, params })); return new Promise((resolve, reject) => pending.set(i, { resolve, reject })); };
const once = (method) => new Promise((resolve) => { const q = events.get(method) ?? []; q.push(resolve); events.set(method, q); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: 1000, deviceScaleFactor: 1, mobile: false });
const loaded = once('Page.loadEventFired');
await send('Page.navigate', { url: PAGE_URL });
await loaded; await sleep(2000);
await evaluate("(async () => { await document.fonts.ready; const imgs=[...document.images]; imgs.forEach(i=>i.loading='eager'); await Promise.all(imgs.map(i=>i.complete?0:new Promise(r=>{i.onload=r;i.onerror=r}))); document.documentElement.style.scrollBehavior='auto'; const el=document.querySelector('[data-slider]'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 110); return true; })()");
await sleep(900);

async function shot(name) {
  const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(new URL('./out/' + name + '.png', import.meta.url), Buffer.from(s.data, 'base64'));
  console.log('shot', name);
}
await shot('slider-1');
for (let step = 2; step <= 4; step++) {
  await evaluate("document.querySelector('[data-next]').click()");
  await sleep(800);
  await shot('slider-' + step);
}
ws.close(); child.kill(); process.exit(0);
