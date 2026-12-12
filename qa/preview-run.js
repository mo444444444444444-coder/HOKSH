window.__NOOR_PATCH={css:"/* noor-polish-v561 — تنفّس أفضل للكروت على الموبايل (إضافي، مش بيحذف أي قاعدة) */\n@media (max-width: 560px){\n  .noor-path-card{padding:16px 18px}\n  .content-card{padding-top:14px;padding-bottom:14px}\n  .content-card h3{line-height:1.55}\n  .prophet-card button,.noor-interactive-actions button{min-height:40px}\n  .evidence{line-height:1.75}\n}\n", js:"/* noor-typography-v561 — حد أدنى لمقاس النصوص على الموبايل (بيدوّر على النص الفعلي بس) */\n(function () {\n  'use strict';\n  if (window.innerWidth > 560) return;\n  var MIN = 12.5, BADGE = 11.5;\n  var SKIP = /^(SCRIPT|STYLE|LINK|META|OPTION|svg|path|IMG)$/;\n  function fix(el) {\n    if (!el || el.nodeType !== 1 || SKIP.test(el.tagName)) return;\n    var t = el.textContent || '';\n    if (t.trim().length < 3 || el.children.length) return;\n    var cs = getComputedStyle(el);\n    if (cs.display === 'none' || cs.visibility === 'hidden') return;\n    var fs = parseFloat(cs.fontSize);\n    if (!(fs > 0)) return;\n    var isBadge = el.closest && (el.closest('.badge') || el.classList.contains('badge') || el.classList.contains('eyebrow'));\n    var target = isBadge ? BADGE : MIN;\n    if (fs < target) {\n      el.style.setProperty('font-size', target + 'px', 'important');\n      if (parseFloat(cs.lineHeight) < target * 1.5) el.style.setProperty('line-height', '1.65', 'important');\n    }\n  }\n  function sweep(root) {\n    var nodes = root.querySelectorAll ? root.querySelectorAll('p,span,small,b,i,em,strong,li,a,button,div,figcaption,td,th,label,h1,h2,h3,h4,h5,h6') : [];\n    for (var i = 0; i < nodes.length; i++) fix(nodes[i]);\n  }\n  function idle(fn) { (window.requestIdleCallback || function (f) { setTimeout(f, 60); })(fn, { timeout: 1200 }); }\n  var queued = false;\n  function run() {\n    if (queued) return; queued = true;\n    idle(function () { queued = false; try { sweep(document.body); } catch (e) {} });\n  }\n  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });\n  else run();\n  // محتوى بيتضاف بعدين (المكتبة/البحث)\n  try {\n    var mo = new MutationObserver(function (muts) {\n      for (var i = 0; i < muts.length; i++) if (muts[i].addedNodes.length) { run(); return; }\n    });\n    mo.observe(document.documentElement, { childList: true, subtree: true });\n  } catch (e) {}\n  window.addEventListener('load', run);\n})();\n"};
/* فحص حي لموقع نور الإسلام — يُحمَّل داخل الصفحة عبر execute-js
   الاستخدام: await NOOR_QA.runAll(frame, 'https://mo444444444444444-coder.github.io')
   بيرجّع لكل صفحة: {page, pass[], fail[], ms} */
