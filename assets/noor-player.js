/* نور الإسلام — مشغل صوتي ثابت عبر كل الصفحات (push15-prep-a)
   روابط التلاوات مأخوذة حرفيًا من noor-reciters-data.js الموجود أصلًا في الموقع
   (مصدره MP3Quran)، وبناء رابط السورة بنفس طريقة noor-reciters-v112.js:
   base + رقم السورة بثلاث خانات + .mp3 — لا روابط مخترعة.
   الحالة (القارئ/السورة/الموضع/التشغيل) تُحفظ في localStorage وتُستأنف
   بعد التنقل بين الصفحات. إضافة فقط: لا يحذف ولا يغيّر أي محتوى قائم. */
(function () {
  'use strict';
  if (window.__noorPlayer) return;
  /* المشغل جوه قسم القرآن بس: ما يظهرش على الصفحة الرئيسية ولا أي قسم تاني */
  if (!/\/HOKSH\/(new\/quran|quran)(\/|$)/.test(location.pathname)) return;
  window.__noorPlayer = 1;

  var RECITERS = [
    ['محمود خليل الحصري — مرتل', 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/'],
    ['محمود خليل الحصري — مجوّد', 'https://cdn.mp3quran.net/audio/mahmoud-husary/r2/'],
    ['محمد صديق المنشاوي — مرتل', 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/'],
    ['محمد صديق المنشاوي — مجوّد', 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r2/'],
    ['سعد الغامدي — مرتل', 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/'],
    ['ماهر المعيقلي — مرتل', 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/'],
    ['أحمد بن علي العجمي — مرتل', 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/'],
    ['أحمد نعينع — مرتل', 'https://cdn.mp3quran.net/audio/ahmad-naina/r1/']
  ];
  var SURAHS = ('الفاتحة|البقرة|آل عمران|النساء|المائدة|الأنعام|الأعراف|الأنفال|التوبة|يونس|هود|يوسف|الرعد|إبراهيم|الحجر|النحل|الإسراء|الكهف|مريم|طه|الأنبياء|الحج|المؤمنون|النور|الفرقان|الشعراء|النمل|القصص|العنكبوت|الروم|لقمان|السجدة|الأحزاب|سبأ|فاطر|يس|الصافات|ص|الزمر|غافر|فصلت|الشورى|الزخرف|الدخان|الجاثية|الأحقاف|محمد|الفتح|الحجرات|ق|الذاريات|الطور|النجم|القمر|الرحمن|الواقعة|الحديد|المجادلة|الحشر|الممتحنة|الصف|الجمعة|المنافقون|التغابن|الطلاق|التحريم|الملك|القلم|الحاقة|المعارج|نوح|الجن|المزمل|المدثر|القيامة|الإنسان|المرسلات|النبأ|النازعات|عبس|التكوير|الانفطار|المطففين|الانشقاق|البروج|الطارق|الأعلى|الغاشية|الفجر|البلد|الشمس|الليل|الضحى|الشرح|التين|العلق|القدر|البينة|الزلزلة|العاديات|القارعة|التكاثر|العصر|الهمزة|الفيل|قريش|الماعون|الكوثر|الكافرون|النصر|المسد|الإخلاص|الفلق|الناس').split('|');

  var KEY = 'noor.player.v1';
  var state = { r: 0, s: 1, t: 0, playing: false, open: true };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') {
      if (saved.r >= 0 && saved.r < RECITERS.length) state.r = saved.r;
      if (saved.s >= 1 && saved.s <= 114) state.s = saved.s;
      if (saved.t > 0) state.t = saved.t;
      state.playing = !!saved.playing;
      state.open = saved.open !== false;
    }
  } catch (e) {}
  /* صفحة المصحف لها شريطها الخاص: ابدأ مصغّرًا حتى لا يتعارض معه */
  if (/\/quran\/mushaf\//.test(location.pathname) && !state.playing) state.open = false;

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function pad(n) { return (n < 100 ? (n < 10 ? '00' : '0') : '') + n; }
  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  var css = document.createElement('style');
  css.textContent =
    '#noorPlayer{position:fixed;inset-inline:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:48;' +
    'background:linear-gradient(160deg,#0b3a2c,#14684f);color:#f4e7c3;border:1px solid #c9a24b;border-radius:16px;' +
    'box-shadow:0 12px 32px rgba(11,58,44,.35);font-family:inherit;padding:8px 10px;direction:rtl}' +
    '#noorPlayer .np-row{display:flex;align-items:center;gap:8px}' +
    '#noorPlayer button{flex:0 0 auto;width:40px;height:40px;border-radius:50%;border:1px solid #c9a24b;' +
    'background:rgba(244,231,195,.12);color:#f4e7c3;font-size:16px;cursor:pointer;font-family:inherit}' +
    '#noorPlayer button.np-main{width:46px;height:46px;background:#c9a24b;color:#0b3a2c;font-weight:800}' +
    '#noorPlayer select{flex:1 1 0;min-width:0;height:38px;border-radius:10px;border:1px solid rgba(201,162,75,.6);' +
    'background:#0d2a22;color:#f4e7c3;font-family:inherit;font-size:13px;padding:0 6px}' +
    '#noorPlayer .np-meta{flex:1 1 auto;min-width:0;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#noorPlayer .np-time{font-size:11.5px;opacity:.85;flex:0 0 auto;direction:ltr}' +
    '#noorPlayer input[type=range]{width:100%;margin:6px 0 2px;accent-color:#c9a24b;height:22px}' +
    '#noorPlayer.np-min{inset-inline:auto;inset-inline-start:8px;padding:0;border-radius:999px}' +
    '#noorPlayer.np-min .np-body{display:none}' +
    '#noorPlayer .np-pill{display:none}' +
    '#noorPlayer.np-min .np-pill{display:flex;align-items:center;gap:6px;height:44px;padding:0 14px;border:0;background:transparent;color:#f4e7c3;font-weight:800;font-size:13px;width:auto}' +
    'body.noor-player-open{padding-bottom:calc(118px + env(safe-area-inset-bottom))}' +
    'body.noor-player-open .side-dock{bottom:calc(126px + env(safe-area-inset-bottom))}' +
    '@media (min-width:760px){#noorPlayer{inset-inline:auto;inset-inline-start:50%;transform:translateX(50%);width:min(680px,calc(100vw - 16px))}' +
    '#noorPlayer.np-min{transform:none;inset-inline-start:8px}}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.id = 'noorPlayer';
  bar.setAttribute('dir', 'rtl');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'المشغل الصوتي — تلاوات القرآن الكريم');
  bar.innerHTML =
    '<button type="button" class="np-pill" aria-label="فتح المشغل الصوتي">🎧 <span class="np-pill-txt">التلاوة</span></button>' +
    '<div class="np-body">' +
      '<div class="np-row">' +
        '<button type="button" class="np-main" aria-label="تشغيل أو إيقاف">▶</button>' +
        '<button type="button" class="np-prev" aria-label="السورة السابقة">⏮</button>' +
        '<button type="button" class="np-next" aria-label="السورة التالية">⏭</button>' +
        '<div class="np-meta"></div>' +
        '<span class="np-time">0:00 / 0:00</span>' +
        '<button type="button" class="np-close" aria-label="تصغير المشغل">⌄</button>' +
      '</div>' +
      '<input type="range" class="np-seek" min="0" max="1000" value="0" aria-label="موضع التلاوة">' +
      '<div class="np-row">' +
        '<select class="np-reciter" aria-label="اختيار القارئ"></select>' +
        '<select class="np-surah" aria-label="اختيار السورة"></select>' +
      '</div>' +
    '</div>';
  document.body.appendChild(bar);

  var audio = new Audio();
  audio.preload = 'none';
  var mainBtn = bar.querySelector('.np-main'),
      meta = bar.querySelector('.np-meta'),
      timeEl = bar.querySelector('.np-time'),
      seek = bar.querySelector('.np-seek'),
      recSel = bar.querySelector('.np-reciter'),
      surSel = bar.querySelector('.np-surah'),
      pillTxt = bar.querySelector('.np-pill-txt');

  RECITERS.forEach(function (r, i) {
    var o = document.createElement('option'); o.value = i; o.textContent = r[0]; recSel.appendChild(o);
  });
  SURAHS.forEach(function (name, i) {
    var o = document.createElement('option'); o.value = i + 1;
    o.textContent = (i + 1) + '. سورة ' + name; surSel.appendChild(o);
  });
  recSel.value = state.r; surSel.value = state.s;

  function label() {
    var txt = 'سورة ' + SURAHS[state.s - 1] + ' — ' + RECITERS[state.r][0];
    meta.textContent = txt; pillTxt.textContent = txt;
  }
  function applyOpen() {
    bar.classList.toggle('np-min', !state.open);
    document.body.classList.toggle('noor-player-open', state.open);
  }
  function load(keepTime) {
    audio.src = RECITERS[state.r][1] + pad(state.s) + '.mp3';
    if (keepTime && state.t > 0) {
      var seekOnce = function () {
        try { audio.currentTime = state.t; } catch (e) {}
        audio.removeEventListener('loadedmetadata', seekOnce);
      };
      audio.addEventListener('loadedmetadata', seekOnce);
    }
    label();
  }
  function play() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () {
      /* المتصفح منع التشغيل التلقائي: ننتظر أول لمسة من الزائر */
      state.playing = true; save(); syncBtn();
      var resume = function () {
        document.removeEventListener('pointerdown', resume);
        if (state.playing) audio.play().catch(function () {});
      };
      document.addEventListener('pointerdown', resume);
    });
  }
  function syncBtn() { mainBtn.textContent = state.playing ? '⏸' : '▶'; }

  mainBtn.addEventListener('click', function () {
    if (state.playing) { audio.pause(); state.playing = false; }
    else { if (!audio.src) load(true); state.playing = true; play(); }
    syncBtn(); save();
  });
  bar.querySelector('.np-prev').addEventListener('click', function () {
    state.s = state.s > 1 ? state.s - 1 : 114; state.t = 0; surSel.value = state.s;
    load(false); if (state.playing) play(); save();
  });
  bar.querySelector('.np-next').addEventListener('click', function () {
    state.s = state.s < 114 ? state.s + 1 : 1; state.t = 0; surSel.value = state.s;
    load(false); if (state.playing) play(); save();
  });
  recSel.addEventListener('change', function () {
    state.r = +recSel.value; state.t = 0; load(false);
    if (state.playing) play(); save();
  });
  surSel.addEventListener('change', function () {
    state.s = +surSel.value; state.t = 0; load(false);
    if (state.playing) play(); save();
  });
  seek.addEventListener('input', function () {
    if (audio.duration) { audio.currentTime = (seek.value / 1000) * audio.duration; state.t = audio.currentTime; }
  });
  bar.querySelector('.np-close').addEventListener('click', function () {
    state.open = false; applyOpen(); save();
  });
  bar.querySelector('.np-pill').addEventListener('click', function () {
    state.open = true; applyOpen(); save();
  });

  var lastSave = 0;
  audio.addEventListener('timeupdate', function () {
    state.t = audio.currentTime;
    if (audio.duration) seek.value = Math.round((audio.currentTime / audio.duration) * 1000);
    timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
    var now = Date.now();
    if (now - lastSave > 5000) { lastSave = now; save(); }
  });
  audio.addEventListener('ended', function () {
    state.s = state.s < 114 ? state.s + 1 : 1; state.t = 0; surSel.value = state.s;
    load(false); play(); save();
  });
  audio.addEventListener('error', function () {
    if (window.NoorNotify) window.NoorNotify('تعذّر تحميل التلاوة الآن — تأكد من الاتصال وحاول مرة أخرى.');
  });
  function persist() { state.t = audio.currentTime || state.t; save(); }
  window.addEventListener('pagehide', persist);
  document.addEventListener('visibilitychange', function () { if (document.hidden) persist(); });

  /* لا يزاحم فيديوهات الشورتس أو أي صوت آخر في الصفحة: إيقاف متبادل */
  document.addEventListener('play', function (e) {
    if (e.target !== audio && state.playing) { audio.pause(); state.playing = false; syncBtn(); save(); }
  }, true);

  label(); applyOpen(); syncBtn();
  if (state.playing) { load(true); play(); }
  else if (state.t > 0) { load(true); }
})();
