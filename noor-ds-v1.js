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
})();