(function () {
  var PAGES = [
    '/HOKSH/',
    '/HOKSH/quran/',
    '/HOKSH/quran/read/?p=554',
    '/HOKSH/adhan/',
    '/HOKSH/library/',
    '/HOKSH/shorts/',
    '/HOKSH/developer/'
  ];

  function isOverlay(el) {
    try {
      var cs = el.ownerDocument.defaultView.getComputedStyle(el);
      if (cs.position === 'fixed' || cs.position === 'sticky') return true;
      if (cs.display === 'none' || cs.visibility === 'hidden') return true;
      var r = el.getBoundingClientRect();
      if (r.width * r.height < 400) return true;
    } catch (e) {}
    return false;
  }

  function overlapScan(doc) {
    var els = [].slice.call(doc.querySelectorAll('img,figure,.card,section,article,.tile,.scard,.mline'));
    var hits = [];
    for (var i = 0; i < els.length; i++) {
      for (var j = i + 1; j < els.length; j++) {
        var a = els[i], b = els[j];
        if (a.contains(b) || b.contains(a)) continue;
        if (isOverlay(a) || isOverlay(b)) continue;
        var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        var ox = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
        var oy = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        if (ox > 20 && oy > 20) {
          var area = ox * oy;
          var small = Math.min(ra.width * ra.height, rb.width * rb.height);
          if (small > 0 && area / small > 0.35) {
            hits.push((a.className || a.tagName) + ' × ' + (b.className || b.tagName));
          }
        }
      }
    }
    return hits.slice(0, 5);
  }

  function visible(el, w) {
    if (!el) return false;
    try {
      if (w.getComputedStyle(el).display === 'none') return false;
      var r = el.getBoundingClientRect();
      return r.height > 40;
    } catch (e) { return false; }
  }

  // شاشة السبلاش وشاشة الترحيب بتغطي المحتوى بالكامل — لازم نقفلهم قبل فحص التداخل
  function clearSplashAndWelcome(w) {
    var waited = 0;
    return new Promise(function (done) {
      (function step() {
        var d;
        try { d = w.document; } catch (e) { return done(); }
        var sp = d.getElementById('noorSplash');
        var wc = d.getElementById('noorWelcome');
        var spOn = visible(sp, w), wcOn = visible(wc, w);
        try {
          if (spOn) {
            sp.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
            sp.dispatchEvent(new w.PointerEvent('pointerdown', { bubbles: true }));
            if (sp.click) sp.click();
          }
          if (wcOn) {
            var b = wc.querySelector('.welcome-start') || wc.querySelector('button');
            if (b) b.click();
          }
        } catch (e) {}
        if ((!spOn && !wcOn) || waited > 9000) {
          // استنى لحظة عشان الانتقالات تخلص
          return setTimeout(done, 500);
        }
        waited += 300;
        setTimeout(step, 300);
      })();
    });
  }

  // حدود الأداء: أي نشر يتعداها يفشل في البوابة
  var MAX_LOAD_MS = 6000, MAX_REQUESTS = 420;

  function perf(w, out) {
    try {
      var nav = (w.performance.getEntriesByType('navigation') || [])[0] || {};
      var loadMs = Math.round(nav.loadEventEnd || nav.duration || 0);
      if (loadMs > 0 && loadMs <= MAX_LOAD_MS) out.pass.push('load ' + loadMs + 'ms');
      else out.fail.push('load slow: ' + loadMs + 'ms > ' + MAX_LOAD_MS);
      var n = w.performance.getEntriesByType('resource').length;
      if (n <= MAX_REQUESTS) out.pass.push('requests ' + n);
      else out.fail.push('too many requests: ' + n + ' > ' + MAX_REQUESTS);
    } catch (e) { out.fail.push('perf exception: ' + e.message); }
  }

  function base(w, d, out) {
    perf(w, out);
    var sw = d.documentElement.scrollWidth, vw = w.innerWidth;
    if (sw <= vw + 2) out.pass.push('no horizontal scroll');
    else out.fail.push('horizontal scroll ' + sw + ' > ' + vw);
    var ov = overlapScan(d);
    if (!ov.length) out.pass.push('no overlaps');
    else out.fail.push('overlaps: ' + ov.join(' | '));
  }

  function checksFor(path) {
    return async function (w, d, out) {
      base(w, d, out);
      if (path === '/HOKSH/' || path === '/HOKSH') {
        var ic = d.getElementById('noorInstallCard');
        if (ic && ic.getBoundingClientRect().height > 20) out.pass.push('install card ' + Math.round(ic.getBoundingClientRect().height) + 'px');
        else out.fail.push('install card missing');
        var mf = d.querySelector('link[rel=manifest]');
        if (mf) out.pass.push('manifest linked'); else out.fail.push('manifest missing');
      }
      if (path.indexOf('/shorts') > -1) {
        var vd = d.querySelectorAll('video');
        if (vd.length > 0) out.pass.push('videos ' + vd.length);
        else out.fail.push('no videos');
        var v0 = vd[0];
        if (v0 && (v0.currentSrc || v0.src)) out.pass.push('video src set'); else out.fail.push('video src missing');
      }
      if (path.indexOf('/quran/read') > -1) {
        var ayas = d.querySelectorAll('.aya,.mw');
        if (ayas.length > 20) out.pass.push('ayahs rendered: ' + ayas.length);
        else out.fail.push('ayahs missing: ' + ayas.length);
        var txt = ayas[0] ? ayas[0].textContent : '';
        if (/[\uFB50-\uFDFF\u0600-\u06FF]/.test(txt)) out.pass.push('uthmani text present');
        else out.fail.push('no uthmani text');
        var target = d.querySelector('.aya,.mw');
        if (target) {
          out.pass.push('ayah targets exist');
          target.click();
          await new Promise(function (r) { setTimeout(r, 1200); });
          // قائمة القراء (12 قارئ) لازم تكون متاحة من صفحة القراءة
          try {
            var chip = d.querySelector('.r440-chip');
            if (!chip) {
              var bs = d.querySelectorAll('.r440-top button,.r440-btn');
              for (var bi = 0; bi < bs.length; bi++) { if ((bs[bi].innerHTML || '').indexOf('<i class=ni-menu></i>') > -1) { chip = bs[bi]; break; } }
            }
            if (chip) {
              chip.click();
              await new Promise(function (r) { setTimeout(r, 700); });
              var rec = d.getElementById('reciter');
              if (rec && rec.options.length >= 10) out.pass.push('reciters list: ' + rec.options.length);
              else out.fail.push('reciters list missing: ' + (rec ? rec.options.length : 0));
              var taf = d.getElementById('tafSel');
              if (taf && taf.options.length >= 5) out.pass.push('tafsir list: ' + taf.options.length);
              else out.fail.push('tafsir list missing');
              var x = d.querySelector('.r440-panel .r440-x,.r440-panel [class*=close]');
              if (x) x.click();
              await new Promise(function (r) { setTimeout(r, 300); });
            } else out.fail.push('no reader settings trigger');
          } catch (e) { out.fail.push('reciters exception: ' + e.message); }

          // شريحة القارئ لازم تكون ظاهرة على السطح (مش جوه إعدادات)
          try {
            var rb = d.getElementById('recBar'), rc = d.getElementById('recChip');
            if (rb && rc && rb.getBoundingClientRect().height > 20) {
              out.pass.push('reciter bar visible');
              if (w.getComputedStyle(rb).position === 'sticky' || w.getComputedStyle(rb).position === 'fixed') out.pass.push('reciter bar sticky');
              else out.fail.push('reciter bar not sticky');
              rc.click();
              await new Promise(function (r) { setTimeout(r, 600); });
              var n = d.querySelectorAll('#recList [data-r]').length, t = d.querySelectorAll('#tafList [data-t]').length;
              if (n >= 12) out.pass.push('reciter options ' + n); else out.fail.push('reciter options: ' + n);
              if (t >= 5) out.pass.push('tafsir options ' + t); else out.fail.push('tafsir options: ' + t);
              var px = d.getElementById('recX'); if (px) px.click();
              await new Promise(function (r) { setTimeout(r, 250); });
            } else out.fail.push('reciter bar missing');
          } catch (e) { out.fail.push('reciter bar exception: ' + e.message); }

          var sheet = d.getElementById('noorAyaSheet');
          if (sheet && sheet.classList.contains('open')) {
            var acts = sheet.querySelectorAll('[data-act]').length;
            if (acts >= 6) out.pass.push('ayah sheet opens (' + acts + ' actions)');
            else out.fail.push('ayah sheet actions: ' + acts);
            if (sheet.querySelector('.nas-text').textContent.trim().length > 10) out.pass.push('ayah text in sheet');
            else out.fail.push('ayah text empty in sheet');
            var x = sheet.querySelector('.nas-x'); if (x) x.click();
          } else out.fail.push('ayah sheet did not open');
        } else out.fail.push('no ayah targets');
      }
      if (/\/quran\/$/.test(path)) {
        var n = d.querySelectorAll('#sgrid .scard').length;
        if (n === 114) out.pass.push('114 surahs'); else out.fail.push('surah cards: ' + n);
        var inp = d.getElementById('q');
        if (inp) {
          inp.value = 'الكهف';
          inp.dispatchEvent(new w.Event('input', { bubbles: true }));
          var shown = [].slice.call(d.querySelectorAll('#sgrid .scard')).filter(function (e) {
            return !e.classList.contains('hidden');
          }).length;
          if (shown > 0 && shown < 5) out.pass.push('search filters (' + shown + ')');
          else out.fail.push('search filter broken: ' + shown);
          inp.value = '';
          inp.dispatchEvent(new w.Event('input', { bubbles: true }));
        } else out.fail.push('search input missing');
      }
      if (/\/adhan\/$/.test(path)) {
        if (d.getElementById('pushBtn')) out.pass.push('push button present');
        else out.fail.push('push button missing');
        var picks = d.querySelectorAll('.pgrid label').length;
        if (picks >= 5) out.pass.push('prayer toggles: ' + picks);
        else out.fail.push('prayer toggles: ' + picks);
        var hasTime = /\d{1,2}:\d{2}/.test(d.body.innerText);
        if (hasTime) out.pass.push('prayer times text'); else out.fail.push('no prayer time text');
        if (d.getElementById('sound')) out.pass.push('adhan type control');
        else out.fail.push('adhan type control missing');
      }
      if (path === '/HOKSH/') {
        if (d.getElementById('noorPrayerCard')) out.pass.push('prayer card');
        else out.fail.push('prayer card missing');
        var hero = d.querySelector('#home .hero, .noor-hero, #home section');
        if (hero) out.pass.push('hero present'); else out.fail.push('hero missing');
      }
      if (/\/library\/$/.test(path)) {
        var cards = d.querySelectorAll('.grid .card').length;
        if (cards >= 8) out.pass.push('library cards: ' + cards);
        else out.fail.push('library cards: ' + cards);
      }
    };
  }

  function runOne(frame, url) {
    return new Promise(function (resolve) {
      var t0 = Date.now();
      var done = false;
      function finish(r) { if (!done) { done = true; resolve(r); } }
      frame.src = url + (url.indexOf('?') > -1 ? '&' : '?') + 'qa=' + Date.now();
      var waited = 0;
      var iv = setInterval(function () {
        waited += 200;
        var w;
        try { w = frame.contentWindow; } catch (e) { return; }
        if (!w || !w.document || w.document.readyState !== 'complete') {
          if (waited > 25000) { clearInterval(iv); finish({ page: url, pass: [], fail: ['timeout'], ms: Date.now() - t0 }); }
          return;
        }
        clearInterval(iv);
        clearSplashAndWelcome(w).then(function () {
          // معاينة: لو محقون باتش (CSS/JS) نطبّقه قبل الفحص
          try {
            if (window.__NOOR_PATCH) {
              var pd = w.document;
              if (window.__NOOR_PATCH.css) {
                var st = pd.createElement('style'); st.textContent = window.__NOOR_PATCH.css; pd.head.appendChild(st);
              }
              if (window.__NOOR_PATCH.js) {
                var sc = pd.createElement('script'); sc.textContent = window.__NOOR_PATCH.js; pd.head.appendChild(sc);
              }
            }
          } catch (e) {}
          var out = { page: url, pass: [], fail: [], ms: Date.now() - t0 };
          Promise.resolve().then(function(){return checksFor(new URL(url).pathname)(w, w.document, out);})
            .catch(function (e) { out.fail.push('exception: ' + e.message); })
            .then(function(){ finish(out); });
        });
      }, 200);
    });
  }

  window.NOOR_QA = {
    pages: PAGES,
    runOne: runOne,
    runAll: function (frame, origin) {
      var res = [], i = 0;
      return new Promise(function (done) {
        (function next() {
          if (i >= PAGES.length) return done(res);
          var p = PAGES[i++];
          runOne(frame, origin + p).then(function (r) { res.push(r); next(); });
        })();
      });
    }
  };
})();

/* runner: يشغّل الفحص على إطار 360 ويعيد النتيجة */
(async function () {
  if (!document.getElementById('if360')) {
    var c = document.createElement('div');
    c.id = 'cover';
    c.style.cssText = 'position:fixed;inset:0;left:360px;background:#0b2118;z-index:999999';
    document.body.appendChild(c);
    var f = document.createElement('iframe');
    f.id = 'if360';
    f.style.cssText = 'position:fixed;top:0;left:0;width:360px;height:100vh;border:0;z-index:999998;background:#fff';
    document.body.appendChild(f);
  }
  var res = await window.NOOR_QA.runAll(document.getElementById('if360'), 'https://mo444444444444444-coder.github.io');
  return res.map(function (r) {
    return { p: r.page.replace('https://mo444444444444444-coder.github.io', ''), pass: r.pass.length, fail: r.fail, ms: r.ms };
  });
})();
