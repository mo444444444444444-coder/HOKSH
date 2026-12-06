/* v600: شريط علوي رفيع + رقم الصفحة + أدوات عند لمس الصفحة (وضع صفحة المصحف) */
(function () {
  'use strict';
  if (/[?&]mf=1\b/.test(location.search)) return;
  document.documentElement.classList.add('mf2');
  var bar, foot, hizbTable = null, hizbLoading = null;

  function arNum(n) { return String(n).replace(/[0-9]/g, function (c) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+c]; }); }
  function pageNow() { try { return window.NOOR_READER.page(); } catch (e) { return 0; } }
  function firstKey() {
    var el = document.querySelector('#pageBody .mw[data-k]');
    return el ? el.getAttribute('data-k') : '';
  }
  function surahName(sn) {
    try { var m = window.NOOR_READER.meta(); if (m && m[sn - 1] && m[sn - 1].name) return m[sn - 1].name; } catch (e) {}
    return sn ? 'سورة ' + sn : '';
  }
  function juzNow() {
    var el = document.getElementById('surahInfo');
    if (!el) return 0;
    var m = /الجزء\s*([0-9\u0660-\u0669]+)/.exec(el.textContent || '');
    if (!m) return 0;
    return parseInt(String(m[1]).replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); }), 10) || 0;
  }
  function loadHizb() {
    if (hizbTable) return Promise.resolve(hizbTable);
    if (hizbLoading) return hizbLoading;
    hizbLoading = fetch('../data/page-hizb.json', { cache: 'force-cache' })
      .then(function (r) { return r.json(); })
      .then(function (j) { hizbTable = j; return j; })
      .catch(function () { hizbTable = {}; return hizbTable; });
    return hizbLoading;
  }
  function paintBar() {
    if (!bar) return;
    var p = pageNow();
    var k = firstKey();
    var sn = k ? parseInt(k.split(':')[0], 10) : 0;
    var juz = juzNow();
    bar.querySelector('.mf-j').textContent = juz ? ('الجزء ' + arNum(juz)) : '';
    bar.querySelector('.mf-s').textContent = sn ? surahName(sn) : '';
    loadHizb().then(function (t) {
      var h = t[String(p)];
      bar.querySelector('.mf-c').textContent = h ? ('الحزب ' + arNum(h)) : '';
    });
    var pn = parseInt(p, 10) || 0;
    if (foot) foot.textContent = pn > 0 ? ('الصفحة ' + arNum(pn)) : '';
  }
  function movePlayer() {
    var sheet = document.querySelector('#r440Sheet .r440-panel');
    var player = document.querySelector('.player');
    if (sheet && player && player.parentNode !== sheet) {
      var sec = document.createElement('div');
      sec.className = 'r440-sec';
      sec.innerHTML = '<div class="r440-lbl">التلاوة</div>';
      sec.appendChild(player);
      sheet.appendChild(sec);
    }
  }
  function build() {
    bar = document.getElementById('mfBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'mfBar';
      bar.innerHTML = '<span class="mf-j"></span><span class="mf-c"></span><span class="mf-s"></span>';
      document.body.appendChild(bar);
    }
    foot = document.getElementById('mfFoot');
    if (!foot) {
      foot = document.createElement('div');
      foot.id = 'mfFoot';
      document.body.appendChild(foot);
    }
    movePlayer();
    paintBar();
  }
  function openTools() {
    var sh = document.getElementById('r440Sheet');
    if (sh) sh.classList.add('open');
  }
  function wire() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('.mw') || t.closest('.aya')) return;
      if (t.closest('#mfBar') || t.closest('#mfFoot')) return;
      if (t.closest('#r440Sheet') || t.closest('#r440Aya') || t.closest('#sintro') || t.closest('.tafsir') || t.closest('.psettings')) return;
      if (!t.closest('#frame')) return;
      openTools();
    }, false);
    if (window.MutationObserver) {
      var t2 = null;
      new MutationObserver(function () {
        if (t2) return;
        t2 = setTimeout(function () { t2 = null; movePlayer(); paintBar(); }, 120);
      }).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('resize', paintBar);
  }
  function boot() {
    build();
    wire();
    setTimeout(paintBar, 500);
    setTimeout(paintBar, 1500);
    setInterval(paintBar, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
