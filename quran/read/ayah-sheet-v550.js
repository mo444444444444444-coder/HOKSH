/* v550: شيت الآية — استماع/نسخ/حفظ/تفسير/مشاركة/نطاق بضغطة واحدة */
(function () {
  'use strict';
  var LS = window.localStorage;
  var RECITERS = [
    ['مشاري العفاسي', 'Alafasy_128kbps'],
    ['ياسر الدوسري', 'Yasser_Ad-Dussary_128kbps'],
    ['عبدالرحمن السديس', 'Abdurrahmaan_As-Sudais_192kbps'],
    ['ماهر المعيقلي', 'Maher_AlMuaiqly_64kbps'],
    ['المنشاوي (مرتل)', 'Minshawy_Murattal_128kbps'],
    ['عبدالباسط (مرتل)', 'Abdul_Basit_Murattal_192kbps'],
    ['سعود الشريم', 'Saood_ash-Shuraym_128kbps'],
    ['محمود الحصري', 'Husary_128kbps']
  ];
  var TAFSIRS = [
    ['التفسير الميسر', 'ar-tafsir-muyassar'],
    ['تفسير الجلالين', 'ar-tafsir-al-jalalayn'],
    ['تفسير السعدي', 'ar-tafseer-al-saddi'],
    ['تفسير ابن كثير', 'ar-tafsir-ibn-kathir']
  ];

  function get(k, d) { try { var v = LS.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (c) { return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+c]; }); }
  function pad3(n) { return ('00' + n).slice(-3); }

  var settings = get('noor_quran_set', { reciter: 'Alafasy_128kbps' });
  var saved = get('noor_quran_saved_ayat', []);
  var TEXT = null, TEXT_LOADING = null;
  var audio = new Audio();
  audio.preload = 'none';
  var state = { key: null, surah: 0, ayah: 0, from: null, to: null, playing: false };

  function meta() { try { return (window.NOOR_READER && window.NOOR_READER.meta()) || []; } catch (e) { return []; } }
  function surahName(sn) {
    var m = meta()[sn - 1];
    return m && m.name ? m.name : ('سورة ' + sn);
  }
  function cleanName(sn) {
    return surahName(sn).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').replace(/^سُورَةُ\s*/, '').trim();
  }

  /* ---------- نصوص الآيات ----------
     النص العثماني بالتشكيل الكامل، من نفس مصدر قارئ الموقع (data/text/NNN.json
     المبني من data/pages.json). ممنوع استخدام data/search.json هنا لأنه فهرس
     بحث مُطبَّع بلا تشكيل ولا همزات («الذين امنوا») — مش نص قرآني للعرض. */
  var TEXT = {}, TEXT_LOADING = {};
  function loadSurah(sn) {
    if (TEXT[sn]) return Promise.resolve(TEXT[sn]);
    if (TEXT_LOADING[sn]) return TEXT_LOADING[sn];
    var file = '../data/text/' + ('00' + sn).slice(-3) + '.json';
    TEXT_LOADING[sn] = fetch(file, { cache: 'force-cache' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (arr) { TEXT[sn] = Array.isArray(arr) ? arr : []; return TEXT[sn]; })
      .catch(function () { return apiSurah(sn); });
    return TEXT_LOADING[sn];
  }
  /* احتياطي إن فشل الملف المحلي: نفس النص العثماني من مصدر الموقع */
  function apiSurah(sn) {
    return fetch('https://api.alquran.cloud/v1/surah/' + sn + '/quran-uthmani')
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var arr = (d && d.data && d.data.ayahs) ? d.data.ayahs.map(function (a) { return String(a.text || '').replace(/^\uFEFF/, ''); }) : [];
        TEXT[sn] = arr;
        return arr;
      })
      .catch(function () { TEXT[sn] = null; return null; });
  }
  function ayaText(key) {
    var p = String(key || '').split(':');
    var arr = TEXT[+p[0]];
    return (arr && arr[+p[1] - 1]) || '';
  }
  function fillText() {
    var key = state.key;
    var txt = ayaText(key);
    if (txt) { elText.textContent = txt; return; }
    elText.textContent = 'جارٍ تحميل نص الآية…';
    loadSurah(state.surah).then(function () {
      if (state.key !== key) return;
      elText.textContent = ayaText(key) || 'تعذّر تحميل نص الآية — تأكد من الاتصال ثم اضغط الآية تاني';
    });
  }

  /* ---------- الشيت ---------- */
  var sheet, panel, elText, elHead, elBody, elProg, elTaf, elRange, elList;

  function build() {
    if (sheet) return;
    sheet = document.createElement('div');
    sheet.id = 'noorAyaSheet';
    sheet.innerHTML =
      '<div class="nas-veil"></div>' +
      '<div class="nas-panel" role="dialog" aria-modal="true" aria-label="خيارات الآية">' +
      '  <div class="nas-grab"></div>' +
      '  <div class="nas-head"><b class="nas-surah"></b><span class="nas-num"></span><button class="nas-x" aria-label="إغلاق"><i class=ni-x></i></button></div>' +
      '  <div class="nas-text"></div>' +
      '  <div class="nas-prog"><i></i></div>' +
      '  <div class="nas-acts">' +
      '    <button data-act="play"><span>▶</span>استماع</button>' +
      '    <button data-act="copy"><span>⧉</span>نسخ</button>' +
      '    <button data-act="save"><span><i class=ni-star></i></span>حفظ</button>' +
      '    <button data-act="tafsir"><span><i class=ni-star4></i></span>تفسير</button>' +
      '    <button data-act="share"><span><i class=ni-ne></i></span>مشاركة</button>' +
      '    <button data-act="range"><span>⋯</span>نطاق</button>' +
      '  </div>' +
      '  <div class="nas-row nas-recrow"><label>القارئ</label><select class="nas-rec"></select></div>' +
      '  <div class="nas-range" hidden><label>من الآية</label><input type="number" class="nas-from" min="1"><label>إلى</label><input type="number" class="nas-to" min="1"><button class="nas-range-go">تشغيل</button></div>' +
      '  <div class="nas-taf" hidden><div class="nas-tafhead"><select class="nas-tafsel"></select><button class="nas-tafclose"><i class=ni-x></i></button></div><div class="nas-tafbody"></div></div>' +
      '  <div class="nas-list" hidden></div>' +
      '</div>';
    document.body.appendChild(sheet);
    panel = sheet.querySelector('.nas-panel');
    elHead = sheet.querySelector('.nas-surah');
    elText = sheet.querySelector('.nas-text');
    elProg = sheet.querySelector('.nas-prog i');
    elTaf = sheet.querySelector('.nas-taf');
    elRange = sheet.querySelector('.nas-range');
    elList = sheet.querySelector('.nas-list');

    var sel = sheet.querySelector('.nas-rec');
    RECITERS.forEach(function (r) { var o = document.createElement('option'); o.value = r[1]; o.textContent = r[0]; sel.appendChild(o); });
    sel.value = settings.reciter || RECITERS[0][1];
    sel.addEventListener('change', function () {
      settings.reciter = sel.value; set('noor_quran_set', settings);
      if (state.playing) playCurrent();
    });

    var tsel = sheet.querySelector('.nas-tafsel');
    TAFSIRS.forEach(function (t) { var o = document.createElement('option'); o.value = t[1]; o.textContent = t[0]; tsel.appendChild(o); });
    tsel.addEventListener('change', function () { showTafsir(state.key, tsel.value); });

    sheet.querySelector('.nas-x').addEventListener('click', close);
    sheet.querySelector('.nas-veil').addEventListener('click', close);
    sheet.querySelector('.nas-tafclose').addEventListener('click', function () { elTaf.hidden = true; });

    sheet.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'play') { state.playing ? stopAudio() : playCurrent(); }
      if (act === 'copy') doCopy(b);
      if (act === 'save') doSave(b);
      if (act === 'tafsir') { elTaf.hidden = !elTaf.hidden; if (!elTaf.hidden) showTafsir(state.key, tsel.value); }
      if (act === 'share') doShare();
      if (act === 'range') { elRange.hidden = !elRange.hidden; if (!elRange.hidden) fillRange(); }
    });

    sheet.querySelector('.nas-range-go').addEventListener('click', runRange);

    audio.addEventListener('timeupdate', function () {
      if (audio.duration) elProg.style.width = (audio.currentTime / audio.duration * 100) + '%';
    });
    audio.addEventListener('ended', function () {
      elProg.style.width = '0%';
      if (state.to && state.key && state.key !== state.to) {
        var k = nextKey(state.key);
        if (k) { setKey(k); playCurrent(); return; }
      }
      stopAudio();
    });
    audio.addEventListener('error', function () {
      elProg.style.width = '0%';
      toast('الصوت مش بيتحمّل — جرب تاني');
      stopAudio();
    });
  }

  /* نتابع آخر موضع تمرير باستمرار — لأن الانهيار لـ٠ بيحصل قبل ما open() تشتغل */
  var lastSY = 0;
  try {
    window.addEventListener('scroll', function () {
      try {
        var y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        if (y > 0) lastSY = y;
      } catch (e) {}
    }, { passive: true });
  } catch (e) {}

  var savedSY = null;
  function saveScroll() {
    if (savedSY !== null) return;            /* متسجّلش تاني — النداء التاني كان بيسجّل ٠ */
    try { savedSY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0; } catch (e) { savedSY = 0; }
  }
  function restoreScroll() {
    var y = 0;
    try { y = lastSY || (savedSY === null ? 0 : savedSY); } catch (e) { y = 0; }
    savedSY = null;
    if (!y) return;
    var tries = 0;
    (function go() {
      try { window.scrollTo(0, y); document.documentElement.scrollTop = y; document.body.scrollTop = y; } catch (e) {}
      tries++;
      var cur = 0;
      try { cur = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0; } catch (e) {}
      if (Math.abs(cur - y) > 1 && tries < 20) setTimeout(go, 60);
    })();
  }
  function open(key) {
    if (sheet && sheet.classList.contains('open') && state.key === key) return;   /* الدوسة الواحدة = نداء واحد */
    build();
    saveScroll();
    setKey(key);
    sheet.classList.add('open');
    /* مفيش قفل لتمرير body — الـveil/البانل بيمنعوا التمرير بالـCSS، والقفل كان بيصفّر الموضع */
    fillText();
  }
  function close() {
    sheet.classList.remove('open');
    restoreScroll();
    stopAudio();
    elTaf.hidden = true; elRange.hidden = true; elList.hidden = true;
  }

  function setKey(key) {
    state.key = key;
    var p = key.split(':');
    state.surah = +p[0]; state.ayah = +p[1];
    elHead.textContent = cleanName(state.surah);
    sheet.querySelector('.nas-num').textContent = 'آية ' + arNum(state.ayah);
    elText.textContent = ayaText(key) || 'جارٍ تحميل نص الآية…';
    var sb = sheet.querySelector('[data-act="save"]');
    sb.classList.toggle('on', saved.indexOf(key) > -1);
    sb.querySelector('span').innerHTML = saved.indexOf(key) > -1 ? '<i class=ni-star></i>' : '<i class=ni-star></i>';
    highlight(key);
    fillText();
  }

  function highlight(key) {
    document.querySelectorAll('.aya.playing,.mw.playing').forEach(function (x) { x.classList.remove('playing'); });
    var el = document.querySelector('.aya[data-k="' + key + '"],.mw[data-k="' + key + '"]');
    if (el) { el.classList.add('playing'); try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
  }

  function audioUrl(key) {
    var p = key.split(':');
    return 'https://everyayah.com/data/' + (settings.reciter || RECITERS[0][1]) + '/' + pad3(p[0]) + pad3(p[1]) + '.mp3';
  }
  function playCurrent() {
    if (!state.key) return;
    audio.src = audioUrl(state.key);
    audio.play().then(function () {
      state.playing = true;
      sheet.querySelector('[data-act="play"]').innerHTML = '<span>⏸</span>إيقاف';
      highlight(state.key);
    }).catch(function (err) {
      if (err && err.name === 'NotAllowedError') { toast('اضغط استماع مرة تانية'); return; }
      toast('مش قادر يشغّل الصوت');
    });
  }
  function stopAudio() {
    audio.pause();
    state.playing = false;
    if (sheet) sheet.querySelector('[data-act="play"]').innerHTML = '<span>▶</span>استماع';
    document.querySelectorAll('.aya.playing,.mw.playing').forEach(function (x) { x.classList.remove('playing'); });
  }
  function nextKey(key) {
    var p = key.split(':');
    var sn = +p[0], an = +p[1];
    var m = meta()[sn - 1];
    var total = m && m.ayahs ? m.ayahs : 0;
    if (total && an >= total) return null;
    return sn + ':' + (an + 1);
  }

  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'nas-toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }

  function doCopy(btn) {
    var text = ayaText(state.key) || '';
    var payload = '﴿' + text + '﴾\n' + cleanName(state.surah) + ' — الآية ' + arNum(state.ayah);
    var done = function () { btn.classList.add('ok'); btn.querySelector('span').innerHTML = '<i class=ni-check></i>'; toast('اتنسخت'); setTimeout(function () { btn.querySelector('span').textContent = '⧉'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(payload).then(done).catch(fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = payload; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('النسخ مش متاح'); }
      ta.remove();
    }
  }

  function doSave(btn) {
    var i = saved.indexOf(state.key);
    if (i > -1) saved.splice(i, 1); else saved.push(state.key);
    set('noor_quran_saved_ayat', saved);
    btn.classList.toggle('on', i < 0);
    btn.querySelector('span').innerHTML = i < 0 ? '<i class=ni-star></i>' : '<i class=ni-star></i>';
    toast(i < 0 ? 'اتحفظت في المحفوظات' : 'اتشالت من المحفوظات');
  }

  function doShare() {
    var text = '﴿' + (ayaText(state.key) || '') + '﴾\n' + cleanName(state.surah) + ' — الآية ' + arNum(state.ayah);
    if (navigator.share) navigator.share({ text: text, title: cleanName(state.surah) }).catch(function () {});
    else { doCopy(sheet.querySelector('[data-act="copy"]')); }
  }

  function fillRange() {
    sheet.querySelector('.nas-from').value = state.ayah;
    sheet.querySelector('.nas-to').value = Math.min(state.ayah + 2, (meta()[state.surah - 1] || {}).ayahs || state.ayah);
  }
  function runRange() {
    var from = +sheet.querySelector('.nas-from').value || state.ayah;
    var to = +sheet.querySelector('.nas-to').value || from;
    if (to < from) { var t = from; from = to; to = t; }
    state.key = state.surah + ':' + from;
    state.to = state.surah + ':' + to;
    playCurrent();
  }

  /* نسخة محلية بدون إنترنت + سطر مصدر مسمّى */
  var LOCAL_TAF = { 'ar-tafsir-muyassar': 'muyassar' };
  var TAF_SRC = {
    'ar-tafsir-muyassar': 'التفسير الميسر — مركز تفسير للدراسات القرآنية · QUL #38 · spa5k/tafsir_api',
    'ar-tafsir-al-jalalayn': 'تفسير الجلالين — عبر spa5k/tafsir_api',
    'ar-tafsir-ibn-kathir': 'تفسير ابن كثير — عبر spa5k/tafsir_api'
  };
  function tafLocalUrl(slug, su) {
    var f = LOCAL_TAF[slug];
    return f ? ('../data/tafsir/' + f + '/' + ('00' + su).slice(-3) + '.json') : null;
  }
  function tafNetUrl(slug, su) {
    return 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/' + slug + '/' + su + '.json';
  }
  function tafSrcLine(body) {
    var src = sheet.querySelector('.nas-tafsrc');
    if (!src) {
      src = document.createElement('div');
      src.className = 'nas-tafsrc';
      src.style.cssText = 'margin:0 0 8px;padding-bottom:7px;border-bottom:1px solid rgba(150,120,60,.28);font-size:11.5px;line-height:1.6;color:var(--muted);opacity:.92';
      if (body && body.parentNode) body.parentNode.insertBefore(src, body);
    }
    return src;
  }
  function showTafsir(key, slug) {
    slug = slug || TAFSIRS[0][1];
    var body = sheet.querySelector('.nas-tafbody');
    body.textContent = 'جارٍ التحميل…';
    var old = sheet.querySelector('.nas-tafsrc');
    if (old) old.textContent = '';
    var p = key.split(':');
    function viaNet() {
      return fetch(tafNetUrl(slug, p[0])).then(function (r) { if (!r.ok) throw 0; return r.json(); });
    }
    var local = tafLocalUrl(slug, p[0]);
    var req = local
      ? fetch(local).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(viaNet)
      : viaNet();
    req
      .then(function (arr) {
        var row = (arr.ayahs || arr || []).filter(function (a) { return +a.ayah === +p[1] || +a.ayah_number === +p[1]; })[0];
        body.textContent = (row && (row.text || row.body)) || 'التفسير مش متاح للآية دي';
        tafSrcLine(body).textContent = 'المصدر: ' + (TAF_SRC[slug] || ('spa5k/tafsir_api — ' + slug));
      })
      .catch(function () { body.textContent = 'التفسير مش متحمّل — جرب تاني'; });
  }

  /* ---------- الربط مع الصفحة ---------- */
  function keyFrom(el) {
    if (!el || !el.dataset) return null;
    if (el.dataset.k) return el.dataset.k;
    var s = el.dataset.s, a = el.dataset.a;
    if (s && a) return s + ':' + a;
    var p = el.closest && el.closest('[data-s][data-a]');
    if (p) return p.dataset.s + ':' + p.dataset.a;
    return null;
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('.aya,.mw');
    if (!el) return;
    var k = keyFrom(el);
    if (!k) return;
    e.stopPropagation();
    e.preventDefault();
    open(k);
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sheet && sheet.classList.contains('open')) close();
  });


  window.NOOR_AYAH_SHEET = { open: open, close: close, saved: function () { return saved.slice(); }, audio: audio, state: state };
})();
