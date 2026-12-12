/* مصحف نور الإسلام — محرّك جديد (فهرس + قارئ) */
(function(){
'use strict';
var TOTAL=604, META=[], HIZB={}, metaP=null, hizbP=null;
var pcache=new Map(), fcache=new Map(), tcache=new Map();
var K={last:'nm.last',theme:'nm.theme',memo:'nm.memo',seen:'nm.seen'};
var st={page:1,view:'reader',filter:'all',tab:'surah',q:''};
var memo=new Set();
try{memo=new Set(JSON.parse(localStorage.getItem(K.memo)||'[]'))}catch(e){memo=new Set()}
function $(id){return document.getElementById(id)}
function pad(n){return ('00'+n).slice(-3)}
function ar(n){return String(n).replace(/[0-9]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]})}
function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function read(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function norm(s){return String(s||'').replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,'')
 .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[ًٌٍَُِّْ]/g,'').replace(/\s+/g,' ').trim()}

/* ───── البيانات ───── */
function meta(){
 if(metaP)return metaP;
 metaP=fetch('../data/meta.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(d){META=d;return d})
  .catch(function(){META=[];return []});
 return metaP;
}
function hizb(){
 if(hizbP)return hizbP;
 hizbP=fetch('../data/page-hizb.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(d){HIZB=d;return d})
  .catch(function(){HIZB={};return {}});
 return hizbP;
}
function pageData(p){
 if(pcache.has(p))return Promise.resolve(pcache.get(p));
 return fetch('../data/mushaf/'+pad(p)+'.json',{cache:'force-cache'}).then(function(r){
  if(!r.ok)throw new Error('page '+p);return r.json();
 }).then(function(d){pcache.set(p,d);return d});
}
function font(p){
 var n='QCF'+p;
 if(fcache.has(n))return fcache.get(n);
 var pr;
 try{
  var f=new FontFace(n,'url("../fonts/QCF_P'+pad(p)+'.woff2")',{display:'swap'});
  document.fonts.add(f);
  pr=f.load().then(function(ff){return !!(ff&&ff.status==='loaded')}).catch(function(){return false});
 }catch(e){pr=Promise.resolve(false)}
 fcache.set(n,pr);return pr;
}
function ayahText(s,a){
 var k=String(s);
 if(!tcache.has(k)){
  tcache.set(k,fetch('../data/text/'+pad(s)+'.json',{cache:'force-cache'}).then(function(r){return r.json()}).catch(function(){return []}));
 }
 return tcache.get(k).then(function(arr){return (arr&&arr[a-1])||''});
}

/* ───── المظهر ───── */
function theme(t){
 document.documentElement.setAttribute('data-theme',t);store(K.theme,t);
 var b=document.querySelectorAll('.themes [data-t]');
 for(var i=0;i<b.length;i++)b[i].classList.toggle('on',b[i].getAttribute('data-t')===t);
}

/* ───── القارئ ───── */
var token=0;
function surahOfPage(p,d){
 var s=1,i,j,t,found=false;
 if(d&&d.lines){
  for(i=0;i<d.lines.length&&!found;i++){
   var ln=d.lines[i];if(!ln)continue;
   t=ln[0];
   if(t&&t.surah){s=t.surah;found=true;break}
   for(j=0;j<ln.length;j++){if(ln[j]&&ln[j].k){s=+String(ln[j].k).split(':')[0];found=true;break}}
  }
 }
 if(!META.length)return {n:s};
 for(j=META.length-1;j>=0;j--){if(META[j].n<=s&&META[j].page<=p)return META[j]}
 return META[0]||{n:s};
}
function renderPage(d,p,glyph){
 var box=$('page'),html='',filled=0;
 var L=d.lines.filter(function(l){return l&&l.length});
 if(p===1){html+='<div class="ml"></div><div class="ml"></div>';filled=2} /* صفحة الفاتحة: سطرين فاضيين زي المصحف المدني */
 for(var i=0;i<L.length;i++){
  var line=L[i],t=line[0]&&line[0].type;
  if(p===1&&t==='basmala')continue; /* البسملة هنا هي الآية الأولى نفسها، ما نكررهاش */
  if(t==='head'){
   var sn=line[0].surah,m=metaOf(sn);
   html+='<div class="ml shead-line"><div class="shead"><span>'+esc(m.name||('سورة '+sn))+'</span></div></div>';
  }else if(t==='basmala'){
   html+='<div class="ml"><div class="mbas">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div></div>';
  }else{
   var s='';
   for(var j2=0;j2<line.length;j2++){var tk=line[j2];s+='<span class="tk" data-k="'+(tk.k||'')+'">'+tk.t+'</span>'}
   html+='<div class="ml">'+s+'</div>';
  }
  filled++;
 }
 box.style.setProperty('--qfam',glyph?("'QCF"+p+"',serif"):"'NoorAmiri',serif");
 box.classList.toggle('p1',p===1);
 box.innerHTML=html;
 if(glyph)fit(box,p,filled); /* ما نقيسش بخط بديل: القياس الصح بعد ما خط الصفحة يتحمّل */
 clampFit(box,p);
 box.classList.remove('loading');
}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function metaOf(n){for(var i=0;i<META.length;i++)if(META[i].n===n)return META[i];return {}}
function fit(box,p,rows){
 var W=box.clientWidth||box.getBoundingClientRect().width;
 if(!W)return;
 var probe=document.createElement('div');
 probe.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;font-size:100px;font-family:\'QCF'+p+'\',serif';
 document.body.appendChild(probe);
 var lines=box.querySelectorAll('.ml'),max=0;
 for(var i=0;i<lines.length;i++){
  if(lines[i].querySelector('.shead,.mbas'))continue;
  probe.textContent=lines[i].textContent;
  var w=probe.getBoundingClientRect().width;
  if(w>max)max=w;
 }
 probe.remove();
 if(!max)return;
 var H=W*1.72, pitch=1.30;
 var fsH=H/(15*pitch), fsW=(W*0.97)/(max/100);
 var fs=Math.min(fsH,fsW);
 box.style.setProperty('--fs',fs.toFixed(2)+'px');
 box.style.setProperty('--rows',String(Math.max(rows||0,15)));
}

function clampFit(box,p){
 var W=box.clientWidth; if(!W)return;
 var lines=box.querySelectorAll('.ml'), over=0;
 for(var i=0;i<lines.length;i++){
  var l=lines[i];
  if(!l.textContent||l.querySelector('.shead,.mbas'))continue;
  if(l.scrollWidth>over)over=l.scrollWidth;
 }
 if(!over)return;
 if(over>W*0.99){
  var fs=parseFloat(getComputedStyle(box).fontSize)||22;
  var nf=fs*(W*0.975)/over;
  box.style.setProperty('--fs',nf.toFixed(2)+'px');
  /* قلّل الارتفاع كمان لو السطور بقت أطول من الصفحة */
  var rows=15, H=box.clientHeight;
  if(H&&nf*rows*1.12>H){ box.style.setProperty('--fs',(H/(rows*1.12)).toFixed(2)+'px'); }
 }
}
function refit(box,p){
 clampFit(box,p);
 requestAnimationFrame(function(){clampFit(box,p)});
 setTimeout(function(){clampFit(box,p)},250);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){clampFit(box,p)});
}

