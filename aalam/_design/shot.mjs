// لقطات شاشة للتحقق البصري: node shot.mjs out-dir w h dsf url1 url2 ...
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
fs.mkdirSync(process.argv[2], { recursive: true });
const [outDir, w, h, dsf, mode, ...urls] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars','--force-color-profile=srgb'], headless: true });
const p = await b.newPage();
await p.setViewport({ width: +w, height: +h, deviceScaleFactor: +dsf });
if (mode === 'dark') await p.evaluateOnNewDocument(() => { try { localStorage.setItem('theme','dark'); } catch(e){} });
for (const u of urls) {
  const name = u.split('/aalam/')[1].split('/')[0].replace(/[^a-z0-9-]/gi,'_') || 'page';
  await p.goto(u, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 350));
  const file = `${outDir}/${name}.png`;
  await p.screenshot({ path: file, fullPage: !(mode === 'vp' || mode === 'dark') });
  const info = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, cw: document.documentElement.clientWidth }));
  console.log(file, JSON.stringify(info));
}
await b.close();
