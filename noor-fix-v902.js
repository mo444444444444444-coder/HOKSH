/* v902: يثبّت زرار الأدوات وزرار أعلى الصفحة جوه الشاشة (بعض الستايلات بتحرّكهم بـtransform) */
(function () {
  function fix() {
    [['noorToolsFab', 'calc(16px + env(safe-area-inset-bottom,0px))'],
     ['noorTopBtn', 'calc(76px + env(safe-area-inset-bottom,0px))']].forEach(function (p) {
      var e = document.getElementById(p[0]);
      if (!e) return;
      e.style.setProperty('transform', 'none', 'important');
      e.style.setProperty('bottom', p[1], 'important');
      e.style.setProperty('top', 'auto', 'important');
    });
  }
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  var n = 0, t = setInterval(function () { fix(); if (++n > 24) clearInterval(t); }, 500);
  setTimeout(fix, 1200); setTimeout(fix, 3000);
})();
