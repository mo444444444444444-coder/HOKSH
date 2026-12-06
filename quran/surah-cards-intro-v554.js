/* v554: زر «معنى» على كل سورة في فهرس المصحف — يفتح لوحة المعنى الإجمالي في القارئ */
(function () {
  'use strict';
  function makeChip(n) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'intro-chip';
    b.title = 'المعنى الإجمالي للسورة';
    b.textContent = 'معنى';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault();
      location.href = 'read/?s=' + n + '&intro=1';
    });
    return b;
  }

  function add() {
    var cards = document.querySelectorAll('#sgrid .scard[data-n]');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.querySelector('.intro-chip')) continue;
      var meta = c.querySelector('.meta');
      if (!meta) continue;
      var b = makeChip(c.getAttribute('data-n'));
      meta.appendChild(b);
    }
  }
  function boot() {
    add();
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; add(); }, 200);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
