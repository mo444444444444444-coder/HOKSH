/* نور الإسلام — سلوك نظام التصميم: لا انتظار، ولا شاشة فاضية */
(function () {
  'use strict';
  var d = document;

  /* 1) السبلاش: يختفي أول ما الصفحة تبقى جاهزة، وأي لمسة أو كليك تتخطاه */
  var s = d.getElementById('noorSplash');
  if (s) {
    var gone = false;
    var hide = function () {
      if (gone) return; gone = true;
      s.classList.add('ds-splash-out');
      setTimeout(function () { try { s.remove(); } catch (e) {} }, 240);
      try { d.documentElement.classList.remove('noor-booting'); } catch (e) {}
    };
    ['click', 'keydown', 'touchstart', 'wheel'].forEach(function (ev) {
      d.addEventListener(ev, hide, { once: true, capture: true, passive: true });
    });
    var soon = function () { requestAnimationFrame(function () { requestAnimationFrame(hide); }); };
    if (d.readyState !== 'loading') soon(); else d.addEventListener('DOMContentLoaded', soon);
    setTimeout(hide, 500); /* سقف أقصى: نص ثانية */
  }

  /* 2) الصور: ظهور ناعم بدل القفزة */
  var soften = function () {
    var imgs = d.querySelectorAll('img[loading="lazy"]');
    for (var i = 0; i < imgs.length; i++) {
      (function (im) {
        if (im.complete) return;
        im.style.opacity = '0';
        im.style.transition = 'opacity .35s cubic-bezier(.22,.61,.36,1)';
        var on = function () { im.style.opacity = '1'; };
        im.addEventListener('load', on, { once: true });
        im.addEventListener('error', on, { once: true });
      })(imgs[i]);
    }
  };
  if (d.readyState !== 'loading') soften(); else d.addEventListener('DOMContentLoaded', soften);

  /* 3) سكيلتون فوري لأي حاوية معلّمة بـ data-ds-skeleton */
  var sk = function () {
    var hosts = d.querySelectorAll('[data-ds-skeleton]');
    for (var i = 0; i < hosts.length; i++) {
      var h = hosts[i];
      if (h.getAttribute('data-ds-skeleton') === 'off') continue;
      if (h.children.length) continue;
      var n = parseInt(h.getAttribute('data-ds-skeleton'), 10) || 3;
      for (var k = 0; k < n; k++) {
        var b = d.createElement('div');
        b.className = 'sk';
        b.style.height = '84px';
        b.style.margin = '10px 0';
        h.appendChild(b);
      }
    }
  };
  sk();

  /* 5) سكيلتون فوري للحاويات اللي بتتملي بعدين */
  var skelHosts = ['#homeCategories', '.category-grid', '#homeTopics'];
  var paint = function (h) {
    if (!h || h.children.length || h.getAttribute('data-sk-on') === '1') return;
    h.setAttribute('data-sk-on', '1');
    var n = 6;
    for (var i = 0; i < n; i++) {
      var d2 = document.createElement('div');
      d2.className = 'sk ds-sk';
      d2.style.height = '96px';
      d2.style.borderRadius = '18px';
      h.appendChild(d2);
    }
    var mo = new MutationObserver(function () {
      var kids = h.children;
      var real = 0;
      for (var k = 0; k < kids.length; k++) if (!kids[k].classList.contains('sk')) real++;
      if (real) { for (var k2 = kids.length - 1; k2 >= 0; k2--) if (kids[k2].classList.contains('sk')) kids[k2].remove(); mo.disconnect(); }
    });
    mo.observe(h, { childList: true });
    setTimeout(function () {
      for (var k3 = h.children.length - 1; k3 >= 0; k3--) if (h.children[k3].classList.contains('sk')) h.children[k3].remove();
    }, 6000);
  };
  var runSkel = function () { skelHosts.forEach(function (sel) { var h = document.querySelector(sel); if (h) paint(h); }); };
  if (document.readyState !== 'loading') runSkel(); else document.addEventListener('DOMContentLoaded', runSkel);

  /* 4) تثبيت الهوية على عناصر الموقع اللي ستايلاته مقفولة بـ !important */
  var lock = function () {
    var tb = document.querySelector('.topbar');
    if (tb) {
      tb.style.setProperty('background', 'linear-gradient(180deg,rgba(6,43,32,.97),rgba(6,43,32,.93))', 'important');
      tb.style.setProperty('border', '0', 'important');
      tb.style.setProperty('border-bottom', '1px solid rgba(184,137,43,.34)', 'important');
      tb.style.setProperty('box-shadow', '0 1px 0 rgba(246,236,208,.10) inset,0 10px 30px rgba(4,23,15,.26)', 'important');
      tb.style.setProperty('backdrop-filter', 'blur(16px) saturate(1.15)', 'important');
      tb.style.setProperty('-webkit-backdrop-filter', 'blur(16px) saturate(1.15)', 'important');
      var br = tb.querySelector('.brand b');
      if (br) {
        br.style.setProperty('font-family', 'var(--type-display)', 'important');
        br.style.setProperty('background', 'var(--ds-grad-gold)', 'important');
        br.style.setProperty('-webkit-background-clip', 'text', 'important');
        br.style.setProperty('background-clip', 'text', 'important');
        br.style.setProperty('color', 'transparent', 'important');
        br.style.setProperty('-webkit-text-fill-color', 'transparent', 'important');
      }
      var sm = tb.querySelector('.brand small');
      if (sm) sm.style.setProperty('color', 'rgba(246,236,208,.62)', 'important');
      tb.querySelectorAll('.desktop-nav button,.desktop-nav a.text-link').forEach(function (x) {
        x.style.setProperty('color', 'rgba(246,236,208,.84)', 'important');
        x.style.setProperty('border-radius', '999px', 'important');
      });
      tb.querySelectorAll('.icon-btn,.account-top-btn,.menu-btn').forEach(function (x) {
        x.style.setProperty('color', '#f6ecd0', 'important');
        x.style.setProperty('fill', '#f6ecd0', 'important');
        x.style.setProperty('background', 'rgba(246,236,208,.08)', 'important');
        x.style.setProperty('border', '1px solid rgba(184,137,43,.34)', 'important');
        x.style.setProperty('border-radius', '12px', 'important');
      });
    }
    var hs = document.querySelectorAll('h1,h2,h3,h4');
    for (var i = 0; i < hs.length; i++) {
      hs[i].style.setProperty('font-family', 'var(--type-display)', 'important');
      hs[i].style.setProperty('line-height', '1.85', 'important');
    }
  };
  if (document.readyState !== 'loading') lock(); else document.addEventListener('DOMContentLoaded', lock);
})();

