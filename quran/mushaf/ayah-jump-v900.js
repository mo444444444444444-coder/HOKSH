/* «انتقل للآية» في قارئ المصحف — نور الإسلام (v900)
   يقرأ ?a=سورة:آية من الرابط، وبعد ما الصفحة ترسم بيلوّن الآية وينزل عليها.
   إضافة فقط: مفيش أي تغيير في رسم الصفحة أو التنقل. */
(function () {
  'use strict';
  var m = /[?&]a=(\d+):(\d+)/.exec(location.search || '');
  if (!m) return;
  var key = m[1] + ':' + m[2];

  var style = document.createElement('style');
  style.textContent = [
    '#page .tk.ayah-hit{background:color-mix(in srgb,var(--gold,#c89c55) 30%,transparent);border-radius:6px;box-shadow:0 0 0 1px color-mix(in srgb,var(--gold,#c89c55) 55%,transparent)}',
    '#ayahJumpChip{position:fixed;inset-inline:auto;top:60px;right:10px;z-index:60;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:color-mix(in srgb,var(--paper,#fff) 92%,#000 8%);border:1px solid var(--gold,#c89c55);color:var(--ink,#123);font-size:.82rem;box-shadow:0 8px 22px rgba(0,0,0,.14)}',
    '#ayahJumpChip button{border:0;background:transparent;color:inherit;font-size:1rem;cursor:pointer;line-height:1;padding:0 2px;opacity:.7}'
  ].join('\n');
  document.head.appendChild(style);

  var chip = null;
  function showChip(text) {
    if (chip) chip.remove();
    chip = document.createElement('div');
    chip.id = 'ayahJumpChip';
    chip.innerHTML = '<span>' + text + '</span><button type="button" aria-label="إخفاء">✕</button>';
    chip.querySelector('button').addEventListener('click', function () { chip.remove(); chip = null; });
    document.body.appendChild(chip);
  }

  function hit() {
    var toks = document.querySelectorAll('#page .tk[data-k="' + key + '"]');
    if (!toks.length) return false;
    for (var i = 0; i < toks.length; i++) toks[i].classList.add('ayah-hit');
    try { toks[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { toks[0].scrollIntoView(); }
    showChip('الآية ' + Number(m[1]).toLocaleString('ar-EG') + ':' + Number(m[2]).toLocaleString('ar-EG') + ' · مظللة');
    return true;
  }

  var done = false, tries = 0;
  function attempt() {
    if (done) return;
    if (hit()) { done = true; if (obs) obs.disconnect(); return; }
    if (++tries > 80) { if (obs) obs.disconnect(); }
  }

  var obs = null;
  var page = document.getElementById('page');
  if (page && window.MutationObserver) {
    obs = new MutationObserver(function () { attempt(); });
    obs.observe(page, { childList: true, subtree: true });
  }
  window.addEventListener('load', function () { setTimeout(attempt, 300); setTimeout(attempt, 1200); });
  setTimeout(attempt, 400);
})();
