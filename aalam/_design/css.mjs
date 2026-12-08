// مُولّد طبقة التصميم: يبني ملف CSS واحد يحتوي كل لغات العصور
import { ERAS, dataURI, cornerSVG, dividerSVG, tileSVG, markSVG, crestSVG } from './design.mjs';

const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); };
const rgba = (h, a) => `rgba(${rgb(h)},${a})`;

function vars(k) {
  const e = ERAS[k];
  return [
    `--era-deep:${e.deep}`, `--era-deep2:${e.deep2}`, `--era-gold:${e.gold}`, `--era-gold2:${e.gold2}`,
    `--era-accent:${e.accent}`, `--era-tint:${e.tint}`,
    `--era-gold-08:${rgba(e.gold, .08)}`, `--era-gold-14:${rgba(e.gold, .14)}`,
    `--era-gold-28:${rgba(e.gold, .28)}`, `--era-gold-45:${rgba(e.gold, .45)}`,
    `--era-gold-70:${rgba(e.gold, .7)}`, `--era-cream:${rgba(e.gold2, .95)}`,
    `--era-tile:${dataURI(tileSVG(k))}`,
    `--era-mark:${dataURI(markSVG(k))}`,
    `--era-crest:${dataURI(crestSVG(k))}`,
    `--era-c-tl:${dataURI(cornerSVG(k, 'tl'))}`, `--era-c-tr:${dataURI(cornerSVG(k, 'tr'))}`,
    `--era-c-bl:${dataURI(cornerSVG(k, 'bl'))}`, `--era-c-br:${dataURI(cornerSVG(k, 'br'))}`,
  ].join(';');
}

