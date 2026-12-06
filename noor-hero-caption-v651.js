/* noor-hero-caption-v651 — شرح صورة الهيرو كعنصر حقيقي بدل الـpseudo-element
   (الـpseudo كان بيرسم «نور الإسلام» بحروف مقطوعة وطالعة برّه الكارت). */
(function () {
  'use strict';
  function add() {
    var art = document.querySelector('.hero-art.hero-photo-scene');
    if (!art || art.querySelector('.noor-hero-cap')) return;
    var s = document.createElement('span');
    s.className = 'noor-hero-cap';
    s.textContent = 'نور الإسلام';
    art.appendChild(s);
  }
  function start() {
    add();
    [400, 1200, 2600].forEach(function (t) { setTimeout(add, t); });
    try {
      new MutationObserver(function () { add(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
