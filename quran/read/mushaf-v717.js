/* v714: شبكة أسطر ثابتة زي المصحف المدني (grid لكل صفحة) + خط QCF لكل صفحة + بسملة بأميري */
(function(){
'use strict';
var DATA=null, loading=null, PAGES={}, pageReq={}, faces={}, curGrid=15, curPage=1;
function pad(n){return ('00'+n).slice(-3)}
function frame(){return document.getElementById('pageBody')}
function meta(){try{return window.NOOR_READER&&window.NOOR_READER.meta?window.NOOR_READER.meta():[]}catch(e){return []}}
function oldPages(){try{return window.NOOR_READER&&window.NOOR_READER.pages?window.NOOR_READER.pages():null}catch(e){return null}}
function arNum(n){return String(n).replace(/[0-9]/g,function(c){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+c]})}

/* ---------- البيانات ---------- */
function loadData(){
 if(loading)return loading;
 loading=fetch('../data/pages-v2.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(d){DATA=d;return d}).catch(function(){return null});
 return loading;
}
/* صفحة واحدة بس: quran/data/pages/001.json ... 604.json (احتياطي: الملف الكبير) */
function loadPage(p){
 var k=String(p);
 if(PAGES[k])return Promise.resolve(PAGES[k]);
 if(pageReq[k])return pageReq[k];
 pageReq[k]=fetch('../data/pages/'+pad(+k)+'.json',{cache:'force-cache'}).then(function(r){
  if(!r||!r.ok)throw new Error('no page file');
  return r.json();
 }).then(function(d){
  if(!d||!d.rows)throw new Error('bad page');
  PAGES[k]=d;return d;
 }).catch(function(){
  return loadData().then(function(big){
   var pg=big&&big[k];
   if(!pg)return null;
   if(!pg.basmala)pg.basmala=basmalaFrom(big);
   PAGES[k]=pg;return pg;
  });
 });
 return pageReq[k];
}
function basmalaFrom(d){
 try{
  var rows=d['1'].rows;
  for(var i=0;i<rows.length;i++){
   if(rows[i].type!=='text')continue;
   var ws=[];
   for(var j=0;j<rows[i].w.length;j++){
    var tx=String(rows[i].w[j][1]||'').trim();
    if(/^[\u0660-\u0669\u06F0-\u06F9]+$/.test(tx))break;   /* ما نضيفش رقم الآية جوه البسملة */
    ws.push(rows[i].w[j][1]);
    if(rows[i].w[j][2]===1)break;
   }
   return ws.join(' ');
  }
 }catch(e){}
 return '';
}
function basmalaText(page){
 if(page&&page.basmala)return page.basmala;
 return basmalaFrom(DATA||{});
}
function startAyah(p){
 try{
  var pd=oldPages();var a=pd&&pd[p];if(!a||!a.length)return null;
  var k=a[0].k;if(!k)return null;var v=k.split(':');
  return {s:+v[0],a:+v[1]};
 }catch(e){return null}
}

/* ---------- الخطوط ---------- */
function ensureFace(p){
 var n='QCF'+p;if(faces[n])return faces[n];
 var f=null;
 try{f=new FontFace(n,'url("../fonts/QCF_P'+pad(p)+'.woff2")',{display:'block'})}catch(e){f=null}
 if(!f||!document.fonts){faces[n]=Promise.resolve(false);return faces[n]}
 try{document.fonts.add(f)}catch(e){}
 faces[n]=f.load().then(function(ff){try{document.fonts.add(ff)}catch(e){}
  var ok=(ff&&ff.status==='loaded');if(!ok)delete faces[n];return ok;
 }).catch(function(){delete faces[n];return false});
 return faces[n];
}
function prefetch(p){if(p<1||p>604)return;try{ensureFace(p)}catch(e){}try{loadPage(p)}catch(e){}}

/* يضمن إن خط الصفحة اتطبق فعلاً قبل الرسم، ويعيد المحاولة بعد document.fonts.ready */
function readyFace(p,tries){
 return ensureFace(p).then(function(ok){
  if(ok||tries<=0)return ok;
  var w=(document.fonts&&document.fonts.ready)?document.fonts.ready:Promise.resolve();
  return w.then(function(){return readyFace(p,tries-1)});
 });
}

/* ---------- الهيكل ---------- */
function skeleton(){
 var f=frame();if(!f)return;
 var h='<div class="mpage mp-grid mp-skel" style="--grid:'+curGrid+'">';
 for(var i=0;i<curGrid;i++)h+='<div class="mline"><div class="skl"></div></div>';
 f.innerHTML=h+'</div>';
 f.dataset.mushaf='1';
}

/* ---------- الرسم ---------- */
function render(p){
 var f=frame();if(!f)return;
 curPage=p;
 try{skeleton()}catch(e){}   /* v778: هيكل خفيف بدل شاشة فاضية لحد ما خط الصفحة يجهز */
 var t=setTimeout(function(){paint(p,null,false)},6000);
 Promise.all([loadPage(p),readyFace(p,2)]).then(function(r){
  clearTimeout(t);
  paint(p,r[0],!!r[1]);
 }).catch(function(){clearTimeout(t);paint(p,null,false)});
}

function paint(p,d,glyph){
 var f=frame();if(!f)return;
 if(window.NOOR_READER&&window.NOOR_READER.page&&window.NOOR_READER.page()!==p)return;
 var page=d;
 if(!page){
  if(!paint._retry){paint._retry=1;loadPage(p).then(function(pp){paint._retry=0;if(pp)paint(p,pp,glyph)})}
  return;
 }
 var M=meta(),bs=basmalaText(page);
 var st=startAyah(p),cur={s:st?st.s:1,a:st?st.a:1};
 if(!st){
  /* pages.json لسه بيتحمّل: ننتظره ونعيد الرسم مرة واحدة عشان data-s تطلع صح */
  if(!paint._ens){
   paint._ens=1;
   try{
    if(window.NOOR_READER&&window.NOOR_READER.ensurePages){
     window.NOOR_READER.ensurePages().then(function(){
      paint._ens=0;
      try{ if(startAyah(p)) paint(p,page,glyph); }catch(e){}
     },function(){paint._ens=0});
    } else { paint._ens=0; }
   }catch(e){ paint._ens=0; }
  }
 }
 curGrid=page.grid||15;
 var mp=document.createElement('div');
 mp.className='mpage mp-grid'+(glyph?'':' mp-txt');
 mp.style.setProperty('--grid',curGrid);
 mp.style.setProperty('--qfam',glyph?('QCF'+p):"'Amiri Quran',serif");
 page.rows.forEach(function(r){
  var row=document.createElement('div');row.className='mline';
  if(r.type==='empty'){row.className+=' mline-empty';mp.appendChild(row);return}
  if(r.type==='surah'){
   row.className+=' mline-surah';
   var box=document.createElement('div');box.className='msurah';
   var m=M[r.surah-1]||{};
   var nm=document.createElement('span');nm.className='msn';
   nm.textContent=(m.name||'');
   box.appendChild(nm);
   var nb=document.createElement('span');nb.className='msnum';nb.textContent=arNum(r.surah);
   box.appendChild(nb);
   if(r.basmala&&bs){var bb=document.createElement('span');bb.className='mbas';bb.textContent=bs;box.appendChild(bb)}
   row.appendChild(box);mp.appendChild(row);
   cur={s:r.surah,a:1};return;
  }
  if(r.type==='basmala'){
   row.className+=' mline-bas';
   var bi=document.createElement('div');bi.className='mline-in';bi.textContent=bs;
   row.appendChild(bi);mp.appendChild(row);return;
  }
  var inner=document.createElement('div');inner.className='mline-in';
  r.w.forEach(function(w){
   var isNum=/^[\u0660-\u0669\u06F0-\u06F9]+$/.test(String(w[1]||'').trim());
   /* v781: رقم الآية بيتلزق في آخر كلمة في الآية — ما ينزلش عنصر لوحده في السطر */
   if(isNum){
    var prev=inner.lastElementChild;
    if(prev&&prev.classList.contains('mw')){
     if(glyph){prev.innerHTML+=(w[0]||'')}else{prev.textContent+=' '+w[1]}
     if(w[2]===1)cur.a++;
     return;
    }
   }
   var sp=document.createElement('span');sp.className='mw';sp.dataset.a=cur.a;sp.dataset.s=cur.s;
   if(glyph){sp.innerHTML=w[0]}else{sp.textContent=w[1]}
   inner.appendChild(sp);
   if(w[2]===1){
    if(!isNum){var b=document.createElement('span');b.className='aynum';b.textContent=arNum(cur.a);inner.appendChild(b)}
    cur.a++;
   }
  });
  row.appendChild(inner);mp.appendChild(row);
 });
 f.innerHTML='';f.className='qpage mp-body';f.appendChild(mp);
 fitGrid(mp,curGrid);
 /* تمرير قياس تاني بعد ما خط الصفحة يتطبق فعلاً على العناصر */
 var again=function(){try{fitGrid(mp,curGrid)}catch(e){}};
 if(window.requestAnimationFrame)requestAnimationFrame(again);
 setTimeout(again,160);
 prefetch(p+1);prefetch(p-1);
}

function fitGrid(mp,grid){
 try{
  /* ارتفاع الصفحة: نحسبه من الشاشة لأن #pageBody ارتفاعه تلقائي */
  var rc=mp.getBoundingClientRect();
  var reserve=42;
  try{var nv=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rn-nav-h'));if(nv>0)reserve=nv+42}catch(e){}
  var avail=window.innerHeight-rc.top-reserve;
  if(!avail||avail<320)avail=window.innerHeight-150;
  mp.style.setProperty('height',avail+'px','important');
  mp.style.setProperty('min-height',avail+'px','important');
  var wAvail=(mp.clientWidth||0)-4;
  if(!(wAvail>200)){wAvail=window.innerWidth-24;mp.style.setProperty('width',wAvail+'px','important')}
  mp.style.setProperty('max-width','none','important');
  var cs=getComputedStyle(mp);
  var padB=parseFloat(cs.paddingBottom)||0;
  var W=wAvail-4;
  var H=(mp.clientHeight||600)-padB;
  var rowH=H/grid;
  mp.style.setProperty('--rowh',rowH.toFixed(2)+'px');
  /* بحث ثنائي على مقاس الخط: نكبّر لغاية ما أي سطر يبدأ يتعدى عرض المحتوى */
  var lo=7, hi=Math.min(64, rowH*0.92), best=lo;
  for(var k=0;k<8;k++){
   var mid=(lo+hi)/2;
   mp.style.setProperty('--mfs',mid.toFixed(2)+'px');
   var over=false;
   mp.querySelectorAll('.mline-in').forEach(function(el){
    var t=0;for(var ci=0;ci<el.children.length;ci++){t+=(el.children[ci].offsetWidth||0)}
    if(t>W*0.90)over=true;   /* هامش أمان: عرض حبر الجليف أكبر من عرض الصندوق المقاس */
   });
   if(!over){best=mid;lo=mid}else{hi=mid}
  }
  mp.style.setProperty('--mfs',best.toFixed(2)+'px');
  /* v778: تصحيح نهائي بالقياس الفعلي — ما فيش حرف يتقطع من الطرفين */
  for(var it=0;it<5;it++){
   var worst=0;
   mp.querySelectorAll('.mline-in').forEach(function(el){
    var sw=el.scrollWidth||0,cw=el.clientWidth||0;
    if(cw>0&&sw>cw+1)worst=Math.max(worst,sw/cw);
   });
   if(!worst)break;
   best=best/(worst*1.03);
   if(best<7)break;
   mp.style.setProperty('--mfs',best.toFixed(2)+'px');
  }
 }catch(e){}
}

/* ---------- التصدير + السحب ---------- */
window.NOOR_MUSHAF_RENDER=function(p){try{render(p)}catch(e){}};
window.NOOR_MUSHAF_FIT=function(mp){try{fitGrid(mp,curGrid)}catch(e){}};
window.NOOR_MUSHAF_SETLINES=function(){/* الشبكة ثابتة من بيانات الصفحة */};

var navAt=0;
window.NOOR_SWIPE_OK=function(){return Date.now()-navAt>350};
window.NOOR_SWIPE_DONE=function(){navAt=Date.now()};

var frameEl=document.getElementById('frame');
if(frameEl){
 var x0=null,y0=null,t0=0;
 frameEl.addEventListener('touchstart',function(e){if(e.touches.length!==1){x0=null;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
 frameEl.addEventListener('touchend',function(e){
  if(x0===null)return;
  var t=e.changedTouches[0];
  var dx=t.clientX-x0,dy=t.clientY-y0,dt=Date.now()-t0;
  x0=null;
  if(dt>800||Math.abs(dx)<70||Math.abs(dy)>60)return;
  if(!window.NOOR_READER||!window.NOOR_READER.go)return;
  if(window.NOOR_SWIPE_OK&&!window.NOOR_SWIPE_OK())return;
  if(window.NOOR_SWIPE_DONE)window.NOOR_SWIPE_DONE();
  var p=window.NOOR_READER.page();
  if(dx>0)window.NOOR_READER.go(p-1);else window.NOOR_READER.go(p+1);
 },{passive:true});
}
addEventListener('resize',function(){
 var mp=document.querySelector('.mpage');if(!mp)return;
 fitGrid(mp,curGrid);
});
})();
