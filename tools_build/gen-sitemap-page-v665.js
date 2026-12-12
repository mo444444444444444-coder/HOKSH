// يولّد صفحة /sitemap/ البشرية: فهرس كل أقسام الموقع وكل المواضيع مجمّعة بالأبواب.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const B='https://mo444444444444444-coder.github.io/HOKSH/';

// الأقسام الرئيسية: مجلدات فيها index.html
const sections=[];
const skip=new Set(['.git','topic','bab','preview','node_modules','qa','tools_build','tools','assets','en','fr','supabase_function','android']);
for(const d of fs.readdirSync(ROOT)){
  const p=path.join(ROOT,d,'index.html');
  if(!skip.has(d)&&fs.existsSync(p)){
    const t=fs.readFileSync(p,'utf8');
    const m=t.match(/<title>([^<|]*)/);
    sections.push({dir:d,title:(m?m[1]:d).trim()});
  }
}
// المواضيع
const topics=[];
const tdir=path.join(ROOT,'topic');
for(const d of fs.readdirSync(tdir)){
  const p=path.join(tdir,d,'index.html');
  if(!fs.existsSync(p))continue;
  const t=fs.readFileSync(p,'utf8');
  const h1=(t.match(/<h1>([^<]+)<\/h1>/)||[])[1]||d;
  const cr=t.match(/class="crumbs">([\s\S]*?)<\/div>/);
  let bab='مواضيع عامة';
  if(cr){
    const links=[...cr[1].matchAll(/<a href="[^"]*bab\/[^"]*\/">([^<]+)<\/a>/g)];
    if(links.length)bab=links[0][1].trim();
  }
  if(bab==='مواضيع عامة'){
    const chip=t.match(/<span class="chip">([^<]*باب[^<]*)<\/span>/);
    if(chip)bab=chip[1].trim();
  }
  topics.push({slug:d,title:h1.trim(),bab});
}
const byBab={};
for(const t of topics){(byBab[t.bab]=byBab[t.bab]||[]).push(t)}
const babNames=Object.keys(byBab).sort((a,b)=>byBab[b].length-byBab[a].length);

const css=`:root{--paper:#faf7ee;--card:#fffdf6;--ink:#14322a;--muted:#5d7168;--gold:#c09a53;--deep:#0d2a22;--line:#e6dcc4}
html[data-theme="dark"]{--paper:#0e1a16;--card:#15241f;--ink:#efe8d7;--muted:#a6b5ac;--gold:#d3ae6a;--deep:#07120e;--line:#26382f}
*{box-sizing:border-box;margin:0;padding:0}body{background:var(--paper);color:var(--ink);font-family:"Noto Naskh Arabic","Amiri",serif;line-height:1.9;direction:rtl}
header.site{position:sticky;top:0;z-index:9;background:var(--deep);color:#f0e6cf;border-bottom:1px solid rgba(192,154,83,.4);padding:10px 16px;display:flex;gap:12px;align-items:center}
header.site a{color:#f4e3bd;text-decoration:none;font-weight:700}header.site nav{margin-inline-start:auto;display:flex;gap:12px;font-size:.9rem}
.wrap{max-width:980px;margin:0 auto;padding:18px}
h1{font-size:clamp(1.5rem,4vw,2.2rem);margin:14px 0 6px}
.lead{color:var(--muted);margin-bottom:14px}
.grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));margin:12px 0 22px}
.card{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:10px 12px;text-decoration:none;color:inherit;display:block}
.card b{color:var(--gold);display:block;font-size:.95rem}
.card small{color:var(--muted);font-size:.78rem}
h2{font-size:1.15rem;color:var(--gold);margin:22px 0 8px;border-bottom:1px solid var(--line);padding-bottom:6px}
ul.topics{list-style:none;display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}
ul.topics a{color:var(--ink);text-decoration:none;font-size:.93rem;border-bottom:1px dotted transparent}
ul.topics a:hover{border-bottom-color:var(--gold)}
#q{width:100%;padding:10px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-family:inherit;font-size:1rem;margin:8px 0 4px}
.count{color:var(--muted);font-size:.85rem}
@media print{header.site,#q{display:none}}`;

const html=`<!DOCTYPE html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>فهرس الموقع الكامل | نور الإسلام</title>
<meta name="description" content="فهرس كل أقسام موقع نور الإسلام وكل مواضيعه مجمّعة بالأبواب: ${topics.length} موضوعًا و${sections.length} قسمًا.">
<meta name="robots" content="index,follow">
<link rel="canonical" href="${B}sitemap/">
<meta property="og:title" content="فهرس الموقع الكامل | نور الإسلام"><meta property="og:type" content="website"><meta property="og:url" content="${B}sitemap/">
<meta property="og:description" content="فهرس كل أقسام الموقع وكل مواضيعه."><meta property="og:locale" content="ar_EG">
<link rel="icon" href="../icon.svg">
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":B},{"@type":"ListItem","position":2,"name":"فهرس الموقع","item":B+"sitemap/"}]})}</script>
<style>${css}</style></head><body>
<header class="site"><a href="../"><i class=ni-hilal></i> نور الإسلام</a><nav><a href="../">الرئيسية</a><a href="../quran/">المصحف</a><a href="../manasik/">المناسك</a><a href="../mustalah/">مصطلح الحديث</a></nav></header>
<div class="wrap">
<h1>فهرس الموقع الكامل</h1>
<p class="lead">كل أقسام نور الإسلام وكل مواضيعه في صفحة واحدة: ${topics.length} موضوعًا و${sections.length} قسمًا. استخدم البحث للوصول السريع.</p>
<input id="q" type="search" placeholder="ابحث في الفهرس…" aria-label="بحث في الفهرس">
<p class="count" id="count"></p>
<h2>الأقسام</h2>
<div class="grid">${sections.map(s=>`<a class="card" href="../${encodeURIComponent(s.dir)}/"><b>${esc(s.title)}</b><small>/${esc(s.dir)}/</small></a>`).join('')}</div>
${babNames.map(b=>`<h2>${esc(b)} <span class="count">(${byBab[b].length})</span></h2><ul class="topics">${byBab[b].map(t=>`<li><a href="../topic/${encodeURIComponent(t.slug)}/">${esc(t.title)}</a></li>`).join('')}</ul>`).join('')}
</div>
<script>(function(){var q=document.getElementById('q'),c=document.getElementById('count'),items=[].slice.call(document.querySelectorAll('ul.topics a,.card'));
function upd(){var v=(q.value||'').trim();var n=0;items.forEach(function(a){var m=!v||a.textContent.indexOf(v)>-1;a.parentNode.style.display=m?'':'none';if(m)n++});c.textContent=v?('نتائج: '+n):('الإجمالي: '+items.length+' رابطًا')}
q.addEventListener('input',upd);upd();})();</script>
</body></html>`;
fs.mkdirSync(path.join(ROOT,'sitemap'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'sitemap/index.html'),html,'utf8');
console.log('sitemap/index.html',fs.statSync(path.join(ROOT,'sitemap/index.html')).size,'sections',sections.length,'topics',topics.length,'babs',babNames.length);
