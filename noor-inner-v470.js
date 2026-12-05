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
    topNav();
  }

  function fixAccountBtn(){
    var b=document.querySelector('header .account-top-btn');
    if(!b) return;
    if(!b.getAttribute('aria-label')) b.setAttribute('aria-label','حسابي / تسجيل الدخول');
    if(!b.getAttribute('title')) b.setAttribute('title','حسابي / تسجيل الدخول');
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
