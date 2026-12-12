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

/* 8. Unicode glyph icons -> inline SVG (Android renders many of these as letters/boxes) */
(function(){
  var S = {
    '‹': '<path d="M15 5 8 12l7 7"/>',
    '›': '<path d="M9 5l7 7-7 7"/>',
    '<i class=ni-star></i>': '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.8l5.9-.8z"/>',
    '<i class=ni-star></i>': '<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.8l5.9-.8z" fill="currentColor"/>',
    '<i class=ni-search></i>': '<circle cx="11" cy="11" r="7"/><path d="M16.4 16.4 21 21"/>',
    '<i class=ni-menu></i>': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    '<i class=ni-x></i>': '<path d="M6 6l12 12M18 6L6 18"/>',
    '×': '<path d="M6 6l12 12M18 6L6 18"/>',
    '<i class=ni-left></i>': '<path d="M19 12H5"/><path d="M11 6 5 12l6 6"/>',
    '<i class=ni-right></i>': '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    '<i class=ni-up></i>': '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
    '▶': '<path d="M8 5.5v13l11-6.5z"/>',
    '◉': '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.6"/>',
    '<i class=ni-moon></i>': '<path d="M20.5 13.2A8.6 8.6 0 1 1 10.8 3.5a6.8 6.8 0 0 0 9.7 9.7z"/>',
    '<i class=ni-heart></i>': '<path d="M12 20.3s-7.4-4.7-7.4-9.7A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.4 3.2c0 5-7.4 9.7-7.4 9.7z"/>',
    '<i class=ni-home></i>': '<path d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    '<i class=ni-sun></i>': '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/>',
    '◇': '<path d="M12 3.5 20.5 12 12 20.5 3.5 12z"/>',
    '◈': '<path d="M12 3.5 20.5 12 12 20.5 3.5 12z"/><path d="M12 8.4 15.6 12 12 15.6 8.4 12z"/>',
    '<i class=ni-star4></i>': '<path d="M12 3.5 20.5 12 12 20.5 3.5 12z"/><path d="M12 8.4 15.6 12 12 15.6 8.4 12z"/>',
    '⌛': '<path d="M7 3h10M7 21h10M8 3c0 4.6 8 5.4 8 9s-8 4.4-8 9M16 3c0 4.6-8 5.4-8 9s8 4.4 8 9"/>',
    '▤': '<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4 10h16M4 14.5h16"/>',
    '⌁': '<path d="M3 13c2.6-5 5-5 7.6 0s5 5 7.6 0"/>',
    '<i class=ni-club></i>': '<circle cx="12" cy="8.6" r="3.4"/><circle cx="8" cy="14.4" r="3.4"/><circle cx="16" cy="14.4" r="3.4"/><path d="M12 15.5V21"/>',
    '−': '<path d="M6 12h12"/>',
    '<i class=ni-enter></i>': '<path d="M20 6v6a3 3 0 0 1-3 3H6"/><path d="M10 11 6 15l4 4"/>',
    '<i class=ni-refresh></i>': '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.6h-4.6"/>'
  };
  /* noorDsIcoRegexFix-v990 */
  var KEYS = Object.keys(S).filter(function(k){return k.length>1;})
    .sort(function(a,b){return b.length-a.length;});
  var RX = new RegExp(KEYS.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}).join('|'), 'g');
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|NOSCRIPT|svg)$/i;
  function svgFor(ch){
    return '<svg class="ds-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + S[ch] + '</svg>';
  }
  function walk(root){
    var it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function(n){
        if (!n.nodeValue || !RX.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (n.parentNode && SKIP.test(n.parentNode.nodeName)) return NodeFilter.FILTER_REJECT;
        if (n.parentNode && n.parentNode.classList && n.parentNode.classList.contains('ds-keep')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = it.nextNode())) nodes.push(n);
    nodes.forEach(function(node){
      var txt = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      RX.lastIndex = 0;
      while ((m = RX.exec(txt))){
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var wrap = document.createElement('span');
        wrap.className = 'ds-ico-wrap';
        wrap.innerHTML = svgFor(m[0]);
        frag.appendChild(wrap);
        last = m.index + m[0].length;
      }
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
  }
  function run(){ walk(document.body); }
  if (document.readyState !== 'loading') run(); else document.addEventListener('DOMContentLoaded', run);
  [400, 1200, 2400, 4000].forEach(function(t){ setTimeout(run, t); });
  try {
    new MutationObserver(function(){ clearTimeout(window.__dsIcoT); window.__dsIcoT = setTimeout(run, 250); })
      .observe(document.body, { childList: true, subtree: true });
  } catch(e){}
})();

/* 9. mobile: floating dock + tools fab hide while scrolling down, return when scrolling up */
(function(){
  var SEL = '.noor-help-dock, .noor-dock, #noorToolsFab';
  var bound = [];
  function bind(el){
    if (bound.indexOf(el) > -1) return; bound.push(el);
    var last = window.scrollY, mobile = function(){ return window.innerWidth <= 640; };
    function setHidden(h){
      el.style.setProperty('transition','transform .28s ease, opacity .28s ease','important');
      el.style.setProperty('transform', h ? 'translateY(150%)' : 'translateY(0)','important');
      el.style.setProperty('opacity', h ? '0' : '1','important');
      el.style.setProperty('pointer-events', h ? 'none' : 'auto','important');
    }
    if (mobile()) setHidden(true);
    window.addEventListener('scroll', function(){
      if (!mobile()){ setHidden(false); return; }
      var y = window.scrollY;
      if (y > last + 8) setHidden(true);
      else if (y < last - 8) { setHidden(false); clearTimeout(window.__dsDockT); window.__dsDockT = setTimeout(function(){ if (window.scrollY > 40) setHidden(true); }, 2200); }
      if (y < 40) setHidden(true);
      last = y;
    }, { passive: true });
    window.addEventListener('resize', function(){ if (!mobile()) setHidden(false); }, { passive: true });
  }
  function go(tries){
    var els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) bind(els[i]);
    if (els.length === 0 && (tries || 0) < 8) setTimeout(function(){ go((tries || 0) + 1); }, 600);
  }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', function(){ go(); });
})();
