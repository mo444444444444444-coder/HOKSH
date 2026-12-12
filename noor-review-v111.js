/* v111 review: flashcards + self-quiz appended to the open lesson reader. Cards come from the lesson's own points; quiz options are verbatim points from this lesson vs other lessons, so nothing is fabricated. Progress on device only. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var L=function(){return window.NOOR_LESSONS||{}};
function key(t){return 'noor.review.'+t}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function short(p,n){p=String(p);return p.length>n?p.slice(0,n)+'…':p}
function buildQuiz(title,pts){
 var others=[];var all=L();
 Object.keys(all).forEach(function(t){if(t===title)return;(all[t].points||[]).forEach(function(p){if(p&&others.length<60)others.push(p)})});
 if(others.length<3||!pts.length)return [];
 var h=hash(title),n=Math.min(3,pts.length),qs=[];
 for(var i=0;i<n;i++){
  var correct=pts[(h+i*7)%pts.length];
  var ds=[],j=0;
  while(ds.length<2&&j<200){var c=others[(h+i*13+j*29)%others.length];j++;if(c!==correct&&ds.indexOf(c)<0)ds.push(c)}
  var opts=ds.concat([correct]);var rot=(h+i)%3;
  opts=opts.slice(rot).concat(opts.slice(0,rot));
  qs.push({o:opts,c:opts.indexOf(correct)});
 }
 return qs;
}
var cur={t:null,i:0,known:{},qs:null,ans:{}};
function box(){return document.querySelector('#lessonReader .np-review')}
function render(){
 var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 var h=r.querySelector('h2');if(!h)return;var title=h.textContent.trim();var x=L()[title];if(!x)return;
 if(cur.t!==title){cur={t:title,i:0,known:load(key(title),{}),qs:null,ans:{}}}
 if(box()){box().outerHTML=html(x)}else{r.insertAdjacentHTML('beforeend',html(x))}
}
function html(x){
 var pts=(x.points||[]).filter(Boolean);
 if(!pts.length)return '';
 var k=cur.known,kn=Object.keys(k).filter(function(a){return k[a]}).length;
 var i=Math.min(cur.i,pts.length-1),p=pts[i];
 var s='<section class="np-review" aria-label="بطاقات المراجعة"><h3>🃏 بطاقات المراجعة والاختبار</h3><p class="np-mut">البطاقات من نقاط هذا الدرس نفسها، وأسئلة الاختبار تسأل أي العبارات وردت فيه. تقدّمك يُحفظ على جهازك فقط.</p>';
 s+='<p class="np-mut">أتقنت '+kn+' من '+pts.length+' بطاقة.</p>';
 s+='<div class="np-card" id="npCard" role="button" tabindex="0"><div class="np-card-face" id="npCardFace"><b>بطاقة '+(i+1)+' من '+pts.length+'</b><p class="np-card-front">«'+esc(short(p,26))+'»</p><p class="np-mut">أكمل هذه النقطة من ذاكرتك، ثم اضغط لكشف البطاقة.</p></div></div>';
 s+='<div class="np-card-btns"><button class="btn" id="npPrev" type="button">السابقة</button><button class="btn btn-gold" id="npKnow" type="button">عرفتها <i class=ni-check></i></button><button class="btn" id="npNext" type="button">التالية</button></div>';
 if(!cur.qs)cur.qs=buildQuiz(cur.t,pts);
 if(cur.qs.length){
  s+='<div class="np-quiz"><h4>اختبر نفسك: أي هذه العبارات وردت في هذا الدرس؟</h4>';
  cur.qs.forEach(function(q,qi){
   s+='<div class="np-q" data-q="'+qi+'"><p class="np-mut">سؤال '+(qi+1)+':</p>'+q.o.map(function(o,oi){
    var st='';if(cur.ans[qi]!=null){if(oi===q.c)st=' ok';else if(oi===cur.ans[qi])st=' bad'}
    return '<button class="np-opt'+st+'" data-q="'+qi+'" data-o="'+oi+'" type="button"'+(cur.ans[qi]!=null?' disabled':'')+'>'+esc(short(o,110))+'</button>'}).join('')+(cur.ans[qi]!=null?(cur.ans[qi]===q.c?'<p class="np-ok">إجابة صحيحة.</p>':'<p class="np-bad">ليست من هذا الدرس. العبارة الصحيحة محددة بالأخضر.</p>'):'')+'</div>';
  });
  var done=Object.keys(cur.ans).length,right=cur.qs.filter(function(q,qi){return cur.ans[qi]===q.c}).length;
  if(done===cur.qs.length)s+='<p class="np-mut">نتيجتك: '+right+' من '+cur.qs.length+'.</p>';
  s+='</div>';
 }
 s+='<p class="np-mut">المراجعة أداة حفظ شخصية ولا تُغني عن فهم المادة من مصدرها.</p></section>';
 return s;
}
function wire(){
 document.addEventListener('click',function(e){
  var b=box();if(!b)return;
  var c=e.target.closest('#npCard');var pts=(L()[cur.t].points||[]).filter(Boolean);
  if(c){var f=document.getElementById('npCardFace');if(f)f.innerHTML='<b>بطاقة '+(cur.i+1)+' من '+pts.length+'</b><p class="np-card-back">'+esc(pts[cur.i])+'</p>';return}
  if(e.target.closest('#npPrev')){cur.i=(cur.i-1+pts.length)%pts.length;render();return}
  if(e.target.closest('#npNext')){cur.i=(cur.i+1)%pts.length;render();return}
  if(e.target.closest('#npKnow')){cur.known[cur.i]=1;save(key(cur.t),cur.known);cur.i=(cur.i+1)%pts.length;render();return}
  var opt=e.target.closest('.np-opt');if(opt){var qi=+opt.dataset.q;cur.ans[qi]=+opt.dataset.o;render();return}
 });
}
function boot(){
 wire();
 var last='';
 new MutationObserver(function(){
  var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
  var h=r.querySelector('h2');if(!h)return;var t=h.textContent.trim();
  if(t!==last||!box()){last=t;render()}
 }).observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