function paint(p,opts){
 var my=++token, box=$('page'), usedGlyph=false;
 box.classList.add('loading');
 Promise.all([pageData(p),meta()]).then(function(r){
  if(my!==token)return;
  var d=r[0];if(!d)return;
  var done=false;
  var show=function(glyph){
   if(my!==token||done)return;done=true;usedGlyph=!!glyph;
   renderPage(d,p,!!glyph);
   refit(box,p);
   st.page=p;store(K.last,String(p));
   var m=surahOfPage(p,d),jz=(HIZB[String(p)]||'');
   $('surahInfo').textContent=m&&m.name?m.name:('سورة '+m.n);
   $('posInfo').textContent='صفحة '+ar(p)+' من '+ar(TOTAL);
   $('pgNum').textContent=ar(p);
   $('juzInfo').textContent=jz?('الجزء '+ar(Math.ceil(jz/2))):'';
   $('jump').value='';
   $('memoBtn').setAttribute('aria-pressed',memo.has(p)?'true':'false');
   var h=document.querySelector('.memo');if(h)h.innerHTML=memo.has(p)?'محفوظة <i class=ni-check></i>':'علامة حفظ';
   if(location.hash!=='#p'+p)history.replaceState(null,'','#p'+p);
   box.classList.remove('loading');
  };
  var timer=setTimeout(function(){show(false)},800);
  font(p).then(function(ok){
   clearTimeout(timer);
   if(my!==token)return;
   if(!done){show(ok);return}
   if(ok&&!usedGlyph){renderPage(d,p,true);refit(box,p);} /* ارفع للخط الحقيقي من غير ما الشاشة تفضل فاضية */
   idlePrefetch(p);
  }).catch(function(){clearTimeout(timer);show(false)});
 }).catch(function(){});
}
function prefetch(p){
 if(p<1||p>TOTAL)return;
 font(p);pageData(p);
}
function idlePrefetch(p){
 var run=function(){prefetch(p+1);prefetch(p-1);setTimeout(function(){prefetch(p+2);prefetch(p-2)},900)};
 if(window.requestIdleCallback)requestIdleCallback(run,{timeout:1200});else setTimeout(run,250);
}
function goTo(p){
 p=Math.min(TOTAL,Math.max(1,+p||1));
 paint(p);
}
function nav(d){goTo(st.page+d)}

