/* v692 — every Quran entry point on the homepage opens the full mushaf reader */
(function () {
  var DEST = './quran/read/';
  var SEL = '[data-go="quran"],[data-open="quran"],a[href="#quran"]';
  function pick(t) {
    try { return t && t.closest ? t.closest(SEL) : null; } catch (e) { return null; }
  }
  document.addEventListener('click', function (e) {
    var el = pick(e.target);
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    location.href = DEST;
  }, true);
})();
