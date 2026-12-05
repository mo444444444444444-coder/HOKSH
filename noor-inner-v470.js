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
