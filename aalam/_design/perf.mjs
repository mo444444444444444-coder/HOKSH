// قياس أداء الصفحة على موبايل 360 مع شبكة بطيئة ومعالجة مبطّأة
import puppeteer from 'puppeteer-core';
const url = process.argv[2];
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'], headless: true });
const p = await b.newPage();
await p.setViewport({ width: 360, height: 800, deviceScaleFactor: 2 });
const cdp = await p.createCDPSession();
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await p.evaluateOnNewDocument(() => {
  window.__lcp = 0;
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
});
const t0 = Date.now();
await p.goto(url, { waitUntil: 'load' });
const loadMs = Date.now() - t0;
await new Promise(r => setTimeout(r, 800));
const m = await p.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const res = performance.getEntriesByType('resource');
  const fcp = performance.getEntriesByName('first-contentful-paint')[0];
  const bytes = res.reduce((a, r) => a + (r.transferSize || 0), 0) + (nav.transferSize || 0);
  const big = res.map(r => ({ u: r.name.split('/').pop().slice(0, 40), kb: Math.round((r.transferSize || 0) / 1024), ms: Math.round(r.duration) })).sort((a, b) => b.kb - a.kb).slice(0, 6);
  return {
    dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd),
    fcp: fcp ? Math.round(fcp.startTime) : null, lcp: Math.round(window.__lcp),
    transferKB: Math.round(bytes / 1024), requests: res.length, big,
  };
});
console.log(JSON.stringify({ url: url.replace(/^https?:\/\/[^/]+/, ''), loadMs, ...m }, null, 1));
await b.close();
