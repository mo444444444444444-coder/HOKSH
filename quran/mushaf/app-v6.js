/* noorJuzCheck-v995 */
var JZKEY='noor.juz.memo';
function juzMemo(){try{var a=JSON.parse(localStorage.getItem(JZKEY)||'[]'),o={};for(var i=0;i<a.length;i++)o[a[i]]=1;return o}catch(e){return {}}}
function juzSave(o){try{var a=[];for(var k in o)if(o[k])a.push(+k);localStorage.setItem(JZKEY,JSON.stringify(a))}catch(e){}}
document.addEventListener('change',function(e){
  var t=e.target;if(!t||!t.getAttribute||!t.getAttribute('data-jz'))return;
  var o=juzMemo(),jz=+t.getAttribute('data-jz');
  if(t.checked)o[jz]=1;else delete o[jz];
  juzSave(o);
  var card=t.closest?t.closest('.jzcard'):null; if(card)card.classList.toggle('done',!!t.checked);
  e.stopPropagation();
},true);
/* مصحف نور الإسلام — محرّك جديد (فهرس + قارئ) */
(function(){
'use strict';
var TOTAL=604, META=[], HIZB={}, metaP=null, hizbP=null;
var pcache=new Map(), fcache=new Map(), tcache=new Map();
var K={last:'nm.last',theme:'nm.theme',memo:'nm.memo',seen:'nm.seen',read:'nm.read'};
var st={page:1,view:'reader',filter:'all',tab:'surah',q:''};
/* ── v1051: ٣ ختمات بأسماء، لكل واحدة علامة وصفحة مستقلة ── */
var KH_KEY='noor.khatma.v1';
var KH_DEF=[{id:'hifz',name:'حفظ'},{id:'murajaa',name:'مراجعة'},{id:'tilawa',name:'تلاوة'}];
var KH=null;
function setArr(s){var a=[];if(s&&s.forEach)s.forEach(function(v){a.push(v)});return a}
function khSave(){try{localStorage.setItem(KH_KEY,JSON.stringify(KH))}catch(e){}}
function khLoad(){
 try{KH=JSON.parse(localStorage.getItem(KH_KEY)||'null')}catch(e){KH=null}
 if(!KH||!KH.items||!KH.active){
  KH={active:'tilawa',items:{}};
  for(var i=0;i<KH_DEF.length;i++)KH.items[KH_DEF[i].id]={name:KH_DEF[i].name,memo:[],page:0};
  var oldm=[];try{oldm=JSON.parse(localStorage.getItem(K.memo)||'[]')}catch(e){}
  KH.items.tilawa.memo=oldm;
  KH.items.tilawa.page=+read(K.last,0)||0;
  khSave();
 }
 for(var j=0;j<KH_DEF.length;j++)if(!KH.items[KH_DEF[j].id])KH.items[KH_DEF[j].id]={name:KH_DEF[j].name,memo:[],page:0};
 if(!KH.items[KH.active])KH.active='tilawa';
 return KH;
}
function khActive(){khLoad();return KH.items[KH.active]}
khLoad();
var memo=new Set(khActive().memo||[]);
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
   for(var j2=0;j2<line.length;j2++){
    var tk=line[j2];
    s+='<span class="tk" data-k="'+(tk.k||'')+'">'+tk.t+'</span>';
    /* v979: رقم الآية في آخرها — علامة منفصلة مش بتتظلل */
    var nx=line[j2+1];
    if(tk.k&&(!nx||nx.k!==tk.k)){
     var nk=(!nx&&L[i+1]&&L[i+1][0])?L[i+1][0].k:null;
     if(nk!==tk.k){var ak=String(tk.k).split(':');s+='<span class="anm" data-ak="'+tk.k+'">﴿'+ar(+ak[1])+'﴾</span>'}
    }
   }
   html+='<div class="ml">'+s+'</div>';
  }
  filled++;
 }
 box.style.setProperty('--qfam',glyph?("'QCF"+p+"',serif"):"'NoorAmiri',serif");
 box.classList.toggle('p1',p===1);
 box.innerHTML=html;
 fitReal(box,p);
 box.classList.remove('loading');
}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function metaOf(n){for(var i=0;i<META.length;i++)if(META[i].n===n)return META[i];return {}}
/* v1023: اسم السورة في meta.json جاي «سُورَةُ ٱلْفَاتِحَةِ» — نشيل التشكيل وبادئة «سورة» قبل التركيب */
function surahClean(n){if(!n)return '';var t=String(n).replace(/\u0627\u0653/g,'\u0622').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/^\s*سورة\s+/,'').replace(/\u0671/g,'\u0627').replace(/\s+/g,' ').trim();return t}
function inkW(l){
 var tks=l.querySelectorAll('.tk'),L=1e9,R=-1e9,i,r;
 if(!tks.length)return 0;
 for(i=0;i<tks.length;i++){
  r=tks[i].getBoundingClientRect();
  if(!r.width&&!r.height)continue;
  if(r.left<L)L=r.left;
  if(r.right>R)R=r.right;
 }
 return R>L?R-L:0;
}
function maxTextW(box){
 var ls=box.querySelectorAll('.ml'),m=0;
 for(var i=0;i<ls.length;i++){
  var w=inkW(ls[i]);
  if(w>m)m=w;
 }
 return m;
}
function fitReal(box,p){
 var W=box.clientWidth-16;
 if(W<=0)return;
 var H=box.clientHeight, rows=15;
 var fs=parseFloat(box.style.getPropertyValue('--fs'))||24;
 var m=maxTextW(box);
 if(m>0)fs=fs*(W*0.96)/m;
 var fsH=H>0?H/(rows*1.14):1e9;
 fs=Math.min(fs,fsH,W*0.96/11);
 fs=Math.max(fs,11);
 if(!(fs>0))return;
 box.style.setProperty('--fs',Math.max(8,fs).toFixed(2)+'px');
 for(var it=0;it<8;it++){
  var over=maxTextW(box);
  if(!over||over<=W*0.995)break;
  fs=fs*(W/over)*0.96;
  box.style.setProperty('--fs',Math.max(8,fs).toFixed(2)+'px');
 }
}
function refit(box,p){
 clampFit(box,p);
 requestAnimationFrame(function(){clampFit(box,p)});
 setTimeout(function(){clampFit(box,p)},250);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){clampFit(box,p)});
}

