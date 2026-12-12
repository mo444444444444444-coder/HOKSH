/* v111 memorization planner: pick a scope, memorize chunk by chunk, spaced-repetition review queue (1, 3, 7, 14, 30 days). Device-only state. Links to the quran section for reading/listening. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var KEY='noor.hifz.v1',INT=[1,3,7,14,30];
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function todayStr(dt){dt=dt||new Date();return dt.getFullYear()+'-'+(dt.getMonth()+1)+'-'+dt.getDate()}
function addDays(s,n){var d=new Date(s);d.setDate(d.getDate()+n);return todayStr(d)}
/* chunks: for juz amma one chunk per surah; for full quran chunks of ~7 ayahs */
function chunks(scope){
 var S=window.NOOR_SURAHS||[],out=[];
 if(scope==='amma'){S.slice(77).forEach(function(s,i){out.push({id:'s'+(i+78),label:'سورة '+s[0]+' ('+s[1]+' آيات)',surah:i+78})})}
 else{S.forEach(function(s,i){for(var a=1;a<=s[1];a+=7){var e=Math.min(a+6,s[1]);out.push({id:'q'+(i+1)+'-'+a,label:'سورة '+s[0]+' '+a+'-'+e,surah:i+1})}})}
 return out;
}
function due(st,t){
 var t=t||todayStr(),out=[];
 Object.keys(st.items||{}).forEach(function(id){var it=st.items[id];if(it.next&&it.next<=t&&it.stage<INT.length)out.push({id:id,stage:it.stage})});
 return out;
}
function build(){
 var sec=document.getElementById('hifz');if(!sec)return;
 var st=load(),t=todayStr();
 var h='<div class="hz-wrap"><h1 class="oc-h">📿 خطة حفظ القرآن</h1><p class="oc-sub">خطة حفظ شخصية بمراجعة متباعدة: تحفظ مقطعًا جديدًا ثم تراجعه بعد يوم وثلاثة وسبعة وأربعة عشر وثلاثين يومًا. خطتك ومراجعاتك تُحفظ على جهازك فقط. الاستماع والتلاوة من قسم القرآن الكريم.</p>';
 if(!st){
  h+='<article class="oc-card hz-card"><h3>ابدأ خطتك</h3><p class="hz-mut">اختر نطاق الحفظ:</p><div class="hz-opts"><button class="btn btn-gold" data-hz-start="amma" type="button">جزء عمّ — ٣٧ سورة قصيرة، سورة كل مرة</button><button class="btn" data-hz-start="quran" type="button">المصحف كاملًا — نحو سبع آيات كل مرة</button></div><p class="hz-mut">يمكنك إعادة البدء في أي وقت، وسيبقى ما حفظته مسجلًا.</p></article>';
 }else{
  var ch=chunks(st.scope),byId={};ch.forEach(function(c){byId[c.id]=c});
  var doneIds=Object.keys(st.items||{}).filter(function(id){return st.items[id].stage>=INT.length});
  var nextNew=ch.find(function(c){return !st.items[c.id]});
  var dd=due(st,t);
  h+='<article class="oc-card hz-card"><h3>اليوم</h3>';
  if(nextNew)h+='<div class="hz-new"><b>مقطع الحفظ الجديد:</b> '+esc(nextNew.label)+' <div class="hz-btns"><button class="btn" data-go="quran" type="button">اقرأه واستمع إليه في قسم القرآن</button><button class="btn btn-gold" data-hz-mem="'+esc(nextNew.id)+'" type="button">حفظته <i class=ni-check></i></button></div></div>';
  else h+='<p class="hz-mut">أتممت كل مقاطع النطاق. واصل المراجعات حتى تكتمل دوراتها.</p>';
  if(dd.length){h+='<p class="hz-mut"><b>مراجعات مستحقة اليوم ('+dd.length+'):</b></p><ul class="hz-due">'+dd.map(function(d){var c=byId[d.id];return '<li>'+esc(c?c.label:d.id)+' — الدورة '+(d.stage+1)+' من '+INT.length+' <button class="btn hz-mini" data-hz-rev="'+esc(d.id)+'" type="button">راجعتها <i class=ni-check></i></button></li>'}).join('')+'</ul>'}
  else h+='<p class="hz-mut">لا مراجعات مستحقة اليوم.</p>';
  h+='</article><article class="oc-card hz-card"><h3>تقدمك</h3><p class="hz-mut">أتممت حفظ '+doneIds.length+' مقطعًا بكل دورات مراجعته، وبدأت '+Object.keys(st.items||{}).length+' من '+ch.length+' مقطعًا في نطاق «'+(st.scope==='amma'?'جزء عمّ':'المصحف كاملًا')+'».</p><button class="btn" id="hzReset" type="button">إعادة ضبط الخطة بالكامل</button></article>';
 }
 h+='<p class="oc-note">المراجعة المتباعدة أسلوب معروف لتثبيت الحفظ. اضبط مقدار الحفظ على قدر استطاعتك، فأحب الأعمال إلى الله أدومها وإن قلّ (صحيح البخاري ٦٤٦٤ بمعناه).</p></div>';
 sec.innerHTML=h;
}
var WIRED=false;
function wire(){
 if(WIRED)return;WIRED=true;
 document.addEventListener('click',function(e){
  var sec=document.getElementById('hifz');if(!sec||!sec.contains(e.target))return;
  var t=todayStr();
  var stNow=load();
  var stBtn=e.target.closest('[data-hz-start]');
  if(stBtn){save({scope:stBtn.dataset.hzStart,items:{},started:t});build();return}
  var mem=e.target.closest('[data-hz-mem]');
  if(mem&&stNow){stNow.items[mem.dataset.hzMem]={stage:0,next:addDays(t,INT[0])};save(stNow);build();return}
  var rev=e.target.closest('[data-hz-rev]');
  if(rev&&stNow){var it=stNow.items[rev.dataset.hzRev];if(it){it.stage=Math.min(it.stage+1,INT.length);it.next=it.stage<INT.length?addDays(t,INT[it.stage]):null;save(stNow);build()}return}
  if(e.target.closest('#hzReset')){if(confirm('سيُمحى سجل خطتك الحالية من جهازك. هل أنت متأكد؟')){localStorage.removeItem(KEY);build()}return}
 });
}
function boot(){wire();build()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