/* لمس/سحب */
(function(){
 var x0=0,y0=0,t0=0,on=false,el=$('frame');
 el.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;on=true;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
 el.addEventListener('touchend',function(e){
  if(!on)return;on=false;
  var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;
  if(Math.abs(dx)<48||Math.abs(dx)<Math.abs(dy)*1.6||Date.now()-t0>900)return;
  if(dx<0)nav(1);else nav(-1);
 },{passive:true});
})();
document.addEventListener('keydown',function(e){
 if(st.view!=='reader')return;
 if(e.key==='ArrowLeft')nav(1);
 else if(e.key==='ArrowRight')nav(-1);
});

/* ورقة الآية */
var selK=null;
document.addEventListener('click',function(e){
 var tk=e.target.closest&&e.target.closest('.tk');
 if(!tk||!tk.dataset.k)return;
 var k=tk.dataset.k;
 var old=document.querySelectorAll('.tk.sel');for(var i=0;i<old.length;i++)old[i].classList.remove('sel');
 var same=document.querySelectorAll('.tk[data-k="'+k+'"]');
 for(var j=0;j<same.length;j++)same[j].classList.add('sel');
 selK=k;
 var v=k.split(':'),s=+v[0],a=+v[1];
 $('shTitle').textContent='سورة '+((metaOf(s).name)||s)+' · الآية '+ar(a);
 $('shText').textContent='…';
 $('sheet').hidden=false;
 ayahText(s,a).then(function(t){if(selK===k)$('shText').textContent=t||'تعذّر تحميل نص الآية'});
});
function closeSheet(){if($('sheet'))$('sheet').hidden=true}
$('shClose').addEventListener('click',closeSheet);
$('sheet').addEventListener('click',function(e){if(e.target===$('sheet'))closeSheet()});
$('shCopy').addEventListener('click',function(){
 var t=$('shText').textContent;
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t);$('shCopy').innerHTML='تم النسخ <i class=ni-check></i>';setTimeout(function(){$('shCopy').textContent='نسخ الآية'},1400)}
});
$('shOpen').addEventListener('click',function(){
 if(!selK)return;var s=+selK.split(':')[0];var m=metaOf(s);
 closeSheet();if(m&&m.page)goTo(m.page);
});

/* ───── الفهرس ───── */
function renderSurahs(){
 var box=$('surahList'),q=norm(st.q),html='',n=0;
 for(var i=0;i<META.length;i++){
  var m=META[i],ok=true;
  if(st.filter==='مكية'&&m.type!=='مكية')ok=false;
  if(st.filter==='مدنية'&&m.type!=='مدنية')ok=false;
  if(st.filter==='memo'&&!surahDone(m))ok=false;
  if(q){
   var hay=norm(m.name)+' '+m.n+' '+m.page+' '+norm(m.type)+' '+ar(m.n);
   if(hay.indexOf(q)<0)ok=false;
  }
  if(!ok)continue;
  n++;
  html+='<a class="srow" href="#p'+m.page+'" data-p="'+m.page+'">'
   +'<span class="snum">'+ar(m.n)+'</span>'
   +'<span class="sname"><b>'+esc(m.name)+'</b><small>'+esc(m.type)+' · '+ar(m.ayahs)+' آية · تبدأ صفحة '+ar(m.page)+'</small></span>'
   +(surahDone(m)?'<span class="sbadge memo">محفوظة</span>':'<span class="sbadge">'+esc(m.type)+'</span>')
   +'</a>';
 }
 box.innerHTML=n?html:'<p class="empty">لا توجد سورة بهذا البحث</p>';
}
function surahPages(m){
 var next=null;
 for(var i=0;i<META.length;i++)if(META[i].n===m.n+1){next=META[i].page;break}
 var end=next?next-1:TOTAL,out=[];
 for(var p=m.page;p<=end;p++)out.push(p);
 return out;
}
function surahDone(m){
 var ps=surahPages(m);
 for(var i=0;i<ps.length;i++)if(!memo.has(ps[i]))return false;
 return true;
}
function renderJuz(){
 var box=$('juzList'),seen={},html='';
 for(var p=1;p<=TOTAL;p++){var j=HIZB[String(p)];if(!j)continue;var jz=Math.ceil(j/2);if(seen[jz])continue;seen[jz]=1;
  html+='<a href="#p'+p+'"><b>'+ar(jz)+'</b>الجزء</a>';
 }
 box.innerHTML='<div class="jrow">'+html+'</div>';
}
function khatma(){
 var last=+read(K.last,0)||0,pct=Math.round(last/TOTAL*100);
 $('khPct').textContent=ar(pct)+'٪';
 $('khArc').style.strokeDashoffset=String(113-(113*pct/100));
 $('khPage').textContent=last?('وصلت إلى صفحة '+ar(last)+' من '+ar(TOTAL)):'لم تبدأ بعد';
}

