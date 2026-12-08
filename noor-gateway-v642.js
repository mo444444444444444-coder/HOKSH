/* noor-gateway-v642.js — سبلا�� 1.2 ثانية + شاشة ترحيب اختيارية لا تحجب المحتوى ولا تعتمد على أي ملف خارجي */
(function(){
  var K = 'noor_welcome_seen_v2';

  function root(){ return document.documentElement; }

  function unlock(){
    try {
      root().classList.remove('noor-welcome-lock');
      root().classList.remove('noor-booting');
      root().style.removeProperty('overflow');
      document.body.style.removeProperty('overflow');
      document.body.style.removeProperty('touch-action');
    } catch(e){}
  }

  function sectionIntent(){
    try {
      var h = (location.hash || '').replace('#', '');
      if (h && h !== 'home') return true;
      var p = location.pathname || '/';
      if (!/(\/HOKSH)?\/?(index\.html)?$/.test(p)) return true;
    } catch(e){}
    return false;
  }

  function welcomeEl(){ return document.getElementById('noorWelcome'); }

  function hideWelcome(){
    var w = welcomeEl();
    if (w) {
      try {
        w.style.setProperty('display', 'none', 'important');
        w.setAttribute('hidden', '');
        w.setAttribute('aria-hidden', 'true');
      } catch(e){}
    }
    unlock();
  }

  function closeWelcome(goAccount){
    var w = welcomeEl();
    hideWelcome();
    if (w) {
      try {
        w.style.transition = 'opacity .3s ease';
        w.style.opacity = '0';
      } catch(e){}
      setTimeout(function(){ try { if (w.parentNode) w.parentNode.removeChild(w); } catch(e){} }, 340);
    }
    if (goAccount) {
      try { location.hash = '#community'; } catch(e){}
      setTimeout(function(){
        var b = document.querySelector('.account-top-btn,#accountBtn,[aria-label*="حسابي"],#welcomeLogin');
        if (b) { try { b.click(); } catch(e){} }
      }, 380);
    }
  }

  function showWelcome(){
    var w = welcomeEl();
    if (!w) return;
    try { if (localStorage.getItem(K) === '1') { hideWelcome(); return; } } catch(e){}
    if (sectionIntent()) { hideWelcome(); return; }

    try { localStorage.setItem(K, '1'); } catch(e){}
    unlock();                       // never lock the page
    try {
      w.style.display = '';
      w.removeAttribute('hidden');
      w.style.setProperty('pointer-events', 'none');            // الصفحة تفضل قابلة للسكرول تحت الشاشة
      var card = document.getElementById('welcomeCard');
      if (card) card.style.setProperty('pointer-events', 'auto');
      var acts = w.querySelectorAll('button,a');
      for (var i = 0; i < acts.length; i++) acts[i].style.setProperty('pointer-events', 'auto');
    } catch(e){}

    var start = document.getElementById('welcomeStart');
    if (start) start.addEventListener('click', function(e){ e.preventDefault(); closeWelcome(false); });
    var login = document.getElementById('welcomeLogin');
    if (login) login.addEventListener('click', function(e){ e.preventDefault(); closeWelcome(true); });

    document.addEventListener('click', function(e){
      if (!w.contains(e.target)) closeWelcome(false);
    }, true);
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') closeWelcome(false);
    });
    window.addEventListener('wheel', function(){ closeWelcome(false); }, { passive: true, once: true });
    window.addEventListener('touchmove', function(){ closeWelcome(false); }, { passive: true, once: true });
    setTimeout(function(){ closeWelcome(false); }, 6000);
  }

  function splash(){
    var el = document.getElementById('noorSplash');
    root().classList.remove('noor-booting');
    if (!el) return;
    var gone = false;
    function drop(){ try { if (el.parentNode) el.parentNode.removeChild(el); } catch(e){} }
    function out(){
      if (gone) return; gone = true;
      try { el.classList.add('ns-out'); } catch(e){}
      var removed = false;
      function rm(){ if (removed) return; removed = true; drop(); }
      try { el.addEventListener('transitionend', function(ev){ if (!ev || ev.propertyName === 'opacity') rm(); }, { once: true }); } catch(e){}
      setTimeout(rm, 620);
    }
    setTimeout(out, 2950);
    setTimeout(function(){ if (el.parentNode) { try { if (getComputedStyle(el).visibility !== 'hidden') out(); } catch(e){ out(); } } }, 2600);
    setTimeout(function(){ if (el.parentNode) drop(); }, 3400);
    ['pointerdown','keydown','wheel','touchmove'].forEach(function(ev){
      document.addEventListener(ev, out, { capture: true, once: true, passive: true });
    });
  }

  function boot(){ splash(); hideWelcome(); unlock(); }  /* v644: الترحيب مخفي لحد ما أزراره تتأكد */

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function(){ unlock(); });
  setTimeout(unlock, 2500);
  window.noorHideWelcome = hideWelcome;
  window.noorShowWelcome = showWelcome;   /* للاختبار فقط، مش بيتنفذ تلقائي */
})();
