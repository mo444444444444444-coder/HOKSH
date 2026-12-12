// يولّد قسم أعلام الأمة: تراجم مختصرة للأئمة وأصحاب الكتب والمفسرين، بتواريخ من مصادر معلنة.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');const B='https://mo444444444444444-coder.github.io/HOKSH/';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ref=fs.readFileSync(path.join(ROOT,'topic/أركان-الحج-وواجباته-وسننه/index.html'),'utf8');
const baseCss=ref.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const extraCss=`
.al-grid{display:grid;gap:12px;grid-template-columns:1fr}
@media(min-width:660px){.al-grid{grid-template-columns:1fr 1fr}}
.al-card{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:14px 15px;box-shadow:var(--shadow)}
.al-card h3{margin:0 0 2px;color:var(--gold2);font-size:1.12rem}
.al-card .al-dates{font-size:.82rem;color:var(--muted);margin-bottom:8px}
.al-card p{margin:0 0 8px;font-size:.96rem;line-height:1.85}
.al-card .al-works{font-size:.9rem;color:var(--ink);background:rgba(192,154,83,.1);border-radius:10px;padding:7px 10px;margin-bottom:8px}
.al-card .al-src{font-size:.78rem;color:var(--muted)}
.al-group{margin:22px 0 6px;padding:8px 12px;border-inline-start:4px solid var(--gold);background:rgba(192,154,83,.1);border-radius:8px;font-weight:700;color:var(--gold2)}
.al-search{width:100%;padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-family:inherit;font-size:1rem;margin:10px 0}
@media print{header.site,.tools,.al-search{display:none!important}}
`;
const groups=[
 {t:'الأئمة الأربعة',items:[
  {n:'أبو حنيفة النعمان',d:'٨٠–١٥٠هـ / ٦٩٩–٧٦٧م',x:'فقيه العراق، أول الأئمة الأربعة، وصاحب المذهب الحنفي. عُرف بقياسه ونظره في النوازل، وتخرّج على يديه أصحابه الذين دوّنوا مذهبه.',w:'دُوّن مذهبه برواية أصحابه كأبي يوسف ومحمد بن الحسن',u:'https://ar.wikipedia.org/wiki/أبو_حنيفة_النعمان'},
  {n:'مالك بن أنس',d:'٩٣–١٧٩هـ / ٧١١–٧٩٥م',x:'إمام دار الهجرة، صاحب المذهب المالكي، وأحد أعلام الحديث في المدينة. عُني بالعمل عند أهل المدينة في بناء فقهه.',w:'الموطأ',u:'https://ar.wikipedia.org/wiki/مالك_بن_أنس'},
  {n:'محمد بن إدريس الشافعي',d:'١٥٠–٢٠٤هـ / ٧٦٧–٨٢٠م',x:'ثالث الأئمة الأربعة، وصاحب المذهب الشافعي، ومن أبرز من كتب في أصول الفقه. تنقّل بين مكة والعراق ومصر، وله قولان قديم وجديد.',w:'الأم، الرسالة',u:'https://ar.wikipedia.org/wiki/محمد_بن_إدريس_الشافعي'},
  {n:'أحمد بن حنبل',d:'١٦٤–٢٤١هـ / ٧٨٠–٨٥٥م',x:'رابع الأئمة الأربعة، وصاحب المذهب الحنبلي، وإمام أهل السنة في الحديث. اشتهر بثباته في الفتنة، وجمع حديثًا كثيرًا في مسنده.',w:'المسند',u:'https://ar.wikipedia.org/wiki/أحمد_بن_حنبل'}
 ]},
 {t:'أصحاب الكتب الستة',items:[
  {n:'محمد بن إسماعيل البخاري',d:'١٩٤–٢٥٦هـ / ٨١٠–٨٧٠م',x:'من كبار حفاظ الحديث، صنّف الجامع الصحيح الذي يُعد أصح كتاب بعد القرآن عند أهل السنة، وله عناية بعلل الحديث والرجال.',w:'الجامع الصحيح (صحيح البخاري)',u:'https://ar.wikipedia.org/wiki/محمد_بن_إسماعيل_البخاري'},
  {n:'مسلم بن الحجاج',d:'٢٠٦–٢٦١هـ / ٨٢٤–٨٧٥م',x:'محدّث نيسابور، صاحب الصحيح الثاني، تميّز بجمع طرق الحديث في موضع واحد وحسن الترتيب.',w:'صحيح مسلم',u:'https://ar.wikipedia.org/wiki/مسلم_بن_الحجاج'},
  {n:'أبو داود السجستاني',d:'٢٠٢–٢٧٥هـ / ٨١٧–٨٨٨م',x:'إمام أهل الحديث في زمانه، صاحب سنن أبي داود، وجمع فيها أحاديث الأحكام وبيّن حال كثير منها.',w:'سنن أبي داود',u:'https://ar.wikipedia.org/wiki/أبو_داود_السجستاني'},
  {n:'أبو عيسى الترمذي',d:'٢٠٩–٢٧٩هـ / ٨٢٤–٨٩٢م',x:'من تلاميذ البخاري، صاحب الجامع، ويُعد كتابه من أهم ما جُمع في الحديث وبيان درجاته ومذاهب الفقهاء.',w:'جامع الترمذي',u:'https://ar.wikipedia.org/wiki/أبو_عيسى_الترمذي'},
  {n:'النسائي',d:'٢١٥–٣٠٣هـ / ٨٢٩–٩١٥م',x:'محدّث وقاضٍ، من أشد أهل الحديث تحريًا في الرواة، صاحب السنن الصغرى والكبرى.',w:'سنن النسائي',u:'https://ar.wikipedia.org/wiki/النسائي'},
  {n:'ابن ماجه',d:'٢٠٩–٢٧٣هـ / ٨٢٤–٨٨٦م',x:'محدّث من أهل قزوين، صاحب السنن، وهو سادس الكتب الستة، وفيه أحاديث تحتاج إلى النظر في درجتها.',w:'سنن ابن ماجه',u:'https://ar.wikipedia.org/wiki/ابن_ماجه'}
 ]},
 {t:'المفسرون',items:[
  {n:'محمد بن جرير الطبري',d:'٢٢٤–٣١٠هـ / ٨٣٩–٩٢٣م',x:'مفسّر ومؤرخ وفقيه، لُقّب بإمام المفسرين، وجمع في تفسيره أقوال السلف مع الأسانيد.',w:'جامع البيان (تفسير الطبري)، تاريخ الرسل والملوك',u:'https://ar.wikipedia.org/wiki/محمد_بن_جرير_الطبري'},
  {n:'أبو عبد الله القرطبي',d:'من علماء الأندلس ومصر',x:'فقيه ومحدّث من قرطبة، انتقل إلى مصر، وتفسيره من أجمع كتب التفسير لأحكام القرآن وأقوال الفقهاء.',w:'الجامع لأحكام القرآن',u:'https://ar.wikipedia.org/wiki/أبو_عبد_الله_القرطبي'},
  {n:'ابن كثير الدمشقي',d:'٧٠١–٧٧٤هـ / ١٣٠٢–١٣٧٣م',x:'محدّث ومفسّر ومؤرخ، ومنهجه في التفسير تفسير القرآن بالقرآن ثم بالسنة وأقوال السلف، مع التحذير من الإسرائيليات.',w:'تفسير القرآن العظيم، البداية والنهاية',u:'https://ar.wikipedia.org/wiki/ابن_كثير_الدمشقي'}
 ]},
 {t:'من أعلام الحديث والفقه',items:[
  {n:'يحيى بن شرف النووي',d:'٦٣١–٦٧٦هـ / ١٢٣٣–١٢٧٨م',x:'محدّث وفقيه شافعي، من أكثر من نفع الله بكتبه في التزكية والحديث والفقه.',w:'رياض الصالحين، الأذكار، شرح صحيح مسلم، المجموع',u:'https://ar.wikipedia.org/wiki/يحيى_بن_شرف_النووي'},
  {n:'ابن حجر العسقلاني',d:'٧٧٣–٨٥٢هـ / ١٣٧٢–١٤٤٩م',x:'محدّث ومؤرخ وفقيه شافعي، صاحب فتح الباري شرح صحيح البخاري، ومن أوسع من كتب في التراجم والرجال.',w:'فتح الباري، تهذيب التهذيب، الإصابة',u:'https://ar.wikipedia.org/wiki/ابن_حجر_العسقلاني'}
 ]}
];
const toc=groups.map((g,i)=>`<li><a href="#g${i+1}">${esc(g.t)}</a></li>`).join('');
const bodyHtml=groups.map((g,i)=>`<section id="g${i+1}"><div class="al-group">${esc(g.t)}</div><div class="al-grid">${g.items.map(it=>`<div class="al-card" data-s="${esc(it.n+' '+it.x)}"><h3>${esc(it.n)}</h3><div class="al-dates">${esc(it.d)}</div><p>${esc(it.x)}</p><div class="al-works"><b>من أشهر ما يُنسب إليه:</b> ${esc(it.w)}</div><div class="al-src">للتفصيل: <a href="${it.u}" rel="noopener">صفحة الترجمة</a> — تواريخ الوفاة على المشهور في كتب التراجم.</div></div>`).join('')}</div></section>`).join('\n');
const title='أعلام الأمة: تراجم الأئمة وأصحاب الكتب والمفسرين';
const desc='تراجم مختصرة لأعلام المسلمين: الأئمة الأربعة، وأصحاب الكتب الستة، والمفسرين، وأعلام الحديث والفقه، بتواريخهم وأشهر مصنفاتهم.';
const html=`<!DOCTYPE html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} | نور الإسلام</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0d2a22">
<link rel="canonical" href="${B}aalam/">
<meta property="og:site_name" content="نور الإسلام"><meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="article">
<meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${B}aalam/">
<meta property="og:image" content="${B}assets/og-noor-v106.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icon.svg">
<link rel="stylesheet" href="../noor-search-v418.css?v=419">
<link rel="stylesheet" href="../noor-upgrade-v418.css?v=426">
<link rel="stylesheet" href="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.css?v=473">
<style>${baseCss}${extraCss}</style>
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":B},{"@type":"ListItem","position":2,"name":"أعلام الأمة","item":B+"aalam/"}]})}</script>
</head><body class="">
<div id="progress"></div>
<header class="site"><div class="bar">
<a class="brand" href="../"><i class=ni-hilal></i> نور الإسلام</a>
<nav><a href="../">الرئيسية</a><a href="../quran/">المصحف</a><a href="../hadith/">الحديث</a><a href="../mustalah/">مصطلح الحديث</a><a href="../manasik/">المناسك</a></nav>
<div class="tools"><button type="button" data-act="down" aria-label="تصغير الخط">أ-</button><button type="button" data-act="up" aria-label="تكبير الخط">أ+</button><button type="button" data-act="theme" aria-label="الوضع الليلي"><i class=ni-moon></i></button><button type="button" data-act="share" aria-label="مشاركة">⤴</button></div></div></header>
<main><div class="wrap">
<div class="crumbs"><a href="../">الرئيسية</a><span>›</span><a href="../mustalah/">علم مصطلح الحديث</a><span>›</span><span>أعلام الأمة</span></div>
<h1>${esc(title)}</h1>
<div class="meta"><span class="chip">مدة القراءة: ٦ دقائق</span><span class="chip">قسم جديد</span><span class="chip">${groups.reduce((a,g)=>a+g.items.length,0)} ترجمة</span></div>
<div class="intro">تراجم مختصرة لمن يُستفاد من علمهم: الأئمة الأربعة، وأصحاب الكتب الستة، وكبار المفسرين، وأعلام الحديث والفقه، مع أشهر المصنفات وتواريخ الوفاة على المشهور في كتب التراجم.</div>
<input id="alSearch" class="al-search" type="search" placeholder="ابحث باسم العلم أو المصنف…" aria-label="بحث في التراجم">
<nav class="toc" aria-label="محتويات القسم"><h2>محتويات القسم</h2><ol>${toc}</ol></nav>
<article>${bodyHtml}
<section id="src"><h2>المصادر والمنهج</h2><p>التواريخ على المشهور في كتب التراجم، ومن أهمها: «سير أعلام النبلاء» للذهبي، و«تهذيب الكمال» للمزي، و«البداية والنهاية» لابن كثير، و«تذكرة الحفاظ» للذهبي. ومن أراد التفصيل والترجمة المطولة فليرجع إليها.</p>
<p>روابط «صفحة الترجمة» تُحيل إلى مدخل الموسوعة الحرة لكل علم للاستزادة، ولم تُنقل نصوصها؛ وقد صيغت التراجم هنا صياغة مختصرة على ما هو مقرر في كتب التراجم.</p>
<div style="border:1px dashed var(--gold);border-radius:12px;padding:12px 14px;background:rgba(192,154,83,.07);margin:12px 0"><b style="color:var(--gold2)">تنبيه:</b> التراجم هنا تعريفية لا تُغني عن قراءة تراجمهم المطولة، ولا تُبنى عليها أحكام على الأشخاص.</div></section>
</article>
<p style="margin:22px 0;color:var(--muted);font-size:.9rem">اقرأ أيضًا: <a href="../mustalah/">علم مصطلح الحديث</a> · <a href="../hadith/">موسوعة الحديث</a> · <a href="../manasik/">دليل المناسك</a> · <a href="../sitemap/">فهرس الموقع</a></p>
</div></main>
<script>(function(){var d=document,q=d.getElementById('alSearch'),cards=[].slice.call(d.querySelectorAll('.al-card'));
if(q)q.addEventListener('input',function(){var v=(q.value||'').trim();cards.forEach(function(c){var m=!v||c.getAttribute('data-s').indexOf(v)>-1||c.textContent.indexOf(v)>-1;c.style.display=m?'':'none'})});
var a=d.querySelectorAll('[data-act]');a.forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-act');
if(t==='theme'){var cur=d.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';d.documentElement.setAttribute('data-theme',cur);localStorage.setItem('theme',cur);b.innerHTML=cur==='dark'?'<i class=ni-sun></i>':'<i class=ni-moon></i>'}
if(t==='up'||t==='down'){var c=parseFloat(localStorage.getItem('fs')||'1');c=t==='up'?Math.min(1.45,c+0.06):Math.max(0.88,c-0.06);localStorage.setItem('fs',c);d.documentElement.style.setProperty('--fs',(1.12*c).toFixed(2)+'rem')}
if(t==='share'){if(navigator.share){navigator.share({title:d.title,url:location.href}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(location.href)}}})});
var th=localStorage.getItem('theme');if(th==='dark')d.documentElement.setAttribute('data-theme','dark');})();</script>
<script src="../noor-search-v418.js?v=419" defer></script>
<script src="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.js?v=473" defer></script>
</body></html>`;
fs.mkdirSync(path.join(ROOT,'aalam'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'aalam/index.html'),html,'utf8');
console.log('aalam/index.html',fs.statSync(path.join(ROOT,'aalam/index.html')).size);
