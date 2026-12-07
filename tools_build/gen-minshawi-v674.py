import json, os
ROOT='.'
B='https://mo444444444444444-coder.github.io/HOKSH/'
SRV='https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/'
surahs=json.load(open('quran/surahs.json',encoding='utf8'))
title='تلاوة المنشاوي — المصحف المرتل كاملًا'
desc='استمع إلى المصحف المرتل كاملًا بصوت الشيخ محمد صديق المنشاوي، ١١٤ سورة برواية حفص عن عاصم، بجودة عالية ومجانية من المصدر مباشرة.'
rows=[]
for s in surahs:
    n=s['number']; fn='%03d.mp3'%n
    typ='مكية' if s['revelationType']=='Meccan' else 'مدنية'
    rows.append(f'<button class="ms-row" type="button" data-n="{n}" data-f="{fn}" data-name="{s["name"]}">'
                f'<span class="ms-num">{n}</span>'
                f'<span class="ms-txt"><b>{s["name"]}</b><small>{typ} · {s["numberOfAyahs"]} آية</small></span>'
                f'<span class="ms-play" aria-hidden="true">▶</span></button>')
html=f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title} | نور الإسلام</title>
<meta name="description" content="{desc}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0d2a22">
<link rel="canonical" href="{B}minshawi/">
<meta property="og:site_name" content="نور الإسلام"><meta property="og:locale" content="ar_EG">
<meta property="og:title" content="{title}"><meta property="og:type" content="article">
<meta property="og:description" content="{desc}"><meta property="og:url" content="{B}minshawi/">
<meta property="og:image" content="{B}assets/og-noor-v106.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icon.svg">
<link rel="stylesheet" href="../noor-search-v418.css?v=419">
<link rel="stylesheet" href="../noor-upgrade-v418.css?v=426">
<link rel="stylesheet" href="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.css?v=473">
<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":B},{"@type":"ListItem","position":2,"name":"القراء","item":B+"reciters/"},{"@type":"ListItem","position":3,"name":"المنشاوي","item":B+"minshawi/"}]},ensure_ascii=False)}</script>
<style>
:root{{--gold:#c89c55;--gold2:#a67c2e;--ink:#12211c;--muted:#6d7a72;--line:#e4ddcc;--card:#fffdf7;--shadow:0 8px 22px rgba(18,33,28,.07)}}
[data-theme=dark]{{--ink:#eae6d9;--muted:#a7b3ab;--line:#2b3a33;--card:#12201b;--shadow:0 8px 22px rgba(0,0,0,.35)}}
*{{box-sizing:border-box}}
body{{margin:0;font-family:"Cairo",system-ui,sans-serif;background:linear-gradient(180deg,#f7f3e8,#fffdf8 40%);color:var(--ink);line-height:1.7}}
[data-theme=dark] body{{background:linear-gradient(180deg,#0b1713,#0d1f19 40%)}}
header.site{{background:#0d2a22;color:#fff;position:sticky;top:0;z-index:40;box-shadow:0 4px 14px rgba(0,0,0,.18)}}
header.site .bar{{display:flex;align-items:center;gap:12px;padding:11px 14px;max-width:1080px;margin:auto}}
header.site a.brand{{color:#e9cd8a;font-weight:800;text-decoration:none;font-size:1.05rem}}
header.site nav{{display:flex;gap:10px;margin-inline-start:auto}}
header.site nav a{{color:#dfe9e3;text-decoration:none;font-size:.92rem}}
.wrap{{max-width:760px;margin:auto;padding:16px 14px 90px}}
h1{{font-size:1.5rem;margin:12px 0 6px;color:var(--gold2)}}
.lede{{color:var(--muted);font-size:.95rem;margin:0 0 14px}}
.ms-search{{width:100%;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-family:inherit;font-size:1rem;margin-bottom:12px}}
.ms-list{{display:flex;flex-direction:column;gap:8px}}
.ms-row{{display:flex;align-items:center;gap:12px;width:100%;text-align:right;padding:11px 13px;border-radius:14px;border:1px solid var(--line);background:var(--card);box-shadow:var(--shadow);font-family:inherit;cursor:pointer;color:var(--ink)}}
.ms-row.on{{border-color:var(--gold);background:rgba(200,156,85,.1)}}
.ms-num{{flex:0 0 34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(200,156,85,.16);color:var(--gold2);font-weight:800;font-size:.9rem}}
.ms-txt{{flex:1;min-width:0}}
.ms-txt b{{display:block;font-size:1.02rem}}
.ms-txt small{{color:var(--muted);font-size:.8rem}}
.ms-play{{color:var(--gold2);font-size:1.1rem}}
.player{{position:fixed;inset-inline:0;bottom:0;background:rgba(13,42,34,.97);color:#fff;padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:none;z-index:60;box-shadow:0 -8px 24px rgba(0,0,0,.28)}}
.player.on{{display:block}}
.player .row{{display:flex;align-items:center;gap:10px;max-width:760px;margin:auto}}
.player b{{flex:1;font-size:.95rem;color:#e9cd8a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}
.player audio{{flex:2;max-width:340px;height:36px}}
.src{{margin-top:16px;font-size:.82rem;color:var(--muted);border-top:1px solid var(--line);padding-top:12px}}
</style></head><body>
<header class="site"><div class="bar"><a class="brand" href="../">☪ نور الإسلام</a>
<nav><a href="../quran/">المصحف</a><a href="../reciters/">القراء</a><a href="../quran/read/">اقرأ</a></nav></div></header>
<main class="wrap">
<div style="font-size:.82rem;color:var(--muted);margin-bottom:6px"><a href="../">الرئيسية</a> › <a href="../reciters/">القراء</a> › المنشاوي</div>
<h1>تلاوة الشيخ محمد صديق المنشاوي</h1>
<p class="lede">المصحف المرتل كاملًا — ١١٤ سورة برواية حفص عن عاصم. اضغط أي سورة للاستماع، والتشغيل يكمل تلقائيًا إلى السورة التالية.</p>
<input id="msSearch" class="ms-search" type="search" placeholder="ابحث باسم السورة أو رقمها…" aria-label="بحث في السور">
<div class="ms-list" id="msList">{''.join(rows)}</div>
<p class="src">المصدر: تسجيلات mp3quran.net (مرتل — حفص عن عاصم)، تُشغَّل مباشرة من خادمهم دون نسخها في الموقع. <a href="https://mp3quran.net/ar/reciters/112" rel="noopener">صفحة الشيخ على المصدر</a>. التلاوة بشرية وفيها ما فيها من طبيعة التسجيل؛ والنص القرآني للقراءة في <a href="../quran/read/">صفحة المصحف</a>.</p>
</main>
<div class="player" id="pl"><div class="row"><b id="plTitle">اختر سورة</b><audio id="plAudio" controls preload="none"></audio></div></div>
<script>
(function(){{
 var SRV={json.dumps(SRV)};
 var list=document.getElementById('msList'),pl=document.getElementById('pl'),au=document.getElementById('plAudio'),tt=document.getElementById('plTitle');
 var rows=[].slice.call(document.querySelectorAll('.ms-row'));
 var cur=null;
 function play(r){{ rows.forEach(function(x){{x.classList.remove('on')}}); r.classList.add('on');
   var n=+r.dataset.n; pl.classList.add('on'); tt.textContent='المنشاوي · '+r.dataset.name.trim();
   au.src=SRV+r.dataset.f; au.play().catch(function(){{}}); cur=n;
   try{{localStorage.setItem('noor_minshawi_last',String(n))}}catch(e){{}}
 }}
 rows.forEach(function(r){{r.addEventListener('click',function(){{play(r)}})}});
 au.addEventListener('ended',function(){{ if(cur&&cur<114){{ var nx=document.querySelector('.ms-row[data-n="'+(cur+1)+'"]'); if(nx) play(nx); }} }});
 var q=document.getElementById('msSearch');
 q.addEventListener('input',function(){{ var v=(q.value||'').trim(); rows.forEach(function(r){{ var ok=!v||r.textContent.indexOf(v)>-1||r.dataset.n===v; r.style.display=ok?'':'none'; }}); }});
 try{{ var last=+localStorage.getItem('noor_minshawi_last'); if(last>0){{ var lr=document.querySelector('.ms-row[data-n="'+last+'"]'); if(lr) lr.classList.add('on'); }} }}catch(e){{}}
}})();
</script>
<script src="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.js?v=473" defer></script>
</body></html>'''
os.makedirs('minshawi',exist_ok=True)
open('minshawi/index.html','w',encoding='utf8').write(html)
print('written',os.path.getsize('minshawi/index.html'))
