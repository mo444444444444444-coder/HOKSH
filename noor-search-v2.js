/* نور الإسلام — بحث موحّد (v2): القرآن + الحديث + الأذكار + الفقه + مواضيع الموسوعة
   الفهرس (search-index-v2.json) إحالات فقط — مفيش نص قرآني مخزّن فيه. */
(function () {
  'use strict';
  var ss = document.scripts, me = null, i;
  for (i = 0; i < ss.length; i++) if (/noor-search-v2\.js/.test(ss[i].src)) me = ss[i];
  var ROOT = me ? me.src.replace(/noor-search-v2\.js(\?.*)?$/, '') : './';

  var IDX = null, pages = null, meta = null, surahNames = null;
  var src = { quran: null, hadith: null, adhkar: null, fiqh: null, topics: null };
  var busy = {}, asked = {};

  function norm(s) {
    return (s || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/[\u0624\u0646]/g, '\u0621')
      .replace(/[^\u0621-\u064A0-9 ]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function skel(s) { return norm(s).replace(/\u0627/g, ''); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cut(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  /* ---------- تحميل الفهرس ---------- */
  function loadIndex(cb) {
    if (IDX) return cb();
    if (busy.idx) { setTimeout(function () { loadIndex(cb); }, 60); return; }
    busy.idx = 1;
    fetch(ROOT + 'search-index-v2.json', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) {
      IDX = j;
      var pg = j.quranPages || '';
      pages = new Array(6236);
      for (var k = 0; k < 6236; k++) pages[k] = parseInt(pg.substr(k * 2, 2), 36);
      busy.idx = 0; loadMeta(cb);
    }).catch(function () { busy.idx = 0; cb(); });
  }
  function loadMeta(cb) {
    if (meta) return cb();
    fetch(ROOT + 'quran/data/meta.json', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (m) {
      meta = m; surahNames = {}; var off = 0;
      for (var x = 0; x < m.length; x++) { surahNames[m[x].n] = m[x].name; m[x].off = off; off += m[x].ayahs; }
      cb();
    }).catch(function () { meta = []; surahNames = {}; cb(); });
  }

  function loadSrc(key, cb) {
    if (src[key]) return cb();
    if (busy[key]) { setTimeout(function () { loadSrc(key, cb); }, 60); return; }
    if (!IDX || !IDX.sources || !IDX.sources[key]) return cb();
    busy[key] = 1;
    var f = IDX.sources[key].file;
    fetch(ROOT + f, { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (d) {
      var rows = [];
      if (key === 'quran') {
        for (var q = 0; q < d.length; q++) {
          var pair = d[q], ref = pair[0], txt = pair[1] || '';
          rows.push({ k: 'quran', ref: ref, n: norm(txt), n2: skel(txt) });
        }
      } else if (key === 'topics') {
        for (var t = 0; t < d.length; t++) rows.push({ k: 'topic', t: d[t].t || '', d: d[t].d || '', u: d[t].u || '', i: d[t].i || '', n: norm((d[t].t || '') + ' ' + (d[t].i || '')) });
      } else if (d.books && d.items && d.items.length && Object.prototype.toString.call(d.items[0]) === '[object Array]') {
        for (var q2 = 0; q2 < d.items.length; q2++) {
          var it2 = d.items[q2], bn2 = (d.books && d.books[it2[0]]) || it2[0];
          rows.push({ k: 'hadith', b: bn2, num: it2[1], c: it2[2] || '', t: it2[3] || '', dt: it2[4] || '', n: norm((it2[3] || '') + ' ' + (it2[2] || '')) });
        }
      } else {
        var it = (d.items || []);
        for (var z = 0; z < it.length; z++) {
          var o = it[z];
          rows.push({ k: key, b: o.bn || o.b || '', num: o.n, c: o.c || '', t: o.t || '', g: o.g || '', rc: o.rc || '', n: norm((o.t || '') + ' ' + (o.c || '')) });
        }
      }
      src[key] = rows; busy[key] = 0; cb();
      if (key === 'hadith' && wantExtras) loadExtras();
    }).catch(function () { busy[key] = 0; cb(); });
  }

  /* ---------- البحث ---------- */
  function score(row, toks, toks2) {
    var n = row.n || '', s = 0, i2, p;
    for (i2 = 0; i2 < toks.length; i2++) {
      p = n.indexOf(toks[i2]);
      if (p < 0) { s = -1; break; }
      s += (p === 0 ? 6 : (n.charAt(p - 1) === ' ' ? 4 : 2));
    }
    if (s >= 0) return s;
    /* الرسم العثماني بيكتب بعض الكلمات بشكل مختلف (سبحٰن <i class=ni-left></i> سبحن) */
    var m = row.n2 || '';
    if (!m) return 0;
    s = 0;
    for (i2 = 0; i2 < toks2.length; i2++) {
      p = m.indexOf(toks2[i2]);
      if (p < 0) return 0;
      s += (p === 0 ? 4 : (m.charAt(p - 1) === ' ' ? 3 : 1));
    }
    return s;
  }
  function collect(q, limit) {
    var toks = norm(q).split(' ').filter(Boolean);
    if (!toks.length) return [];
    var toks2 = toks.map(function (t) { return t.replace(/\u0627/g, ''); });
    var out = [], key;
    for (key in src) {
      if (!src[key]) continue;
      var arr = src[key], hits = 0;
      for (var r = 0; r < arr.length && hits < 60; r++) {
        var sc = score(arr[r], toks, toks2);
        if (sc) { out.push({ row: arr[r], sc: sc }); hits++; }
      }
    }
    out.sort(function (a, b) { return b.sc - a.sc; });
    return out.slice(0, limit);
  }

  function link(row) {
    if (row.k === 'quran') {
      var p = row.ref.split(':'), sn = +p[0], an = +p[1];
      var page = 1;
      if (pages && meta && meta[sn - 1]) page = pages[meta[sn - 1].off + (an - 1)] || meta[sn - 1].page || 1;
      return ROOT + 'quran/read/?p=' + page;
    }
    if (row.k === 'topic') return ROOT + row.u;
    if (row.k === 'hadith') return ROOT + 'index.html#hadith';
    if (row.k === 'adhkar') return ROOT + 'index.html#adhkar';
    if (row.k === 'fiqh') return ROOT + 'index.html#fiqh';
    return ROOT;
  }
  function title(row) {
    if (row.k === 'quran') {
      var p = row.ref.split(':'), sn = +p[0];
      var nm = (surahNames && surahNames[sn]) ? surahNames[sn] : ('سورة ' + sn);
      return nm + ' — الآية ' + arNum(p[1]);
    }
    if (row.k === 'topic') return row.t;
    if (row.k === 'hadith') return (row.b || 'حديث') + ' — حديث ' + arNum(row.num || '') + (row.c ? ' · ' + row.c : '');
    if (row.k === 'adhkar') return (row.b || 'ذكر') + ' — ' + arNum(row.num || '') + (row.c ? ' · ' + row.c : '');
    if (row.k === 'fiqh') return (row.b || 'مسألة') + ' — ' + arNum(row.num || '') + (row.c ? ' · ' + row.c : '');
    return '';
  }
  var KIND_LABEL = { quran: 'القرآن الكريم', hadith: 'السنة والحديث', adhkar: 'الأذكار', fiqh: 'الفقه والأحكام', topic: 'موضوع' };
  function card(hit) {
    var row = hit.row, a = el('a', 'v2-card');
    a.href = link(row);
    var body = '';
    if (row.k === 'quran') body = '<span class="v2-k">' + KIND_LABEL.quran + '</span>';
    else if (row.k === 'topic') body = '<span class="v2-k">' + (row.d ? esc(row.d) : KIND_LABEL.topic) + '</span><p>' + esc(cut(row.i, 130)) + '</p>';
    else body = '<span class="v2-k" style="color:#4a3510!important;-webkit-text-fill-color:#4a3510!important;background:#f4e9cf!important;border:1px solid #d9c48a;border-radius:7px;padding:2px 7px;font-weight:700">' + KIND_LABEL[row.k] + '</span><p>' + esc(cut(row.dt || row.t, 150)) + '</p>';
    a.innerHTML = '<b>' + esc(title(row)) + '</b>' + body + '<span class="v2-go">افتح <i class=ni-left></i></span>';
    return a;
  }

  /* ---------- واجهة صفحة البحث ---------- */
  var box = null, input = null, timer = null, lastQ = '';
  var FILTERS = [['all', 'الكل'], ['quran', 'القرآن'], ['hadith', 'الحديث'], ['adhkar', 'الأذكار'], ['fiqh', 'الفقه'], ['topic', 'المواضيع']];
  var activeFilter = 'all', lastHits = [], lastPending = 0;
  function ensureBox() {
    if (box && document.body.contains(box)) return box;
    var old = document.getElementById('globalResults');
    if (!old || !old.parentNode) return null;
    box = document.getElementById('v2Results');
    if (!box) {
      box = el('div', 'v2-results');
      box.id = 'v2Results';
      box.setAttribute('aria-live', 'polite');
      old.parentNode.insertBefore(box, old.nextSibling);
    }
    return box;
  }
  function renderPage(q) {
    var b = ensureBox(); if (!b) return;
    if (!q) {
      var SUG = ['الصلاة','الوضوء','الزكاة','الصيام','الحج','بر الوالدين','السيرة النبوية','التفسير','الأذكار','الرقائق','يوم القيامة','آية الكرسي'];
      b.innerHTML = '<div class="v2-empty-card"><b>ابحث في الموسوعة والقرآن والحديث</b>'
        + '<span>اكتب أي كلمة، فصحى أو عامية. البحث يتجاوز الهمزات والتشكيل والتاء المربوطة وصور الكتابة المختلفة.</span>'
        + '<em>اقتراحات جاهزة — اضغط للبحث:</em><div class="v2-chips">'
        + SUG.map(function (x) { return '<button type="button" class="v2-chip" data-sq="' + esc(x) + '">' + esc(x) + '</button>'; }).join('')
        + '</div></div>';
      if (!b.dataset.sqBound) {
        b.dataset.sqBound = '1';
        b.addEventListener('click', function (e) {
          var t2 = e.target && e.target.closest ? e.target.closest('[data-sq]') : null;
          if (!t2) return;
          var qq = t2.getAttribute('data-sq');
          if (input) { input.value = qq; try { input.focus(); } catch (_) {} }
          lastQ = qq; renderPage(qq);
        });
      }
      return;
    }
    wantExtras = true;
    loadIndex(function () {
      if (wantExtras) loadExtras();
      var want = ['hadith', 'adhkar', 'fiqh', 'topics'];
      if (q.replace(/\s/g, '').length >= 3) want.push('quran');
      paint(b, q, collect(q, 80), want.length - want.filter(function (k) { return !!src[k]; }).length);
      want.forEach(function (k) {
        loadSrc(k, function () {
          if (!input || input.value.trim() !== q) return;
          var left = want.filter(function (k2) { return !src[k2]; }).length;
          paint(b, q, collect(q, 80), left);
        });
      });
    });
  }
  function paint(b, q, hits, pending) {
    lastHits = hits || []; lastPending = pending || 0;
    if (!lastHits.length) {
      var keepBar = '';
      b.innerHTML = keepBar + (lastPending > 0
        ? '<div class="v2-empty">جارٍ البحث في النصوص…</div>'
        : '<div class="v2-empty">مفيش نتائج في النصوص لكلمة «' + esc(q) + '» — جرّب كلمة تانية أو افتح المواضيع فوق.</div>');
      return;
    }
    var counts = { all: lastHits.length, quran: 0, hadith: 0, adhkar: 0, fiqh: 0, topic: 0 };
    lastHits.forEach(function (h) { counts[h.row.k] = (counts[h.row.k] || 0) + 1; });
    if (activeFilter !== 'all' && !counts[activeFilter]) activeFilter = 'all';
    var shown = activeFilter === 'all' ? lastHits : lastHits.filter(function (h) { return h.row.k === activeFilter; });

    b.innerHTML = '<div class="v2-head">نتائج البحث في النصوص <span>' + arNum(lastHits.length) + '</span></div>' +
      '<div class="v2-filters" role="tablist" aria-label="تصفية النتائج حسب النوع"></div>' +
      '<div class="v2-grid"></div>';
    var bar = b.querySelector('.v2-filters');
    FILTERS.forEach(function (f) {
      var n = counts[f[0]] || 0;
      if (f[0] !== 'all' && !n) return;
      var chip = el('button', 'v2-chip' + (activeFilter === f[0] ? ' on' : ''));
      chip.type = 'button';
      chip.setAttribute('role', 'tab');
      chip.setAttribute('aria-selected', activeFilter === f[0] ? 'true' : 'false');
      chip.innerHTML = esc(f[1]) + '<i>' + arNum(n) + '</i>';
      chip.addEventListener('click', function () { activeFilter = f[0]; paint(b, q, lastHits, lastPending); });
      bar.appendChild(chip);
    });
    var grid = b.querySelector('.v2-grid');
    shown.slice(0, 40).forEach(function (h) { grid.appendChild(card(h)); });
  }

  function boot() {
    input = document.getElementById('globalSearch');
    if (input) ensureBox();
    try { renderPage(''); } catch (e) {}
    /* تفويض على مستوى الصفحة: القسم بيتعاد بناؤه أحيانًا فالعنصر نفسه بيتغيّر */
    document.addEventListener('input', function (e) {
      var t = e.target;
      if (!t || t.id !== 'globalSearch') return;
      input = t;
      var q = t.value.trim();
      clearTimeout(timer);
      timer = setTimeout(function () { if (q !== lastQ) { lastQ = q; renderPage(q); } }, 90);
    }, true);
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-go="search"], #globalSearchBtn');
      if (b) { setTimeout(function () { input = document.getElementById('globalSearch'); ensureBox(); }, 60); }
    }, true);
    patchHint();
    hookModal();
    /* v777: مفيش تحميل فهارس في الخلفية وقت فتح الصفحة — التحميل يبدأ بلمسة البحث */
  }

  /* ---------- فهارس كتب السنن: بتتحمّل وقت الحاجة بس (حجمها كبير) ---------- */
  var wantExtras = false, extrasStarted = false;
  function loadExtras() {
    if (extrasStarted || !IDX || !src.hadith) return;
    extrasStarted = true;
    var ex = (IDX.sources && IDX.sources.hadith && IDX.sources.hadith.extra) || [];
    ex.forEach(function (f) {
      fetch(ROOT + f, { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (d2) {
        if (!d2 || !d2.items) return;
        var bx = d2.books || {};
        for (var q3 = 0; q3 < d2.items.length; q3++) {
          var i3 = d2.items[q3];
          src.hadith.push({ k: 'hadith', b: bx[i3[0]] || i3[0], num: i3[1], c: i3[2] || '', t: i3[3] || '', dt: i3[4] || '', n: norm((i3[3] || '') + ' ' + (i3[2] || '')) });
        }
        if (input && input.value.trim() === lastQ && lastQ) renderPage(lastQ);
      }).catch(function () {});
    });
  }

  /* ---------- تحميل مسبق ذكي: الفهرس والملفات تجهز قبل ما المستخدم يكتب ---------- */
  var pre = { done: false, on: false };
  function netOk() {
    var c = navigator.connection || {};
    if (c.saveData) return false;          /* نحترم وضع توفير البيانات */
    return true;
  }
  function prefetch() {
    if (pre.done) return; pre.done = true;
    loadIndex(function () {
      var order = ['hadith', 'adhkar', 'fiqh', 'topics'];
      order.forEach(function (k, ix) {
        setTimeout(function () { loadSrc(k, function () {}); }, 40 * ix);
      });
      setTimeout(function () { loadSrc('quran', function () {}); }, 600);
    });
  }
  function warm() {
    wantExtras = true;
    if (pre.on) { loadExtras(); return; }
    pre.on = true; prefetch();
    setTimeout(function () { if (IDX && src.hadith) loadExtras(); }, 1200);
  }
  /* أول لمسة أو تركيز على خانة البحث = نبدأ التحميل قبل الكتابة */
  document.addEventListener('focusin', function (e) {
    if (e.target && e.target.id === 'globalSearch') warm();
  }, true);
  document.addEventListener('pointerdown', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('#globalSearch,[data-go="search"],#globalSearchBtn')) warm();
  }, true);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) warm();
  }, true);
  /* v777: مفيش تحميل مسبق تلقائي — الفهارس الكبيرة (٢٫٨ ميجا) تتحمّل أول ما المستخدم يلمس البحث بس */
  void netOk;

  /* ---------- تلميح نافذة Ctrl+K (تصحيح النص المضلّل) ---------- */
  function patchHint() {
    var h = document.querySelector('.nq-hint');
    if (h) h.textContent = 'ابحث في مواضيع الموسوعة والنصوص: القرآن، الحديث، الأذكار، الفقه.';
  }
  /* ---------- إضافة نتائج النصوص داخل نافذة Ctrl+K ---------- */
  var obs = null, guard = false;
  function hookModal() {
    if (obs || !window.MutationObserver) return;
    obs = new MutationObserver(function (muts) {
      if (guard) return;
      for (var i3 = 0; i3 < muts.length; i3++) {
        var t = muts[i3].target;
        if (t && t.classList && t.classList.contains('nq-list')) { injectList(t); return; }
        if (t && t.id === 'nqList') { injectList(t); return; }
      }
      patchHint();
      var l = document.getElementById('nqList');
      if (l) { obs.disconnect(); obs.observe(l, { childList: true }); injectList(l); }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  function injectList(list) {
    var inp = document.getElementById('nqInput');
    if (!inp || !list) return;
    var q = inp.value.trim();
    if (!q) return;
    loadIndex(function () {
      ['hadith', 'adhkar', 'fiqh'].forEach(function (k) { loadSrc(k, function () {}); });
      var hits = collect(q, 12);
      if (!hits.length) return;
      guard = true;
      var old = list.querySelector('.nq-v2-wrap');
      if (old) old.remove();
      var wrap = el('li', 'nq-v2-wrap');
      wrap.style.cssText = 'list-style:none;margin:4px 0 0;padding:6px 2px 2px;border-top:1px dashed rgba(150,120,60,.35)';
      wrap.innerHTML = '<div style="font-size:11.5px;opacity:.75;padding:2px 6px 6px">نتائج في النصوص</div>';
      hits.forEach(function (h) {
        var a = el('a'); a.href = link(h.row);
        a.style.cssText = 'display:block;padding:7px 8px;border-radius:9px;text-decoration:none;color:inherit;font-size:12.5px;line-height:1.5';
        a.innerHTML = '<b style="display:block;font-size:12.5px">' + esc(cut(title(h.row), 90)) + '</b><span style="opacity:.75">' + KIND_LABEL[h.row.k] + '</span>';
        a.addEventListener('click', function () { var x = document.querySelector('.nq-x'); if (x) x.click(); });
        wrap.appendChild(a);
      });
      list.appendChild(wrap);
      guard = false;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.NOOR_SEARCH_V2 = { search: function (q, n) { loadIndex(function () { return collect(q, n || 20); }); }, reload: function () { IDX = null; src = {}; } };
})();
