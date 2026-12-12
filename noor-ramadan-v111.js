/* Ramadan companion (additive): khatm tracker, imsakiyya via Aladhan (free, no key), Ramadan duas, qiyam, zakat al-fitr. Local state only; no account needed. */
(function(){
if(!window.NOOR_RAMADAN)return;
var R=window.NOOR_RAMADAN,AR='ar-EG';
var hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});
function hij(dt){var o={};hf.formatToParts(dt).forEach(function(p){o[p.type]=+p.value});return{y:o.year,m:o.month,d:o.day}}
var HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
function gfmt(dt){return dt.toLocaleDateString(AR,{weekday:'long',day:'numeric',month:'long'})}
/* next 1 Ramadan on/after t; returns {g:Date,h:hij} */
function nextRamadan(t){
 var dt=new Date(t.getTime());
 for(var i=0;i<800;i++){var h=hij(dt);if(h.m===9&&h.d===1)return{g:dt,h:h};dt=new Date(dt.getTime()+864e5)}
 return null;
}
function hRef(h){var y=h.m>=9?h.y:h.y;/* Ramadan year */return h.m>9?y+1:y}
var KKEY='noor.ramadan.khatm.v1',IKEY='noor.ramadan.imsak.v1';
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function evHtml(e){
 return '<div class="rm-ev"><div class="rm-evtxt">'+esc(e.text)+'</div><div class="oc-src">المصدر: <a href="'+e.url+'" target="_blank" rel="noopener">'+esc(e.ref)+'</a> <span class="oc-grade">'+esc(e.grade)+'</span></div></div>';
}
function build(){
 var sec=document.getElementById('ramadan');if(!sec)return;
 var t=today(),hh=hij(t),inRam=hh.m===9,nx=nextRamadan(t);
 var h='<div class="rm-wrap"><h2 class="oc-h"><i class=ni-moon></i> رفيق رمضان</h2>';
 var ARD=function(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
 h+='<p class="oc-sub">'+(inRam?'النهارده <b>'+ARD(hh.d)+' رمضان '+ARD(hh.y)+'هـ</b> تقريبًا، الموافق '+esc(ARD(gfmt(t)))+'.'
  :'النهارده <b>'+ARD(hh.d)+' '+HM[hh.m-1]+' '+ARD(hh.y)+'هـ</b> تقريبًا، ورمضان القادم يبدأ '+(nx?'حسب الحساب '+esc(ARD(gfmt(nx.g)))+' (١ رمضان '+ARD(nx.h.y)+'هـ)':'قريبًا')+'؛ ودخول الشهر يثبت بالرؤية حسب إعلان جهة الإفتاء في بلدك.')+'</p>';
 /* Khatm tracker */
 var done=load(KKEY,{});var dn=Object.keys(done).filter(function(k){return done[k]}).length;
 h+='<article class="oc-card rm-card"><h3><i class=ni-book></i> متابعة الختمة</h3><p class="rm-mut">علّم الأجزاء التي قرأتها. تُحفظ المتابعة على جهازك فقط. تقسيم الأجزاء تقليدي.</p><div class="rm-bar"><div id="rmBar"></div></div><p id="rmPct" class="rm-mut"></p>';
 if(inRam)h+='<p class="rm-mut">لختمة واحدة في الشهر: جزء اليوم هو الجزء رقم '+Math.min(hh.d,30)+'.</p>';
 h+='<div class="rm-juz">';
 R.JUZ.forEach(function(j){h+='<label class="rm-j'+(done[j[0]]?' on':'')+'"><input type="checkbox" data-rmj="'+j[0]+'"'+(done[j[0]]?' checked':'')+'><span><b>جزء '+ARD(j[0])+'</b> من '+esc(ARD(j[1]))+' إلى '+esc(ARD(j[2]))+'</span></label>'});
 h+='</div><button class="btn" id="rmReset" type="button">بدء متابعة جديدة</button></article>';
 /* Imsakiyya */
 h+='<article class="oc-card rm-card"><h3><i class=ni-clock></i> إمساكية رمضان</h3><p class="rm-mut">أوقات الإمساك والإفطار لشهر رمضان، محسوبة بطريقة الهيئة المصرية العامة للمساحة عبر خدمة Aladhan المجانية. قد تختلف عن إعلان بلدك يومًا؛ اتبع التقويم الرسمي لبلدك.</p><div class="rm-imrow"><input class="field" id="rmCity" placeholder="المدينة، مثل: القاهرة"><input class="field" id="rmCountry" placeholder="الدولة، مثل: مصر"><button class="btn btn-gold" id="rmLoad" type="button">اعرض الإمساكية</button></div><div id="rmOut"></div></article>';
 /* Duas */
 h+='<article class="oc-card rm-card"><h3><i class=ni-hands></i> أدعية الصائم</h3>';
 R.DUAS.forEach(function(d){h+='<div class="rm-dua"><b>'+esc(d.t)+'</b>'+(d.txt?'<p class="rm-duatxt">'+esc(d.txt)+'</p>':'')+evHtml(d.h)+'</div>'});
 h+='<p class="rm-mut">أذكار الصباح والمساء والأدعية المأثورة موجودة في قسم <button class="rm-link" data-go="adhkar" type="button">الأذكار والدعاء</button>.</p></article>';
 /* Qiyam */
 h+='<article class="oc-card rm-card"><h3><i class=ni-stars></i> القيام والتراويح</h3><p class="rm-mut">'+esc(R.QIYAM.intro)+'</p>';
 R.QIYAM.plans.forEach(function(p){h+='<div class="rm-plan"><b>'+esc(p.t)+':</b> '+esc(p.b)+'</div>'});
 h+='<div class="oc-diff"><b>اختلاف أهل العلم:</b> '+esc(R.QIYAM.diff)+'</div>';
 R.QIYAM.ev.forEach(function(e){h+=evHtml(e)});h+='</article>';
 /* Zakat al-fitr */
 h+='<article class="oc-card rm-card"><h3><i class=ni-gift></i> زكاة الفطر</h3><p class="rm-mut">'+esc(R.FITR.intro)+'</p><ul class="rm-list">'+R.FITR.points.map(function(p){return '<li>'+esc(p)+'</li>'}).join('')+'</ul>';
 R.FITR.ev.concat(R.FITR.ev2).forEach(function(e){h+=evHtml(e)});h+='</article>';
 h+='<p class="oc-note">الأحاديث هنا بمعناها بالعربية مع الكتاب والرقم والدرجة كما في المصدر المذكور، وهي مجمّعة من مصادر موثقة وليست مراجعة من جهة علمية. للفتوى الخاصة ارجع إلى دار الإفتاء أو عالم موثوق.</p></div>';
 sec.innerHTML=h;
 function upd(){var n=sec.querySelectorAll('[data-rmj]:checked').length;var pct=Math.round(n/30*100);sec.querySelector('#rmBar').style.width=pct+'%';sec.querySelector('#rmPct').innerHTML='<b>أنجزت '+ARD(n)+' من ٣٠ جزءًا ('+ARD(pct)+'٪)</b>'+(n===30?' تقبّل الله! ختمت المصحف كاملًا.':'<span>بقي '+ARD(30-n)+' جزءًا</span>')}
 upd();
 sec.addEventListener('change',function(e){var c=e.target.closest('[data-rmj]');if(!c)return;done[c.dataset.rmj]=c.checked?1:0;if(!c.checked)delete done[c.dataset.rmj];save(KKEY,done);c.closest('.rm-j').classList.toggle('on',c.checked);upd()});
 sec.querySelector('#rmReset').addEventListener('click',function(){done={};save(KKEY,done);sec.querySelectorAll('[data-rmj]').forEach(function(c){c.checked=false;c.closest('.rm-j').classList.remove('on')});upd()});
 /* Imsakiyya loader */
 var out=sec.querySelector('#rmOut');
 function renderIm(rows,city,country,hy){
  var s='<table class="rm-t"><thead><tr><th>اليوم</th><th>التاريخ</th><th>الإمساك</th><th>الفجر</th><th>الإفطار</th></tr></thead><tbody>';
  rows.forEach(function(r){var tm=r.timings,cl=function(x){return String(tm[x]||'').replace(/\s*\(.*$/,'')};s+='<tr'+(inRam&&r.date.hijri.day==String(hh.d)?' class="rm-today"':'')+'><td>'+r.date.hijri.day+'</td><td>'+esc(r.date.gregorian.date)+'</td><td>'+cl('Imsak')+'</td><td>'+cl('Fajr')+'</td><td>'+cl('Maghrib')+'</td></tr>'});
  s+='</tbody></table><p class="rm-mut">رمضان '+hy+' هـ — '+esc(city)+'، '+esc(country)+'. طريقة الحساب: الهيئة المصرية العامة للمساحة. المصدر: Aladhan API.</p>';
  out.innerHTML=s;
 }
 sec.querySelector('#rmLoad').addEventListener('click',function(){
  var city=sec.querySelector('#rmCity').value.trim()||'القاهرة';
  var country=sec.querySelector('#rmCountry').value.trim()||'مصر';
  var hy=nx?nx.h.y:hh.y;
  var ck=IKEY+'|'+hy+'|'+city+'|'+country;
  var cached=load(ck,null);
  if(cached){renderIm(cached,city,country,hy);return}
  out.innerHTML='<p class="rm-mut">جارٍ تحميل الإمساكية…</p>';
  fetch('https://api.aladhan.com/v1/hijriCalendarByCity/'+hy+'/9?city='+encodeURIComponent(city)+'&country='+encodeURIComponent(country)+'&method=5')
   .then(function(r){return r.json()})
   .then(function(d){if(d.code!==200||!Array.isArray(d.data))throw new Error('bad');save(ck,d.data);renderIm(d.data,city,country,hy)})
   .catch(function(){out.innerHTML='<p class="rm-mut">تعذر تحميل الإمساكية الآن. تحقق من اتصالك بالإنترنت وحاول مرة أخرى، أو اعتمد التقويم المطبوع لبلدك.</p>'});
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
