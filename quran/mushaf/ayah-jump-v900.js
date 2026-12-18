/* «انتقل للآية» في قارئ المصحف — نور الإسلام (v903)
   يقرأ ?a=سورة:آية من الرابط، ويتأكد إن الصفحة اللي فيها الآية هي المعروضة
   (حتى في التحميل البارد لما التطبيق يفتح صفحة ١ قبل ما يحمّل بيانات المصحف)،
   ثم يلوّن الآية وينزل عليها ويظهر الشريط. إضافة فقط. */
(function () {
  'use strict';
  var m = /[?&]a=(\d+):(\d+)/.exec(location.search || '');
  if (!m) return;
  var key = m[1] + ':' + m[2];

  var style = document.createElement('style');
  style.textContent = [
    '#page .tk.sel{background:color-mix(in srgb,var(--gold,#c89c55) 30%,transparent);border-radius:6px;box-shadow:0 0 0 1px color-mix(in srgb,var(--gold,#c89c55) 55%,transparent)}',
    '#ayahJumpChip{position:fixed;inset-inline:auto;top:60px;right:10px;z-index:60;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:color-mix(in srgb,var(--page,#fff) 94%,transparent);border:1px solid var(--gold,#c89c55);color:var(--ink,#123);font-size:.82rem;box-shadow:0 8px 22px rgba(0,0,0,.14)}',
    '#ayahJumpChip button{border:0;background:transparent;color:inherit;font-size:1rem;cursor:pointer;line-height:1;padding:0 2px;opacity:.7}'
  ].join('\n');
  document.head.appendChild(style);

  var chip = null;
  function showChip(text) {
    if (chip) chip.remove();
    chip = document.createElement('div');
    chip.id = 'ayahJumpChip';
    chip.innerHTML = '<span>' + text + '</span><button type="button" aria-label="إخفاء"><i class=ni-x></i></button>';
    chip.querySelector('button').addEventListener('click', function () { chip.remove(); chip = null; });
    document.body.appendChild(chip);
  }

  function hit() {
    var toks = document.querySelectorAll('#page .tk[data-k="' + key + '"]');
    if (!toks.length) return false;
    for (var i = 0; i < toks.length; i++) {var o=document.querySelectorAll('#page .tk.sel');for(var q=0;q<o.length;q++)o[q].classList.remove('sel');toks[i].classList.add('sel')};
    try { toks[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { toks[0].scrollIntoView(); }
    showChip('الآية ' + Number(m[1]).toLocaleString('ar-EG') + ':' + Number(m[2]).toLocaleString('ar-EG') + ' · مظللة');
    return true;
  }

  var wantPage = 0, pageFixTries = 0, done = false, tries = 0;

  function currentPage() {
    var h = /^#p(\d+)$/.exec(location.hash || '');
    return h ? +h[1] : 0;
  }

  // لو الصفحة المعروضة مش صفحة الآية، نطلب من التطبيق يفتح الصفحة الصح
  function fixPage() {
    if (!wantPage || pageFixTries > 2) return;
    if (currentPage() === wantPage) return;
    pageFixTries++;
    tries = 0;
    location.hash = '#p' + wantPage;
    // بعض الحالات (نفس الهاش) مش بتولّد hashchange، فنجرّبه يدويًا مرة
    if (currentPage() !== wantPage) {
      try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) { window.dispatchEvent(new Event('hashchange')); }
    }
  }

  var doneObs = false;
  var obs = null;
  function attempt() {
    if (done) return;
    if (hit()) { done = true; if (obs) obs.disconnect(); return; }
    if (++tries === 12 || tries === 30) fixPage();
    if (tries > 90) { if (obs) obs.disconnect(); }
  }

  var page = document.getElementById('page');
  if (page && window.MutationObserver) {
    obs = new MutationObserver(function () { attempt(); });
    obs.observe(page, { childList: true, subtree: true });
  }

  // صفحة الآية من خريطة الآيات (نفس بيانات الموقع، بدون أي مصدر خارجي)
  function loadPage(cb) {
    try {
      fetch('../data/ayah-page.json', { cache: 'force-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { cb(d ? d[key] : 0); })
        .catch(function () { cb(0); });
    } catch (e) { cb(0); }
  }

  loadPage(function (p) {
    wantPage = p || 0;
    setTimeout(attempt, 300);
    setTimeout(attempt, 1200);
    setTimeout(fixPage, 1500);
    setTimeout(attempt, 2200);
    setTimeout(attempt, 3500);
  });

  window.addEventListener('load', function () { setTimeout(attempt, 300); setTimeout(attempt, 1200); setTimeout(attempt, 2500); });
  window.addEventListener('hashchange', function () { setTimeout(attempt, 250); setTimeout(attempt, 900); });
})();
