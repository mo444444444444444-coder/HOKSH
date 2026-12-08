// بناء طبقة الهوية البصرية لقسم أعلام الأمة
// node aalam/_design/build.mjs [--per-era] [--only a,b,c] [--no-og] [--no-html]
import fs from 'node:fs';
import path from 'node:path';
import { ERAS, ERA_BY_LABEL } from './design.mjs';
import { classify } from './eras.mjs';
import { buildCSS } from './css.mjs';
import { cardHTML } from './ogcard.mjs';

const ROOT = process.cwd();
const AALAM = path.join(ROOT, 'aalam');
const SITE = 'https://mo444444444444444-coder.github.io/HOKSH/aalam/';
const CSSV = '1';

const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
const opt = (f) => { const i = argv.indexOf(f); return i >= 0 ? argv[i + 1] : null; };

const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => unesc(s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0); }

function collect() {
  const slugs = fs.readdirSync(AALAM).filter((d) => {
    try { return fs.statSync(path.join(AALAM, d)).isDirectory() && fs.existsSync(path.join(AALAM, d, 'index.html')); } catch { return false; }
  }).sort();
  const rows = [];
  for (const slug of slugs) {
    const file = path.join(AALAM, slug, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    const grab = (re) => { const m = html.match(re); return m ? strip(m[1]) : ''; };
    const eraLabel = grab(/<b>العصر:<\/b>\s*([^<]*)/);
    const dates = grab(/<b>التواريخ:<\/b>\s*([^<]*)/);
    const place = grab(/<b>مكان الوفاة:<\/b>\s*([^<]*)/);
    // تقسيم «العصور اللاحقة» لعصور فرعية — سنة وفاة مؤكدة فقط
    const sub = classify({ dates, place, eraLabel });
    const key = sub ? sub.key : ERA_BY_LABEL[eraLabel];
    if (!key) { console.warn('!! era unknown', slug, JSON.stringify(eraLabel)); continue; }
    rows.push({
      slug, file, html, key, eraLabel, subLabel: sub ? sub.label : '',
      name: grab(/<h1>([\s\S]*?)<\/h1>/),
      bab: grab(/<b>الباب:<\/b>\s*([^<]*)/),
      dates, place,
      intro: grab(/<div class="intro">([\s\S]*?)<\/div>/),
      variant: hash(slug) % 4,
    });
  }
  return rows;
}

function rewriteHTML(d) {
  let h = d.html;
  if (!/class="aalam-page/.test(h)) {
    h = h.replace('<body>', `<body class="aalam-page era-${d.key} v${d.variant}">`);
  } else {
    h = h.replace(/<body class="aalam-page[^"]*">/, `<body class="aalam-page era-${d.key} v${d.variant}">`);
  }
  if (!h.includes('aalam-visual-v1.css')) {
    h = h.replace('</head>', `<link rel="stylesheet" href="../assets/aalam-visual-v1.css?v=${CSSV}">\n</head>`);
  }
  // شريحة العصر الفرعي — تُضاف بعد الشرائح الموجودة، والنص الأصلي كما هو
  if (d.subLabel && !h.includes('chip-era-sub')) {
    const at = h.indexOf('<div class="meta">');
    const end = at >= 0 ? h.indexOf('</div>', at) : -1;
    if (end > 0) {
      h = h.slice(0, end) + `<span class="chip chip-era-sub">${d.subLabel}</span>` + h.slice(end);
    }
  }
  const og = `${SITE}assets/og/${d.slug}.jpg`;
  const eraTxt = d.subLabel || d.eraLabel;
  const alt = esc(`أعلام الأمة — ${d.name}${eraTxt ? ' · ' + eraTxt : ''} · نور الإسلام`);
  const ogTags = `<meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${alt}">`;
  if (/<meta property="og:image" content="[^"]*">/.test(h)) {
    h = h.replace(/<meta property="og:image" content="[^"]*">/, ogTags);
  } else {
    h = h.replace('</head>', ogTags + '\n</head>');
  }
  h = h.replace(/<meta name="twitter:image" content="[^"]*">/, '');
  if (!h.includes('vposter')) {
    const vs = `<script>(function(){var fs=document.querySelectorAll('.video .frame');for(var i=0;i<fs.length;i++){(function(f){var ifr=f.querySelector('iframe');if(!ifr)return;var b=document.createElement('button');b.type='button';b.className='vposter';var s1=document.createElement('span');s1.className='vpico';s1.textContent='\u25B6';var s2=document.createElement('span');s2.className='vptxt';s2.textContent=ifr.getAttribute('title')||'فيديو';b.appendChild(s1);b.appendChild(s2);f.appendChild(b);b.addEventListener('click',function(){var u=ifr.getAttribute('src')||'';ifr.setAttribute('src',u+(u.indexOf('?')>-1?'&':'?')+'autoplay=1');b.parentNode.removeChild(b);});})(fs[i]);}})();</script>`;
    h = h.replace('</body>', vs + '</body>');
  }

  h = h.replace(/<meta name="twitter:card" content="summary_large_image">/, `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${og}"><meta name="twitter:image:alt" content="${alt}">`);
  return h;
}

