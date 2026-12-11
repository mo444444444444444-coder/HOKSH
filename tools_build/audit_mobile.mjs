import { launch, connect, evaluate, goto } from './cdp.mjs';

const BASE = process.env.BASE || 'http://127.0.0.1:8777';
const PAGES = process.env.PAGES ? process.env.PAGES.split(',') : [
  '/', '/bab/', '/topic/', '/quran/', '/learn/', '/reciters/', '/topic/letter-%D8%A7/'
];

const PROBE = `(() => {
  const vw = innerWidth, vh = innerHeight;
  const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const fixed = [...document.querySelectorAll('body *')].filter(el => {
    const p = getComputedStyle(el).position; return (p === 'fixed' || p === 'sticky') && vis(el);
  }).map(el => ({ el, r: el.getBoundingClientRect() })).filter(x => x.r.height > 8 && x.r.width > 40);
  const content = [...document.querySelectorAll('p,li,h1,h2,h3,a,button,input,select,td')].filter(el => {
    if (!vis(el)) return false;
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return false;
    return (el.textContent || '').trim().length > 1 || el.tagName === 'INPUT' || el.tagName === 'BUTTON';
  });
  const hits = [];
  for (const f of fixed) {
    if (f.r.top > vh * 0.55) continue; /* الشريط السفلي بيتعامل معاه الهامش */
    for (const c of content) {
      if (f.el === c || f.el.contains(c) || c.contains(f.el)) continue;
      const r = c.getBoundingClientRect();
      const ox = Math.min(r.right, f.r.right) - Math.max(r.left, f.r.left);
      const oy = Math.min(r.bottom, f.r.bottom) - Math.max(r.top, f.r.top);
      if (ox > 4 && oy > 4) {
        const area = ox * oy / (r.width * r.height || 1);
        if (area > 0.25) hits.push({ cover: (f.el.id || f.el.className || f.el.tagName).toString().slice(0, 40),
          target: (c.textContent || c.tagName).trim().slice(0, 30), pct: Math.round(area * 100) });
      }
    }
  }
  /* زراير صغيرة أقل من 40px أو مش شغالة */
  const small = [...document.querySelectorAll('button,a.btn,[role=button]')].filter(el => {
    if (!vis(el)) return false; const r = el.getBoundingClientRect();
    return (r.height < 32 || r.width < 24);
  }).length;
  const dead = [...document.querySelectorAll('a')].filter(a => {
    const h = a.getAttribute('href'); return !h || h === '#' || h === 'javascript:void(0)';
  }).length;
  return JSON.stringify({ fixed: fixed.length, overlaps: hits.slice(0, 6), overlapCount: hits.length, small, dead,
    docW: document.documentElement.scrollWidth, vw });
})()`;

const { chrome, wsUrl } = await launch();
const cdp = connect(wsUrl);
await cdp.ready;
try {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 760, deviceScaleFactor: 2, mobile: true });
  for (const p of PAGES) {
    try {
      await goto(cdp, BASE + p);
      await new Promise(r => setTimeout(r, 2200));
      const out = await evaluate(cdp, PROBE);
      console.log(p, out);
    } catch (e) { console.log(p, 'ERR', e.message.slice(0, 80)); }
  }
} finally { chrome.kill('SIGKILL'); }
