/* v540: عرض صفحة المصحف كـ15 سطرًا حقيقيًا من بيانات page/line */
(function(){
'use strict';
var cache={};
function pad(n){return ('00'+n).slice(-3)}
function dir(){var n=+(window.NOOR_MUSHAF_LINES||15);return n===15?'../data/mushaf/':'../data/mushaf'+n+'/'}
function meta(){try{return window.NOOR_READER&&window.NOOR_READER.meta?window.NOOR_READER.meta():[]}catch(e){return []}}
function arNum(n){return String(n).replace(/[0-9]/g,function(c){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+c]})}
function frame(){return document.getElementById('pageBody')}

function render(p){
 var f=frame();if(!f)return;
 if(cache[p]){paint(cache[p]);return}
 if(!f.dataset.mushaf){f.dataset.mushaf='1'}
 if(!f.querySelector('.mpage'))f.innerHTML='<div class="mpage-loading">جارٍ فتح الصفحة…</div>';
 fetch(dir()+pad(p)+'.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
  cache[p]=d;
  if(window.NOOR_READER&&window.NOOR_READER.page&&window.NOOR_READER.page()!==p)return;
  paint(d);
 }).catch(function(){
  f.dataset.mushaf='';
  if(window.NOOR_READER&&window.NOOR_READER.go)window.NOOR_READER.go(p);
 });
}

function paint(d){
 var f=frame();if(!f)return;
 var M=meta();
 var mp=document.createElement('div');mp.className='mpage';
 var frag=document.createDocumentFragment();
 var lastVerseOnPage={};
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
   row.className+=' mline-basmala';
   row.textContent='!';frag.appendChild(row);return;
  }
  var inner=document.createElement('div');inner.className='mline-in';
  line.forEach(function(w,i){
   var sp=document.createElement('span');sp.className='mw';sp.textContent=w.t;sp.dataset.k=w.k;
   inner.appendChild(sp);
   var next=line[i+1];
   var endsHere=!next||next.k!==w.k;
   if(endsHere){
    var vk=w.k.split(':');var sn=+vk[0],an=+vk[1];
    var total=(M[sn-1]&&M[sn-1].ayahs)||0;
    var isLastOfSurah=total&&an===total;
    var nextLine=d.lines[d.lines.indexOf(line)+1];
    var nextKey=nextLine&&nextLine[0]&&nextLine[0].k;
    var continuesOnNextPage=!nextLine;
    if(isLastOfSurah||!continuesOnNextPage){
     var b=document.createElement('span');b.className='aynum';b.textContent=arNum(an);inner.appendChild(b);
    }
   }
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
window.NOOR_MUSHAF_FIT=fit;
window.NOOR_MUSHAF_SETLINES=function(n){window.NOOR_MUSHAF_LINES=+n||15;cache={};try{if(window.NOOR_READER&&window.NOOR_READER.page)render(window.NOOR_READER.page())}catch(e){}};

/* أسهم لوحة المفاتيح تُترك للقارئ، والسحب هنا */
var frameEl=document.getElementById('frame');
if(frameEl){
 var x0=null,y0=null,t0=0;
 frameEl.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
 frameEl.addEventListener('touchend',function(e){
  if(x0===null)return;var t=e.changedTouches[0];
  var dx=t.clientX-x0,dy=t.clientY-y0,dt=Date.now()-t0;
  x0=null;if(dt>900||Math.abs(dx)<50||Math.abs(dy)>60)return;
  if(!window.NOOR_READER||!window.NOOR_READER.go)return;
  var p=window.NOOR_READER.page();
  if(dx>0)window.NOOR_READER.go(p-1);else window.NOOR_READER.go(p+1);
 },{passive:true});
}
addEventListener('resize',function(){
 var mp=document.querySelector('.mpage');if(mp)fit(mp);
});
})();
