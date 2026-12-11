import { spawn } from 'node:child_process';

const PORT = 9333;
const W = +(process.env.W || 360), H = +(process.env.H || 760);

export async function launch() {
  const chrome = spawn('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--remote-debugging-port=' + PORT, '--user-data-dir=/tmp/cdp-prof-' + Date.now(),
    '--window-size=' + W + ',' + H, 'about:blank'
  ], { stdio: 'ignore' });
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch('http://127.0.0.1:' + PORT + '/json/list');
      const list = await r.json();
      const page = list.find(t => t.type === 'page');
      if (page) return { chrome, wsUrl: page.webSocketDebuggerUrl };
    } catch (e) {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('chrome did not start');
}

export function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0; const pend = new Map();
  const ready = new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) { const { res, rej } = pend.get(m.id); pend.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); }
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  return { ws, ready, send };
}

export async function evaluate(cdp, expr, timeout = 30000) {
  const r = await cdp.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true, timeout });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + JSON.stringify(r.exceptionDetails.exception && r.exceptionDetails.exception.description || ''));
  return r.result.value;
}

export async function goto(cdp, url) {
  await cdp.send('Page.enable');
  try { await cdp.send('Network.enable'); } catch (e) {}
  try { await cdp.send('Network.setCacheDisabled', { cacheDisabled: true }); } catch (e) {}
  try { await cdp.send('Network.setBypassServiceWorker', { bypass: true }); } catch (e) {}
  await cdp.send('Page.navigate', { url });
  await new Promise(r => setTimeout(r, 1200));
}

export async function shot(cdp, path) {
  const r = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const fs = await import('node:fs');
  fs.writeFileSync(path, Buffer.from(r.data, 'base64'));
}