/* ───── التوجيه ───── */
function showIndex(){
 st.view='index';
 $('readerView').hidden=true;$('indexView').hidden=false;
 $('btnIndex').textContent='القارئ';
 if(!META.length){meta().then(function(){renderSurahs();renderJuz();khatma()})}else{renderSurahs();khatma()}
}
function showReader(p){
 st.view='reader';
 $('indexView').hidden=true;$('readerView').hidden=false;
 $('btnIndex').textContent='الفهرس';
 if(p)goTo(p);
}
function route(){
 var h=location.hash||'';
 if(h==='#index'){showIndex();return}
 var m=/^#p(\d+)$/.exec(h);
 if(m){showReader(+m[1]);return}
 var q=/[?&]p=(\d+)/.exec(location.search);
 showReader(q?+q[1]:(+read(K.last,1)||1));
}

/* ───── التهيئة ───── */
$('btnIndex').addEventListener('click',function(){
 if(st.view==='index'){showReader(st.page)}else{showIndex()}
});
$('prev').addEventListener('click',function(){nav(-1)});
$('next').addEventListener('click',function(){nav(1)});
$('go').addEventListener('click',function(){var v=$('jump').value.replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)});goTo(v)});
$('jump').addEventListener('keydown',function(e){if(e.key==='Enter')$('go').click()});
$('memoBtn').addEventListener('click',function(){
 if(memo.has(st.page))memo.delete(st.page);else memo.add(st.page);
 store(K.memo,JSON.stringify([].slice.call(memo)));
 var on=memo.has(st.page);
 this.setAttribute('aria-pressed',on?'true':'false');
 this.innerHTML=on?'محفوظة <i class=ni-check></i>':'علامة حفظ';
});
$('resume').addEventListener('click',function(){showReader(+read(K.last,1)||1)});
$('q').addEventListener('input',function(){st.q=this.value;renderSurahs()});
document.querySelectorAll('.chips button').forEach(function(b){
 b.addEventListener('click',function(){
  document.querySelectorAll('.chips button').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');st.filter=b.dataset.f;renderSurahs();
 });
});
$('tabSurah').addEventListener('click',function(){$('tabSurah').classList.add('on');$('tabJuz').classList.remove('on');$('surahList').hidden=false;$('juzList').hidden=true;renderSurahs()});
$('tabJuz').addEventListener('click',function(){$('tabJuz').classList.add('on');$('tabSurah').classList.remove('on');$('surahList').hidden=true;$('juzList').hidden=false;if(!$('juzList').innerHTML)hizb().then(renderJuz)});
document.querySelectorAll('.themes [data-t]').forEach(function(b){
 b.addEventListener('click',function(){theme(b.getAttribute('data-t'))});
});
window.addEventListener('hashchange',route);
function swLater(){
 if(swLater.done)return;swLater.done=1;
 try{var s=document.createElement('script');s.src='../../noor-sw-register-v654.js?v=654';s.defer=1;document.body.appendChild(s)}catch(e){}
}
function boot(){
 theme(read(K.theme,'paper'));
 meta().then(function(){hizb();route();khatma()});
 setTimeout(swLater,1200);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
