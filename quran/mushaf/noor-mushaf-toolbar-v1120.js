/* نور الإسلام v1120 — شريط المصحف السفلي المنظم + ورقة الآية الكاملة
   لا يحذف أي محتوى: ينقل العناصر الموجودة نفسها لشريط نظيف من صفين. */
(function () {
  'use strict';
  if (window.__noorToolbar1120) return;
  window.__noorToolbar1120 = 1;
  var COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  function $(id) { return document.getElementById(id); }
  function css() {
    if ($('noorTbCss')) return;
    var s = document.createElement('style'); s.id = 'noorTbCss';
    s.textContent = [
      '#noorTb{position:fixed;left:0;right:0;bottom:0;z-index:80;background:linear-gradient(to top,rgba(247,242,228,.99),rgba(247,242,228,.94));border-top:1px solid #d9c48a;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:7px;box-shadow:0 -8px 24px rgba(60,45,10,.14)}',
      '#noorTb .row{display:flex;align-items:center;gap:8px;justify-content:space-between;max-width:720px;margin:0 auto;width:100%}',
      '#noorTb #prev,#noorTb #next{display:inline-flex!important;width:46px;height:42px;flex:0 0 46px;align-items:center;justify-content:center;font-size:22px;border-radius:12px}',
      '#noorTb .mid{flex:1;text-align:center;font-weight:800;color:#3b2f12;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#noorTb .mid small{display:block;font-weight:600;color:#7a6520;font-size:12px}',
      '#noorRecWrap{position:static!important;background:none!important;padding:0!important;flex:1;min-width:0}',
      '#noorRecSel{width:100%;max-width:none!important;height:40px;font-size:14px}',
      '#noorTb .jumpwrap{display:flex;gap:6px;flex:0 0 auto}',
      '#noorTb #jump{width:64px;height:40px;text-align:center;border-radius:10px}',
      '#noorTb #go{height:40px;border-radius:10px;padding:0 12px}',
      '#noorTb #memoBtn{height:40px;border-radius:10px;padding:0 10px;white-space:nowrap}',
      '.pnav,.pfoot{display:none!important}',
      'body{padding-bottom:138px!important}',
      '#sheet .sh-acts{display:grid!important;grid-template-columns:repeat(3,1fr);gap:8px}',
      '#sheet .sh-acts button{min-height:46px;border-radius:12px;font-size:14px;font-weight:700}',
      '#shInfo{margin:8px 0;padding:10px 12px;border:1px solid #d9c48a;border-radius:12px;background:#fffdf6;font-size:14px;line-height:1.9}',
      '#shRecRow{display:flex;align-items:center;gap:8px;margin:8px 0}',
      '#shRecSel{flex:1;height:42px;border-radius:10px;font-family:inherit;font-size:14px;border:1px solid #c9a94a;background:#fffdf6;color:#3b2f12}'
    ].join('');
    document.head.appendChild(s);
  }
  function buildBar() {
    if ($('noorTb')) return true;
    var pv = $('prev'), nx = $('next');
    if (!pv || !nx) return false;
    css();
    var bar = document.createElement('div'); bar.id = 'noorTb';
    bar.setAttribute('aria-label', 'أدوات المصحف');
    var r1 = document.createElement('div'); r1.className = 'row';
    var mid = document.createElement('div'); mid.className = 'mid';
    var pg = $('pgNum'), juz = $('juzInfo');
    if (pg) mid.appendChild(pg);
    if (juz) { var sm = document.createElement('small'); sm.appendChild(juz); mid.appendChild(sm); }
    r1.appendChild(pv); r1.appendChild(mid); r1.appendChild(nx);
    var r2 = document.createElement('div'); r2.className = 'row';
    var rec = $('noorRecWrap');
    if (rec) r2.appendChild(rec);
    var jump = document.querySelector('.jumpwrap');
    if (jump) r2.appendChild(jump);
    var memo = $('memoBtn');
    if (memo) r2.appendChild(memo);
    bar.appendChild(r1); bar.appendChild(r2);
    document.body.appendChild(bar);
    return true;
  }
  function curKey() {
    var t = document.querySelector('.tk.sel');
    return t ? t.dataset.k : null;
  }
  function reciter() {
    var rs = $('noorRecSel');
    return (rs && rs.value) || 'Minshawy_Murattal_128kbps';
  }
  function pad(n) { return ('00' + n).slice(-3); }
  var surahAudio = null, surahStop = false;
  function playSurah(btn) {
    var k = curKey(); if (!k) return;
    var s = +k.split(':')[0], total = COUNTS[s - 1] || 0, a = 1;
    if (surahAudio && !surahAudio.paused) { surahStop = true; surahAudio.pause(); btn.textContent = '▶ استمع للسورة'; return; }
    surahStop = false;
    btn.textContent = '⏸ إيقاف السورة';
    (function next() {
      if (surahStop || a > total) { btn.textContent = '▶ استمع للسورة'; return; }
      surahAudio = new Audio('https://everyayah.com/data/' + reciter() + '/' + pad(s) + pad(a) + '.mp3');
      surahAudio.addEventListener('ended', function () { a++; next(); });
      surahAudio.addEventListener('error', function () { a++; next(); });
      surahAudio.play().catch(function () { btn.textContent = 'تعذّر التشغيل'; });
    })();
  }
  function enhanceSheet() {
    var acts = document.querySelector('#sheet .sh-acts');
    if (!acts || $('shSurah')) return !!acts;
    var play = $('shPlay'); if (play) play.textContent = '▶ استمع للآية';
    var copy = $('shCopy'); if (copy) copy.textContent = 'نسخ';
    function btn(id, label, fn) {
      var b = document.createElement('button'); b.id = id; b.type = 'button'; b.textContent = label;
      b.addEventListener('click', function () { fn(b); }); acts.appendChild(b); return b;
    }
    btn('shSurah', '▶ استمع للسورة', playSurah);
    btn('shInfoBtn', 'معلومات الآية', function () {
      var k = curKey(); if (!k) return;
      var v = k.split(':');
      var box = $('shInfo');
      if (!box) { box = document.createElement('div'); box.id = 'shInfo'; acts.parentNode.insertBefore(box, acts); }
      box.hidden = !box.hidden;
      box.textContent = ($('shTitle') ? $('shTitle').textContent : '') + ' · ' +
        ($('juzInfo') ? $('juzInfo').textContent : '') + ' · ' +
        ($('pgNum') ? $('pgNum').textContent : '') + ' · رقم السورة ' + v[0] + '، الآية ' + v[1] + ' من ' + (COUNTS[+v[0] - 1] || '');
    });
    btn('shSave', 'حفظ الآية', function (b) {
      var k = curKey(); if (!k) return;
      try {
        var arr = JSON.parse(localStorage.getItem('noor.savedAyahs') || '[]');
        if (arr.indexOf(k) < 0) arr.push(k);
        localStorage.setItem('noor.savedAyahs', JSON.stringify(arr));
      } catch (e) {}
      b.textContent = 'تم الحفظ ✓';
      setTimeout(function () { b.textContent = 'حفظ الآية'; }, 1500);
    });
    btn('shShare', 'مشاركة', function (b) {
      var t = ($('shTitle') ? $('shTitle').textContent + '\n' : '') + ($('shText') ? $('shText').textContent : '');
      if (navigator.share) { navigator.share({ title: 'نور الإسلام', text: t, url: location.href }).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(t + '\n' + location.href); b.textContent = 'تم النسخ ✓'; setTimeout(function () { b.textContent = 'مشاركة'; }, 1500); }
    });
    var row = document.createElement('div'); row.id = 'shRecRow';
    var lb = document.createElement('label'); lb.textContent = 'القارئ'; lb.setAttribute('for', 'shRecSel');
    var sel = document.createElement('select'); sel.id = 'shRecSel';
    var main = $('noorRecSel');
    if (main) {
      for (var i = 0; i < main.options.length; i++) {
        var o = document.createElement('option');
        o.value = main.options[i].value; o.textContent = main.options[i].textContent;
        if (main.options[i].value === main.value) o.selected = true;
        sel.appendChild(o);
      }
    }
    sel.addEventListener('change', function () {
      if (main) { main.value = sel.value; main.dispatchEvent(new Event('change')); }
    });
    row.appendChild(lb); row.appendChild(sel);
    acts.parentNode.insertBefore(row, acts);
    return true;
  }
  document.addEventListener('click', function (e) {
    var tk = e.target.closest && e.target.closest('.tk');
    if (!tk) return;
    setTimeout(function () {
      var sh = $('sheet');
      if (sh) { sh.hidden = false; document.body.classList.add('sheet-open'); enhanceSheet(); }
    }, 60);
  });
  function boot() { buildBar(); enhanceSheet(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  var tries = 0;
  var iv = setInterval(function () { boot(); if (++tries > 40) clearInterval(iv); }, 300);
})();
