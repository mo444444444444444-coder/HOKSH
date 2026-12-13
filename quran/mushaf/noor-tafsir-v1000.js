/* نور الإسلام — التفسير v1000
   سبعة تفاسير: الجامع الوجيز · الجلالين · السعدي · الطبري · ابن كثير · القرطبي · البغوي
   البيانات محلية على الموقع: ملف لكل سورة صغيرة، وأجزاء (~٤٠ كيلو) للسور الكبيرة.
   كاش IndexedDB + skeleton فوري + prefetch للجزء اللي بعده. */
(function () {
  'use strict';
  var V = 'v1000';
  if (window.__noorTafsir === V) return;
  window.__noorTafsir = V;

  var SURAH_NAME = ["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];
  var SURAH = ["الفاتحه", "البقره", "العمران", "النساء", "المائده", "الانعام", "الاعراف", "الانفال", "التوبه", "يونس", "هود", "يوسف", "الرعد", "ابراهيم", "الحجر", "النحل", "الاسراء", "الكهف", "مريم", "طه", "الانبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجده", "الاحزاب", "سبا", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشوري", "الزخرف", "الدخان", "الجاثيه", "الاحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعه", "الحديد", "المجادله", "الحشر", "الممتحنه", "الصف", "الجمعه", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقه", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامه", "الانسان", "المرسلات", "النبا", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الاعلي", "الغاشيه", "الفجر", "البلد", "الشمس", "الليل", "الضحي", "الشرح", "التين", "العلق", "القدر", "البينه", "الزلزله", "العاديات", "القارعه", "التكاثر", "العصر", "الهمزه", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الاخلاص", "الفلق", "الناس"];

  var SRC = [
    { id: 'wajiz',     slug: 'ar-tafsir-al-jami-al-wajiz', name: 'الجامع الوجيز', author: 'د. أيمن فاتح آل عامر', lic: 'CC BY-ND 4.0' },
    { id: 'jalalayn',  slug: 'ar-tafsir-al-jalalayn',      name: 'الجلالين',      author: 'جلال الدين المحلي والسيوطي' },
    { id: 'saadi',     slug: 'ar-tafseer-al-saddi',        name: 'السعدي',        author: 'عبد الرحمن بن ناصر السعدي' },
    { id: 'tabari',    slug: 'ar-tafsir-al-tabari',        name: 'الطبري',        author: 'محمد بن جرير الطبري' },
    { id: 'ibnkathir', slug: 'ar-tafsir-ibn-kathir',       name: 'ابن كثير',      author: 'إسماعيل بن عمر بن كثير' },
    { id: 'qurtubi',   slug: 'ar-tafseer-al-qurtubi',      name: 'القرطبي',       author: 'محمد بن أحمد القرطبي' },
    { id: 'baghawi',   slug: 'ar-tafsir-al-baghawi',       name: 'البغوي',        author: 'الحسين بن مسعود البغوي' }
  ];
  var SKEY = 'noor.tafsir';
  var EMPTY = 'لا يوجد تفسير لهذه الآية عند هذا المفسر.';
  var OFFLINE = 'محتاج نت عشان تحمّل التفسير — جرّب تاني.';

  /* ---------------- أدوات ---------------- */
  function norm(s) {
    if (!s) return '';
    return String(s)
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08F0-\u08FF]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[^\u0621-\u064A]/g, '');
  }
  function arNum(s) {
    var map = { '٠': 0, '١': 1, '٢': 2, '٣': 3, '٤': 4, '٥': 5, '٦': 6, '٧': 7, '٨': 8, '٩': 9 };
    var out = '';
    String(s || '').split('').forEach(function (c) { out += (c in map ? map[c] : (/[0-9]/.test(c) ? c : '')); });
    return parseInt(out || '0', 10);
  }
  function arDigits(n) {
    var d = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return String(n).replace(/[0-9]/g, function (c) { return d[+c]; });
  }
  function stripSur(n) {
    return String(n || '').replace(/^سوره/, '').replace(/^سورة/, '');
  }
  function surahNo(name) {
    var n = stripSur(norm(name));
    if (!n || n.length < 3) return 0;
    for (var i = 0; i < SURAH.length; i++) if (SURAH[i] === n) return i + 1;
    var hits = [];
    for (var j = 0; j < SURAH.length; j++) if (SURAH[j].indexOf(n) === 0) hits.push(j + 1);
    return hits.length === 1 ? hits[0] : 0;
  }
  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function rlm(t) {
    return String(t).replace(/\.(?=[\u0621-\u064A])/g, '.\u200F');
  }
  function pad3(n) { n = String(n); while (n.length < 3) n = '0' + n; return n; }

  function fmt(txt, notesArr) {
    var notes = (notesArr || []).slice();
    var body = String(txt || '').replace(/\[\[([\s\S]*?)\]\]/g, function (m, inner) {
      notes.push(inner.trim());
      return '\u200F[' + notes.length + ']\u200F';
    });
    body = esc(rlm(body)).replace(/\{\{(\d+)\}\}/g, function (m, n) {
      return '<sup class="nt-n">\u200F' + n + '\u200F</sup>';
    });
    var html = '<div class="nt-body"><p>' + body.replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>') + '</p></div>';
    if (notes.length) {
      html += '<div class="nt-notes"><div class="nt-notes-h">حاشية</div><ol>';
      notes.forEach(function (n) { html += '<li>' + esc(n) + '</li>'; });
      html += '</ol></div>';
    }
    return html;
  }

  /* ---------------- كاش IndexedDB ---------------- */
  var DB = null;
  function db(cb) {
    if (DB) { cb(DB); return; }
    try {
      var rq = indexedDB.open('noorTafsir', 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('chunks'); };
      rq.onsuccess = function () { DB = rq.result; cb(DB); };
      rq.onerror = function () { cb(null); };
    } catch (e) { cb(null); }
  }
  function cacheGet(k, cb) {
    db(function (d) {
      if (!d) { cb(null); return; }
      try {
        var t = d.transaction('chunks', 'readonly').objectStore('chunks').get(k);
        t.onsuccess = function () { cb(t.result || null); };
        t.onerror = function () { cb(null); };
      } catch (e) { cb(null); }
    });
  }
  function cachePut(k, v) {
    db(function (d) {
      if (!d) return;
      try { d.transaction('chunks', 'readwrite').objectStore('chunks').put(v, k); } catch (e) {}
    });
  }

  function getJSON(url, cb) {
    var done = false;
    var t = setTimeout(function () { if (!done) { done = true; cb('timeout'); } }, 25000);
    fetch(url).then(function (r) {
      if (r.status === 404) throw new Error('404');
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) { if (!done) { done = true; clearTimeout(t); cb(null, j); } })
      .catch(function (e) { if (!done) { done = true; clearTimeout(t); cb(String((e && e.message) || e)); } });
  }

  /* v1023: إعادة محاولة واحدة بكاش-باستر — GitHub Pages بيرجّع 504 متقطّع على ملفات كبيرة (الجلالين 136KB) */
  function getJSON2(url, cb) {
    getJSON(url, function (e, j) {
      if (!e || e === '404') { cb(e, j); return; }
      getJSON(url + (url.indexOf('?') < 0 ? '?' : '&') + 'r=' + Date.now(), cb);
    });
  }

  /* ---------------- الجلب ---------------- */
  /* يرجّع {text, notes} أو '' لو الآية مش موجودة، أو err */
  function loadAyah(src, s, a, cb) {
    var base = 'tafsir/' + src.slug + '/' + pad3(s);
    var take = function (obj) {
      var ay = obj && obj.ayahs ? obj.ayahs[String(a)] : null;
      if (!ay) { cb(null, { text: '', notes: [] }); return; }
      cb(null, { text: ay.text || '', notes: ay.notes || [] });
    };
    // ١) ملف سورة كامل (السور الصغيرة)
    var singleKey = 'single:' + src.slug + ':' + s;
    cacheGet(singleKey, function (hit) {
      if (hit) { take(hit); return; }
      getJSON2(base + '.json', function (err, j) {
        if (!err) { cachePut(singleKey, j); take(j); return; }
        if (err === '404') { /* مفيش ملف سورة كامل — نروح للفهرس */ } else if (err) { /* أي خطأ تاني (504/شبكة): برضه نجرّب الفهرس المقسم بدل ما نفشل */ }
        // ٢) سورة مقسمة: اقرأ الفهرس واجيب الجزء اللي فيه الآية
        var idxKey = 'idx:' + src.slug + ':' + s;
        cacheGet(idxKey, function (ih) {
          var afterIdx = function (idx) {
            var pick = null;
            (idx.chunks || []).forEach(function (c) { if (a >= c.first && a <= c.last) pick = c; });
            if (!pick) { cb(null, { text: '', notes: [] }); return; }
            var ck = 'chunk:' + src.slug + ':' + s + ':' + pick.file;
            cacheGet(ck, function (ch) {
              if (ch) { take(ch); window.__ntNext = { src: src, s: s, idx: idx, file: pick.file }; return; }
              getJSON2(base + '/' + pick.file, function (e2, o) {
                if (e2) { cb(e2); return; }
                cachePut(ck, o);
                window.__ntNext = { src: src, s: s, idx: idx, file: pick.file };
                take(o);
              });
            });
          };
          if (ih) { afterIdx(ih); return; }
          getJSON2(base + '/index.json', function (e3, idx) {
            if (e3) { cb(e3); return; }
            cachePut(idxKey, idx);
            afterIdx(idx);
          });
        });
      });
    });
  }

  function prefetch() {
    var n = window.__ntNext;
    if (!n) return;
    var list = (n.idx.chunks || []), i = -1;
    list.forEach(function (c, k) { if (c.file === n.file) i = k; });
    if (i < 0 || i + 1 >= list.length) return;
    var nxt = list[i + 1];
    var ck = 'chunk:' + n.src.slug + ':' + n.s + ':' + nxt.file;
    cacheGet(ck, function (hit) {
      if (hit) return;
      getJSON('tafsir/' + n.src.slug + '/' + pad3(n.s) + '/' + nxt.file, function (e, o) {
        if (!e) cachePut(ck, o);
      });
    });
  }

  /* ---------------- قراءة الآية من الشيت ---------------- */
  function ctx() {
    var b = document.getElementById('shTaf');
    if (!b) return null;
    var el = b;
    for (var i = 0; i < 10 && el; i++) {
      el = el.parentElement;
      if (!el) break;
      var t = el.textContent || '';
      if (/الآية\s*[0-9٠-٩]/.test(t)) {
        var mS = /سورة\s+([^·•|]+?)\s*(?:·|•|\||:|$)/.exec(t);
        var mA = /الآية\s*([0-9٠-٩]+)/.exec(t);
        var a = mA ? arNum(mA[1]) : 0;
        if (!a) return null;
        var s = 0, name = mS ? mS[1].trim() : '';
        if (name && /^[0-9٠-٩]+$/.test(name)) {
          var num = arNum(name);
          if (num >= 1 && num <= 114) s = num;
        } else if (name) {
          s = surahNo(name);
          if (s) {
            var got = stripSur(norm(name)), want = stripSur(norm(SURAH[s - 1] || ''));
            if (got !== want && got.indexOf(want) !== 0 && want.indexOf(got) !== 0) return null;
          }
        }
        if (!s || !a) return null;
        return { s: s, a: a, label: (SURAH_NAME[s - 1] || SURAH[s - 1] || '') + ' \u2014 \u0627\u0644\u0622\u064a\u0629 ' + arDigits(a) };
      }
    }
    return null;
  }

  /* ---------------- الواجهة ---------------- */
  function css() {
    if (document.getElementById('ntCss')) return;
    var s = document.createElement('style');
    s.id = 'ntCss';
    s.textContent = [
      '@font-face{font-family:"NoorNaskh";src:url("fonts/noto-naskh-arabic-var.woff2") format("woff2");font-weight:400 700;font-display:swap}',
      '@font-face{font-family:"IBM Plex Sans Arabic";src:url("fonts/ibm-plex-sans-arabic-400.woff2") format("woff2");font-weight:400;font-display:swap}',
      '@font-face{font-family:"IBM Plex Sans Arabic";src:url("fonts/ibm-plex-sans-arabic-700.woff2") format("woff2");font-weight:700;font-display:swap}',
      '#ntPanel{position:fixed;left:0;right:0;bottom:0;top:auto;max-height:86vh;z-index:2147483000;background:#fffdf6;display:none;flex-direction:column;direction:rtl;border-radius:18px 18px 0 0;box-shadow:0 -10px 40px rgba(20,14,0,.28);font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}',
      '#ntPanel.open{display:flex}',
      '#ntPanel:before{content:"";flex:0 0 auto;width:44px;height:4px;border-radius:3px;background:#d9c07a;margin:8px auto 0}',
      '#ntHead{display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(#f7f0d8,#efe4c4);border-bottom:1px solid #d9c07a}',
      '#ntTitle{font-size:14px;font-weight:700;color:#4a3a10;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#ntClose{border:1px solid #c9a94a;background:#fff;border-radius:10px;padding:6px 12px;font-family:inherit;font-size:14px}',
      '#ntBar{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid #eee4c6;background:#fffdf6}',
      '#ntBar label{font-size:13px;color:#7a6520}',
      '#ntSel{font-family:inherit;font-size:14px;padding:6px 8px;border:1px solid #c9a94a;border-radius:10px;background:#fff;flex:1;max-width:70%}',
      '#ntBody{flex:0 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 18px;font-family:"NoorNaskh","IBM Plex Sans Arabic",serif;font-size:19px;line-height:1.9;color:#241d0c;direction:rtl;text-align:right;unicode-bidi:plaintext}',
      '#ntBody p{margin:0 0 10px;direction:rtl;text-align:right;unicode-bidi:plaintext}',
      '.nt-body{direction:rtl;text-align:right;unicode-bidi:plaintext}',
      '#ntSrc{margin-top:10px;padding-top:8px;border-top:1px dashed #d9c07a;font-size:12px;color:#7a6520;font-family:"IBM Plex Sans Arabic",sans-serif}',
      '.nt-n{font-size:11px;color:#8a6f1e}',
      '.nt-notes{margin-top:12px;background:#fbf7ea;border:1px solid #e8dcb8;border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.9;font-family:"IBM Plex Sans Arabic",sans-serif}',
      '.nt-notes-h{font-weight:700;color:#7a6520;margin-bottom:4px}',
      '.nt-notes ol{margin:0;padding-inline-start:20px}',
      '#ntMsg{color:#7a6520;font-size:14px;font-family:"IBM Plex Sans Arabic",sans-serif}',
      '.nt-sk{height:14px;border-radius:6px;background:linear-gradient(90deg,#eee7d2,#f7f2e4,#eee7d2);margin:0 0 12px;animation:ntp 1.2s infinite}',
      '@keyframes ntp{0%{opacity:.6}50%{opacity:1}100%{opacity:.6}}',
      '#ntRetry{margin-top:10px;border:1px solid #c9a94a;background:#fff;border-radius:10px;padding:6px 12px;font-family:inherit}'
    ].join('');
    document.head.appendChild(s);
  }

  var panel, sel, bodyEl, titleEl, cur = SRC[0].id, lastCtx = null, verified = false, fontLoaded = false;

  function loadFont() {
    if (fontLoaded) return;
    fontLoaded = true;
    try {
      if (document.fonts && document.fonts.load) document.fonts.load('19px "NoorNaskh"');
    } catch (e) {}
  }

  function verifySources(done) {
    if (verified) { done(); return; }
    var left = SRC.length;
    SRC.forEach(function (s) {
      var probe = function (url) {
        return fetch(url, { method: 'HEAD' }).then(function (r) { return !!r.ok; }).catch(function () { return false; });
      };
      probe('tafsir/' + s.slug + '/001.json').then(function (ok) {
        if (ok) return true;
        return probe('tafsir/' + s.slug + '/001/index.json');
      })
        .then(function (ok) { s.local = !!ok; })
        .catch(function () { s.local = false; })
        .then(function () {
          if (--left === 0) {
            verified = true;
            SRC.forEach(function (x) {
              var o = sel.querySelector('option[value="' + x.id + '"]');
              if (o) o.style.display = x.local ? '' : 'none';
            });
            if (!srcById(cur).local) {
              for (var i = 0; i < SRC.length; i++) if (SRC[i].local) { cur = SRC[i].id; sel.value = cur; break; }
            }
            done();
          }
        });
    });
  }

  function build() {
    if (panel) return;
    css();
    panel = document.createElement('div');
    panel.id = 'ntPanel';
    panel.innerHTML =
      '<div id="ntHead"><div id="ntTitle">التفسير</div><button id="ntClose" type="button">إغلاق</button></div>' +
      '<div id="ntBar"><label for="ntSel">المصدر</label><select id="ntSel"></select></div>' +
      '<div id="ntBody"></div>';
    document.body.appendChild(panel);
    sel = panel.querySelector('#ntSel');
    bodyEl = panel.querySelector('#ntBody');
    titleEl = panel.querySelector('#ntTitle');
    SRC.forEach(function (s) {
      var o = document.createElement('option');
      o.value = s.id; o.textContent = s.name;
      sel.appendChild(o);
    });
    try {
      var saved = localStorage.getItem(SKEY);
      for (var i = 0; i < SRC.length; i++) if (SRC[i].id === saved) { cur = saved; sel.value = saved; }
    } catch (e) {}
    sel.addEventListener('change', function () {
      cur = sel.value;
      try { localStorage.setItem(SKEY, cur); } catch (e) {}
      render();
    });
    panel.querySelector('#ntClose').addEventListener('click', function () { panel.classList.remove('open'); });
  }

  function srcById(id) {
    for (var i = 0; i < SRC.length; i++) if (SRC[i].id === id) return SRC[i];
    return SRC[0];
  }

  function skeleton() {
    bodyEl.innerHTML = '<div class="nt-sk" style="width:92%"></div><div class="nt-sk" style="width:100%"></div><div class="nt-sk" style="width:78%"></div>';
  }

  function render() {
    var c = lastCtx, s = srcById(cur);
    if (!c) {
      bodyEl.innerHTML = '<div id="ntMsg">مش قادر أحدد السورة والآية من الشيت، فمش هعرض تفسير ممكن يكون لسورة تانية. اقفل وافتح التفسير تاني من الآية نفسها.</div>';
      return;
    }
    titleEl.textContent = c.label;
    skeleton();
    loadAyah(s, c.s, c.a, function (err, res) {
      if (err) {
        var offline = (typeof navigator !== 'undefined' && navigator.onLine === false) || err === 'timeout' || /Failed to fetch|NetworkError/i.test(err);
        var msg = offline ? OFFLINE : 'مش قادر أجيب التفسير دلوقتي (' + esc(err) + ').';
        bodyEl.innerHTML = '<div id="ntMsg">' + msg + ' <button id="ntRetry" type="button">حاول تاني</button></div>';
        var rb = bodyEl.querySelector('#ntRetry');
        if (rb) rb.addEventListener('click', render);
        return;
      }
      var clean = String((res && res.text) || '').trim();
      var html = clean ? fmt(clean, res.notes) : '<div id="ntMsg">' + esc(EMPTY) + '</div>';
      html += '<div id="ntSrc">المصدر: ' + esc(s.name) + ' — ' + esc(s.author) + (s.lic ? ' · ' + esc(s.lic) : '') + '</div>';
      bodyEl.innerHTML = html;
      bodyEl.scrollTop = 0;
      setTimeout(prefetch, 300);
    });
  }

  function open() {
    build();
    loadFont();
    var ab = document.getElementById('shTafBox');
    if (ab) { ab.hidden = true; }
    var at = document.getElementById('shTaf');
    if (at) { at.textContent = 'التفسير'; }
    var oc = document.getElementById('shClose');
    if (oc) { try { oc.click(); } catch (e) {} }
    lastCtx = ctx();
    panel.classList.add('open');
    if (!verified) { skeleton(); verifySources(render); }
    else render();
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.id === 'shTaf') { setTimeout(open, 60); return; }
      t = t.parentElement;
    }
  }, true);

  window.NoorTafsir = { sources: SRC, open: open, surahNo: surahNo, get: function (id, s, a, cb) { loadAyah(srcById(id), s, a, cb); } };
})();
