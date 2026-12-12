// يولّد قسم علم مصطلح الحديث: كيف تتحقق من صحة الحديث، وأقسامه، ومناهج الكتب، ومعجم المصطلحات.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const B = 'https://mo444444444444444-coder.github.io/HOKSH/';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ayah = (s, a) => JSON.parse(fs.readFileSync(path.join(ROOT, 'quran/data/text', String(s).padStart(3, '0') + '.json'), 'utf8'))[a - 1];
const SURA = { 49: 'الحجرات' };
const ref = fs.readFileSync(path.join(ROOT, 'topic/أركان-الحج-وواجباته-وسننه/index.html'), 'utf8');
const baseCss = ref.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const extraCss = `
.mt-grid{display:grid;gap:12px;grid-template-columns:1fr}
@media(min-width:640px){.mt-grid{grid-template-columns:1fr 1fr}}
.mt-card{border:1px solid var(--line);background:var(--card);border-radius:14px;padding:14px;box-shadow:var(--shadow)}
.mt-card h3{margin:0 0 6px;color:var(--gold2);font-size:1.05rem}
.mt-card p{margin:0;font-size:.97rem}
.mt-card .mt-badge{display:inline-block;background:rgba(192,154,83,.16);border:1px solid var(--line);border-radius:99px;padding:1px 10px;font-size:.78rem;color:var(--gold2);margin-bottom:6px}
.mt-flow{counter-reset:f;list-style:none;padding:0;margin:12px 0}
.mt-flow li{counter-increment:f;position:relative;border:1px solid var(--line);background:var(--card);border-radius:13px;padding:12px 14px;margin:9px 0}
.mt-flow li::before{content:counter(f,arabic-indic);position:absolute;inset-inline-start:12px;top:11px;width:28px;height:28px;border-radius:50%;background:var(--deep);color:#f0e6cf;display:grid;place-items:center;font-size:.85rem;font-weight:700}
.mt-flow li b{display:block;color:var(--gold2);margin-inline-start:38px}
.mt-flow li span{display:block;margin-inline-start:38px;font-size:.95rem}
.mt-search{width:100%;padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-family:inherit;font-size:1rem;margin:10px 0}
.mt-terms{display:grid;gap:8px}
.mt-term{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--card)}
.mt-term b{color:var(--gold2)}
.mt-term span{display:block;font-size:.93rem;color:var(--ink);margin-top:3px}
.mt-empty{display:none;color:var(--muted);text-align:center;padding:14px}
@media print{header.site,.tools,.mt-search{display:none!important}}
`;
const sections = [];
sections.push(`<section id="s1"><h2>لماذا هذا العلم؟</h2>
<p>الدين يُنقل بالنصوص، والنصوص تُنقل بالأسانيد. فعلم مصطلح الحديث هو قواعد معرفة ما يُقبل من الأخبار المنسوبة إلى النبي ﷺ وما يُرد، وكيف يُفحص السند والمتن.</p>
<div class="d" style="margin:10px 0;padding:10px 12px;border-inline-start:4px solid var(--gold);background:rgba(192,154,83,.08);border-radius:8px"><span class="ayah">﴿ ${esc(ayah(49, 6))} ﴾</span><br><small style="color:var(--muted);font-size:.82rem">المصدر: القرآن الكريم، سورة ${SURA[49]}: ٦ — النص العثماني كما يرد من AlQuran Cloud</small></div>
<div class="d" style="margin:10px 0;padding:10px 12px;border-radius:8px;background:var(--card);border:1px solid var(--line)"><b>«من كذب عليَّ متعمدًا فليتبوأ مقعده من النار»</b><br><small style="color:var(--muted);font-size:.82rem">المصدر: <a href="https://sunnah.com/bukhari:110" rel="noopener">صحيح البخاري ١١٠</a> — كتاب العلم، باب إثم من كذب على النبي ﷺ</small></div>
<div class="d" style="margin:10px 0;padding:10px 12px;border-radius:8px;background:var(--card);border:1px solid var(--line)"><b>«نضّر الله امرأً سمع منا شيئًا فبلّغه كما سمع، فرب مبلَّغ أوعى من سامع»</b><br><small style="color:var(--muted);font-size:.82rem">المصدر: <a href="https://sunnah.com/tirmidhi:2657" rel="noopener">جامع الترمذي ٢٦٥٧</a> — باب الحث على تبليغ ما يُسمع</small></div>
</section>`);
sections.push(`<section id="s2"><h2>السند والمتن</h2>
<div class="mt-grid">
<div class="mt-card"><span class="mt-badge">السند</span><h3>سلسلة الرواة</h3><p>الطريق الذي وصل منه الخبر: رواة متسلسلون ينقل بعضهم عن بعض حتى يصل إلى النبي ﷺ أو إلى الصحابي.</p></div>
<div class="mt-card"><span class="mt-badge">المتن</span><h3>نص الحديث</h3><p>الكلام الذي ينتهي إليه السند. فالحديث يُفحص من جهتين: صحة الطريق، وسلامة النص من الشذوذ والعلة.</p></div>
</div>
<p style="margin-top:12px">ومن هنا صار الإسناد خصيصة هذه الأمة: فالخبر لا يُقبل لمجرد أنه مكتوب في كتاب، بل يُنظر في طريقه ومن رواه.</p></section>`);
const aqsam = [
  { t: 'الصحيح', b: 'أعلى درجات القبول', d: 'خبر بإسناد متصل، ينقله العدل الضابط عن مثله إلى منتهاه، من غير شذوذ ولا علة قادحة. ومنه ما هو في أعلى درجات الصحة كأحاديث الشيخين.' },
  { t: 'الحسن', b: 'مقبول', d: 'كالصحيح في اشتراط الاتصال والعدالة، لكن راويه أخف ضبطًا من راوي الصحيح، أو جاء من طريق آخر يجبر ضعفه فيسمى حسنًا لغيره.' },
  { t: 'الضعيف', b: 'لا يُحتج به في الأحكام', d: 'ما اختل فيه شرط من شروط القبول: انقطاع في السند، أو ضعف في حفظ راويه، أو علة. ويتفاوت الضعف، ولا يُبنى عليه حكم شرعي.' },
  { t: 'الموضوع', b: 'مكذوب', d: 'ما اختُلِق ونُسب إلى النبي ﷺ كذبًا. وهو أشد أنواع المردود، ولا يجوز روايته إلا مع بيان أنه موضوع.' }
];
sections.push(`<section id="s3"><h2>أقسام الحديث بحسب القبول والرد</h2><p>هذه أقسام مشهورة في اصطلاح أهل الحديث، صيغتها المختصرة كما تُقرَّر في كتب المصطلح.</p><div class="mt-grid">${aqsam.map(a => `<div class="mt-card"><span class="mt-badge">${esc(a.b)}</span><h3>${esc(a.t)}</h3><p>${esc(a.d)}</p></div>`).join('')}</div></section>`);
const books = [
  { n: 'صحيح البخاري', d: 'أشهر كتب الصحيح، اشترط فيه المؤلف الصحة، وترتيبه على الأبواب الفقهية.' },
  { n: 'صحيح مسلم', d: 'ثاني الصحيحين، تميّز بحسن الترتيب وجمع طرق الحديث في موضع واحد.' },
  { n: 'سنن أبي داود', d: 'كتاب أحكام، يجمع أحاديث الأحكام ويبيّن حال كثير منها، وفيه الصحيح وغيره.' },
  { n: 'جامع الترمذي', d: 'يجمع الحديث ويذكر درجة كثير من الروايات، ويبيّن مذاهب الفقهاء.' },
  { n: 'سنن النسائي', d: 'من كتب السنن المعتمدة، شديد التحري في الرواة.' },
  { n: 'سنن ابن ماجه', d: 'من الكتب الستة، وفيه أحاديث تحتاج إلى النظر في درجتها.' }
];
sections.push(`<section id="s4"><h2>الكتب الستة ومناهجها</h2><p>ليست كل الأحاديث في الكتب الستة على درجة واحدة؛ فالصحيحان التزما الصحة في الأغلب، والسنن تجمع الصحيح والحسن والضعيف، ولهذا يُنظر في درجة كل حديث على حدة.</p><div class="mt-grid">${books.map(b => `<div class="mt-card"><h3>${esc(b.n)}</h3><p>${esc(b.d)}</p></div>`).join('')}</div>
<div style="border:1px dashed var(--gold);border-radius:12px;padding:12px 14px;background:rgba(192,154,83,.07);margin:12px 0"><b style="color:var(--gold2)">قاعدة عملية:</b> وجود الحديث في صحيح البخاري أو صحيح مسلم قرينة قوية على صحته عند أهل العلم، أما وجوده في السنن أو المسانيد فلا يعني صحته بذاته.</div></section>`);
sections.push(`<section id="s5"><h2>كيف تتحقق من حديث في خمس خطوات</h2><ol class="mt-flow">
<li><b>حدّد الكتاب والرقم</b><span>لا تكتفِ بعبارة «رواه البخاري»؛ اطلب رقم الحديث والباب، وتأكد من الترقيم الذي تستخدمه النسخة.</span></li>
<li><b>اقرأ الدرجة من مصدرها</b><span>انظر إلى حكم المؤلف أو المحقق أو المحدث المعتبر على الحديث، ولا تعتمد على تصحيح مجهول المصدر.</span></li>
<li><b>افحص السند إن كنت أهلًا</b><span>الاتصال، وعدالة الرواة، والضبط، والعلة. ومن ليس أهلًا يرجع إلى أحكام أهل العلم.</span></li>
<li><b>قارن المتن بالمصادر</b><span>كثير من الأحاديث المنتشرة تختلط فيها الألفاظ أو تُنسب إلى غير قائلها، فقارن النص بالنسخة المطبوعة أو الرقمية الموثوقة.</span></li>
<li><b>بيّن الحكم عند النقل</b><span>إذا نقلت حديثًا ضعيفًا فاذكر ضعفه، وإذا كان موضوعًا فلا تنقله إلا للتحذير منه.</span></li>
</ol></section>`);
const terms = [
  ['متفق عليه', 'ما رواه البخاري ومسلم كلاهما.'],
  ['أخرجه', 'نقله ورواه بإسناده.'],
  ['إسناده صحيح', 'طريقه صحيح متصل برواة ثقات، وقد يكون المتن معلولًا عند بعض أهل العلم.'],
  ['إسناده ضعيف', 'في طريقه ضعف يمنع الاحتجاج به.'],
  ['شاذ', 'ما خالف فيه الراوي الثقة من هو أوثق منه.'],
  ['منكر', 'ما خالف فيه الراوي الضعيف من هو ثقة.'],
  ['مدرج', 'ما أُدخل في متن الحديث كلام ليس منه.'],
  ['مرسل', 'ما رفعه التابعي إلى النبي ﷺ دون ذكر الصحابي.'],
  ['منقطع', 'ما سقط من إسناده راو أو أكثر.'],
  ['معضل', 'ما سقط من إسناده راويان متتابعان.'],
  ['معلق', 'ما حُذف من أول إسناده راو أو أكثر.'],
  ['مرفوع', 'ما نُسب إلى النبي ﷺ قولًا أو فعلًا أو تقريرًا.'],
  ['موقوف', 'ما نُسب إلى الصحابي من قول أو فعل.'],
  ['مقطوع', 'ما نُسب إلى التابعي.'],
  ['تفرد', 'أن ينفرد راوٍ بحديث لم يروه غيره.'],
  ['علة', 'سبب خفي يقدح في صحة الحديث مع أن الظاهر السلامة.'],
  ['تخريج', 'عزو الحديث إلى مصادره وبيان درجته.'],
  ['اعتبار', 'تتبع طرق الحديث للوصول إلى حكم عليه.']
];
sections.push(`<section id="s6"><h2>معجم المصطلحات</h2><p>اكتب كلمة للتصفية داخل القائمة.</p><input id="mtSearch" class="mt-search" type="search" placeholder="ابحث في المصطلحات…" aria-label="بحث في المصطلحات"><div class="mt-terms" id="mtTerms">${terms.map(([t, d]) => `<div class="mt-term" data-t="${esc(t + ' ' + d)}"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div><p class="mt-empty" id="mtEmpty">لا يوجد مصطلح مطابق.</p></section>`);
sections.push(`<section id="s7"><h2>أخطاء شائعة</h2><ul style="margin:12px 0 0;padding-inline-start:20px">
<li style="margin-bottom:10px">نشر حديث بلا مصدر ولا رقم، ثم نسبته إلى «الصحيحين» جزافًا.</li>
<li style="margin-bottom:10px">الخلط بين «رواه البخاري» و«صحيح»، فليس كل ما في الكتب درجة واحدة.</li>
<li style="margin-bottom:10px">الاعتماد على تصحيح مجهول أو على صورة منشورة في وسائل التواصل دون الرجوع إلى الكتاب.</li>
<li style="margin-bottom:10px">رواية الحديث الموضوع دون بيان أنه موضوع، وقد ورد الوعيد في الكذب على النبي ﷺ.</li>
<li style="margin-bottom:10px">تقديم حديث ضعيف على حديث صحيح لأنه أشهر على الألسنة.</li>
</ul></section>`);
sections.push(`<section id="s8"><h2>المصادر والمنهج</h2>
<p>نص القرآن معروض بالنص العثماني الكامل من نسخة المصحف داخل الموقع، والأحاديث بأرقامها من النسخ الرقمية المستخدمة في موسوعة الحديث، وروابطها إلى sunnah.com تحقّقت منها صفحة بصفحة.</p>
<p>تعريفات الأقسام والمصطلحات صياغة مختصرة على الاصطلاح المقرر في كتب المصطلح، ومن أهمها: «نخبة الفكر» لابن حجر العسقلاني، و«الباعث الحثيث» لابن كثير، و«تدريب الراوي» للسيوطي، و«مقدمة ابن الصلاح». ولم تُنقل نصوصها حرفيًا، فمن أراد التوسع فليرجع إليها.</p>
<div style="border:1px dashed var(--gold);border-radius:12px;padding:12px 14px;background:rgba(192,154,83,.07);margin:12px 0"><b style="color:var(--gold2)">تنبيه:</b> هذا القسم تعليمي للتعريف بالقواعد، وليس بديلًا عن دراسة الإسناد على أهل العلم، ولا يُصدر أحكامًا على أحاديث بعينها.</div></section>`);
const toc = [['s1', 'لماذا هذا العلم؟'], ['s2', 'السند والمتن'], ['s3', 'أقسام الحديث'], ['s4', 'الكتب الستة'], ['s5', 'خطوات التحقق'], ['s6', 'معجم المصطلحات'], ['s7', 'أخطاء شائعة'], ['s8', 'المصادر والمنهج']];
const head = (title, desc, canonical) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} | نور الإسلام</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0d2a22">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="نور الإسلام"><meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="article">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${B}assets/og-noor-v106.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icon.svg">
<link rel="stylesheet" href="../noor-search-v418.css?v=419">
<link rel="stylesheet" href="../noor-upgrade-v418.css?v=426">
<link rel="stylesheet" href="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.css?v=473">
<style>${baseCss}${extraCss}</style>
</head>`;
const header = `<body class="">
<div id="progress"></div>
<header class="site"><div class="bar">
<a class="brand" href="../"><i class=ni-hilal></i> نور الإسلام</a>
<nav><a href="../">الرئيسية</a><a href="../quran/">المصحف</a><a href="../quran/read/">القارئ</a><a href="../hadith/">الحديث</a><a href="../manasik/">المناسك</a></nav>
<div class="tools">
<button type="button" data-noor-search aria-label="بحث" title="بحث (Ctrl+K)"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg></button>
<button type="button" data-act="down" aria-label="تصغير الخط" title="تصغير الخط">أ-</button>
<button type="button" data-act="up" aria-label="تكبير الخط" title="تكبير الخط">أ+</button>
<button type="button" data-act="theme" aria-label="الوضع الليلي" title="الوضع الليلي"><i class=ni-moon></i></button>
<button type="button" data-act="share" aria-label="مشاركة" title="مشاركة">⤴</button>
<button type="button" data-act="print" aria-label="طباعة" title="طباعة">⎙</button>
</div></div></header>`;
const scripts = `<script>
(function(){var d=document;
var q=d.getElementById('mtSearch'),list=[].slice.call(d.querySelectorAll('.mt-term')),empty=d.getElementById('mtEmpty');
if(q)q.addEventListener('input',function(){var v=(q.value||'').trim();var n=0;list.forEach(function(el){var m=!v||el.getAttribute('data-t').indexOf(v)>-1;el.style.display=m?'':'none';if(m)n++});if(empty)empty.style.display=n?'none':'block'});
var a=d.querySelectorAll('[data-act]');
a.forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-act');
if(t==='theme'){var cur=d.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';d.documentElement.setAttribute('data-theme',cur);localStorage.setItem('theme',cur);b.innerHTML=cur==='dark'?'<i class=ni-sun></i>':'<i class=ni-moon></i>'}
if(t==='up'||t==='down'){var c=parseFloat(localStorage.getItem('fs')||'1');c=t==='up'?Math.min(1.45,c+0.06):Math.max(0.88,c-0.06);localStorage.setItem('fs',c);d.documentElement.style.setProperty('--fs',(1.12*c).toFixed(2)+'rem')}
if(t==='share'){if(navigator.share){navigator.share({title:d.title,url:location.href}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(location.href)}}
if(t==='print'){print()}
})});
var th=localStorage.getItem('theme');if(th==='dark')d.documentElement.setAttribute('data-theme','dark');
})();
</script>
<script src="../noor-search-v418.js?v=419" defer></script>
<script src="../noor-upgrade-v418.js?v=426" defer></script>
<script src="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.js?v=473" defer></script></body></html>`;
const canonical = B + 'mustalah/';
const title = 'علم مصطلح الحديث: كيف تتحقق من صحة الحديث';
const desc = 'مدخل إلى علم مصطلح الحديث: السند والمتن، أقسام الصحيح والحسن والضعيف والموضوع، مناهج الكتب الستة، خطوات التحقق من الحديث، ومعجم للمصطلحات.';
const body = `${header}
<main><div class="wrap">
<div class="crumbs"><a href="../">الرئيسية</a><span>›</span><a href="../bab/%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB-%D9%88%D8%A7%D9%84%D8%B3%D9%86%D8%A9/">باب الحديث والسنة</a><span>›</span><span>علم مصطلح الحديث</span></div>
<h1>علم مصطلح الحديث: كيف تتحقق من صحة الحديث</h1>
<div class="meta"><span class="chip">مدة القراءة: ٨ دقائق</span><span class="chip">قسم جديد</span><span class="chip">أدلة موثقة</span></div>
<div class="intro">قواعد معرفة ما يُقبل من الأخبار المنسوبة إلى النبي ﷺ وما يُرد: السند والمتن، وأقسام الحديث، ومناهج الكتب الستة، وخطوات عملية للتحقق قبل النقل، ومعجم للمصطلحات.</div>
<nav class="toc" aria-label="محتويات القسم"><h2>محتويات القسم</h2><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>
<article>${sections.join('\n')}</article>
<p style="margin:22px 0;color:var(--muted);font-size:.9rem">اقرأ أيضًا: <a href="../manasik/">دليل المناسك</a> · <a href="../hadith/">موسوعة الحديث</a> · <a href="../">الرئيسية</a></p>
</div></main>
${scripts}`;
fs.mkdirSync(path.join(ROOT, 'mustalah'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'mustalah/index.html'), head(title, desc, canonical) + body, 'utf8');
console.log('mustalah/index.html', fs.statSync(path.join(ROOT, 'mustalah/index.html')).size);
