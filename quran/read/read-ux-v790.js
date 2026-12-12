/* v790 — تحكم كامل في صفحة المصحف: ضغطة الحافة للتنقل، أرقام الآيات، تحديد متصل، لوحة آية (استماع بقرّاء + تفسير) */
(function () {
  'use strict';
  if (window.__rn790) return; window.__rn790 = 1;
  window.addEventListener('error', function (ev) { window.__rn790err = (ev.message || '') + ' @' + (ev.filename || '').split('/').pop() + ':' + ev.lineno; });

  function $(id) { return document.getElementById(id); }
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function pad3(n) { return ('00' + n).slice(-3); }
  function store(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var SET = store('noor_quran_set', { reciter: 'Alafasy_128kbps', repeat: 1, fsz: 30 });
  if (!SET.reciter) SET.reciter = 'Alafasy_128kbps';

  var RECITERS = [
    ['مشاري العفاسي', 'Alafasy_128kbps'],
    ['ياسر الدوسري', 'Yasser_Ad-Dussary_128kbps'],
    ['عبدالرحمن السديس', 'Abdurrahmaan_As-Sudais_192kbps'],
    ['ماهر المعيقلي', 'Maher_AlMuaiqly_64kbps'],
    ['المنشاوي (مرتل)', 'Minshawy_Murattal_128kbps'],
    ['المنشاوي (مجود)', 'Minshawy_Mujawwad_192kbps'],
    ['عبدالباسط (مرتل)', 'Abdul_Basit_Murattal_192kbps'],
    ['عبدالباسط (مجود)', 'Abdul_Basit_Mujawwad_128kbps'],
    ['سعود الشريم', 'Saood_ash-Shuraym_128kbps'],
    ['محمود الحصري (مرتل)', 'Husary_128kbps'],
    ['الحصري (مجود)', 'Husary_Mujawwad_64kbps'],
    ['علي الحذيفي', 'Hudhaify_128kbps']
  ];
  /* المصادر: الأول محلي داخل الموقع، والباقي عبر cdn.jsdelivr (spa5k/tafsir_api) */
  var TAFS = [
    ['التفسير الميسر', 'muyassar', 1],
    ['تفسير الجلالين', 'ar-tafsir-al-jalalayn', 0],
    ['تفسير السعدي', 'ar-tafseer-al-saddi', 0],
    ['تفسير ابن كثير', 'ar-tafsir-ibn-kathir', 0],
    ['تفسير البغوي', 'ar-tafsir-al-baghawi', 0],
    ['تفسير القرطبي', 'ar-tafseer-al-qurtubi', 0],
    ['تفسير الطبري', 'ar-tafsir-al-tabari', 0]
  ];
  var TAF_SRC = { 'muyassar': 'التفسير الميسر — مجمع الملك فهد (نسخة محلية في الموقع)' };

  var META = null, metaReady = fetch('../data/meta.json', { cache: 'force-cache' })
    .then(function (r) { return r.json(); }).then(function (d) { META = d; return d; })
    .catch(function () { return null; });
  function surahName(s) { return (META && META[s - 1] && (META[s - 1].name || META[s - 1].n)) || ''; }
  function surahAyahs(s) { return (META && META[s - 1] && META[s - 1].ayahs) || 0; }

  var TXT = {};
  function ayahText(s, a) {
    s = String(s);
    if (!TXT[s]) TXT[s] = fetch('../data/text/' + pad3(s) + '.json', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    return TXT[s].then(function (arr) {
      if (arr && arr[a - 1]) return String(arr[a - 1]).trim();
      var out = [];
      qa('#pageBody .mw').forEach(function (w) {
        if (String(w.dataset.s) === String(s) && String(w.dataset.a) === String(a)) out.push(w.textContent);
      });
      return out.join(' ').trim();
    });
  }
  var TAF = {};
  function tafsirText(slug, local, s, a) {
    var k = slug + ':' + s;
    if (!TAF[k]) {
      var localUrl = '../data/tafsir/' + slug + '/' + pad3(s) + '.json';
      var netUrl = 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/' + slug + '/' + s + '.json';
      var req = local
        ? fetch(localUrl, { cache: 'force-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return fetch(netUrl).then(function (r) { return r.json(); }); })
        : fetch(netUrl).then(function (r) { return r.json(); });
      TAF[k] = req.catch(function () { return null; });
    }
    return TAF[k].then(function (arr) {
      if (!arr) return '';
      var rows = arr.ayahs || arr || [];
      var row = rows.filter(function (x) { return +x.ayah === +a || +x.ayah_number === +a; })[0];
      return (row && (row.text || row.body)) || '';
    });
  }

  /* ---------- ١) إزالة شريط الأسهم ---------- */
  function killNav() {
    var n = $('rnNav');
    if (n) { n.setAttribute('aria-hidden', 'true'); n.style.display = 'none'; }
    document.body.classList.remove('rn-has-nav');
    var pb = $('pageBody'); if (pb) pb.style.marginBottom = '0px';
    document.documentElement.style.setProperty('--rn-nav-h', '0px');
  }
  /* زراير كانت اتنقلت جوه الشريط الملغي — ترجع أيقونات صغيرة في الشريط العلوي */
  function rehomeIcons() {
    var bar = $('mfBar'); if (!bar) return;
    [['nsiBtn', 'فهرس السور'], ['noorKhatmaBtn', 'الختمة']].forEach(function (pair) {
      var b = $(pair[0]); if (!b || b.dataset.rn790) return;
      b.dataset.rn790 = 1; b.classList.add('rn-ico');
      b.textContent = pair[1]; b.title = pair[1];
      if (b.parentNode !== bar) bar.appendChild(b);
    });
  }

  /* ---------- ٢) ضغطة الحافة = صفحة بعد/قبل ---------- */
  function curPage() {
    try { if (window.NOOR_READER && NOOR_READER.page) { var p = +NOOR_READER.page(); if (p > 0) return p; } } catch (e) {}
    var m = /[?&]p=(\d+)/.exec(location.search); return m ? +m[1] : 1;
  }
  function go(n) {
    n = Math.max(1, Math.min(604, +n || 1));
    try { if (window.NOOR_READER && NOOR_READER.go) { NOOR_READER.go(n); return; } } catch (e) {}
    location.href = '?p=' + n;
  }
  /* ضغطة الحافة: بنقرأ مكان الضغطة نفسها بدل طبقة فوق النص (الطبقة كانت بتمنع لمس الكلمات) */
  var EDGE_PX = 26, navLock = 0;
  function tapRouter(e) {
    window.__tapCount = (window.__tapCount || 0) + 1;
    var x = e.clientX;
    var w = window.innerWidth || 360;
    var now = Date.now();
    if (typeof x === 'number' && x > 0 && x >= w - EDGE_PX) {
      if (now - navLock < 400) return; navLock = now;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      go(curPage() + 1); return;
    }
    if (typeof x === 'number' && x > 0 && x <= EDGE_PX) {
      if (now - navLock < 400) return; navLock = now;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      go(curPage() - 1); return;
    }
    var t = e.target.closest && e.target.closest('.mw');
    if (!t || !t.dataset.s || !t.dataset.a) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    open(t.dataset.s, t.dataset.a);
  }
  function dblRouter(e) {
    var t = e.target.closest && e.target.closest('.mw');
    if (!t || !t.dataset.s || !t.dataset.a) return;
    e.preventDefault(); e.stopPropagation();
    open(t.dataset.s, t.dataset.a);
    var btn = q('#rn790Aya [data-rn="taf"]');
    var body = q('#rn790Aya .rn-taf');
    if (btn && body && body.dataset.on !== '1') { setTimeout(function () { try { btn.click(); } catch (er) {} }, 140); }
  }
  var dblBound = 0;
  function bindDbl() {
    if (dblBound) return; dblBound = 1;
    document.addEventListener('dblclick', dblRouter, true);
  }
  var edgeBound = 0;
  function edgeZones() {
    if (edgeBound) return; edgeBound = 1;
    document.addEventListener('click', tapRouter, true);
    bindDbl();
    document.addEventListener('touchend', function (e) {
      var t = e.changedTouches && e.changedTouches[0];
      if (!t || !e.target.closest || !e.target.closest('#pageBody')) return;
      tapRouter({ clientX: t.clientX, target: e.target, preventDefault: function () {}, stopPropagation: function () {}, stopImmediatePropagation: function () {} });
    }, { passive: true, capture: true });
  }

  /* ---------- ٣) أرقام الآيات + التحديد ---------- */
  var layer;
  function ensureLayer() {
    if (layer && layer.parentNode) return layer;
    layer = document.createElement('div'); layer.id = 'rn790Layer';
    document.body.appendChild(layer); return layer;
  }
  function wordsByAyah() {
    var map = {}, order = [];
    qa('#pageBody .mw').forEach(function (w) {
      var s = w.dataset.s, a = w.dataset.a; if (!s || !a) return;
      var k = s + ':' + a;
      if (!map[k]) { map[k] = []; order.push(k); }
      map[k].push(w);
    });
    return { map: map, order: order };
  }
  function drawNumbers() {
    if (true) return; /* الصفحة فيها أرقام الآيات في ورداتها */
    var L = ensureLayer();
    qa('.rn790-num', L).forEach(function (n) { n.remove(); });
    var d = wordsByAyah();
    d.order.forEach(function (k) {
      var ws = d.map[k]; var last = ws[ws.length - 1];
      var r = last.getBoundingClientRect(); if (!r.width) return;
      var b = document.createElement('span'); b.className = 'rn790-num';
      b.textContent = arNum(+k.split(':')[1]);
      var x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
      b.style.transform = 'translate(-50%,-50%)';
      b.style.left = Math.round(x) + 'px'; b.style.top = Math.round(y) + 'px';
      L.appendChild(b);
    });
  }
  function clearHL() { if (layer) qa('.rn790-hl', layer).forEach(function (h) { h.remove(); }); }
  function drawHL(s, a) {
    var L = ensureLayer(); clearHL();
    var ws = qa('#pageBody .mw').filter(function (w) { return String(w.dataset.s) === String(s) && String(w.dataset.a) === String(a); });
    if (!ws.length) return;
    var lines = [];
    ws.forEach(function (w) {
      var host = w.closest('.mline') || w.parentNode;
      var r = w.getBoundingClientRect(); if (!r.width) return;
      var g = lines.filter(function (x) { return x.host === host; })[0];
      if (!g) { g = { host: host, l: r.left, r: r.right, t: r.top, b: r.bottom }; lines.push(g); }
      else { g.l = Math.min(g.l, r.left); g.r = Math.max(g.r, r.right); g.t = Math.min(g.t, r.top); g.b = Math.max(g.b, r.bottom); }
    });
    lines.sort(function (x, y) { return x.t - y.t; });
    for (var i = 0; i < lines.length; i++) {
      var g = lines[i], top = g.t - 3, bot = g.b + 3;
      /* الوصل الرأسي: نمدّ المستطيل ليلامس اللي بعده عشان يبان تحديد واحد متصل */
      if (i > 0 && top - lines[i - 1].b < 26) top = lines[i - 1].b + 1;
      var el = document.createElement('div'); el.className = 'rn790-hl';
      el.style.left = Math.round(g.l - 3) + 'px'; el.style.top = Math.round(top) + 'px';
      el.style.width = Math.round(g.r - g.l + 6) + 'px'; el.style.height = Math.round(bot - top) + 'px';
      L.appendChild(el);
    }
  }
  function fixPageLabel() {
    var p = curPage();
    /* v950: عدّاد صفحة واحد بس — «1 / 604» لاتيني في الشريط العلوي، والباقي مخفي */
    try{
      var mfBar=document.getElementById('mfBar');
      var one=mfBar&&mfBar.querySelector('.mf-p');
      if(one){ one.textContent = p + ' / 604'; one.style.display=''; }
      ['mfFoot','pgNum','mf-page','mfPage'].forEach(function(id){var el=document.getElementById(id); if(el) el.style.display='none';});
      [].slice.call(document.querySelectorAll('.mf-foot,.qfoot,.mf-page-num')).forEach(function(el){ el.style.display='none'; });
    }catch(e){}
    var want = 'الصفحة ' + arNum(p);
    [].slice.call(document.querySelectorAll('#mfFoot,.mf-foot,.qfoot,#mfBar .mf-p,#mfBar > span')).forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (/^الصفحة\s*[٠-٩0-9]*$/.test(t) && t !== want) el.textContent = want;
    });
    var pg = $('pgNum');
    if (pg && pg.textContent !== arNum(p)) pg.textContent = arNum(p);
  }
  function repaint() { try { drawNumbers(); } catch (e) {} try { fixPageLabel(); } catch (e) {} }
  var rp = 0;
  function repaintSoon() { if (rp) return; rp = 1; requestAnimationFrame(function () { rp = 0; repaint(); }); }

  /* ---------- ٤) الصوت ---------- */
  var au = new Audio(); au.preload = 'auto';
  var playing = false, curS = 0, curA = 0, autoNext = true;
  function audioUrl(s, a) { return 'https://everyayah.com/data/' + SET.reciter + '/' + pad3(s) + pad3(a) + '.mp3'; }
  function playAyah(s, a) {
    curS = +s; curA = +a;
    au.src = audioUrl(s, a);
    au.play().then(function () { playing = true; paintPlay(); }).catch(function () {
      playing = false; paintPlay();
      var st = q('#rn790Aya .rn-state');
      if (st) st.textContent = 'الصوت مش متحمّل — اتأكد من الاتصال وجرّب تاني';
    });
    drawHL(s, a);
    var t = q('#rn790Aya .rn-head b');
    if (t) t.textContent = 'الآية ' + arNum(a) + (surahName(s) ? ' — ' + surahName(s) : '');
  }
  function paintPlay() {
    var b = q('#rn790Aya [data-rn="play"]'); if (!b) return;
    b.classList.toggle('on', playing);
    b.innerHTML = playing ? '<span>⏸</span>إيقاف' : '<span>▶</span>استماع';
  }
  au.addEventListener('ended', function () {
    playing = false; paintPlay();
    if (!autoNext) return;
    var total = surahAyahs(curS);
    var next = curA + 1;
    if (total && next > total) { if (curS >= 114) return; curS = curS + 1; next = 1; }
    var here = q('#pageBody .mw[data-s="' + curS + '"][data-a="' + next + '"]');
    if (here) { playAyah(curS, next); return; }
    /* الآية اللي بعدها على صفحة تانية */
    go(curPage() + 1);
    var tries = 0;
    var iv = setInterval(function () {
      var w = q('#pageBody .mw[data-s="' + curS + '"][data-a="' + next + '"]');
      if (w || ++tries > 24) { clearInterval(iv); if (w) playAyah(curS, next); }
    }, 150);
  });
  au.addEventListener('error', function () {
    playing = false; paintPlay();
    var st = q('#rn790Aya .rn-state');
    if (st) st.textContent = 'تعذر تحميل التلاوة — جرّب قارئًا آخر أو اتأكد من الاتصال';
  });

  /* ---------- ٥) لوحة الآية ---------- */
  var panel, curKey = '';
  function buildPanel() {
    if ($('rn790Aya')) { panel = $('rn790Aya'); return; }
    panel = document.createElement('div'); panel.id = 'rn790Aya';
    panel.innerHTML =
      '<div class="rn-veil"></div><div class="rn-panel">' +
      '<div class="rn-head"><b>الآية</b><button class="rn-x" type="button" aria-label="إغلاق"><i class=ni-x></i></button></div>' +
      '<div class="rn-txt"></div>' +
      '<div class="rn-actions">' +
      '<button type="button" data-rn="play"><span>▶</span>استماع</button>' +
      '<button type="button" data-rn="read"><span><i class=ni-menu></i></span>قراءة</button>' +
      '<button type="button" data-rn="taf"><span><i class=ni-book></i></span>تفسير</button>' +
      '</div>' +
      '<div class="rn-sec"><label class="rn-lbl" for="rnRec">القارئ</label><select id="rnRec"></select>' +
      '<div class="rn-state" style="font-size:11px;color:#a9c2b5;margin-top:6px"></div></div>' +
      '<div class="rn-sec"><label class="rn-lbl" for="rnTaf">التفسير</label><select id="rnTaf"></select>' +
      '<div class="rn-taf"></div><div class="rn-src"></div></div>' +
      '<div class="rn-mini"><button type="button" data-rn="copy">نسخ</button>' +
      '<button type="button" data-rn="share">مشاركة</button>' +
      '<button type="button" data-rn="save">حفظ</button></div>' +
      '<div class="rn-note">التلاوة من everyayah.com، والتفسير الميسر محلي داخل الموقع وباقي التفاسير من spa5k/tafsir_api.</div>' +
      '</div>';
    document.body.appendChild(panel);

    var rec = q('#rnRec', panel), taf = q('#rnTaf', panel);
    RECITERS.forEach(function (r) {
      var o = document.createElement('option'); o.value = r[1]; o.textContent = r[0]; rec.appendChild(o);
    });
    rec.value = SET.reciter;
    TAFS.forEach(function (t) {
      var o = document.createElement('option'); o.value = t[1]; o.textContent = t[0]; taf.appendChild(o);
    });
    rec.addEventListener('change', function () {
      SET.reciter = rec.value; save('noor_quran_set', SET);
      var old = $('reciter'); if (old) { old.value = rec.value; }
      if (curKey) { var p = curKey.split(':'); playAyah(p[0], p[1]); }
    });
    taf.addEventListener('change', function () { if (curKey) { var p = curKey.split(':'); showTafsir(p[0], p[1]); } });

    q('.rn-veil', panel).addEventListener('click', close);
    q('.rn-x', panel).addEventListener('click', close);
    qa('[data-rn]', panel).forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.getAttribute('data-rn');
        if (!curKey) return;
        var p = curKey.split(':');
        if (act === 'play') {
          if (playing) { au.pause(); playing = false; paintPlay(); }
          else playAyah(p[0], p[1]);
          return;
        }
        if (act === 'read') {
          var tb = q('#rn790Aya .rn-txt');
          var on = tb.dataset.big === '1';
          tb.dataset.big = on ? '0' : '1';
          tb.style.fontSize = on ? '' : '26px';
          tb.style.lineHeight = on ? '' : '2.15';
          b.classList.toggle('on', !on);
          return;
        }
        if (act === 'taf') {
          var body = q('#rn790Aya .rn-taf');
          var showing = body.dataset.on === '1';
          body.dataset.on = showing ? '0' : '1';
          b.classList.toggle('on', !showing);
          if (showing) { body.textContent = ''; q('#rn790Aya .rn-src').textContent = ''; }
          else showTafsir(p[0], p[1]);
          return;
        }
        var txt = '﴿' + (q('#rn790Aya .rn-txt').textContent || '') + '﴾\n[' + (surahName(p[0]) || 'القرآن') + ': ' + p[1] + ']\nنور الإسلام';
        if (act === 'copy') {
          try { navigator.clipboard.writeText(txt); } catch (e) {}
          flash('تم النسخ');
        }
        if (act === 'share') {
          if (navigator.share) navigator.share({ text: txt }).catch(function () {});
          else { try { navigator.clipboard.writeText(txt); } catch (e) {} flash('تم النسخ للمشاركة'); }
        }
        if (act === 'save') {
          var list = store('noor_quran_aya_bm', []);
          if (list.indexOf(curKey) < 0) list.push(curKey);
          save('noor_quran_aya_bm', list); flash('تم حفظ الآية');
        }
      });
    });
  }
  var flashT = 0;
  function flash(msg) {
    var st = q('#rn790Aya .rn-state'); if (!st) return;
    st.textContent = msg; clearTimeout(flashT);
    flashT = setTimeout(function () { if (st) st.textContent = ''; }, 1800);
  }
  function showTafsir(s, a) {
    var sel = q('#rnTaf'), body = q('#rn790Aya .rn-taf'), src = q('#rn790Aya .rn-src');
    var row = TAFS.filter(function (t) { return t[1] === sel.value; })[0] || TAFS[0];
    body.dataset.on = '1';
    body.textContent = 'جارٍ التحميل…'; src.textContent = '';
    tafsirText(row[1], row[2], s, a).then(function (txt) {
      body.textContent = txt || 'التفسير مش متاح للآية دي — جرّب مصدرًا آخر من القائمة';
      src.textContent = txt ? ('المصدر: ' + (TAF_SRC[row[1]] || ('spa5k/tafsir_api — ' + row[1]))) : '';
    });
  }
  function open(s, a) {
    ['r440Aya', 'noorAyaSheet', 'r440Sheet'].forEach(function (id) {
      var e = $(id); if (e) { e.classList.remove('open'); e.setAttribute('aria-hidden', 'true'); }
    });
    buildPanel();
    curKey = s + ':' + a;
    var body = q('#rn790Aya .rn-taf'); body.textContent = ''; body.dataset.on = '0';
    q('#rn790Aya .rn-src').textContent = '';
    var tbtn = q('#rn790Aya [data-rn="taf"]'); if (tbtn) tbtn.classList.remove('on');
    q('#rn790Aya .rn-state').textContent = '';
    q('#rn790Aya .rn-head b').textContent = 'الآية ' + arNum(a) + (surahName(s) ? ' — ' + surahName(s) : '');
    q('#rn790Aya .rn-txt').textContent = '…';
    ayahText(s, a).then(function (t) { q('#rn790Aya .rn-txt').textContent = t ? ('﴿' + t + '﴾') : ('الآية ' + arNum(a)); });
    panel.classList.add('open');
    drawHL(s, a);
    paintPlay();
    document.body.style.overflow = 'hidden';
  }
  function close() {
    if (panel) panel.classList.remove('open');
    document.body.style.overflow = '';
    clearHL();
    if (playing) { au.pause(); playing = false; }
  }

  /* اللوجيك في tapRouter فوق: ضغطة الحافة تنقّل، وضغطة الآية تفتح اللوحة */
  function wireTaps() { edgeZones(); }

  /* ---------- تشغيل ---------- */
  function boot() {
    var qtop = document.querySelector('header.qtop');
    if (qtop) qtop.style.display = 'none';
    ['r440Home'].forEach(function (id) { var e = $(id); if (e) { e.style.display = 'none'; e.setAttribute('aria-hidden', 'true'); } });
    killNav(); rehomeIcons(); edgeZones(); ensureLayer(); wireTaps(); repaint();
    var mfb = $('mfBar');
    document.documentElement.style.setProperty('--rn-bar-h', ((mfb && mfb.offsetHeight) || 34) + 'px');
    var pb = $('pageBody');
    if (pb && !pb.__rn790obs) {
      pb.__rn790obs = 1;
      try {
        new MutationObserver(function () { setTimeout(repaint, 60); setTimeout(repaint, 400); setTimeout(repaint, 1200); }).observe(pb, { childList: true, subtree: true });
      } catch (e) {}
    }
    window.addEventListener('resize', repaintSoon);
    window.addEventListener('scroll', function () { if (panel && panel.classList.contains('open') && curKey) { var p = curKey.split(':'); drawHL(p[0], p[1]); } }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(repaintSoon).catch(function () {});
    [300, 900, 1800, 3200].forEach(function (ms) { setTimeout(repaint, ms); });
    var mm = /(?:#|&|\?)aya=(\d+):(\d+)/.exec((location.hash || '') + (location.search || ''));
    document.documentElement.dataset.rn790boot = '1';
    if (mm) { document.documentElement.dataset.rn790hash = mm[1] + ':' + mm[2];
      try { open(mm[1], mm[2]); } catch (er) { document.documentElement.dataset.rn790err = (er && er.message) || 'err'; } }
    /* إعادة التثبيت لو الصفحة اتعاد بناؤها */
    setInterval(function () {
      killNav(); wireTaps(); rehomeIcons();
      var rh = $('r440Home'); if (rh && rh.parentNode) rh.parentNode.removeChild(rh);
      var qt = document.querySelector('header.qtop'); if (qt && qt.style.display !== 'none') qt.style.display = 'none';
      fixPageLabel();
    }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(boot, 900);
  window.__RN790 = { open: open, close: close, play: playAyah, page: curPage, go: go };
})();