export function buildCSS() {
  const out = [];
  out.push(`/* ===== نور الإسلام · أعلام الأمة — الهوية البصرية v1 (زخرفية بالكامل) =====
   كل الزخارف SVG مضمّنة، بلا صور خارجية وبلا خطوط خارجية. */
@font-face{font-family:"Aref Ruqaa";src:url("../../assets/fonts/aref-ruqaa-700-ar.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap;
unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+0020-002F,U+0030-0039,U+060C,U+061B,U+061F,U+066A-066D,U+2000-206F,U+FB56,U+FDFA}`);

  // ---- الألوان: لكل عصر لغته ----
  for (const k of Object.keys(ERAS)) {
    out.push(`.aalam-page.era-${k},[data-era="${k}"]{${vars(k)}}`);
  }
  // الفهرس يستخدم classic بدل fiqh
  out.push(`[data-era="classic"]{${vars('fiqh')}}`);
  // الفهرس نفسه: هوية جامعة (أخضر الموقع + ذهب)
  out.push(`.aalam-index{${[
    '--era-deep:#0d2a22', '--era-deep2:#12382e', '--era-gold:#c9a75e', '--era-gold2:#f0dfb4',
    `--era-gold-08:${rgba('#c9a75e', .08)}`, `--era-gold-14:${rgba('#c9a75e', .14)}`,
    `--era-gold-28:${rgba('#c9a75e', .28)}`, `--era-gold-45:${rgba('#c9a75e', .45)}`,
    `--era-gold-70:${rgba('#c9a75e', .7)}`, `--era-cream:${rgba('#f0dfb4', .95)}`,
    `--era-tile:${dataURI(tileSVG('sahaba'))}`, `--era-mark:${dataURI(markSVG('sahaba'))}`,
    `--era-crest:${dataURI(crestSVG('sahaba'))}`,
    `--era-c-tl:${dataURI(cornerSVG('sahaba', 'tl'))}`, `--era-c-tr:${dataURI(cornerSVG('sahaba', 'tr'))}`,
    `--era-c-bl:${dataURI(cornerSVG('sahaba', 'bl'))}`, `--era-c-br:${dataURI(cornerSVG('sahaba', 'br'))}`,
  ].join(';')}}`);
  out.push(`.aalam-index{--era-tile-size:72px}`);

  // ---- صيغ الفواصل الأربع لكل عصر (تنويع لكل صفحة) ----
  for (const k of Object.keys(ERAS)) {
    for (let v = 0; v < 4; v++) {
      out.push(`.aalam-page.era-${k}.v${v}{--era-divider:${dataURI(dividerSVG(k, v))};--era-tile-size:${[48, 64, 40, 56][v]}px}`);
    }
  }

  out.push(`
/* ===== الهيكل العام ===== */
.aalam-page,.aalam-index{overflow-x:hidden;overflow-x:clip}
.aalam-page main{padding-top:0}

/* ---- شريط العصر المزخرف (هيدر الصفحة) ---- */
.aalam-page .crumbs,.aalam-page h1,.aalam-page .meta,
.aalam-index .crumbs,.aalam-index h1,.aalam-index .meta{
  margin-inline:calc(50% - 50vw);
  padding-inline:max(18px,calc(50vw - 442px));
  color:var(--era-cream);
}
.aalam-page .crumbs,.aalam-page .meta,
.aalam-index .crumbs,.aalam-index .meta{
  background-color:var(--era-deep);
  background-image:var(--era-tile);
  background-size:var(--era-tile-size,48px);
  background-position:center top;
}
.aalam-page .crumbs,.aalam-index .crumbs{
  display:flex;gap:8px;flex-wrap:wrap;align-items:center;
  margin-bottom:0;padding-top:18px;padding-bottom:6px;
  font-size:.86rem;letter-spacing:.2px;
  border-top:3px solid var(--era-gold-45);
  position:relative;
}
.aalam-page .crumbs::after,.aalam-index .crumbs::after{
  content:"";position:absolute;left:50%;bottom:-26px;transform:translateX(-50%);
  width:190px;height:32px;background:var(--era-crest) no-repeat center/contain;
  opacity:.95;pointer-events:none;
}
.aalam-page .crumbs a,.aalam-index .crumbs a{color:var(--era-gold2);text-decoration:none;opacity:.9}
.aalam-page .crumbs a:hover,.aalam-index .crumbs a:hover{opacity:1;text-decoration:underline;text-underline-offset:3px}
.aalam-page .crumbs span,.aalam-index .crumbs span{color:var(--era-cream);opacity:.72}
.aalam-page .crumbs span:last-child,.aalam-index .crumbs span:last-child{opacity:.95;font-weight:700}

.aalam-page h1,.aalam-index h1{
  margin-block:0;margin-inline:calc(50% - 50vw);
  padding-top:24px;padding-bottom:10px;
  text-align:center;
  font-family:"Aref Ruqaa","Noto Naskh Arabic",serif;
  font-weight:700;
  font-size:clamp(1.85rem,8.2vw,3.05rem);
  line-height:1.5;
  color:var(--era-gold2);
  text-shadow:0 1px 0 rgba(0,0,0,.4);
  letter-spacing:0;
  background-color:var(--era-deep);
  background-image:var(--era-tile);
  background-size:var(--era-tile-size,48px);
  background-position:center top;
}
/* ذهب على الحروف + نسيج العصر خلفها: طبقتان، لكل طبقة قصّها */
@supports ((-webkit-background-clip:text) or (background-clip:text)){
  .aalam-page h1,.aalam-index h1{
    background-image:linear-gradient(180deg,var(--era-gold2) 0%,var(--era-gold) 46%,var(--era-gold2) 100%),
      linear-gradient(180deg,rgba(0,0,0,.26) 0%,rgba(0,0,0,0) 42%,rgba(0,0,0,.2) 100%),
      var(--era-tile);
    background-size:auto,100% 100%,var(--era-tile-size,48px);
    background-position:center top,center top,center top;
    background-repeat:repeat,no-repeat,repeat;
    -webkit-background-clip:text,border-box,border-box;
    background-clip:text,border-box,border-box;
    -webkit-text-fill-color:transparent;
    color:transparent;
    text-shadow:none;
  }
}
.aalam-page .meta,.aalam-index .meta{
  margin-bottom:0;padding-top:4px;padding-bottom:26px;
  justify-content:center;gap:6px;font-size:.8rem;
  border-bottom:2px solid var(--era-gold-45);
  box-shadow:0 5px 0 -3px var(--era-gold-14);
}
.aalam-page .meta .chip,.aalam-index .meta .chip{
  background:rgba(255,255,255,.055);
  border:1px solid var(--era-gold-45);
  color:var(--era-gold2);
  border-radius:999px;padding:2px 10px;
  font-size:.78rem;letter-spacing:0;
}
.aalam-page .meta .chip.chip-era-sub{
  background:rgba(255,255,255,.1);
  border-color:var(--era-gold);
  font-weight:700;
  box-shadow:inset 0 0 0 1px var(--era-gold-14);
}

/* ---- بوستر الفيديو: يغطّي الإطار لحد ما المستخدم يشغّل ---- */
.aalam-page .video .frame{background:linear-gradient(135deg,#0b1f1a,#1a3d33)}
.aalam-page .video .frame iframe{position:absolute;inset:0;z-index:1;border:0}
.aalam-page .video .vposter{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border:0;padding:14px;text-align:center;font-family:inherit;cursor:pointer;color:var(--era-gold2);background:linear-gradient(135deg,#0b1f1a,#1a3d33)}
.aalam-page .video .vpico{display:grid;place-items:center;width:46px;height:46px;border:1px solid var(--era-gold);border-radius:50%;font-size:15px;color:var(--era-gold);background:rgba(0,0,0,.25);padding-inline-start:3px}
.aalam-page .video .vptxt{font-size:.8rem;line-height:1.65;opacity:.94}
.aalam-page .video .vposter:hover .vpico{background:rgba(192,154,83,.28)}
.aalam-page .video .cap{line-height:1.9}
.aalam-page .video .cap a{text-decoration:none;border-bottom:1px solid var(--era-gold-45);padding-bottom:1px}
.aalam-page .video .cap a:hover{border-bottom-color:var(--era-gold)}

/* ---- عدّاد شرائح عصور الفهرس ---- */
.aalam-index .chips button .n{opacity:.62;font-size:.88em;margin-inline-start:2px}

/* ---- خلفية الصفحة: تدرّج لون العصر أعلى الورقة ---- */
html:not([data-theme="dark"]) body.aalam-page{background:linear-gradient(180deg,var(--era-tint) 0,var(--paper) 380px) no-repeat}

/* ---- المقدمة ---- */
.aalam-page .intro{
  position:relative;
  margin:26px 0 22px;
  border-radius:6px;
  border:1px solid var(--era-gold-28);
  border-inline-start:3px solid var(--era-gold);
  background:var(--card);
  padding:16px 18px;
}
.aalam-page .intro::after{
  content:"";position:absolute;inset:3px;border:1px solid var(--era-gold-08);border-radius:4px;pointer-events:none;
}

/* ---- شرائح البيانات ---- */
.aalam-page .facts{
  position:relative;margin:0 0 24px;padding:18px 20px;border-radius:6px;
  border:1px solid var(--era-gold-28);background:var(--card);
}
.aalam-page .facts::before{
  content:"";position:absolute;inset:0;border-radius:6px;pointer-events:none;opacity:.6;
  background-image:var(--era-c-tl),var(--era-c-tr),var(--era-c-bl),var(--era-c-br);
  background-position:left top,right top,left bottom,right bottom;
  background-repeat:no-repeat;background-size:26px 26px;
}
.aalam-page .facts b{color:var(--era-accent)}
html[data-theme="dark"] .aalam-page .facts b{color:var(--era-gold)}

/* ---- فهرس المحتويات ---- */
.aalam-page .toc{
  position:relative;margin:0 0 26px;padding:14px 18px 16px;border-radius:6px;
  border:1px solid var(--era-gold-28);background:var(--card);
}
.aalam-page .toc h2{
  display:flex;align-items:center;gap:9px;border:0;padding:0;margin:0 0 9px;
  color:var(--era-accent);font-size:1rem;letter-spacing:.2px;
}
html[data-theme="dark"] .aalam-page .toc h2{color:var(--era-gold)}
.aalam-page .toc h2::before{
  content:"";width:16px;height:16px;flex:0 0 16px;
  background:var(--era-mark) no-repeat center/contain;
}
.aalam-page .toc ol{padding-inline-start:0;list-style:none;counter-reset:toc}
.aalam-page .toc li{counter-increment:toc;position:relative;padding-inline-start:22px}
.aalam-page .toc li::before{
  content:counter(toc);position:absolute;inset-inline-start:0;top:.15em;
  font-size:.72rem;color:var(--era-gold);font-weight:700;
  border:1px solid var(--era-gold-28);border-radius:50%;width:16px;height:16px;
  display:grid;place-items:center;line-height:1;
}
.aalam-page .toc a{color:var(--ink)}

/* ---- عناوين الأقسام ---- */
.aalam-page article h2{
  display:flex;align-items:center;gap:10px;
  border:0;padding:0;margin:0 0 10px;
  font-size:1.3rem;line-height:1.6;
}
.aalam-page article h2::before{
  content:"";width:18px;height:18px;flex:0 0 18px;
  background:var(--era-mark) no-repeat center/contain;
}
.aalam-page article h2::after{
  content:"";flex:1;height:1px;min-width:24px;
  background:linear-gradient(to left,var(--era-gold-45),transparent);
}

/* ---- فواصل زخرفية بين الأقسام ---- */
.aalam-page article > section + section{position:relative;margin-top:34px;padding-top:34px}
.aalam-page article > section + section::before{
  content:"";position:absolute;top:0;left:50%;transform:translateX(-50%);
  width:min(680px,96%);height:40px;
  background:var(--era-divider) no-repeat center/contain;
  opacity:1;pointer-events:none;
}

/* ---- محطات وأعمال ---- */
.aalam-page .stn li{border-inline-start:3px solid var(--era-gold-45)}
.aalam-page .stn b{color:var(--era-accent)}
html[data-theme="dark"] .aalam-page .stn b{color:var(--era-gold)}
.aalam-page .works-list li::marker{color:var(--era-gold)}

/* ---- فيديو ---- */
.aalam-page .video{border:1px solid var(--era-gold-28);border-radius:6px;position:relative}
.aalam-page .video .frame{border-radius:3px;outline:1px solid var(--era-gold-28);outline-offset:-1px}

/* ---- المصادر واقرأ أيضًا ---- */
.aalam-page .src{border-top:1px dashed var(--era-gold-28)}
.aalam-page .related{border-top:2px solid var(--era-gold-45);position:relative;padding-top:20px}
.aalam-page .related h2::before{display:none}
.aalam-page .related a{border:1px solid var(--era-gold-28);border-radius:6px;transition:border-color .15s,transform .15s,box-shadow .15s}
.aalam-page .related a:hover{border-color:var(--era-gold);transform:translateY(-1px);box-shadow:0 6px 18px rgba(0,0,0,.07)}

/* ===== صفحة الفهرس ===== */
.aalam-index .al-card{
  border:1px solid var(--line);border-top:2px solid var(--era-gold-45);
  border-radius:6px;position:relative;transition:border-color .15s,transform .15s,box-shadow .15s;
}
.aalam-index .al-card:hover{border-color:var(--era-gold);transform:translateY(-1px);box-shadow:0 8px 22px rgba(0,0,0,.08)}
.aalam-index .al-card .al-dates{color:var(--era-gold-70);font-weight:600}
.aalam-index .al-card h3 a{color:var(--ink)}
.aalam-index .al-card .more{color:var(--era-accent)}
html[data-theme="dark"] .aalam-index .al-card .more{color:var(--era-gold)}
.aalam-index .al-group{
  display:flex;align-items:center;gap:11px;
  font-family:"Aref Ruqaa","Noto Naskh Arabic",serif;
  font-size:1.32rem;line-height:1.7;color:var(--ink);
  margin:26px 0 10px;
}
.aalam-index .al-group::before{
  content:"";width:20px;height:20px;flex:0 0 20px;
  background:var(--era-mark) no-repeat center/contain;
}
.aalam-index .al-group::after{
  content:"";flex:1;height:1px;background:linear-gradient(to left,var(--era-gold-45),transparent);
}
.aalam-index .chips button{border-color:var(--era-gold-28)}
.aalam-index .chips button.on{background:var(--era-deep);color:var(--era-gold2);border-color:var(--era-gold)}
.aalam-index .al-search{border:1px solid var(--era-gold-28);border-radius:8px}
.aalam-index .al-works,.aalam-index .al-src{border-top:1px dashed var(--era-gold-28)}

@media (max-width:520px){
  .aalam-page h1{padding-top:26px}
  .aalam-page .crumbs::after{width:150px;height:26px;bottom:-22px}
  .aalam-page .meta{padding-bottom:26px}
}
@media (prefers-reduced-motion:reduce){
  .aalam-page .related a:hover,.aalam-index .al-card:hover{transform:none}
}
`);
  return out.join('\n');
}