/* 6. inline-!important lock for the home search field and its button */
(function(){
  function paint(){
    document.querySelectorAll('.noor-home-search input, .field.search-large input').forEach(function(i){
      i.style.setProperty('background','rgba(0,0,0,.30)','important');
      i.style.setProperty('color','#f6efdd','important');
      i.style.setProperty('border','1px solid rgba(201,162,74,.34)','important');
      i.style.setProperty('border-radius','14px','important');
      i.style.setProperty('box-shadow','none','important');
    });
    document.querySelectorAll('.noor-home-search button, .noor-home-search .btn').forEach(function(b){
      if(b.classList.contains('icon-btn')||b.classList.contains('search-action')) return;
      b.style.setProperty('background','linear-gradient(180deg,#f4dfa6,#c9a24a)','important');
      b.style.setProperty('color','#0b231a','important');
      b.style.setProperty('border','1px solid rgba(255,255,255,.3)','important');
      b.style.setProperty('border-radius','999px','important');
      b.style.setProperty('font-weight','700','important');
    });
    document.querySelectorAll('.noor-home-search .search-action, .noor-home-search .icon-btn, .topbar .top-actions .search-action, .topbar .top-actions .account-top-btn span').forEach(function(g){
      g.style.setProperty('color','#c9a24a','important');
      g.style.setProperty('-webkit-text-fill-color','#c9a24a','important');
      g.style.setProperty('opacity','1','important');
    });
  }
  if(document.readyState!=='loading') paint(); else document.addEventListener('DOMContentLoaded',paint);
  setTimeout(paint,1200);
})();

/* 7. inline-!important lock for brand headroom and account label */
(function(){
  function paint(){
    document.querySelectorAll('.topbar .brand, .drawer .brand').forEach(function(el){
      el.style.setProperty('overflow','visible','important');
      el.style.setProperty('height','auto','important');
    });
    document.querySelectorAll('.topbar .brand b, .drawer .brand b').forEach(function(el){
      el.style.setProperty('line-height','1.85','important');
      el.style.setProperty('padding-top','.16em','important');
      el.style.setProperty('display','block','important');
      el.style.setProperty('overflow','visible','important');
    });
    var acct=document.querySelector('.topbar .account-top-btn');
    if(acct && window.innerWidth>1024){
      acct.style.setProperty('width','auto','important');
      acct.style.setProperty('padding','0 .85rem','important');
      acct.style.setProperty('white-space','nowrap','important');
    }
  }
  if(document.readyState!=='loading') paint(); else document.addEventListener('DOMContentLoaded',paint);
  setTimeout(paint,900); setTimeout(paint,2000);
})();
