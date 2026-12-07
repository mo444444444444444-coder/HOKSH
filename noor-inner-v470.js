(function(){
  'use strict';
  if (window.__noorInner470) return; window.__noorInner470 = 1;
  function isHome(){
    var home = document.getElementById('home');
    if (!home) return true;
    return home.classList.contains('active') || home.classList.contains('page-active');
  }
  function sync(){
    document.body.classList.toggle('noor-is-home', isHome());
    forcePad();
    fixAccountBtn();
    topNav();
    paginateLibrary();
    pwaNotices();
  }

  function fixAccountBtn(){
    var b=document.querySelector('header .account-top-btn');
    if(!b) return;
    if(!b.getAttribute('aria-label')) b.setAttribute('aria-label','حسابي / تسجيل الدخول');
    if(!b.getAttribute('title')) b.setAttribute('title','حسابي / تسجيل الدخول');
  }



  function pwaNotices(){
    var net=document.getElementById('noorNetBanner');
    function paintNet(){
      if(navigator.onLine){ var b=document.getElementById('noorNetBanner'); if(b) b.parentNode.removeChild(b); return; }
      if(document.getElementById('noorNetBanner')) return;
      var d=document.createElement('div');
      d.id='noorNetBanner'; d.className='noor-net-banner';
      d.textContent='لا يوجد اتصال بالإنترنت — الصفحات المحفوظة تعمل';
      document.body.appendChild(d);
    }
    window.addEventListener('online',paintNet);
    window.addEventListener('offline',paintNet);
    paintNet();
    if(!('serviceWorker' in navigator)) return;
    var hadController=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange',function(){
      if(!hadController) return;
      if(document.getElementById('noorUpdateBanner')) return;
      var d=document.createElement('div');
      d.id='noorUpdateBanner'; d.className='noor-update-banner';
      var t=document.createElement('span'); t.textContent='فيه تحديث جديد للموقع';
      var b=document.createElement('button'); b.type='button'; b.textContent='تحديث';
      b.addEventListener('click',function(){ location.reload(); });
      var x=document.createElement('button'); x.type='button'; x.className='noor-update-x'; x.textContent='×';
      x.setAttribute('aria-label','إغلاق');
      x.addEventListener('click',function(){ if(d.parentNode) d.parentNode.removeChild(d); });
      d.appendChild(t); d.appendChild(b); d.appendChild(x);
      document.body.appendChild(d);
    });
  }
  function applyPaging(grid){
    var old=document.querySelector('.noor-load-more');
    if(old && old.parentNode) old.parentNode.removeChild(old);
    var kids=Array.prototype.filter.call(grid.children,function(c){
      return c.nodeType===1 && !(c.className||'').toString().match(/empty-state/);
    });
    if(kids.length<=20){
      kids.forEach(function(k){ k.style.display=''; });
      return;
    }
    var shown=20;
    var btn=document.createElement('button');
    btn.type='button'; btn.className='noor-load-more';
    function paint(){
      kids.forEach(function(k,i){ k.style.display = i<shown ? '' : 'none'; });
      if(shown>=kids.length){ if(btn.parentNode) btn.parentNode.removeChild(btn); return; }
      btn.textContent='عرض المزيد من الكتب ('+shown+' من '+kids.length+')';
    }
    btn.addEventListener('click',function(){ shown=Math.min(shown+20,kids.length); paint(); });
    paint();
    if(grid.parentNode) grid.parentNode.insertBefore(btn, grid.nextSibling);
  }
  function paginateLibrary(){
    var grid=document.querySelector('#library .content-grid');
    if(!grid) return;
    if(!grid.getAttribute('data-noor-paged')){
      grid.setAttribute('data-noor-paged','1');
      try{
        var mo=new MutationObserver(function(){ applyPaging(grid); });
        mo.observe(grid,{childList:true});
      }catch(e){}
    }
    applyPaging(grid);
  }
  function topNav(){
    if(document.getElementById('noorTopNav')) return;
    if(!window.matchMedia('(max-width:820px)').matches) return;
    var dn=document.querySelector('.desktop-nav'); if(!dn) return;
    var want=[['القرآن','القرآن'],['المكتبة','المكتبة'],['شورتس','شورتس'],['مواقيت الأذان','الأذان'],['المساعد الذكي','المساعد']];
    var strip=document.createElement('nav');
    strip.id='noorTopNav'; strip.className='noor-top-nav'; strip.setAttribute('aria-label','تنقل سريع');
    var all=Array.prototype.slice.call(dn.querySelectorAll('a,button'));
    want.forEach(function(pair){
      var src=null;
      for(var i=0;i<all.length;i++){ if(all[i].textContent.trim()===pair[0]){ src=all[i]; break; } }
      if(!src) return;
      var el=src.cloneNode(false);
      el.className=''; el.textContent=pair[1];
      el.removeAttribute('aria-expanded'); el.removeAttribute('aria-haspopup');
      strip.appendChild(el);
    });
    if(!strip.children.length) return;
    var hdr=document.querySelector('header');
    if(hdr&&hdr.parentNode) hdr.parentNode.insertBefore(strip,hdr.nextSibling);
  }
  function forcePad(){
    if (!window.matchMedia('(max-width:820px)').matches) return;
    document.querySelectorAll('.page').forEach(function(p){
      p.style.setProperty('padding-left','0','important');
      p.style.setProperty('padding-right','0','important');
    });
    var app=document.getElementById('app');
    if (app) { app.style.setProperty('padding-left','12px','important'); app.style.setProperty('padding-right','12px','important'); }
  }
  function headActions(){
    if (!window.matchMedia('(max-width:820px)').matches) return;
    var head = document.querySelector('#ai-assistant .page-head');
    if (!head || head.querySelector('.ai-head-actions')) return;
    var box = document.createElement('div');
    box.className = 'ai-head-actions';
    var btn = document.getElementById('aiNewChat');
    var st = document.getElementById('aiStatus');
    if (st) box.appendChild(st);
    if (btn) box.appendChild(btn);
    head.appendChild(box);
    var sym = head.querySelector('.head-symbol');
    if (sym) sym.style.display = 'none';
  }
  function boot(){
    sync();
  fixAccountBtn(); headActions();
    var pages = document.querySelectorAll('.page');
    if (window.MutationObserver && pages.length) {
      var mo = new MutationObserver(function(){ sync(); headActions(); });
      pages.forEach(function(p){ mo.observe(p, { attributes: true, attributeFilter: ['class'] }); });
    }
    window.addEventListener('hashchange', function(){ setTimeout(function(){ sync(); headActions(); }, 120); });
    document.addEventListener('click', function(e){
      if (e.target.closest && e.target.closest('[data-go], .desktop-nav button, .drawer-group button')) {
        setTimeout(function(){ sync(); headActions(); }, 160);
      }
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* noor-nav-v673: شريط موبايل 4 عناصر + قائمة «المزيد» زجاجية */
/* معاينة v668: شريط الموبايل = القرآن، المكتبة، السيرة + «المزيد» كقائمة زجاجية داكنة */
(function(){
  if(window.__noorNav668) return; window.__noorNav668=1;
  var tries=0;
  function build(){
    var strip=document.getElementById('noorTopNav');
    if(!strip){ if(tries++<80) return setTimeout(build,200); return; }
    if(document.querySelector('.noor-more-panel')) return;
    var dn=document.querySelector('.desktop-nav');
    function src(go){ return dn?dn.querySelector('[data-go="'+go+'"]'):null; }
    function srcLink(txt){ if(!dn) return null; var a=dn.querySelectorAll('a'); for(var i=0;i<a.length;i++){ if(a[i].textContent.trim()===txt) return a[i]; } return null; }
    strip.innerHTML='';
    [['quran','القرآن'],['library','المكتبة'],['seerah','السيرة']].forEach(function(p){
      var b=document.createElement('button'); b.type='button'; b.textContent=p[1];
      b.addEventListener('click',function(){ var t=src(p[0]); if(t) t.click(); });
      strip.appendChild(b);
    });
    var mb=document.createElement('button'); mb.type='button'; mb.className='noor-more-btn'; mb.id='noorMoreBtn668';
    mb.setAttribute('aria-haspopup','true'); mb.setAttribute('aria-expanded','false');
    mb.innerHTML='المزيد <span aria-hidden="true" class="nmb-caret">▾</span>';
    var ov=document.createElement('div'); ov.className='noor-more-ov'; ov.hidden=true;
    var panel=document.createElement('div'); panel.className='noor-more-panel'; panel.setAttribute('role','menu'); panel.dataset.open='0';
    var ICONS={'film':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M7 4.5v15M17 4.5v15M2.5 9.5h4.5M17 9.5h4.5M2.5 14.5h4.5M17 14.5h4.5"/></svg>','bell':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2a5.3 5.3 0 0 0-5.3 5.3v4.2L4.8 16h14.4l-1.9-3.3V8.5A5.3 5.3 0 0 0 12 3.2z"/><path d="M9.8 19.2a2.3 2.3 0 0 0 4.4 0"/></svg>','spark':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3.2l2.1 5 5 2.1-5 2.1-2.1 5-2.1-5-5-2.1 5-2.1z"/><path d="M18.6 14.6l1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1z"/></svg>','leaf':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.4C10 4.7 7.4 3.9 4.4 3.9v13.2c3 0 5.6.8 7.6 2.5 2-1.7 4.6-2.5 7.6-2.5V3.9c-3 0-5.6.8-7.6 2.5z"/><path d="M12 6.4v13.2"/></svg>','landmark':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5h17M4.8 10.5h14.4M12 3.5l7.2 5.4H4.8L12 3.5z"/><path d="M7.5 10.5v7M12 10.5v7M16.5 10.5v7"/></svg>','calendar':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="2.5"/><path d="M8 3.2v4M16 3.2v4M3.5 10.8h17"/></svg>','moon':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 13.3A8.4 8.4 0 1 1 10.7 3.5a6.6 6.6 0 0 0 9.8 9.8z"/></svg>','game':'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.4" y="7.4" width="19.2" height="9.6" rx="4.2" fill="currentColor"/><path d="M7.6 10.1v4M5.6 12.1h4" stroke="#0d2a22" stroke-width="1.8" stroke-linecap="round"/><circle cx="15.9" cy="10.9" r="1.05" fill="#0d2a22"/><circle cx="18.2" cy="13.2" r="1.05" fill="#0d2a22"/></svg>','chat':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.6a8.6 8.6 0 0 1-8.6 8.6H7.2L3 23.2v-5.1A8.6 8.6 0 0 1 11.6 3h.8A8.6 8.6 0 0 1 21 11.6z"/><circle cx="8.8" cy="11.7" r=".95" fill="currentColor" stroke="none"/><circle cx="12.2" cy="11.7" r=".95" fill="currentColor" stroke="none"/><circle cx="15.6" cy="11.7" r=".95" fill="currentColor" stroke="none"/></svg>'};
    var ITEMS=[['link','./shorts/','film','شورتس'],['link','./adhan/','bell','مواقيت الأذان'],['sep'],['go','ai-assistant','spark','المساعد الذكي'],['go','prophets','leaf','الأنبياء'],['go','history','landmark','التاريخ'],['go','occasions','calendar','المناسبات'],['go','ramadan','moon','رمضان'],['go','games','game','الألعاب'],['go','community','chat','اسأل الشيخ']];
    var s1=srcLink('شورتس'), a1=srcLink('مواقيت الأذان');
    ITEMS.forEach(function(it){
      if(it[0]==='sep'){ var d=document.createElement('div'); d.className='nmp-sep'; panel.appendChild(d); return; }
      var node, icon=ICONS[it[2]], label=it[3];
      if(it[0]==='link'){ node=document.createElement('a'); node.href=(label==='شورتس'&&s1?s1.getAttribute('href'):(a1&&label==='مواقيت الأذان'?a1.getAttribute('href'):it[1])); }
      else { node=document.createElement('button'); node.type='button'; }
      node.setAttribute('role','menuitem');
      node.innerHTML='<span class="nmp-ico" aria-hidden="true">'+icon+'</span><span class="nmp-lbl">'+label+'</span>';
      node.addEventListener('click',function(){ hide(); if(it[0]==='go'){ var t=src(it[1]); if(t) t.click(); } });
      panel.appendChild(node);
    });
    document.body.appendChild(ov); document.body.appendChild(panel);
    function place(){ var r=mb.getBoundingClientRect(); var w=panel.offsetWidth||250;
      panel.style.top=(r.bottom+10)+'px';
      panel.style.left=Math.max(10, Math.min(r.left, window.innerWidth-w-10))+'px'; }
    function show(){ place(); ov.hidden=false; mb.setAttribute('aria-expanded','true');
      var done=false; function apply(){ if(done) return; done=true; ov.classList.add('on'); panel.dataset.open='1'; }
      requestAnimationFrame(function(){ requestAnimationFrame(apply); }); setTimeout(apply,40); }
    function hide(){ ov.classList.remove('on'); panel.dataset.open='0'; mb.setAttribute('aria-expanded','false'); setTimeout(function(){ ov.hidden=true; },180); }
    window.__noorNavHide668=hide;
    document.addEventListener('click',function(e){
      var t=e.target && e.target.closest ? e.target.closest('#noorMoreBtn668') : null;
      if(t===mb){ e.preventDefault(); e.stopPropagation(); if(panel.dataset.open==='1') hide(); else show(); return; }
      if(panel.dataset.open==='1' && !panel.contains(e.target)) hide();
    },true);
    window.addEventListener('resize',function(){ if(panel.dataset.open==='1') place(); });
    strip.appendChild(mb);
  }
  function start(){ build(); if(!document.querySelector('.noor-more-panel')){
      var mo=new MutationObserver(function(){ if(document.getElementById('noorTopNav') && !document.querySelector('.noor-more-panel')) build(); });
      mo.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){ try{mo.disconnect();}catch(e){} },20000);
    } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
