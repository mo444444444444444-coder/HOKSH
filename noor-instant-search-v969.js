/* noor-instant-search-v969.js — بحث حيّ فوري: مواضيع فورًا + آيات القرآن في الخلفية على دفعات */
(function(){
  'use strict';
  var doc=document, IDX=null, loading=false, waiters=[], box=null, curInput=null, sel=-1, results=[], Q=[], qNext=1, qLoading=false, qStopped=false;
  var SURA=['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
  var ROOT=(function(){
    var ss=doc.getElementsByTagName('script');
    for(var i=0;i<ss.length;i++){ var s=ss[i].src||''; if(/noor-instant-search-v969\.js/.test(s)) return s.replace(/noor-instant-search-v969\.js(\?.*)?$/,''); }
    return './';
  })();
  function norm(s){
    return (s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'')
      .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
      .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
      .replace(/[\u0624\u0626]/g,'\u0621')
      .replace(/\s+/g,' ').trim().toLowerCase();
  }
  /* تطبيع خاص بالنص القرآني: الألف الخنجرية والواو الممدودة تتحول لألف عشان «الصلاة» تلاقي «ٱلصلوة» */
  function normQ(s){
    return norm((s||'').replace(/\u0648\u0670/g,'\u0627').replace(/\u0670/g,'\u0627').replace(/\u06E1/g,''));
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
  function netOk(){
    try{ var c=navigator.connection||{}; if(c.saveData) return false; var et=c.effectiveType||''; if(et==='slow-2g'||et==='2g') return false; }catch(e){}
    return true;
  }
  function loadQuran(){
    if(qLoading||qStopped||qNext>6) return;
    if(!netOk()){ qStopped=true; return; }
    qLoading=true;
    var n=qNext;
    fetch(ROOT+'quran/data/qidx/q'+n+'.json',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(d){
      qNext=n+1; qLoading=false;
      for(var i=0;i<d.length;i++) Q.push({s:d[i][0],a:d[i][1],t:d[i][2],n:normQ(d[i][2])});
      if(curInput&&curInput.value.trim()) render(curInput.value);
      loadQuran();
    }).catch(function(){ qLoading=false; qStopped=true; });
  }
  function build(){
    if(box) return;
    box=doc.createElement('div');
    box.className='nis-drop'; box.hidden=true;
    box.setAttribute('role','listbox'); box.setAttribute('aria-label','نتائج البحث');
    box.innerHTML='<div class="nis-head"><span class="nis-count"></span><span class="nis-hint">أول ٣٠ موضوعًا — كمّل الكتابة للتدقيق</span></div><div class="nis-list"></div>';
    doc.body.appendChild(box);
    box.addEventListener('mousedown',function(e){ if(e.target.closest('.nis-item')) e.preventDefault(); });
    box.addEventListener('click',function(e){
      var a=e.target.closest('.nis-item');
      if(a&&a.getAttribute('href')) location.href=a.getAttribute('href');
    });
  }
  function vp(){
    var v=window.visualViewport;
    if(v&&v.height) return {top:v.offsetTop||0,h:v.height};
    return {top:0,h:window.innerHeight||800};
  }
  function place(){
    if(!box||!curInput) return;
    box.hidden=false;
    var r=curInput.getBoundingClientRect(), v=vp(), vBottom=v.top+v.h, vw=window.innerWidth||360;
    var w=Math.round(Math.max(240,Math.min(680,r.width)));
    var x=Math.round(r.left); if(x+w>vw-6) x=vw-6-w; if(x<6) x=6;
    box.style.setProperty('--nis-w',w+'px');
    box.style.setProperty('--nis-x',x+'px');
    var gap=6, below=vBottom-(r.bottom+gap), head=41;
    /* البانل يفتح تحت الخانة دايمًا وميطلعش فوق الهيدر، وبحد أقصى ٤٠٪ من الشاشة مع سكرول جوّه */
    var avail=Math.max(120,Math.min(below,Math.round(v.h*0.4)));
    var rows=Math.min(5,Math.max(2,Math.floor((avail-head-2)/56)));
    box.style.setProperty('--nis-rows',String(rows));
    box.style.setProperty('--nis-maxh',Math.round(avail)+'px');
    box.style.setProperty('--nis-y',Math.round(r.bottom+gap)+'px');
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
    return out.map(function(x){ return x.it; });
  }
  function searchQ(q){
    var nq=normQ(q), toks=nq?nq.split(' '):[];
    if(!toks.length||!Q.length) return [];
    var out=[];
    for(var i=0;i<Q.length;i++){
      var it=Q[i], ok=true, sc=0;
      for(var k=0;k<toks.length;k++){ var p=it.n.indexOf(toks[k]); if(p<0){ ok=false; break; } sc+=(p===0?10:4); }
      if(ok) out.push({it:it,s:sc});
    }
    out.sort(function(a,b){ return b.s-a.s; });
    return out.map(function(x){ return x.it; });
  }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}) }
  function cut(s,n){ s=String(s); return s.length>n? s.slice(0,n-1)+'…' : s }
  function render(q){
    build(); place();
    if(!IDX){ box.hidden=false; box.querySelector('.nis-count').textContent='جارٍ تحميل الفهرس…'; box.querySelector('.nis-list').innerHTML=''; return; }
    results=search(q);
    var vs=searchQ(q);
    var list=box.querySelector('.nis-list');
    var total=results.length+vs.length;
    results=results.slice(0,30); vs=vs.slice(0,10);
    box.querySelector('.nis-count').textContent = total? (total+' نتيجة') : 'مفيش نتائج';
    var h='';
    for(var i=0;i<results.length;i++){
      h+='<a class="nis-item" role="option" href="'+results[i].u+'"><span class="nis-t">'+esc(results[i].t)+'</span>'+(results[i].d?'<span class="nis-d">'+esc(results[i].d)+'</span>':'')+'</a>';
    }
    if(vs.length){
      h+='<div class="nis-sep">من القرآن</div>';
      for(var j=0;j<vs.length;j++){
        h+='<a class="nis-item nis-aya" role="option" href="'+ROOT+'quran/mushaf/?a='+vs[j].s+':'+vs[j].a+'"><span class="nis-t">'+esc(cut(vs[j].t,64))+'</span><span class="nis-d">سورة '+(SURA[vs[j].s-1]||'')+' — الآية '+vs[j].a+'</span></a>';
      }
    }
    list.innerHTML=h; box.hidden=false; place();
    if(sel>-1){ sel=-1; }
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
      if(!IDX){ load(function(){ if(curInput===inp) render(inp.value) }); build(); place(); box.hidden=false; box.querySelector('.nis-count').textContent='جارٍ التحميل…'; return; }
      render(q);
      loadQuran();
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
  function prefetch(){ load(function(){}); }
  try{ if('requestIdleCallback' in window) requestIdleCallback(prefetch,{timeout:8000}); else setTimeout(prefetch,8000); }catch(e){ setTimeout(prefetch,8000); }
  doc.addEventListener('touchstart',prefetch,{once:true,passive:true});
  doc.addEventListener('pointerdown',prefetch,{once:true,passive:true});
  window.addEventListener('scroll',function(){ if(box&&!box.hidden) place(); },{passive:true});
  window.addEventListener('resize',function(){ if(box&&!box.hidden) place(); });
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize',function(){ if(box&&!box.hidden) place(); });
    window.visualViewport.addEventListener('scroll',function(){ if(box&&!box.hidden) place(); });
  }
})();
