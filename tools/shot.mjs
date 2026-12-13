import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.SHOT_PORT ?? 9223);
const W = Number(process.env.SHOT_WIDTH ?? 1440);
const MEDIA = process.env.SHOT_MEDIA ?? 'screen';
const pages = process.argv.slice(2);

mkdirSync(new URL('./out', import.meta.url), { recursive: true });

const child = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--hide-scrollbars',
  '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + process.env.TEMP + '\\chrome-cdp-shots-' + PORT,
  '--window-size=' + W + ',900',
  'about:blank',
], { stdio: 'ignore' });

async function fetchJson(path) {
  const res = await fetch('http://127.0.0.1:' + PORT + path);
  return res.json();
}

let target;
for (let i = 0; i < 80; i++) {
  try {
    const list = await fetchJson('/json/list');
    target = list.find((t) => t.type === 'page');
    if (target) break;
  } catch {
    // not ready
  }
  await sleep(250);
}
if (!target) {
  child.kill();
  throw new Error('chrome did not start');
}

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

let nextId = 1;
const pending = new Map();
const events = new Map();
ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  } else if (msg.method) {
    const waiters = events.get(msg.method);
    if (waiters && waiters.length) waiters.shift()(msg.params);
  }
});

function send(method, params = {}) {
  const id = nextId++;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

function once(method) {
  return new Promise((resolve) => {
    const list = events.get(method) ?? [];
    list.push(resolve);
    events.set(method, list);
  });
}

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: W, height: 900, deviceScaleFactor: 1, mobile: false,
});
if (MEDIA === 'print') await send('Emulation.setEmulatedMedia', { media: 'print' });

for (const spec of pages) {
  const [url, name] = spec.split('|');
  await send('Emulation.setDeviceMetricsOverride', {
    width: W, height: 900, deviceScaleFactor: 1, mobile: false,
  });
  const loaded = once('Page.loadEventFired');
  await send('Page.navigate', { url });
  await loaded;
  await sleep(200);

  if (MEDIA === 'screen') {
    await send('Runtime.evaluate', {
      expression: `(() => {
        const style = document.createElement('style');
        style.textContent = '.site-header{position:static!important}';
        document.head.appendChild(style);
      })()`,
    });
    await send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        await document.fonts.ready;
        const imgs = Array.from(document.images);
        imgs.forEach((img) => { img.loading = 'eager'; });
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 200));
        await Promise.all(imgs.map((img) => img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((res) => { img.onload = res; img.onerror = res; })));
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 250));
      })()`,
    });
  }

  const preMetrics = await send('Page.getLayoutMetrics');
  const preHeight = Math.ceil(preMetrics.cssContentSize.height);
  if (preHeight > 900) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: W, height: preHeight, deviceScaleFactor: 1, mobile: false,
    });
    await new Promise((r) => setTimeout(r, 600));
    await send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        await document.fonts.ready;
        const imgs = Array.from(document.images);
        imgs.forEach((img) => { img.loading = 'eager'; });
        await Promise.all(imgs.map((img) => img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((res) => { img.onload = res; img.onerror = res; })));
        await new Promise((r) => setTimeout(r, 250));
      })()`,
    });
  }

  const metrics = await send('Page.getLayoutMetrics');
  const height = Math.ceil(MEDIA === 'print' ? metrics.cssContentSize.height : metrics.cssContentSize.height);
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: W, height, scale: 1 },
  });
  writeFileSync(new URL('./out/' + name + '.png', import.meta.url), Buffer.from(shot.data, 'base64'));
  console.log(name, W + 'x' + height, MEDIA);
}

ws.close();
child.kill();
process.exit(0);
