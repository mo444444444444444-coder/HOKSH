/* v778 — تنقّل واضح في المصحف + لمسة الآية تفتح شيت الآية */
(function () {
  'use strict';
  if (window.__rnUx778) return; window.__rnUx778 = 1;

  function $(id) { return document.getElementById(id); }
  function curPage() {
    try { if (window.NOOR_READER && NOOR_READER.page) { var p = +NOOR_READER.page(); if (p > 0) return p; } } catch (e) {}
    var m = /[?&]p=(\d+)/.exec(location.search); if (m) return +m[1];
    m = /[?&]s=(\d+)/.exec(location.search); if (m) return 1;
    return 1;
  }
  function goTo(n) {
    n = Math.max(1, Math.min(604, +n || 1));
    try {
      if (window.NOOR_READER && NOOR_READER.go) { NOOR_READER.go(n); setTimeout(sync, 260); return; }
    } catch (e) {}
    location.href = '?p=' + n;
  }

  /* ---------- شريط التنقّل ---------- */
  var bar, lbl, inp;
  function build() {
    if ($('rnNav') || !$('frame')) return;
    bar = document.createElement('nav');
    bar.id = 'rnNav';
    bar.setAttribute('aria-label', 'التنقل بين صفحات المصحف');
    bar.innerHTML =
      '<button class="rn-btn" id="rnPrev" type="button" aria-label="الصفحة السابقة">‹ السابق</button>' +
      '<button class="rn-page" id="rnLabel" type="button" aria-label="اذهب إلى صفحة">صفحة ١</button>' +
      '<button class="rn-btn" id="rnNext" type="button" aria-label="الصفحة التالية">التالي ›</button>';
    document.body.appendChild(bar);
    document.body.classList.add('rn-has-nav');

    /* الزرين القديمين العايمين يدخلوا جوه الشريط بدل ما يركبوا على حدود الصفحة */
    ['nsiBtn', 'noorKhatmaBtn'].forEach(function (id) {
      var b = $(id);
      if (b && b.parentNode !== bar) { b.classList.add('rn-old'); bar.insertBefore(b, bar.firstChild); }
    });

    $('rnPrev').addEventListener('click', function () { goTo(curPage() - 1); });
    $('rnNext').addEventListener('click', function () { goTo(curPage() + 1); });
    $('rnLabel').addEventListener('click', function () {
      var v = window.prompt('رقم الصفحة (١ - ٦٠٤)', String(curPage()));
      if (v) goTo(v);
    });
    sync();
  }

  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  function sync() {
    var p = curPage();
    if (lbl) lbl.textContent = 'صفحة ' + arNum(p);
    var pb = $('rnPrev'), nb = $('rnNext');
    if (pb) pb.disabled = p <= 1;
    if (nb) nb.disabled = p >= 604;
    /* رقم الصفحة في الهيدر */
    var mf = $('mfBar');
    if (mf && !mf.querySelector('.mf-p')) {
      var s = document.createElement('span'); s.className = 'mf-p'; mf.appendChild(s);
    }
    var pe = mf && mf.querySelector('.mf-p');
    if (pe) pe.textContent = 'صفحة ' + arNum(p);
  }

  /* ---------- لمسة الآية ---------- */
  function ayahTextOf(s, a) {
    var out = [];
    document.querySelectorAll('#pageBody .mw').forEach(function (w) {
      if (String(w.dataset.s) === String(s) && String(w.dataset.a) === String(a)) out.push(w.textContent);
    });
    return out.join(' ').replace(/\s+/g, ' ').trim();
  }
  function openAyahSheet(s, a) {
    var sh = $('r440Aya');
    if (!sh) return false;
    var txt = ayahTextOf(s, a);
    var box = sh.querySelector('.r440-aya-txt');
    if (box) box.textContent = txt ? ('﴿' + txt + '﴾') : 'الآية ' + arNum(a);
    sh.classList.add('open');
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
    return true;
  }

  function wire() {
    document.addEventListener('click', function (e) {
      var w = e.target && e.target.closest && e.target.closest('#pageBody .mw');
      if (!w) return;
      e.stopPropagation(); e.preventDefault();
      openAyahSheet(w.dataset.s, w.dataset.a);
    }, true);

    /* إغلاق الشيت يرجّع التمرير */
    var sh = $('r440Aya');
    if (sh) sh.addEventListener('click', function (e) {
      if (e.target.closest('.r440-veil')) { try { document.body.style.overflow = ''; } catch (er) {} }
    });

    /* لو الصفحة اتغيّرت من السحب أو الفهرس */
    setInterval(sync, 800);
  }

  function boot() { build(); wire(); sync(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(boot, 1200);
})();
