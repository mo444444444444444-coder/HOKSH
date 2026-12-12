/* noor-instant-search-v968.js — بحث حيّ فوري في خانات البحث (بدون ما تسيب الصفحة) */
(function(){
  'use strict';
  var doc=document, IDX=null, loading=false, waiters=[], box=null, curInput=null, sel=-1, results=[], lastQ='';
  var ROOT=(function(){
    var ss=doc.getElementsByTagName('script');
    for(var i=0;i<ss.length;i++){ var s=ss[i].src||''; if(/noor-instant-search-v968\.js/.test(s)) return s.replace(/noor-instant-search-v968\.js(\?.*)?$/,''); }
    return './';
  })();
  function norm(s){
    return (s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'')
      .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
      .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
      .replace(/[\u0624\u0626]/g,'\u0621')
      .replace(/[\u0640]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
  }
  function load(cb){
    if(IDX){ cb(); return; }
    waiters.push(cb);
    if(loading) return;
    loading=true;
    fetch(ROOT+'search-mini-v968.json',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(d){
      IDX=d.map(function(x){ return {t:x.t,u:ROOT+x.u,d:x.d||'',n:norm(x.t),m:norm(x.d||'')}; });
      var w=waiters.slice(); waiters=[]; for(var i=0;i<w.length;i++) w[i]();
    }).catch(function(){ loading=false; var w=waiters.slice(); waiters=[]; for(var i=0;i<w.length;i++) w[i](); });
  }
  function build(){
    if(box) return;
    box=doc.createElement('div');
    box.className='nis-drop'; box.hidden=true;
    box.setAttribute('role','listbox'); box.setAttribute('aria-label','نتائج البحث');
    box.innerHTML='<div class="nis-head"><span class="nis-count"></span><span class="nis-hint">Enter للنتائج الكاملة</span></div><div class="nis-list"></div>';
    doc.body.appendChild(box);
    box.addEventListener('mousedown',function(e){ if(e.target.closest('.nis-item')) e.preventDefault(); });
    box.addEventListener('click',function(e){
      var a=e.target.closest('.nis-item');
      if(a&&a.getAttribute('href')){ location.href=a.getAttribute('href'); }
    });
  }
  function place(){
    if(!box||!curInput) return;
    var r=curInput.getBoundingClientRect();
    box.style.setProperty('--nis-w',Math.max(240,Math.min(680,r.width))+'px');
    box.style.setProperty('--nis-x',Math.round(r.left)+'px');
    box.style.setProperty('--nis-y',Math.round(r.bottom+6)+'px');
  }
  function fullSearch(q){
    var nav=doc.querySelector('[data-go="search"]');
    if(nav) nav.click();
    var g=doc.getElementById('globalSearch');
    if(g){ g.value=q; g.dispatchEvent(new Event('input',{bubbles:true})); g.focus(); }
  }
  function search(q){
    var nq=norm(q), toks=nq?nq.split(' '):[];
    if(!toks.length) return [];
    var out=[];
    for(var i=0;i<IDX.length;i++){
      var it=IDX[i], score=0, ok=true;
      for(var k=0;k<toks.length;k++){
        var tk=toks[k], p=it.n.indexOf(tk);
        if(p===0) score+=60;
        else if(p>0) score+=(it.n.charAt(p-1)===' '?40:22);
        else if(it.m.indexOf(tk)>-1) score+=8;
        else { ok=false; break; }
      }
      if(!ok) continue;
      score-=Math.min(12,Math.floor(it.n.length/12));
      out.push({it:it,s:score});
    }
    out.sort(function(a,b){ return b.s-a.s || a.it.n.length-b.it.n.length; });
    return out.slice(0,8).map(function(x){ return x.it; });
  }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}) }
  function render(q){
    build(); place();
    if(!IDX){ box.hidden=false; box.querySelector('.nis-count').textContent='جارٍ تحميل الفهرس…'; box.querySelector('.nis-list').innerHTML=''; return; }
    results=search(q); sel=-1;
    var list=box.querySelector('.nis-list');
    box.querySelector('.nis-count').textContent = results.length? (results.length+' نتيجة') : 'مفيش نتائج';
    if(!results.length){ list.innerHTML=''; box.hidden=false; return; }
    var h='';
    for(var i=0;i<results.length;i++){
      h+='<a class="nis-item" role="option" href="'+results[i].u+'"><span class="nis-t">'+esc(results[i].t)+'</span>'+(results[i].d?'<span class="nis-d">'+esc(results[i].d)+'</span>':'')+'</a>';
    }
    list.innerHTML=h; box.hidden=false;
  }
  function close(){ if(box) box.hidden=true; sel=-1; }
  function hi(n){
    var items=box?box.querySelectorAll('.nis-item'):[];
    if(!items.length) return;
    sel=(sel+n+items.length)%items.length;
    for(var i=0;i<items.length;i++) items[i].classList.toggle('nis-on',i===sel);
    if(sel>-1) items[sel].scrollIntoView({block:'nearest'});
  }
  function attach(inp){
    if(!inp||inp.getAttribute('data-nis')==='1') return;
    inp.setAttribute('data-nis','1');
    inp.setAttribute('autocomplete','off');
    inp.setAttribute('aria-autocomplete','list');
    inp.addEventListener('focus',function(){ curInput=inp; load(function(){ if(inp.value.trim()) render(inp.value) }); });
    inp.addEventListener('input',function(){
      curInput=inp;
      var q=inp.value;
      if(!q.trim()){ close(); return; }
      if(!IDX){ load(function(){ if(curInput===inp) render(inp.value) }); if(q.trim().length>=1){ build(); place(); box.hidden=false; box.querySelector('.nis-count').textContent='جارٍ التحميل…'; } return; }
      render(q);
    });
    inp.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'){ e.preventDefault(); hi(1); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); hi(-1); }
      else if(e.key==='Escape'){ close(); }
      else if(e.key==='Enter'){
        var items=box?box.querySelectorAll('.nis-item'):[];
        if(sel>-1&&items[sel]){ e.preventDefault(); e.stopPropagation(); location.href=items[sel].getAttribute('href'); return; }
        if(inp.value.trim()){ e.preventDefault(); e.stopPropagation(); close(); fullSearch(inp.value.trim()); }
      }
    },true);
    inp.addEventListener('blur',function(){ setTimeout(close,160); });
  }
  function scan(){
    attach(doc.getElementById('homeSearchInput'));
    attach(doc.getElementById('homeSearchInput2'));
    attach(doc.getElementById('globalSearch'));
    var all=doc.querySelectorAll('.v2h-search input[type="search"], .noor-home-search input[type="search"], input[type="search"][placeholder*="ابحث"]');
    for(var i=0;i<all.length;i++) attach(all[i]);
  }
  if(doc.readyState==='loading') doc.addEventListener('DOMContentLoaded',scan); else scan();
  setTimeout(scan,900); setTimeout(scan,2500);
  /* تحميل الفهرس وقت الفراغ عشان أول حرف يبقى فوري */
  function prefetch(){ load(function(){}); }
  try{ if('requestIdleCallback' in window) requestIdleCallback(prefetch,{timeout:2500}); else setTimeout(prefetch,2000); }catch(e){ setTimeout(prefetch,2000); }
  doc.addEventListener('touchstart',prefetch,{once:true,passive:true});
  doc.addEventListener('pointerdown',prefetch,{once:true,passive:true});
  window.addEventListener('scroll',function(){ if(box&&!box.hidden) place(); },{passive:true});
  window.addEventListener('resize',function(){ if(box&&!box.hidden) place(); });
})();
