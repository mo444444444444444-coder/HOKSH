/* نور الإسلام — بحث فوري في كل المواضيع (v418) */
(function(){
'use strict';
var doc=document, idx=null, loading=false, waiters=[], el=null, input=null, list=null, sel=-1, results=[], lastFocus=null;
function scriptRoot(){
  var ss=[].slice.call(doc.scripts), s=null;
  for(var i=0;i<ss.length;i++){ if(/noor-search-v418\.js/.test(ss[i].src)) s=ss[i]; }
  if(!s) return './';
  return s.src.replace(/noor-search-v418\.js(\?.*)?$/,'');
}
var ROOT=scriptRoot();
function norm(s){
  return (s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/[\u0624\u0626]/g,'\u0621').replace(/\s+/g,' ').trim().toLowerCase();
}
function load(cb){
  if(idx) return cb();
  waiters.push(cb);
  if(loading) return; loading=true;
  fetch(ROOT+'search-index-v418.json',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(d){
    idx=d.map(function(x){return {t:x.t,u:ROOT+x.u,d:x.d,i:x.i,n:norm(x.t),m:norm(x.i)}});
    var w=waiters.slice(); waiters=[]; w.forEach(function(f){f()});
  }).catch(function(){ loading=false; var w=waiters.slice(); waiters=[]; w.forEach(function(f){f()}); });
}
function build(){
  if(el) return;
  el=doc.createElement('div'); el.className='nq'; el.hidden=true; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','البحث في نور الإسلام');
  el.innerHTML='<div class="nq-panel"><div class="nq-bar"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg></span>'+
    '<input id="nqInput" type="text" autocomplete="off" spellcheck="false" placeholder="ابحث في مواضيع الموسوعة…" aria-label="كلمة البحث">'+
    '<button class="nq-x" type="button" aria-label="إغلاق">\u2715</button></div>'+
    '<div class="nq-hint">ابحث في 1325 موضوعًا: العقيدة، الفقه، السيرة، الحديث، التفسير، الأذكار، التاريخ.</div>'+
    '<ul class="nq-list" id="nqList" role="listbox"></ul>'+
    '<div class="nq-foot"><span><kbd>\u2191</kbd> <kbd>\u2193</kbd> للتنقل \u2022 <kbd>Enter</kbd> للفتح \u2022 <kbd>Esc</kbd> للإغلاق</span><span>Ctrl + K</span></div></div>';
  doc.body.appendChild(el);
  input=el.querySelector('#nqInput'); list=el.querySelector('#nqList');
  input.addEventListener('input',function(){render(input.value)});
  el.querySelector('.nq-x').addEventListener('click',close);
  list.addEventListener('click',function(e){ var a=e.target.closest('a'); if(a) close(); });
  el.addEventListener('mousedown',function(e){ if(e.target===el) close(); });
}
function open(){
  build(); lastFocus=doc.activeElement; el.hidden=false; doc.documentElement.style.overflow='hidden';
  input.value=''; render('');
  setTimeout(function(){input.focus()},20);
  load(function(){ if(el && !el.hidden) render(input.value); });
}
function close(){
  if(!el) return; el.hidden=true; doc.documentElement.style.overflow='';
  if(lastFocus&&lastFocus.focus) try{lastFocus.focus()}catch(e){}
}
function render(q){
  if(!list) return;
  var nq=norm(q), toks=nq?nq.split(' '):[];
  sel=-1;
  if(!idx){ list.innerHTML='<li class="nq-empty">جارٍ تحميل الفهرس…</li>'; return; }
  if(!toks.length){
    results=idx.slice(0,10).map(function(x){return {x:x,score:0}});
  } else {
    var out=[];
    for(var i=0;i<idx.length;i++){
      var it=idx[i], score=0, ok=true;
      for(var j=0;j<toks.length;j++){
        var t=toks[j];
        if(it.n.indexOf(t)===0) score+=6;
        else if(it.n.indexOf(t)>0) score+=4;
        else if(it.m.indexOf(t)>=0) score+=2;
        else { ok=false; break; }
      }
      if(ok) out.push({x:it,score:score});
    }
    out.sort(function(a,b){ return b.score-a.score || a.x.t.length-b.x.t.length });
    results=out.slice(0,14);
  }
  if(!results.length){ list.innerHTML='<li class="nq-empty">لا نتائج مطابقة. جرّب كلمة أخرى أو صيغة أقصر.</li>'; return; }
  var h='';
  for(var k=0;k<results.length;k++){
    var x=results[k].x;
    h+='<li role="option"><a href="'+x.u+'"><span class="t">'+esc(x.t)+'</span>'+(x.d?'<span class="d">'+esc(x.d)+'</span>':'')+'<span class="s">'+esc(x.i)+'</span></a></li>';
  }
  list.innerHTML=h;
}
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function move(d){
  var as=list?list.querySelectorAll('a'):[]; if(!as.length) return;
  sel=(sel+d+as.length)%as.length;
  for(var i=0;i<as.length;i++){ as[i].classList.toggle('sel', i===sel); }
  as[sel].scrollIntoView({block:'nearest'});
}
function go(){
  var as=list?list.querySelectorAll('a'):[]; if(!as.length) return;
  if(sel<0) sel=0;
  as[sel].click(); close();
}
window.noorSearchOpen=open; window.noorSearchClose=close;
doc.addEventListener('keydown',function(e){
  var k=e.key||'';
  if((e.ctrlKey||e.metaKey)&&(k==='k'||k==='K')){ e.preventDefault(); if(el&&!el.hidden) close(); else open(); return; }
  var tag=((doc.activeElement&&doc.activeElement.tagName)||'').toUpperCase();
  if(k==='/'&&tag!=='INPUT'&&tag!=='TEXTAREA'&&tag!=='SELECT'&&!(el&&!el.hidden)){ e.preventDefault(); open(); return; }
  if(!el||el.hidden) return;
  if(k==='Escape'){ e.preventDefault(); close(); }
  else if(k==='ArrowDown'){ e.preventDefault(); move(1); }
  else if(k==='ArrowUp'){ e.preventDefault(); move(-1); }
  else if(k==='Enter'){ e.preventDefault(); go(); }
},true);
doc.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('[data-noor-search],#globalSearchBtn'):null;
  if(t){ e.preventDefault(); e.stopPropagation(); open(); }
},true);
})();