function refit(box,p){
 fitReal(box,p);
 requestAnimationFrame(function(){fitReal(box,p)});
 setTimeout(function(){fitReal(box,p)},240);
 if(document.fonts&&document.fonts.load){
  try{document.fonts.load('100px QCF'+p,'بسم الله').then(function(){fitReal(box,p)}).catch(function(){})}catch(e){}
  if(document.fonts.ready)document.fonts.ready.then(function(){fitReal(box,p)});
 }
}
var prevS=0;
function paint(p,opts){
 var my=++token, box=$('page'), usedGlyph=false;
 try{
  var pv=st.page,pt=window.__paintTs||0;
  if(pt&&pv&&(Date.now()-pt)>=2500)rlMark(pv);
 }catch(e){}
 window.__paintTs=Date.now();
 box.classList.add('loading');
 Promise.all([pageData(p),meta()]).then(function(r){
  if(my!==token)return;
  var d=r[0];if(!d)return;
  var done=false;
  var show=function(glyph){
   if(my!==token||done)return;done=true;usedGlyph=!!glyph;
   renderPage(d,p,!!glyph);
   /* v1048: انتقال ناعم — أطول وأهدى عند تغيير السورة، قصير عند تقليب الصفحات */
   var sNow=(surahOfPage(p,d)||{}).n||0;
   box.classList.remove('swap-page','swap-surah');
   void box.offsetWidth;
   box.classList.add(prevS&&sNow&&prevS!==sNow?'swap-surah':'swap-page');
   if(!box.__swapClean){box.__swapClean=1;box.addEventListener('animationend',function(ev){if(ev.animationName&&/^noor(Page|Surah)In$/.test(ev.animationName))box.classList.remove('swap-page','swap-surah')})}
   prevS=sNow;
   try{hideTafBtn();tafK=null}catch(e){}
   try{ntLoad();ntMark()}catch(e){}
   refit(box,p);
   st.page=p;store(K.last,String(p));
   try{var kAct=khActive();kAct.page=p;khSave()}catch(e){}
   var m=surahOfPage(p,d),jz=(HIZB[String(p)]||'');
   $('surahInfo').textContent='سورة '+(surahClean(m&&m.name)||(m&&m.n)||'');
   $('posInfo').textContent='صفحة '+ar(p)+' من '+ar(TOTAL);
   $('pgNum').textContent=ar(p);
   $('juzInfo').textContent=jz?('الجزء '+ar(Math.ceil(jz/2))):'';
   $('jump').value='';
   $('memoBtn').setAttribute('aria-pressed',memo.has(p)?'true':'false');
   var h=document.querySelector('.memo');if(h)h.innerHTML=memo.has(p)?'محفوظة <i class=ni-check></i>':'علامة حفظ';
   if(location.hash!=='#p'+p)history.replaceState(null,'','#p'+p);
   box.classList.remove('loading');
  };
  /* v983: ارسم النص فورًا بخط النظام، وبعدين ارفع لخط الصفحة لما يوصل — مفيش انتظار ولا شاشة فاضية */
  show(false);
  font(p).then(function(ok){
   if(my!==token)return;
   if(ok&&!usedGlyph){renderPage(d,p,true);refit(box,p);}
   idlePrefetch(p);
  }).catch(function(){});
 }).catch(function(){});
}
function prefetch(p){
 if(p<1||p>TOTAL)return;
 font(p);pageData(p);
}
function idlePrefetch(p){
 /* v1048: خطوط الصفحتين المجاورتين فقط (±١ = ~٥٥KB بدل ~٢٠٨KB)؛ بيانات ±٢ بتتجاب من غير خطوط */
 var run=function(){
  prefetch(p+1);prefetch(p-1);
  setTimeout(function(){if(p+2<=TOTAL)pageData(p+2);if(p-2>=1)pageData(p-2)},900);
 };
 if(window.requestIdleCallback)requestIdleCallback(run,{timeout:1200});else setTimeout(run,250);
}
function readSet(){try{var v=JSON.parse(read(K.read,'{}'));return (v&&typeof v==='object')?v:{}}catch(e){return {}}}
function goTo(p){
 p=Math.min(TOTAL,Math.max(1,+p||1));
 try{var r=readSet();if(!r[p]){r[p]=1;store(K.read,JSON.stringify(r))}}catch(e){}
 paint(p);
 try{khatma()}catch(e){}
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
/* ── v1049: زر تفسير صغير يظهر مع التظليل (شريط الصفحة — مش فوق النص القرآني) ── */
var tafBtn=null,tafK=null;
function tafButton(){
 if(tafBtn)return tafBtn;
 var host=document.querySelector('.pfoot'); if(!host)return null;
 var b=document.createElement('button');
 b.id='noorTafBtn';b.type='button';b.setAttribute('aria-label','تفسير الآية');
 b.innerHTML='<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 7.5h7M8 11h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span id="noorTafLbl">تفسير</span>';
 b.addEventListener('click',function(e){
  e.preventDefault();e.stopPropagation();
  if(!tafK)return;
  $('sheet').hidden=false;document.body.classList.add('sheet-open');
 });
 var memo=$('memoBtn');
 if(memo&&memo.parentNode===host)host.insertBefore(b,memo);else host.appendChild(b);
 tafBtn=b;return b;
}
function noteButton(){
 var nb=document.getElementById('noorNoteBtn');
 if(nb)return nb;
 var host=document.querySelector('.pfoot'); if(!host)return null;
 nb=document.createElement('button');
 nb.id='noorNoteBtn';nb.type='button';nb.setAttribute('aria-label','ملاحظة على الآية');
 nb.innerHTML='<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14.5 5.5l4 4"/></g></svg><span>ملاحظة</span>';
 nb.addEventListener('click',function(e){
  e.preventDefault();e.stopPropagation();
  if(!tafK)return;
  if(selK!==tafK)selectAyah(tafK);
  $('sheet').hidden=false;document.body.classList.add('sheet-open');
  var box=ntBox(); if(box){box.hidden=false;document.getElementById('shNoteTxt').value=(NT[tafK]&&NT[tafK].t)||'';}
 });
 var memo=$('memoBtn');
 if(memo&&memo.parentNode===host)host.insertBefore(nb,memo);else host.appendChild(nb);
 return nb;
}
function showTafBtn(k){
 var b=tafButton(); if(!b)return;
 tafK=k;
 try{
  var nb=noteButton();
  if(nb){ntLoad();nb.classList.add('on');nb.classList.toggle('has',!!(NT[k]&&NT[k].t));}
 }catch(e){}
 var ay=String(k).split(':')[1],lb=document.getElementById('noorTafLbl');
 if(lb)lb.textContent='تفسير الآية '+ar(+ay||ay);
 b.classList.add('on');
}
function hideTafBtn(){
 if(tafBtn)tafBtn.classList.remove('on');
 var nb=document.getElementById('noorNoteBtn');if(nb)nb.classList.remove('on');
}

document.addEventListener('click',function(e){
 var tk=e.target.closest&&e.target.closest('.tk');
 var anEl=e.target.closest&&e.target.closest('.anm[data-ak]');
 if(!tk&&anEl){ /* v1049: النقر على رقم الآية نفسه يفتح التفسير فورًا */
  var kk=anEl.getAttribute('data-ak'); selectAyah(kk);
  $('sheet').hidden=false;document.body.classList.add('sheet-open');
  return;
 }
 if(!tk||!tk.dataset.k)return;
 var k=tk.dataset.k;
 selectAyah(k);
});
function selectAyah(k){
 var old=document.querySelectorAll('.tk.sel');for(var i=0;i<old.length;i++)old[i].classList.remove('sel');
 var same=document.querySelectorAll('.tk[data-k="'+k+'"]');
 for(var j=0;j<same.length;j++)same[j].classList.add('sel');
 var oldAn=document.querySelectorAll('.anm.sel');for(var ia=0;ia<oldAn.length;ia++)oldAn[ia].classList.remove('sel');
 var an=document.querySelector('.anm[data-ak="'+k+'"]'); if(an)an.classList.add('sel');
 selK=k;
 try{var nb=$('shNote');if(nb){ntLoad();nb.classList.toggle('on',!!(NT[k]&&NT[k].t))};var nbx=document.getElementById('shNoteBox');if(nbx)nbx.hidden=true}catch(e){}
 var v=k.split(':'),s=+v[0],a=+v[1];
 $('shTitle').textContent='سورة '+(surahClean(metaOf(s).name)||s)+' · الآية '+ar(a);
 $('shText').textContent='…';
 ayahText(s,a).then(function(t){if(selK===k)$('shText').textContent=t||'تعذّر تحميل نص الآية'});
 /* v1049: النقرة تظلل بس — ورقة الآية بتفتح من زر التفسير أو من رقم الآية */
 showTafBtn(k);
}
function closeSheet(){if($('sheet')){$('sheet').hidden=true;document.body.classList.remove('sheet-open')}}
$('shClose').addEventListener('click',closeSheet);
$('sheet').addEventListener('click',function(e){if(e.target===$('sheet'))closeSheet()});
/* v979: ورقة الآية — تشغيل تلاوة + تفسير + نسخ في صف واحد */
(function(){
 var acts=document.querySelector('#sheet .sh-acts');
 if(!acts||document.getElementById('shPlay'))return;
 acts.innerHTML='<button id="shPlay" type="button">▶ تشغيل</button><button id="shTaf" type="button">التفسير</button><button id="shCopy" type="button">نسخ</button><button id="shNote" type="button">ملاحظة</button>';
 var box=document.createElement('div'); box.id='shTafBox'; box.className='sh-tafsir'; box.hidden=true;
 acts.parentNode.insertBefore(box,acts);
 var au=null;
 document.getElementById('shPlay').addEventListener('click',function(){
  var b=this; if(!selK)return;
  var v=selK.split(':'),rs=document.getElementById('noorRecSel'),rec=(rs&&rs.value)||(function(){try{return localStorage.getItem('noor.reciter')||''}catch(e){return ''}})()||'Minshawy_Murattal_128kbps',u='https://everyayah.com/data/'+rec+'/'+('00'+v[0]).slice(-3)+('00'+v[1]).slice(-3)+'.mp3';
  if(au&&!au.paused){au.pause();b.textContent='▶ تشغيل';return}
  if(!au||au.dataset.k!==selK){au=new Audio(u);au.dataset.k=selK;au.addEventListener('ended',function(){b.textContent='▶ تشغيل'});au.addEventListener('error',function(){b.textContent='تعذّر التشغيل';});}
  b.textContent='… جارٍ';au.play().then(function(){b.textContent='⏸ إيقاف'}).catch(function(){b.textContent='تعذّر التشغيل'});
 });
 /* v1023: اتشال طلب ../data/tafsir/muyassar — المصدر مش موجود، والتفسير بقى في لوحة noor-tafsir-v1000 */

})();
$('shNote')&&$('shNote').addEventListener('click',function(){ntToggle()});
$('shCopy').addEventListener('click',function(){
 var t=$('shText').textContent;
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t);$('shCopy').innerHTML='تم النسخ <i class=ni-check></i>';setTimeout(function(){$('shCopy').textContent='نسخ الآية'},1400)}
});
$('shOpen')&&$('shOpen').addEventListener('click',function(){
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
 /* noorJuzCheck-v995: كل جزء عليه checkbox حقيقي بيتحفظ في localStorage */
 var box=$('juzList'),seen={},html='';
 var done=juzMemo();
 for(var p=1;p<=TOTAL;p++){var j=HIZB[String(p)];if(!j)continue;var jz=Math.ceil(j/2);if(seen[jz])continue;seen[jz]=1;
  var on=done[jz]?' checked':'';
  html+='<div class="jzcard'+(on?' done':'')+'">'
    +'<a href="#p'+p+'"><b>'+ar(jz)+'</b>الجزء</a>'
    +'<span class="jzck"><input type="checkbox" data-jz="'+jz+'" aria-label="الجزء '+ar(jz)+'"'+on+'><i></i></span></div>';
 }
 box.innerHTML='<div class="jrow">'+html+'</div>';
}
function khatma(){
 var last=+read(K.last,0)||0;
 var done=Object.keys(readSet()).length,pct=Math.round(done/TOTAL*100);
 var el=$('khPct');if(el){var raw=done/TOTAL*100;el.textContent=(done&&raw<1)?ar(String(raw.toFixed(1)).replace('.','٫'))+'٪':ar(pct)+'٪';}
 var arc=$('khArc');if(arc)arc.style.strokeDashoffset=String(113-(113*pct/100));
 var txt=$('khPage');
 if(txt)txt.textContent=done?('خلصت '+ar(done)+' صفحة من '+ar(TOTAL)+' · وصلت لصفحة '+ar(last)):'لم تبدأ بعد';
}
/* ── v1051: شرائح الختمات الثلاث ── */
function khChips(){
 var host=document.querySelector('.khatma');if(!host||document.getElementById('khChips'))return;
 var d=document.createElement('div');d.id='khChips';d.className='kh-chips';
 for(var i=0;i<KH_DEF.length;i++){
  (function(x){
   var b=document.createElement('button');b.type='button';b.setAttribute('data-kh',x.id);
   b.addEventListener('click',function(){khSwitch(x.id)});
   d.appendChild(b);
  })(KH_DEF[i]);
 }
 host.parentNode.insertBefore(d,host.nextSibling);
 khSync();
}
function khSync(){
 var d=document.getElementById('khChips');if(!d)return;
 var bs=d.querySelectorAll('button');
 for(var i=0;i<bs.length;i++){
  var id=bs[i].getAttribute('data-kh'),it=KH.items[id]||{memo:[],page:0,name:id};
  var pct=Math.round((it.memo?it.memo.length:0)/TOTAL*100);
  bs[i].classList.toggle('on',id===KH.active);
  bs[i].setAttribute('aria-pressed',id===KH.active?'true':'false');
  bs[i].textContent=(it.name||id)+' · '+ar(pct)+'٪';
 }
 khatma();
}
function khSwitch(id){
 if(!KH.items[id]||id===KH.active){khSync();return}
 var cur=khActive();cur.memo=setArr(memo);cur.page=st.page;khSave();
 KH.active=id;khSave();
 var na=khActive();memo=new Set(na.memo||[]);
 store(K.memo,JSON.stringify(setArr(memo)));
 store(K.last,String(na.page||1));
 khSync();
 if(st.view==='index'){renderSurahs();rlUI()}
 else{if(na.page)goTo(na.page)}
 var mb=$('memoBtn');
 if(mb){var on=memo.has(st.page);mb.setAttribute('aria-pressed',on?'true':'false');mb.innerHTML=on?'محفوظة <i class=ni-check></i>':'علامة حفظ'}
}


/* ── v1052: ملاحظات مكتوبة على الآيات ── */
var NT_KEY='noor.notes.v1';
var NT={};
function ntLoad(){try{NT=JSON.parse(localStorage.getItem(NT_KEY)||'{}')||{}}catch(e){NT={}}}
function ntSave(){try{localStorage.setItem(NT_KEY,JSON.stringify(NT))}catch(e){}}
function ntCount(){var n=0;for(var k in NT)if(NT[k]&&NT[k].t)n++;return n}
function ntMark(){
 var an=document.querySelectorAll('.anm[data-ak]');
 for(var i=0;i<an.length;i++){
  var k=an[i].getAttribute('data-ak');
  an[i].classList.toggle('hasnote',!!(NT[k]&&NT[k].t));
 }
}
function ntBox(){
 var box=document.getElementById('shNoteBox');
 if(box)return box;
 var sheet=document.getElementById('sheet');if(!sheet)return null;
 box=document.createElement('div');box.id='shNoteBox';box.hidden=true;
 box.innerHTML='<textarea id="shNoteTxt" rows="3" placeholder="اكتب ملاحظتك على الآية…" aria-label="ملاحظة"></textarea>'
  +'<div class="sh-nb"><button id="shNoteSave" type="button">حفظ الملاحظة</button><button id="shNoteDel" type="button">حذف</button></div>';
 var host=sheet.querySelector('.sh-in')||sheet;
 host.appendChild(box);
 document.getElementById('shNoteSave').addEventListener('click',function(){
  var t=document.getElementById('shNoteTxt').value.trim();
  if(!selK)return;
  if(t)NT[selK]={t:t,ts:Date.now()};else delete NT[selK];
  ntSave();ntMark();
  var b=document.getElementById('shNote');if(b)b.classList.toggle('on',!!t);
  box.hidden=true;
  try{ntList()}catch(e){}
 });
 document.getElementById('shNoteDel').addEventListener('click',function(){
  if(selK){delete NT[selK];ntSave();ntMark()}
  document.getElementById('shNoteTxt').value='';
  box.hidden=true;
  var b=document.getElementById('shNote');if(b)b.classList.remove('on');
  try{ntList()}catch(e){}
 });
 return box;
}
function ntToggle(){
 var box=ntBox();if(!box)return;
 if(!box.hidden){box.hidden=true;return}
 document.getElementById('shNoteTxt').value=(NT[selK]&&NT[selK].t)||'';
 box.hidden=false;
 setTimeout(function(){try{document.getElementById('shNoteTxt').focus()}catch(e){}},60);
}
/* تبويب الملاحظات في الفهرس */
function ntList(){
 var box=document.getElementById('notesList');if(!box)return;
 var keys=[];for(var k in NT)if(NT[k]&&NT[k].t)keys.push(k);
 if(!keys.length){box.innerHTML='<p class="empty">مفيش ملاحظات لسه — اضغط على آية واكتب ملاحظتك.</p>';return}
 keys.sort(function(a,b){return (NT[b].ts||0)-(NT[a].ts||0)});
 var html='';
 for(var i=0;i<keys.length;i++){
  var v=keys[i].split(':'),s=+v[0],a=+v[1],m=metaOf(s);
  html+='<a class="nrow" href="#p'+((m&&m.page)||1)+'" data-s="'+s+'" data-a="'+a+'">'
   +'<span class="nhead"><b>'+esc(surahClean(m.name)||('سورة '+s))+' · الآية '+ar(a)+'</b>'
   +'<small>'+(m&&m.page?('صفحة '+ar(m.page)):'')+'</small></span>'
   +'<span class="ntxt">'+esc(NT[keys[i]].t).slice(0,180)+'</span></a>';
 }
 box.innerHTML=html;
 var rows=box.querySelectorAll('.nrow');
 for(var j=0;j<rows.length;j++)rows[j].addEventListener('click',function(e){
  e.preventDefault();
  var s=+this.getAttribute('data-s'),a=+this.getAttribute('data-a'),m=metaOf(s);
  showReader((m&&m.page)||1);
  setTimeout(function(){selectAyah(s+':'+a);try{document.querySelector('.anm[data-ak="'+s+':'+a+'"]').scrollIntoView({block:'center'})}catch(er){}},700);
 });
}
function ntTabs(){
 var tabs=document.querySelector('.tabs');
 if(!tabs||document.getElementById('tabNotes'))return;
 var b=document.createElement('button');b.id='tabNotes';b.type='button';b.textContent='ملاحظاتي';
 tabs.appendChild(b);
 var box=document.createElement('div');box.id='notesList';box.className='nlist';box.hidden=true;
 var host=document.getElementById('juzList')||document.getElementById('surahList');
 if(host&&host.parentNode)host.parentNode.insertBefore(box,host.nextSibling);
 b.addEventListener('click',function(){
  b.classList.add('on');
  var ts=document.getElementById('tabSurah'),tj=document.getElementById('tabJuz');
  if(ts)ts.classList.remove('on');if(tj)tj.classList.remove('on');
  document.getElementById('surahList').hidden=true;document.getElementById('juzList').hidden=true;
  box.hidden=false;ntList();
 });
 var ts2=document.getElementById('tabSurah'),tj2=document.getElementById('tabJuz');
 if(ts2)ts2.addEventListener('click',function(){box.hidden=true;b.classList.remove('on')});
 if(tj2)tj2.addEventListener('click',function(){box.hidden=true;b.classList.remove('on')});
}
/* ── v1051: سجل قراءة (صفحات + دقائق + بداية اليوم) ── */
var RL_KEY='noor.readlog.v1';
var RL={dayStart:0,days:{}};
var rlLoaded=false,rlDwell=0,rlDwellPage=0,rlTick=0;
function rlLoad(){
 if(rlLoaded)return RL;
 var d=null;try{d=JSON.parse(localStorage.getItem(RL_KEY)||'null')}catch(e){}
 RL=(d&&d.days)?d:{dayStart:0,days:{}};
 if(typeof RL.dayStart!=='number')RL.dayStart=0;
 rlLoaded=true;return RL;
}
function rlSave(){try{localStorage.setItem(RL_KEY,JSON.stringify(RL))}catch(e){}}
function rlDayKey(ts){
 var h=+(RL.dayStart||0),d=new Date((ts||Date.now())-h*3600000);
 return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
}
function rlToday(){
 rlLoad();
 var k=rlDayKey();
 if(!RL.days[k])RL.days[k]={s:0,p:[]};
 return RL.days[k];
}
function rlMark(p){
 var t=rlToday();
 if(t.p.indexOf(p)<0){t.p.push(p);rlSave();return true}
 return false;
}
function rlWeek(){
 rlLoad();
 var keys=[],d=new Date();
 for(var i=0;i<7;i++){
  var k=rlDayKey(Date.now()-i*86400000);
  if(RL.days[k])keys.push(RL.days[k]);
 }
 var p=0,sec=0;
 for(var j=0;j<keys.length;j++){p+=keys[j].p.length;sec+=keys[j].s}
 return {pages:p,secs:sec,mins:Math.round(sec/60)};
}
function rlTime(sec){
 sec=Math.max(0,Math.round(sec||0));
 if(sec<60)return ar(sec)+' ثانية';
 return ar(Math.round(sec/60))+' دقيقة';
}
function rlUI(){
 var box=document.getElementById('rlBox');if(!box)return;
 rlLoad();
 var t=rlToday(),w=rlWeek(),mins=Math.round(t.s/60);
 var todayEl=document.getElementById('rlToday'),weekEl=document.getElementById('rlWeek');
 if(todayEl)todayEl.textContent='اليوم: '+ar(t.p.length)+' صفحة · '+rlTime(t.s);
 if(weekEl)weekEl.textContent='آخر ٧ أيام: '+ar(w.pages)+' صفحة · '+rlTime(w.secs||0)
 var sel=document.getElementById('rlStart');
 if(sel)sel.value=String(RL.dayStart||0);
}
function rlBox(){
 var host=document.querySelector('.hero');if(!host||document.getElementById('rlBox'))return;
 var d=document.createElement('div');d.id='rlBox';d.className='rl';
 var names=['١٢ ص','١ ص','٢ ص','٣ ص','٤ ص','٥ ص','٦ ص','٧ ص','٨ ص','٩ ص','١٠ ص','١١ ص','١٢ م','١ م','٢ م','٣ م','٤ م','٥ م','٦ م','٧ م','٨ م','٩ م','١٠ م','١١ م'];
 var opts='';
 for(var h=0;h<24;h++)opts+='<option value="'+h+'">'+names[h]+'</option>';
 d.innerHTML='<div class="rl-h"><b>سجل القراءة</b><label for="rlStart">بداية اليوم</label><select id="rlStart" aria-label="بداية اليوم">'+opts+'</select></div>'
  +'<div class="rl-l"><span id="rlToday">…</span><span id="rlWeek"></span></div>';
 var chips=document.getElementById('khChips');
 var anchor=chips||document.querySelector('.khatma');
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(d,anchor.nextSibling);else host.appendChild(d);
 var sel=document.getElementById('rlStart');
 if(sel)sel.addEventListener('change',function(){
  RL.dayStart=+sel.value||0;rlSave();
  rlDwell=0;
  rlUI();
 });
 rlUI();
}
setInterval(function(){
 rlLoad();
 if(st.view!=='reader'||document.visibilityState!=='visible'){rlDwell=0;return}
 var now=Date.now();
 if(!rlDwell||rlDwellPage!==st.page){rlDwell=now;rlDwellPage=st.page;return}
 var t=rlToday();t.s=(t.s||0)+1;
 if(now-rlDwell>=4000)rlMark(st.page);
 if(++rlTick%5===0){rlSave();rlUI()}
},1000);
window.addEventListener('pagehide',function(){rlSave()});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')rlSave()});

/* ───── التوجيه ───── */
function showIndex(){
 st.view='index';
 $('readerView').hidden=true;$('indexView').hidden=false;
 try{khChips();rlBox();khSync();rlUI();ntTabs();ntList()}catch(e){}
 $('btnIndex').textContent='القارئ';
 if(!META.length){meta().then(function(){renderSurahs();renderJuz();khatma()})}else{renderSurahs();renderJuz();khatma()}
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
 store(K.memo,JSON.stringify(setArr(memo)));
 try{khActive().memo=setArr(memo);khSave();khSync()}catch(e){}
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
 ntLoad();meta().then(function(){hizb();route();khChips();rlBox();khatma();ntTabs()});
 setTimeout(swLater,1200);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

/* ── v1050: الشاشة تفضل مضاءة + عرض بكامل الشاشة ── */
(function(){
 var KAW='noor.keepawake', KF='noor.focus';
 var lock=null, wantAwake=(read(KAW,'1')!=='0'), wantFocus=(read(KF,'0')==='1');
 function icon(d){return '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">'+d+'</svg>'}
 var SUN=icon('<circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="1.7"/><g stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2.6v2.3M12 19.1v2.3M2.6 12h2.3M19.1 12h2.3M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M18.5 5.5l-1.6 1.6M7.1 16.9l-1.6 1.6"/></g>');
 var FS=icon('<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 9.2V4h5.2M20 9.2V4h-5.2M4 14.8V20h5.2M20 14.8V20h-5.2"/></g>');
 function sync(){
  var a=$('btnAwake'), f=$('btnFocus');
  if(a){a.classList.toggle('on',wantAwake);a.setAttribute('aria-pressed',wantAwake?'true':'false');a.title=wantAwake?'الشاشة مضاءة':'الشاشة تفضل مضاءة (متوقفة)'}
  if(f){f.classList.toggle('on',wantFocus);f.setAttribute('aria-pressed',wantFocus?'true':'false')}
 }
 function ui(){
  var bar=document.querySelector('.tbtns');
  if(!bar||$('btnAwake'))return;
  var a=document.createElement('button');
  a.id='btnAwake';a.type='button';a.className='pill icon';
  a.setAttribute('aria-label','الشاشة تفضل مضاءة');a.innerHTML=SUN;
  var f=document.createElement('button');
  f.id='btnFocus';f.type='button';f.className='pill icon';
  f.setAttribute('aria-label','عرض بكامل الشاشة');f.innerHTML=FS;
  bar.appendChild(a);bar.appendChild(f);
  a.addEventListener('click',function(){wantAwake=!wantAwake;store(KAW,wantAwake?'1':'0');applyAwake();sync()});
  f.addEventListener('click',function(){setFocus(!wantFocus)});
  var ex=document.createElement('button');
  ex.id='noorExitFocus';ex.type='button';ex.setAttribute('aria-label','خروج من العرض الكامل');
  ex.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></g></svg>';
  ex.addEventListener('click',function(){setFocus(false)});
  document.body.appendChild(ex);
  sync();
 }
 function applyAwake(){
  try{
   if(!('wakeLock' in navigator))return;
   if(wantAwake&&!lock&&document.visibilityState==='visible'){
    navigator.wakeLock.request('screen').then(function(l){
     lock=l;
     var a=$('btnAwake');if(a)a.setAttribute('data-lock','1');
     l.addEventListener('release',function(){lock=null;if(a)a.removeAttribute('data-lock')});
    }).catch(function(){});
   }else if(!wantAwake&&lock){
    try{lock.release()}catch(e){} lock=null;
    var b=$('btnAwake');if(b)b.removeAttribute('data-lock');
   }
  }catch(e){}
 }
 function setFocus(on){
  wantFocus=!!on;
  document.documentElement.classList.toggle('noor-focus',wantFocus);
  store(KF,wantFocus?'1':'0');
  try{
   if(wantFocus){ if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){}); }
   else if(document.fullscreenElement&&document.exitFullscreen){ document.exitFullscreen().catch(function(){}); }
  }catch(e){}
  sync();
  setTimeout(function(){try{paint(st.page)}catch(e){}},140);
 }
 document.addEventListener('fullscreenchange',function(){
  if(!document.fullscreenElement&&wantFocus&&!document.documentElement.classList.contains('noor-focus'))setFocus(false);
 });
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&wantFocus)setFocus(false)});
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')applyAwake()});
 window.addEventListener('noor:reader',function(){applyAwake()});
 function start(){ui();applyAwake();if(wantFocus)setFocus(true)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 var t=0,iv=setInterval(function(){ui();if(++t>20||$('btnAwake'))clearInterval(iv)},300);
})();

})();
