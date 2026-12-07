/* v710: صفحة المصحف بالنص العثماني الحقيقي (حقل t) بخط واحد — بدل أكواد الجليف QCF */
(function(){
'use strict';
window.NOOR_NO_QCF=1;
var cache={};
function pad(n){return ('00'+n).slice(-3)}
function meta(){try{return window.NOOR_READER&&window.NOOR_READER.meta?window.NOOR_READER.meta():[]}catch(e){return []}}
function pagesData(){try{return window.NOOR_READER&&window.NOOR_READER.pages?window.NOOR_READER.pages():null}catch(e){return null}}
function arNum(n){return String(n).replace(/[0-9]/g,function(c){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+c]})}
function frame(){return document.getElementById('pageBody')}

var BASMALA='';
function basmala(pd){
 if(BASMALA)return BASMALA;
 try{var a=pd&&pd['1']&&pd['1'][0];if(a&&a.t)BASMALA=a.t.replace(/\uFEFF/g,'').trim();}catch(e){}
 return BASMALA;
}

/* ---------- نص عثماني حقيقي ---------- */
function paintText(p,pd){
 var f=frame();if(!f)return;
 var M=meta(),ayas=pd[p]||[];
 if(!ayas.length)return false;
 var mp=document.createElement('div');mp.className='mpage mpage-txt';
 var box=document.createElement('div');box.className='mtext';
 var bs=basmala(pd);
 ayas.forEach(function(a){
  var k=String(a.k).split(':'),sn=+k[0],an=+k[1];
  if(an===1){
   var m=M[sn-1]||{};
   var h=document.createElement('div');h.className='mline-head';
   var s=document.createElement('span');s.textContent=(m.name||('سورة '+sn));
   h.appendChild(s);box.appendChild(h);
   if(sn!==1&&sn!==9&&bs){
    var b=document.createElement('div');b.className='mline-basmala';b.textContent=bs;box.appendChild(b);
   }
  }
  var sp=document.createElement('span');
  sp.className='aya';sp.dataset.k=a.k;sp.dataset.g=a.g;
  sp.textContent=String(a.t||'').replace(/\uFEFF/g,'');
  box.appendChild(sp);
  var n=document.createElement('span');n.className='aynum';n.textContent=arNum(an);
  box.appendChild(n);
  box.appendChild(document.createTextNode(' '));
 });
 mp.appendChild(box);
 f.innerHTML='';f.className='qpage mp-body';f.dataset.mushaf='1';f.appendChild(mp);
 fitText(mp,box);
 return true;
}

function fitText(mp,box){
 var w=mp.clientWidth||320,avail=(mp.clientHeight||0)-70;
 if(avail<80||!w){setTimeout(function(){fitText(mp,box)},60);return}
 var base=Math.max(14,Math.min(30,w/16.4));
 var fs=Math.min(base*1.14,30),guard=0;
 mp.style.setProperty('--mfs',fs.toFixed(2)+'px');
 while(box.scrollHeight>avail&&fs>base*0.8&&guard++<80){fs-=0.4;mp.style.setProperty('--mfs',fs.toFixed(2)+'px')}
 mp.dataset.fitted='1';
}

/* ---------- المسار القديم (أكواد الجليف) — احتياطي فقط ---------- */
function render(p){
 var f=frame();if(!f)return;
 var pd=pagesData();
 if(pd&&pd[p]&&pd[p].length){paintText(p,pd);return}
 if(cache[p]){paintGlyph(cache[p]);return}
 if(!f.dataset.mushaf){f.dataset.mushaf='1'}
 if(!f.querySelector('.mpage'))f.innerHTML='<div class="mpage-loading">جارٍ فتح الصفحة…</div>';
 fetch('../data/mushaf/'+pad(p)+'.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
  cache[p]=d;
  if(window.NOOR_READER&&window.NOOR_READER.page&&window.NOOR_READER.page()!==p)return;
  paintGlyph(d);
 }).catch(function(){
  f.dataset.mushaf='';
  if(window.NOOR_READER&&window.NOOR_READER.go)window.NOOR_READER.go(p);
 });
}

function paintGlyph(d){
 var f=frame();if(!f)return;
 var M=meta();
 var mp=document.createElement('div');mp.className='mpage';
 var frag=document.createDocumentFragment();
 d.lines.forEach(function(line){
  var row=document.createElement('div');row.className='mline';
  if(!line||!line.length){row.className+=' mline-empty';frag.appendChild(row);return}
  var head=line[0];
  if(head.type==='head'){
   row.className+=' mline-head';
   var m=M[head.surah-1]||{};
   var s=document.createElement('span');s.textContent=(m.name||('سورة '+head.surah));
   row.appendChild(s);frag.appendChild(row);return;
  }
  if(head.type==='basmala'){
   row.className+=' mline-basmala';row.textContent='!';frag.appendChild(row);return;
  }
  var inner=document.createElement('div');inner.className='mline-in';
  line.forEach(function(w){
   var sp=document.createElement('span');sp.className='mw';sp.textContent=w.t;sp.dataset.k=w.k;
   inner.appendChild(sp);
  });
  row.appendChild(inner);frag.appendChild(row);
 });
 mp.appendChild(frag);
 f.innerHTML='';f.className='qpage mp-body';f.appendChild(mp);
 fit(mp);
}

function fit(mp){
 var w=mp.clientWidth||320;
 mp.style.setProperty('--mfs','20px');
 var max=0;
 mp.querySelectorAll('.mline-in').forEach(function(el){if(el.scrollWidth>max)max=el.scrollWidth});
 var heads=mp.querySelectorAll('.mline-head span');
 heads.forEach(function(el){if(el.scrollWidth>max)max=el.scrollWidth});
 if(max>10){
  var fs=20*(w/max)*0.985;
  fs=Math.max(11,Math.min(44,fs));
  mp.style.setProperty('--mfs',fs.toFixed(2)+'px');
 }
}

window.NOOR_MUSHAF_RENDER=render;
window.NOOR_MUSHAF_FIT=function(){var mp=document.querySelector('.mpage');if(!mp)return;var box=mp.querySelector('.mtext');if(box)fitText(mp,box);else fit(mp)};
window.NOOR_MUSHAF_SETLINES=function(n){window.NOOR_MUSHAF_LINES=+n||15;cache={};try{if(window.NOOR_READER&&window.NOOR_READER.page)render(window.NOOR_READER.page())}catch(e){}};

/* ---------- قفل التنقل: صفحة واحدة لكل لمسة ---------- */
var navAt=0;
window.NOOR_SWIPE_OK=function(){return (Date.now()-navAt)>350};
window.NOOR_SWIPE_DONE=function(){navAt=Date.now()};
window.NOOR_NAV_HIT=function(){navAt=Date.now()};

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
 var box=mp.querySelector('.mtext');
 if(box)fitText(mp,box);else fit(mp);
});
})();
