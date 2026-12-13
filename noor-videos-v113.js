/* v113 verified videos: lazy facade (thumbnail + play), injected under matching prophet/history cards. Iframe loads only on click (privacy-enhanced youtube-nocookie). */
(function(){
'use strict';
var V=window.NOOR_VIDEOS||{};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function facade(v,label){
 return '<div class="nv-wrap"><button type="button" class="nv-face" data-nv="'+esc(v.id)+'" aria-label="تشغيل الفيديو"><img src="/HOKSH/assets/thumbs/'+esc(v.id)+'.jpg" onerror="this.onerror=null;this.src=&quot;/HOKSH/assets/thumbs/_fallback.svg&quot;" alt="" loading="lazy" decoding="async"><span class="nv-play" aria-hidden="true">▶</span></button><div class="nv-meta">'+esc(label)+' — '+esc(v.c)+' <small>(يوتيوب)</small></div></div>';
}
function inject(gridId,map,noneNote){
 var grid=document.getElementById(gridId);if(!grid||!map)return 0;
 var n=0;
 grid.querySelectorAll('article, .content-card').forEach(function(card){
  var h=card.querySelector('h3, b, .name-tile b');if(!h)return;
  var key=h.textContent.trim();
  var v=map[key];
  if(!v){
   /* strict fallback only: full key is a prefix of the card title (e.g. card adds a suffix) */
   Object.keys(map).forEach(function(k){if(!v&&key.length>k.length&&key.indexOf(k)===0)v=map[k]});
  }
  if(card.querySelector('.nv-wrap'))return;
  var div=document.createElement('div');
  if(v){div.innerHTML=facade(v,v.t)}else if(noneNote){div.innerHTML='<div class="nv-wrap nv-none">لا يوجد فيديو موثّق لهذا الموضوع بعد — نراجع المصادر باستمرار.</div>'}
  else return;
  card.appendChild(div.firstChild);n++;
 });
 return n;
}
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-nv]');if(!b)return;
 var id=b.dataset.nv;
 var w=b.closest('.nv-wrap');if(!w)return;
 var f=document.createElement('div');f.className='nv-frame';
 f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+esc(id)+'?autoplay=1&rel=0" title="فيديو" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
 w.replaceChild(f,b);
});
function boot(){
 inject('prophetsGrid',V.prophets||{},true);
 inject('historyTimeline',V.history||{},false);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,600)});else setTimeout(boot,600);
})();