function rewriteIndex() {
  const f = path.join(AALAM, 'index.html');
  let h = fs.readFileSync(f, 'utf8');
  h = h.replace('<body>', '<body class="aalam-index">').replace(/<body class="[^"]*">/, (m) => (m.includes('aalam-index') ? m : '<body class="aalam-index">'));
  if (!h.includes('aalam-visual-v1.css')) h = h.replace('</head>', `<link rel="stylesheet" href="assets/aalam-visual-v1.css?v=${CSSV}">\n</head>`);
  fs.writeFileSync(f, h);
}

async function renderOG(rows) {
  const puppeteer = (await import('puppeteer-core')).default;
  const outDir = path.join(AALAM, 'assets', 'og');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--force-color-profile=srgb', '--hide-scrollbars'],
    headless: true,
  });
  const BLANK = 'file://' + path.join(AALAM, '_design', 'og-blank.html');
  const makePage = async () => {
    const pg = await browser.newPage();
    await pg.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await pg.goto(BLANK, { waitUntil: 'load' });
    await pg.evaluate(() => Promise.all([
      document.fonts.load('700 96px Ruqaa', 'عباد بن بشر'),
      document.fonts.load('400 24px Cairo', 'نور الإسلام'),
    ]));
    await pg.evaluate(() => document.fonts.ready);
    return pg;
  };
  const stats = [];
  let page = await makePage();
  let sinceNew = 0, done = 0;
  for (const d of rows) {
    const out = path.join(outDir, `${d.slug}.jpg`);
    if (process.env.SKIP_EXISTING && fs.existsSync(out)) continue;
    if (sinceNew >= 40) { await page.close().catch(() => {}); page = await makePage(); sinceNew = 0; }
    try {
      const fit = await page.evaluate(async (h) => await window.renderCard(h), cardHTML(d));
      const buf = await page.screenshot({ type: 'jpeg', quality: 84 });
      fs.writeFileSync(out, buf);
      stats.push({ slug: d.slug, key: d.key, bytes: buf.length, fs: fit.fs });
      sinceNew++;
    } catch (e) {
      console.log('ERR', d.slug, e.message);
      await page.close().catch(() => {});
      page = await makePage();
      sinceNew = 0;
      continue;
    }
    if (++done % 100 === 0) console.log(`  og ${done}`);
  }
  await browser.close();
  return stats;
}

const t0 = Date.now();
let rows = collect();
console.log(`pages: ${rows.length}`);
const perEra = has('--per-era');
const only = opt('--only');
if (only) { const set = new Set(only.split(',')); rows = rows.filter((r) => set.has(r.slug)); }
if (perEra) { const seen = new Set(); rows = rows.filter((r) => (seen.has(r.key) ? false : (seen.add(r.key), true))); }

// 1) CSS
const css = buildCSS();
fs.mkdirSync(path.join(AALAM, 'assets'), { recursive: true });
fs.writeFileSync(path.join(AALAM, 'assets', 'aalam-visual-v1.css'), css);
console.log(`css: ${(css.length / 1024).toFixed(1)} KB`);

// 2) HTML
if (!has('--no-html')) {
  for (const d of rows) {
    const out = rewriteHTML(d);
    if (out !== d.html) fs.writeFileSync(d.file, out);
  }
  rewriteIndex();
  console.log(`html rewritten: ${rows.length} + index`);
}

// 3) OG images
let stats = [];
if (!has('--no-og')) {
  stats = await renderOG(rows);
  const max = Math.max(...stats.map((s) => s.bytes));
  const avg = stats.reduce((a, s) => a + s.bytes, 0) / stats.length;
  console.log(`og: ${stats.length} images, avg ${(avg / 1024).toFixed(1)} KB, max ${(max / 1024).toFixed(1)} KB`);
  const over = stats.filter((s) => s.bytes > 100 * 1024);
  if (over.length) console.log('!! over 100KB:', over.slice(0, 5));
}

fs.mkdirSync(path.join(AALAM, '_design'), { recursive: true });
fs.writeFileSync(path.join(AALAM, '_design', 'manifest.json'), JSON.stringify(rows.map(({ html, ...r }) => r), null, 1));
console.log(`done in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
