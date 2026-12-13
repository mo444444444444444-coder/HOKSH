/* v114 interactive seerah: station explorer (sourced narrative + ayat/hadith refs + verified video + map link) and a short quiz. Data comes from window.NOOR_KNOWLEDGE.seerah (no duplication). */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* oEmbed-verified 2026-11-30 */
var VID={"نزول الوحي":[{id:"d5vq2Ly9LBw",t:"قصة نزول الوحي على سيدنا محمد ﷺ",c:"نبيل العوضي"}],"الهجرة إلى المدينة":[{id:"4bg6CWAs6Yw",t:"الهجرة إلى المدينة",c:"قصة الإسلام — د. راغب السرجاني"}],"بدر وأحد والخندق":[{id:"tK0N-4O0H0g",t:"أحداث ما قبل غزوة بدر الكبرى",c:"زين خير الله"},{id:"dA0PWP29czg",t:"دروس وعبر غزوة أحد",c:"الشيخ خالد الراشد"},{id:"Kw8JQZnHDmc",t:"غزوة الخندق (الأحزاب)",c:"السيرة النبوية"}],"حجة الوداع":[{id:"fp4hdd-pyps",t:"حجة الوداع وآخر وصايا رسول الله ﷺ",c:"نبيل العوضي"}]};
var PLACE={"عام الفيل والمولد":"مكة","نزول الوحي":"غار حراء — مكة","الهجرة إلى الحبشة":"الحبشة","عام الحزن والطائف":"الطائف","الإسراء والمعراج":"مكة — القدس","الهجرة إلى المدينة":"مكة — المدينة","بدر وأحد والخندق":"المدينة","صلح الحديبية":"الحديبية","فتح مكة":"مكة","حجة الوداع":"عرفة — مكة"};
var QUIZ=[
 {q:"أين نزل الوحي على النبي ﷺ أول مرة؟",a:["غار حراء","غار ثور","جبل عرفة"],c:0,s:"صحيح البخاري، بدء الوحي"},
 {q:"إلى أي بلد هاجر بعض الصحابة فرارًا بدينهم قبل الهجرة إلى المدينة؟",a:["الحبشة","الشام","الطائف"],c:0,s:"مصادر السيرة"},
 {q:"ما السورة التي أول آياتها نزلت: اقرأ باسم ربك الذي خلق؟",a:["العلق","المدثر","الفاتحة"],c:0,s:"العلق ١–٥"},
 {q:"في أي محطة آخى النبي ﷺ بين المهاجرين والأنصار؟",a:["بناء المجتمع المدني","بيعتا العقبة","فتح مكة"],c:0,s:"الحشر ٩؛ كتب السيرة"},
 {q:"أي معركة وردت أحداثها في سورة الأحزاب؟",a:["الخندق","بدر","حُنين"],c:0,s:"الأحزاب ٩–٢٧"}
];
function build(){
 var sec=document.getElementById('seerah');if(!sec)return;
 var K=window.NOOR_KNOWLEDGE||{};var ev=K.seerah||[];if(!ev.length)return;
 if(document.getElementById('nsx'))return;
 var wrap=document.createElement('div');wrap.id='nsx';wrap.className='nsx';
 var i=0;
 function dots(){return '<div class="nsx-dots" role="tablist">'+ev.map(function(x,n){return '<button type="button" role="tab" class="nsx-dot'+(n===i?' on':'')+'" data-nx="'+n+'" aria-label="'+(n+1)+'"></button>'}).join('')+'</div>'}
 function station(){
  var x=ev[i];var vl=VID[x[0]]||[];var pl=PLACE[x[0]];
  var vidHtml=vl.map(function(v){return '<div class="nv-wrap"><button type="button" class="nv-face" data-nv="'+esc(v.id)+'" aria-label="تشغيل الفيديو"><img src="/HOKSH/assets/thumbs/'+esc(v.id)+'.jpg" onerror="this.onerror=null;this.src=&quot;/HOKSH/assets/thumbs/_fallback.svg&quot;" alt="" loading="lazy" decoding="async"><span class="nv-play" aria-hidden="true">▶</span></button><div class="nv-meta">'+esc(v.t)+' — '+esc(v.c)+' <small>(يوتيوب)</small></div></div>'}).join('');
  return '<article class="content-card nsx-card"><small class="ref">المحطة '+(i+1).toLocaleString('ar-EG')+' من '+ev.length.toLocaleString('ar-EG')+(pl?' — '+esc(pl):'')+'</small><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><div class="nsx-refs"><b>آيات وأحاديث ومصادر مرتبطة:</b> '+esc(x[2])+'</div>'
   +vidHtml
   +'<div class="nsx-actions">'+(pl?'<button class="btn btn-outline" data-go="maps">اعرض على الخريطة <i class=ni-left></i></button>':'')+'<button class="btn btn-outline" data-go="seerah">الجدول الكامل <i class=ni-left></i></button></div></article>';
 }
 function render(){
  wrap.innerHTML='<h2 class="nsx-h">رحلة السيرة محطة محطة</h2>'+dots()+station()
   +'<div class="nsx-nav"><button class="btn btn-outline" data-px="-1">المحطة السابقة <i class=ni-left></i></button><button class="btn btn-outline" data-px="1">المحطة التالية <i class=ni-left></i></button></div>'
   +'<h2 class="nsx-h">اختبر نفسك في السيرة</h2><div id="nsxQuiz"></div>';
  renderQuiz();
 }
 function renderQuiz(){
  var box=wrap.querySelector('#nsxQuiz');var score=0,done=0;
  box.innerHTML=QUIZ.map(function(it,n){
   return '<div class="content-card nsx-q"><p><b>'+(n+1).toLocaleString('ar-EG')+') '+esc(it.q)+'</b></p>'+it.a.map(function(x,k){return '<button class="btn btn-outline nsx-a" data-q="'+n+'" data-a="'+k+'">'+esc(x)+'</button>'}).join(' ')+'<div class="nsx-fb" id="nsxFb'+n+'"></div></div>';
  }).join('')+'<div class="nsx-score" id="nsxScore"></div>';
  box.addEventListener('click',function(e){
   var b=e.target.closest('.nsx-a');if(!b)return;
   var q=+b.dataset.q,a=+b.dataset.a,it=QUIZ[q];
   var fb=box.querySelector('#nsxFb'+q);
   if(fb.dataset.done)return;fb.dataset.done='1';
   var ok=a===it.c;
   b.classList.add(ok?'nsx-ok':'nsx-bad');
   box.querySelectorAll('[data-q="'+q+'"]').forEach(function(x){if(+x.dataset.a===it.c)x.classList.add('nsx-ok')});
   if(ok)score++;done++;
   fb.textContent=(ok?'إجابة صحيحة. ':'الإجابة الصحيحة: '+esc(it.a[it.c])+' — ')+'المصدر: '+esc(it.s);
   if(done===QUIZ.length)box.querySelector('#nsxScore').innerHTML='<b>نتيجتك: '+score.toLocaleString('ar-EG')+' من '+QUIZ.length.toLocaleString('ar-EG')+'</b>';
  });
 }
 wrap.addEventListener('click',function(e){
  var d=e.target.closest('[data-nx]');var p=e.target.closest('[data-px]');
  if(d){i=+d.dataset.nx;render()}
  else if(p){i=(i+ +p.dataset.px+ev.length)%ev.length;render();wrap.scrollIntoView({behavior:'smooth',block:'start'})}
 });
 var head=sec.querySelector('.page-head');
 head.after(wrap);
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(build,400)});else setTimeout(build,400);
})();
