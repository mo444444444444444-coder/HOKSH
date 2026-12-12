/* v551: المعنى الإجمالي للسورة — يُحمَّل عند الطلب فقط، من التفسير الميسر */
(function () {
  'use strict';
  var DATA_URL = '../data/surah-intro.json';
  var LS_KEY = 'noor_surah_intro_v1';
  var data = null, loading = null, panel, body, titleEl, btn, obs = null;
  var reqSurah = 0, reqPage = 0, wantIntro = false;
  try {
    var qs = new URLSearchParams(location.search);
    if (qs.get('intro') === '1') { wantIntro = true; reqSurah = parseInt(qs.get('s'), 10) || 0; }
  } catch (e) {}

  function lsGet() { try { var v = localStorage.getItem(LS_KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(o) { try { localStorage.setItem(LS_KEY, JSON.stringify(o)); } catch (e) {} }

  function load() {
    if (data) return Promise.resolve(data);
    if (loading) return loading;
    var cached = lsGet();
    if (cached && cached.items && cached.src) { data = cached; return Promise.resolve(data); }
    loading = fetch(DATA_URL, { cache: 'force-cache' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) { data = j; lsSet(j); loading = null; return j; })
      .catch(function (e) { loading = null; throw e; });
    return loading;
  }

  function curSurah() {
    var el = document.querySelector('#pageBody .mw[data-k],#pageBody .aya[data-k]');
    if (!el) return 0;
    return parseInt(String(el.getAttribute('data-k')).split(':')[0], 10) || 0;
  }
  function surahName(sn) {
    try { var m = window.NOOR_READER && window.NOOR_READER.meta(); if (m && m[sn - 1] && m[sn - 1].name) return m[sn - 1].name; } catch (e) {}
    return 'سورة ' + sn;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function render(text) {
    var out = [], paras = String(text).split(/\n{2,}/), bullets = null;
    function flush() { if (bullets) { out.push('<ul>' + bullets.join('') + '</ul>'); bullets = null; } }
    paras.forEach(function (par) {
      par = par.trim();
      if (!par) return;
      var lines = par.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      if (!lines.length) return;
      var allBullets = lines.every(function (l) { return l.charAt(0) === '\u2022'; });
      if (allBullets) {
        if (!bullets) bullets = [];
        lines.forEach(function (l) { bullets.push('<li>' + esc(l.replace(/^\u2022\s*/, '')) + '</li>'); });
        return;
      }
      flush();
      if (lines.length === 1 && lines[0].length < 40 && !/[.:\u06D4]$/.test(lines[0])) {
        out.push('<h5>' + esc(lines[0]) + '</h5>');
      } else {
        out.push('<p>' + esc(par).replace(/\n/g, '<br>') + '</p>');
      }
    });
    flush();
    body.innerHTML = out.join('');
  }

  function pageNow() { try { return window.NOOR_READER && window.NOOR_READER.page ? window.NOOR_READER.page() : 0; } catch (e) { return 0; } }

  function paint() {
    var sn = curSurah();
    if (reqSurah && (!reqPage || pageNow() === reqPage)) sn = reqSurah;
    if (!sn) { titleEl.textContent = 'المعنى الإجمالي'; body.innerHTML = '<p class="sintro-note">افتح صفحة من المصحف أولًا.</p>'; return; }
    titleEl.textContent = surahName(sn);
    body.innerHTML = '<p class="sintro-note">جارٍ تحميل المعنى الإجمالي…</p>';
    load().then(function (d) {
      if (!panel.classList.contains('open')) return;
      if (curSurah() !== sn) { paint(); return; }
      var t = d.items && d.items[String(sn)];
      if (!t) { body.innerHTML = '<p class="sintro-note">لا يوجد معنى إجمالي لهذه السورة في هذا المصدر.</p>'; return; }
      render(t);
      body.insertAdjacentHTML('beforeend', '<p class="sintro-src">المصدر: ' + esc(d.src) + ' — منقول كما هو دون تعديل.</p>');
    }).catch(function () {
      body.innerHTML = '<p class="sintro-note">تعذر تحميل المعنى الإجمالي — يحتاج اتصالًا أول مرة ثم يعمل دون اتصال.</p>';
    });
  }

  function open() {
    panel.hidden = false;
    panel.classList.add('open');
    paint();
    if (!obs && window.MutationObserver) {
      obs = new MutationObserver(function () { if (panel.classList.contains('open')) paint(); });
      obs.observe(document.getElementById('pageBody'), { childList: true, subtree: false });
    }
  }
  function close() { panel.classList.remove('open'); panel.hidden = true; }

  function makeBtn(cls, label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls || '';
    b.id = 'introBtn';
    b.title = 'المعنى الإجمالي للسورة';
    b.textContent = label;
    b.addEventListener('click', function () { panel.classList.contains('open') ? close() : open(); });
    return b;
  }

  function place() {
    /* الموبايل: القسم داخل لوحة إعدادات القارئ (v440) — بجوار قسم التفسير */
    var panelSheet = document.querySelector('#r440Sheet .r440-panel');
    if (panelSheet && !document.getElementById('introSheetBtn')) {
      var sec = document.createElement('div');
      sec.className = 'r440-sec';
      sec.id = 'introSec';
      sec.innerHTML = '<div class="r440-lbl">معنى السورة</div>';
      var b = document.createElement('button');
      b.type = 'button';
      b.id = 'introSheetBtn';
      b.className = 'sintro-sheetbtn';
      b.textContent = 'المعنى الإجمالي للسورة';
      b.addEventListener('click', function () {
        var sh = document.getElementById('r440Sheet');
        if (sh) sh.classList.remove('open');
        setTimeout(open, 130);
      });
      sec.appendChild(b);
      var tafSec = null;
      Array.prototype.forEach.call(panelSheet.querySelectorAll('.r440-sec'), function (x) {
        var l = x.querySelector('.r440-lbl');
        if (!tafSec && l && l.textContent.trim() === 'التفسير') tafSec = x;
      });
      if (tafSec && tafSec.parentNode) tafSec.parentNode.insertBefore(sec, tafSec.nextSibling);
      else panelSheet.appendChild(sec);
    }
    /* سطح المكتب: زر في شريط المصحف */
    var anchor = document.getElementById('surahInfo');
    var bar = document.querySelector('.mushaf-bar .navb') || document.querySelector('.mushaf-bar');
    if (!document.getElementById('introBtn') && bar && !document.querySelector('.r440-top')) {
      var d = makeBtn('', 'المعنى الإجمالي');
      if (anchor && anchor.parentNode && anchor.parentNode.className.indexOf('r440') < 0) {
        anchor.parentNode.insertBefore(d, anchor.nextSibling);
      } else {
        bar.appendChild(d);
      }
    }
    if (!panel) buildPanel();
  }

  function buildPanel() {
    if (document.getElementById('sintro')) { panel = document.getElementById('sintro'); }
    else {
      panel = document.createElement('aside');
      panel.id = 'sintro';
      panel.hidden = true;
      panel.setAttribute('aria-label', 'المعنى الإجمالي للسورة');
      panel.innerHTML =
        '<div class="sintro-head"><b id="sintroTitle">المعنى الإجمالي</b>' +
        '<button class="sintro-x" type="button" aria-label="إغلاق"><i class=ni-x></i></button></div>' +
        '<div class="sintro-body" id="sintroBody"></div>';
      document.body.appendChild(panel);
      panel.querySelector('.sintro-x').addEventListener('click', close);
    }
    body = panel.querySelector('#sintroBody');
    titleEl = panel.querySelector('#sintroTitle');
  }

  function waitForPage() {
    return new Promise(function (res) {
      var n = 0;
      (function tick() {
        if (curSurah() || n > 40) return res();
        n++;
        setTimeout(tick, 150);
      })();
    });
  }

  function boot() {
    buildPanel();
    place();
    if (wantIntro) {
      waitForPage().then(function () { reqPage = pageNow(); open(); });
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    if (window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; place(); }, 250);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.NOOR_SURAH_INTRO = { open: open, close: close };
})();
