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
      '<button class="rn-page" id="rnLabel" type="button" aria-label="اذهب إلى صفحة">صفحة 1</button>' +
      '<button class="rn-btn" id="rnNext" type="button" aria-label="الصفحة التالية">التالي ›</button>';
    document.body.appendChild(bar);
    document.body.classList.add('rn-has-nav');
    lbl = $('rnLabel');

    /* الزرين القديمين العايمين يدخلوا جوه الشريط بدل ما يركبوا على حدود الصفحة */
    ['nsiBtn', 'noorKhatmaBtn'].forEach(function (id) {
      var b = $(id);
      if (b && b.parentNode !== bar) { b.classList.add('rn-old'); bar.insertBefore(b, bar.firstChild); }
    });

    $('rnPrev').addEventListener('click', function () { goTo(curPage() - 1); });
    $('rnNext').addEventListener('click', function () { goTo(curPage() + 1); });
    measureNav();
    window.addEventListener('resize', measureNav);
    var mf0 = $('mfBar');
    if (mf0) {
      try {
        new MutationObserver(function () {
          if (writing) return;
          setTimeout(function () { if (!writing) sync(); }, 60);
        }).observe(mf0, { childList: true, subtree: true, characterData: true });
      } catch (e) {}
    }
    var pb0 = $('pageBody');
    var syncSoon = function () { sync(); setTimeout(sync, 350); setTimeout(sync, 900); setTimeout(sync, 2000); };
    if (pb0) { try { new MutationObserver(syncSoon).observe(pb0,{childList:true}); } catch(e){} }
    /* الهيدر بيتعاد بناؤه أكتر من مرة أثناء التحميل، فبنأكد الأرقام كل شوية */
    var ticks = 0;
    var iv = setInterval(function () { try { sync(); } catch (e) {} if (++ticks >= 14) clearInterval(iv); }, 1100);
    [700, 1600, 3000, 4500, 6000].forEach(function (ms) { setTimeout(sync, ms); });
    $('rnLabel').addEventListener('click', function () {
      var v = window.prompt('رقم الصفحة (١ - ٦٠٤)', String(curPage()));
      if (v) goTo(v);
    });
    sync();
  }

  function measureNav() {
    try {
      if (bar) {
        bar.classList.remove('rn-tight', 'rn-tighter');
        if (bar.scrollWidth > bar.clientWidth + 1) bar.classList.add('rn-tight');
        if (bar.scrollWidth > bar.clientWidth + 1) bar.classList.add('rn-tighter');
      }
      var h = (bar && bar.offsetHeight) || 0;
      document.documentElement.style.setProperty('--rn-nav-h', h + 'px');
      var pb = $('pageBody'); if (pb) pb.style.marginBottom = (h + 6) + 'px';
      var mp = document.querySelector('.mpage');
      if (mp && window.NOOR_MUSHAF_FIT) window.NOOR_MUSHAF_FIT(mp);
    } catch (e) {}
  }

  /* بدايات الأجزاء الـ٣٠ في مصحف المدينة (٦٠٤ صفحة) */
  var JUZ = [1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582,605];
  function juzOf(p) {
    for (var i = 0; i < 30; i++) { if (p >= JUZ[i] && p < JUZ[i + 1]) return i + 1; }
    return 1;
  }
  function hizbOf(p) {
    var j = juzOf(p), start = JUZ[j - 1], end = JUZ[j];
    var half = start + Math.round((end - start) / 2);
    return (j - 1) * 2 + (p < half ? 1 : 2);
  }

  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  var writing = 0;
  function sync() {
    writing++;
    try { syncInner(); } finally { setTimeout(function () { writing--; }, 0); }
  }
  function syncInner() {
    var p = curPage();
    if (lbl) lbl.textContent = 'صفحة ' + p;
    var pb = $('rnPrev'), nb = $('rnNext');
    if (pb) pb.disabled = p <= 1;
    if (nb) nb.disabled = p >= 604;
    /* رقم الصفحة في الهيدر */
    var mf = $('mfBar');
    if (mf && !mf.querySelector('.mf-p')) {
      var s = document.createElement('span'); s.className = 'mf-p'; mf.appendChild(s);
    }
    var pe = mf && mf.querySelector('.mf-p');
    if (pe) pe.textContent = 'صفحة ' + p;
    /* الهيدر: لو الجزء أو الحزب طالعين صفر نكتبهم من جدول بدايات الأجزاء */
    if (mf) {
      var jz = mf.querySelector('.mf-j'), hz = mf.querySelector('.mf-c');
      if (jz && !/[0-9]/.test(jz.textContent || '')) jz.textContent = 'الجزء ' + juzOf(p);
      if (hz && !/[0-9]/.test(hz.textContent || '')) hz.textContent = 'الحزب ' + hizbOf(p);
      var sn0 = mf.querySelector('.mf-s');
      if (sn0 && !(sn0.textContent || '').trim()) {
        var w0 = document.querySelector('#pageBody .mw');
        var sx = w0 && parseInt(w0.dataset.s, 10);
        var mm = [];
        try { mm = (window.NOOR_READER && NOOR_READER.meta) ? NOOR_READER.meta() : []; } catch (e) { mm = []; }
        var nm0 = sx && mm && mm[sx - 1] && (mm[sx - 1].name || mm[sx - 1].n);
        if (nm0) sn0.textContent = nm0;
      }
    }
  }


  /* ---------- هيكل تحميل خفيف بدل الشاشة الفاضية ---------- */
  function paintSkeleton() {
    var pb = $('pageBody'); if (!pb) return;
    if (pb.querySelector('.mpage') || pb.querySelector('.rn-skel')) return;
    var d = document.createElement('div'); d.className = 'rn-skel';
    var html = ''; for (var i = 0; i < 14; i++) html += '<i></i>';
    d.innerHTML = html; pb.appendChild(d);
  }
  function watchPaint() {
    var pb = $('pageBody'); if (!pb) return;
    paintSkeleton();
    if (pb.__rnWatch) return; pb.__rnWatch = 1;
    try {
      new MutationObserver(function () {
        if (pb.querySelector('.mpage')) {
          var s = pb.querySelector('.rn-skel'); if (s && s.parentNode) s.parentNode.removeChild(s);
        } else { paintSkeleton(); }
      }).observe(pb, { childList: true, subtree: true });
    } catch (e) {}
  }
  /* السطر القصير: ما نمدّدش الكلمات بمسافات كبيرة — يفضل طبيعي من ناحية اليمين */
  function justifyLines() {
    var mp = document.querySelector('#pageBody .mpage'); if (!mp) return;
    var els = [].slice.call(mp.querySelectorAll('.mline-in'));
    var fs = parseFloat(getComputedStyle(mp).getPropertyValue('--mfs')) || 20;
    var maxGap = fs * 0.40;   /* أقصى مسافة مقبولة بين كلمتين = ١.٦ ضعف المسافة الطبيعية */
    els.forEach(function (el) {
      var n = el.children.length;
      if (n < 2) { el.classList.remove('rn-nat'); return; }
      var nat = 0;
      for (var i = 0; i < n; i++) nat += (el.children[i].offsetWidth || 0);
      var cw = el.clientWidth || 0;
      var gap = cw > nat ? (cw - nat) / (n - 1) : 0;
      if (gap > maxGap) el.classList.add('rn-nat');   /* سطر قصير: يتوسّط بدل ما يتمدد */
      else el.classList.remove('rn-nat');
    });
  }
  function justifySoon() {
    try { justifyLines(); } catch (e) {}
    if (window.requestAnimationFrame) requestAnimationFrame(function () { try { justifyLines(); } catch (e) {} });
    setTimeout(function () { try { justifyLines(); } catch (e) {} }, 260);
  }

  /* حرس: لو الصفحة ما رسمتش خلال ٤ ثواني نعيد المحاولة، وبعدها رسالة واضحة بدل شاشة فاضية */
  var tries = 0;
  function rendered() {
    var mp = document.querySelector('#pageBody .mpage');
    return !!(mp && !mp.classList.contains('mp-skel') && mp.querySelector('.mline'));
  }
  function watchdog() {
    setTimeout(function () {
      if (rendered()) return;
      tries++;
      if (tries <= 2) {
        try { if (window.NOOR_READER && NOOR_READER.go) NOOR_READER.go(curPage()); } catch (e) {}
        watchdog(); return;
      }
      var pb = $('pageBody'); if (!pb) return;
      var box = pb.querySelector('.rn-skel') || pb;
      box.innerHTML = '<div style="padding:28px 16px;text-align:center;font-family:Cairo,sans-serif;font-size:14px;line-height:2;color:#5b4a22">' +
        'الصفحة محتاجة اتصال بالإنترنت أول مرة<br>' +
        '<button id="rnRetry" type="button" style="margin-top:10px;min-height:42px;padding:0 18px;border-radius:12px;border:1px solid #c09a53;background:#0d2a22;color:#f3e9cf;font:700 13px Cairo,sans-serif">إعادة المحاولة</button></div>';
      var btn = $('rnRetry');
      if (btn) btn.addEventListener('click', function () { location.reload(); });
    }, 4000);
  }

  window.__rnTiming = {};
  function markTiming() {
    try {
      var f = performance.getEntriesByType('resource').filter(function (r) { return /QCF_P\d+\.woff2/.test(r.name) && r.responseEnd > 0; });
      if (f.length) {
        var r = f[0];
        window.__rnTiming.fontStart = Math.round(r.startTime);
        window.__rnTiming.fontEnd = Math.round(r.responseEnd);
        window.__rnTiming.fontKB = Math.round((r.encodedBodySize || 0) / 1024);
      }
      var mp = document.querySelector('#pageBody .mpage');
      if (mp && !window.__rnTiming.textShown) window.__rnTiming.textShown = Math.round(performance.now());
    } catch (e) {}
  }

  /* ---------- لمسة الآية ---------- */
  function ayahTextOf(s, a) {
    var out = [];
    document.querySelectorAll('#pageBody .mw').forEach(function (w) {
      if (String(w.dataset.s) === String(s) && String(w.dataset.a) === String(a)) out.push(w.textContent);
    });
    return out.join(' ').replace(/\s+/g, ' ').trim();
  }
  var AYA_TXT = {};
  function ayahJson(s) {
    s = String(s);
    if (AYA_TXT[s]) return AYA_TXT[s];
    AYA_TXT[s] = fetch('../data/text/' + ('00' + s).slice(-3) + '.json').then(function (r) {
      return r.ok ? r.json() : null;
    }).catch(function () { return null; });
    return AYA_TXT[s];
  }
  var r440SY = 0;
  function openAyahSheet(s, a) {
    var sh = $('r440Aya');
    if (!sh) return false;
    var box = sh.querySelector('.r440-aya-txt');
    var dom = ayahTextOf(s, a);
    var node = null;
    Array.prototype.forEach.call(document.querySelectorAll('#pageBody .mw'), function (w) {
      if (!node && String(w.dataset.s) === String(s) && String(w.dataset.a) === String(a)) node = w;
    });
    window.__noorAyahNode = node;
    if (box) box.textContent = 'الآية ' + arNum(a) + ' …';
    ayahJson(s).then(function (arr) {
      var t = (arr && arr[a - 1]) ? String(arr[a - 1]).trim() : '';
      if (!box) return;
      if (t) box.textContent = '﴿' + t + '﴾';
      else box.textContent = dom ? ('﴿' + dom + '﴾') : ('الآية ' + arNum(a));
    });
    sh.classList.add('open');
    try { r440SY = window.pageYOffset || document.documentElement.scrollTop || 0; } catch (e) { r440SY = 0; }
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
    return true;
  }

  function wire() {
    document.addEventListener('click', function (e) {
      var w = e.target && e.target.closest && e.target.closest('#pageBody .mw');
      if (!w) return;
      e.stopPropagation(); e.preventDefault();
      /* الشيت الرئيسي v550 هو الوحيد اللي يفتح — لا نفتح شيت r440Aya معاه */
      if (window.NOOR_AYAH_SHEET && typeof window.NOOR_AYAH_SHEET.open === 'function') {
        var k = w.dataset.k || ((w.dataset.s && w.dataset.a) ? (w.dataset.s + ':' + w.dataset.a) : null);
        if (k) { try { window.NOOR_AYAH_SHEET.open(k); } catch (er) {} return; }
      }
      openAyahSheet(w.dataset.s, w.dataset.a);
    }, true);

    /* إغلاق الشيت يرجّع التمرير */
    var sh = $('r440Aya');
    if (sh) sh.addEventListener('click', function (e) {
      if (e.target.closest('.r440-veil')) {
        try { document.body.style.overflow = ''; } catch (er) {}
        try {
          var y2 = r440SY;
          var go2 = function () { try { window.scrollTo(0, y2); } catch (er2) {} };
          go2(); requestAnimationFrame(go2); setTimeout(go2, 60); setTimeout(go2, 200);
        } catch (er3) {}
      }
    });

    /* لو الصفحة اتغيّرت من السحب أو الفهرس */
    setInterval(sync, 800);
  }

  function boot() { build(); wire(); sync(); watchPaint(); setTimeout(watchPaint,500); setInterval(markTiming,200); watchdog(); justifySoon();
    var pbj = $('pageBody'); if (pbj) { try { new MutationObserver(function(){ justifySoon(); }).observe(pbj,{childList:true}); } catch(e){} }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(justifySoon).catch(function(){});
    window.addEventListener('resize', justifySoon); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(boot, 1200);
})();
