/* v111 learning paths: three levels, each a sequence of existing library lessons. Completion and badges stored on device only. Opens lessons through the existing data-np-lesson wiring. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PATHS=[
{id:'p1',level:'المستوى الأول: أساسيات الدين',badge:'وسام الأساسيات 🥉',desc:'ابدأ من هنا: أركان الإسلام والإيمان والعبادات الأساسية والتوبة والدعاء.',
 lessons:['أركان الإسلام الخمسة','أركان الإيمان الستة','الطهارة والوضوء والغسل والتيمم','الصلاة: مكانتها وشروطها وأركانها','الصيام وآدابه ومبطلاته','الزكاة: شروطها ومصارفها ومقاصدها','التوبة النصوح والاستغفار','الدعاء وآدابه وأوقات الإجابة']},
{id:'p2',level:'المستوى الثاني: الوحي والسيرة',badge:'وسام الوحي والسيرة 🥈',desc:'بعد الأساسيات: علوم القرآن والحديث وحجية السنة وسيرة النبي ﷺ في المدينة.',
 lessons:['المكي والمدني وأسباب النزول','جمع القرآن الكريم وتاريخ المصحف','علوم الحديث: الصحيح والحسن والضعيف والموضوع','السنة النبوية وحجيتها ومكانتها','السيرة النبوية: بناء المجتمع في المدينة','التوحيد: إفراد الله بالعبادة','مقاصد الشريعة وقواعد فهم الأحكام','أخلاق المسلم وآداب الاختلاف']},
{id:'p3',level:'المستوى الثالث: التاريخ والحضارة والفقه المقارن',badge:'وسام التاريخ والحضارة 🥇',desc:'مسار أعمق: التاريخ الإسلامي والحضارة والفقه المقارن والاقتصاد.',
 lessons:['الخلافة الراشدة: الإدارة والفتوحات والتحولات','الدولة الأموية: الإدارة والعمران والامتداد','العصر العباسي وحركة العلوم والترجمة','الأندلس: الحضارة والمدن والتعايش والتحولات','الفقه المقارن: كيف نفهم اختلاف المذاهب؟','الاقتصاد الإسلامي: المعاملات والمال والوقف','القدس والمسجد الأقصى عبر التاريخ','انتشار الإسلام في أفريقيا وآسيا عبر التجارة والعلم']}
];
var KEY='noor.paths.v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function build(){
 var sec=document.getElementById('paths');if(!sec)return;
 var L=window.NOOR_LESSONS||{},st=load();
 var h='<div class="pt-wrap"><h2 class="oc-h">🎓 مسارات التعلم</h2><p class="oc-sub">ثلاثة مسارات مرتبة من الأساسيات إلى التعمق، كل درس يفتح من مكتبة الموقع بمصدره. علّم ما أنجزته؛ عند إتمام مسار كامل تحصل على وسامه. التقدم والأوسمة تُحفظ على جهازك فقط، وهي وسيلة تشجيع شخصية لا شهادة علمية.</p>';
 var badges=PATHS.filter(function(p){return st[p.id+'|badge']});
 if(badges.length)h+='<div class="pt-badges">أوسمتك: '+badges.map(function(p){return '<span class="pt-badge">'+esc(p.badge)+' <small>'+esc(st[p.id+'|badge'])+'</small></span>'}).join('')+'</div>';
 PATHS.forEach(function(p){
  var done=p.lessons.filter(function(t){return st[p.id+'|'+t]}).length;
  h+='<article class="oc-card pt-card"><h3>'+esc(p.level)+'</h3><p class="pt-mut">'+esc(p.desc)+'</p><p class="pt-mut">أنجزت '+done+' من '+p.lessons.length+(st[p.id+'|badge']?' — <span class="pt-badge">'+esc(p.badge)+'</span>':'')+'</p><ol class="pt-list">';
  p.lessons.forEach(function(t){
   var ok=!!L[t];
   h+='<li class="'+(st[p.id+'|'+t]?'done':'')+'"><label><input type="checkbox" data-pt="'+esc(p.id+'|'+t)+'"'+(st[p.id+'|'+t]?' checked':'')+(ok?'':' disabled')+'></label>'+(ok?'<button class="rm-link" data-np-lesson="'+esc(t)+'" type="button">'+esc(t)+'</button>':'<span>'+esc(t)+'</span>')+'</li>';
  });
  h+='</ol></article>';
 });
 h+='<p class="oc-note">كل درس يفتح كاملًا في المكتبة مع مصدره وبطاقة استشهاده وبطاقات مراجعته. الأوسمة تقدير شخصي على جهازك، وليست اعتمادًا علميًا.</p></div>';
 sec.innerHTML=h;
 sec.addEventListener('change',function(e){
  var c=e.target.closest('[data-pt]');if(!c)return;
  st=load();var k=c.dataset.pt;if(c.checked)st[k]=1;else delete st[k];
  var pid=k.split('|')[0],p=PATHS.filter(function(x){return x.id===pid})[0];
  if(p&&p.lessons.every(function(t){return st[pid+'|'+t]}))st[pid+'|badge']=new Date().toLocaleDateString('ar-EG',{year:'numeric',month:'long'});else delete st[pid+'|badge'];
  save(st);build();
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
