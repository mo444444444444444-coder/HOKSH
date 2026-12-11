/* noor-nav-top-v651 — when a section page is active, the "latest additions" strip
   (#noorLatest) must not sit above it. It stays on the home page only, so a tap on
   "المصحف" opens the Quran page at its heading instead of 600px of home content. */
(function () {
  'use strict';
  var busy = false, lastActive = null;
  function activeId() {
    var p = document.querySelector('.page.active');
    return p ? p.id : 'home';
  }
  function sync() {
    var strip = document.getElementById('noorLatest');
    var id = activeId();
    if (strip) {
      if (id === 'home') {
        if (strip.getAttribute('data-nnt-hidden') === '1') {
          strip.style.display = strip.getAttribute('data-nnt-disp') || '';
          strip.removeAttribute('data-nnt-hidden');
        }
      } else if (strip.getAttribute('data-nnt-hidden') !== '1') {
        strip.setAttribute('data-nnt-disp', strip.style.display || '');
        strip.style.display = 'none';
        strip.setAttribute('data-nnt-hidden', '1');
      }
    }
    if (lastActive !== null && id !== lastActive && id !== 'home' && (window.scrollY || 0) > 2) {
      try { window.scrollTo(0, 0); } catch (e) {}
    }
    lastActive = id;
  }
  function queue() {
    if (busy) return;
    busy = true;
    requestAnimationFrame(function () { busy = false; try { sync(); } catch (e) {} });
  }
  function start() {
    sync();
    try {
      new MutationObserver(queue).observe(document.getElementById('app') || document.body, {
        subtree: true, attributes: true, attributeFilter: ['class']
      });
    } catch (e) {}
    window.addEventListener('hashchange', queue);
    window.addEventListener('popstate', queue);
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('[data-go]')) setTimeout(queue, 0);
    }, true);
    /* the strip is injected by noor-home-v418.js after load, so re-check a few times */
    [300, 900, 1800, 3200].forEach(function (t) { setTimeout(queue, t); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
