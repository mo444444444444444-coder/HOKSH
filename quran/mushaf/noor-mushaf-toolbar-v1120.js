/* نور الإسلام v1123 — شريط المصحف السفلي المنظم + ورقة الآية الكاملة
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
      '#noorTb{position:fixed;left:0;right:0;bottom:0;z-index:80;background:linear-gradient(to top,color-mix(in srgb,var(--page) 88%,transparent),color-mix(in srgb,var(--page) 72%,transparent));backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);border-top:1px solid var(--gold-line);padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:7px;box-shadow:0 -8px 24px rgba(60,45,10,.14)}',
      '#noorTb .row{display:flex;align-items:center;gap:8px;justify-content:space-between;max-width:720px;margin:0 auto;width:100%}',
      '#noorTb #prev,#noorTb #next{display:inline-flex!important;width:46px;height:42px;flex:0 0 46px;align-items:center;justify-content:center;font-size:22px;border-radius:12px;border:1px solid var(--gold-line);background:var(--page);color:var(--ink)}',
      '#noorTb .mid{flex:1;text-align:center;font-weight:800;color:var(--ink);font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#noorTb .mid small{display:block;font-weight:600;color:var(--muted);font-size:12px}',
      '#noorRecWrap{position:static!important;background:none!important;padding:0!important;flex:1;min-width:0}',
      '#noorRecSel{width:100%;max-width:none!important;height:40px;font-size:14px}',
      '#noorTb .jumpwrap{display:flex;gap:6px;flex:0 0 auto}',
      '#noorTb #jump{width:64px;height:40px;text-align:center;border-radius:10px;border:1px solid var(--gold-line);background:var(--page);color:var(--ink)}',
      '#noorTb #go{height:40px;border-radius:10px;padding:0 12px;border:1px solid var(--gold-line);background:var(--page);color:var(--ink)}',
      '#noorTb #memoBtn{height:40px;border-radius:10px;padding:0 10px;white-space:nowrap;background:var(--page);color:var(--ink)}',
      '.pnav,.pfoot{display:none!important}',
      'body{padding-bottom:138px!important}',
      '#sheet{position:fixed!important;inset:0!important;z-index:300!important;background:rgba(10,8,4,.55)!important;display:flex!important;align-items:flex-end!important}',
      '#sheet[hidden]{display:none!important}',
      '#sheet .sh-in{width:100%!important;max-width:640px!important;max-height:88dvh!important;overflow-y:auto!important;overscroll-behavior:contain;margin:0 auto!important;background:var(--page)!important;color:var(--ink);border-radius:20px 20px 0 0!important;padding:16px 16px calc(18px + env(safe-area-inset-bottom,0px))!important;box-shadow:0 -12px 40px rgba(0,0,0,.35)!important;box-sizing:border-box}',
      'body.sheet-open #noorTb,body.sheet-open .pnav,body.sheet-open #noorRecWrap{display:none!important}',
      '#sheet .sh-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px}',
      '#shClose{flex:0 0 42px!important;width:42px!important;height:42px!important;border-radius:50%!important;border:1px solid var(--gold-line)!important;background:var(--page)!important;color:var(--ink)!important;font-size:20px!important;line-height:1!important;cursor:pointer}',
      '#sheet .sh-acts{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;position:relative;z-index:1}',
      '#sheet .sh-acts button{min-height:46px;min-width:0;border-radius:12px;font-size:14px;font-weight:700;padding:8px 4px;white-space:normal}',
      '@media(max-width:380px){#sheet .sh-acts{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '#shInfo{margin:8px 0;padding:10px 12px;border:1px solid var(--gold-line);border-radius:12px;background:var(--page);color:var(--ink);font-size:14px;line-height:1.9}',
      '#shRecRow{display:block!important;margin:10px 0 12px!important}',
      '#shRecRow label{display:block!important;margin:0 0 6px!important;font-weight:800;color:var(--ink);font-size:14px}',
      '#shRecSel{display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;height:46px!important;border-radius:12px!important;font-family:inherit!important;font-size:15px!important;border:1px solid var(--gold-line)!important;background:var(--page)!important;color:var(--ink)!important;padding:0 12px!important;box-sizing:border-box!important;text-overflow:ellipsis}'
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
  /* السورة كاملة: تسجيل واحد متصل على بعضه (ملف سورة كاملة من MP3Quran،
     نفس مصدر بيانات القراء الموجود في الموقع noor-reciters-data.js)،
     لا ملفات آية-بآية حتى لا يحدث سكوت بين الآيات.
     تشغيل الآية الواحدة لوحدها يفضل كما هو من everyayah. */
  var FULL_SURAH = {
    'Minshawy_Murattal_128kbps': 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/',
    'Minshawy_Mujawwad_192kbps': 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r2/',
    'Husary_128kbps': 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/',
    'Abdul_Basit_Murattal_192kbps': 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/',
    'Abdul_Basit_Mujawwad_128kbps': 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/',
    'Mohammad_al_Tablaway_128kbps': 'https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/',
    'Muhammad_AbdulKareem_128kbps': 'https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/',
    'Muhammad_Ayyoub_128kbps': 'https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/',
    'Mustafa_Ismail_48kbps': 'https://cdn.mp3quran.net/audio/mustafa-ismail/r1/',
    'Abdurrahmaan_As-Sudais_192kbps': 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/',
    'Saood_ash-Shuraym_128kbps': 'https://cdn.mp3quran.net/audio/saud-shuraim/r1/',
    'MaherAlMuaiqly128kbps': 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',
    'Maher_AlMuaiqly_64kbps': 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',
    'Ghamadi_40kbps': 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/',
    'ahmed_ibn_ali_al_ajamy_128kbps': 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/',
    'Muhammad_Jibreel_128kbps': 'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/',
    'Ahmed_Neana_128kbps': 'https://cdn.mp3quran.net/audio/ahmad-naina/r1/',
    'Ali_Hajjaj_AlSuesy_128kbps': 'https://cdn.mp3quran.net/audio/ali-souissi/r1/',
    'Nasser_Alqatami_128kbps': 'https://cdn.mp3quran.net/audio/nasser-qatami/r1/',
    'Hudhaify_128kbps': 'https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/',
    'Yasser_Ad-Dussary_128kbps': 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/',
    'Fares_Abbad_64kbps': 'https://cdn.mp3quran.net/audio/fares-abbad/r1/',
    'Alafasy_128kbps': 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/'
  };
  var surahAudio = null, surahStop = false, surahKey = '';
  function playSurah(btn) {
    var k = curKey(); if (!k) return;
    var s = +k.split(':')[0], rec = reciter();
    var base = FULL_SURAH[rec] || FULL_SURAH['Minshawy_Murattal_128kbps'];
    var url = base + pad(s) + '.mp3';
    if (surahAudio && !surahAudio.paused) { surahStop = true; surahAudio.pause(); btn.textContent = '▶ استمع للسورة'; return; }
    surahStop = false;
    /* نفس السورة والقارئ ووقّفها قبل كده: كمّل من مكانك في نفس التسجيل المتصل */
    if (surahAudio && surahKey === url && !surahAudio.ended) {
      btn.textContent = '⏸ إيقاف السورة';
      surahAudio.play().catch(function () { btn.textContent = 'تعذّر التشغيل'; });
      return;
    }
    surahKey = url;
    btn.textContent = '⏸ إيقاف السورة';
    surahAudio = new Audio(url);
    surahAudio.preload = 'auto';
    surahAudio.addEventListener('ended', function () { btn.textContent = '▶ استمع للسورة'; });
    surahAudio.addEventListener('error', function () {
      /* لو مصدر السورة الكاملة تعذّر، ارجع لتشغيل الآيات متتالية مع تحميل مسبق
         للآية التالية حتى لا تقف الميزة، بدل ما تتعطل خالص. */
      if (surahStop) return;
      var total = COUNTS[s - 1] || 0, a = 1, pre = null;
      (function next() {
        if (surahStop || a > total) { btn.textContent = '▶ استمع للسورة'; return; }
        surahAudio = pre || new Audio('https://everyayah.com/data/' + rec + '/' + pad(s) + pad(a) + '.mp3');
        pre = (a < total) ? new Audio('https://everyayah.com/data/' + rec + '/' + pad(s) + pad(a + 1) + '.mp3') : null;
        if (pre) pre.preload = 'auto';
        surahAudio.addEventListener('ended', function () { a++; next(); });
        surahAudio.addEventListener('error', function () { a++; next(); });
        surahAudio.play().catch(function () { btn.textContent = 'تعذّر التشغيل'; });
      })();
    });
    surahAudio.play().catch(function () { btn.textContent = 'تعذّر التشغيل'; });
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
  function syncSheet(){var sh=$('sheet');if(sh)document.body.classList.toggle('sheet-open',!sh.hidden);}
  function boot() { buildBar(); 
  /* إضافات 17 ديسمبر: وضع سيبيا + تكبير خط الصفحة + حفظ موضع القراءة تلقائيًا */
  function enhanceReading() {
    try {
      var themes = document.querySelector('.themes');
      if (themes && !themes.querySelector('[data-t="sepia"]')) {
        var b = document.createElement('button');
        b.dataset.t = 'sepia'; b.textContent = 'سيبيا'; b.setAttribute('aria-label', 'سيبيا');
        b.addEventListener('click', function () {
          document.documentElement.dataset.theme = 'sepia';
          themes.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
          try { localStorage.setItem('noor.mushaf.theme', 'sepia'); localStorage.setItem('nm.theme', 'sepia'); } catch (e) {}
        });
        themes.appendChild(b);
        themes.querySelectorAll('button[data-t]').forEach(function (x) { if (x !== b) x.addEventListener('click', function () { try { localStorage.removeItem('noor.mushaf.theme'); } catch (e) {} }); });
        var st = document.createElement('style');
        st.textContent = 'html[data-theme="sepia"]{color-scheme:light;--bg:#e9d9b4;--page:#f3e5c3;--ink:#2b1f0e;--muted:#5f4c2a;--line:#cdb27e;--edge:#c3a76e;--gold:#8a6420;--gold-line:#a98748}';
        document.head.appendChild(st);
        if (localStorage.getItem('noor.mushaf.theme') === 'sepia') b.click();
      }
      var frame = $('frame');
      if (frame && !$('zoomRow')) {
        var row = document.createElement('div'); row.id = 'zoomRow';
        row.style.cssText = 'display:flex;gap:8px;justify-content:center;margin:8px 0';
        var scale = parseFloat(localStorage.getItem('noor.mushaf.zoom') || '1') || 1;
        function apply() { var pg = $('page'); if (pg) pg.style.transform = 'scale(' + scale + ')'; pg && (pg.style.transformOrigin = 'top center'); }
        [['أ+', 0.1], ['أ−', -0.1]].forEach(function (pair) {
          var zb = document.createElement('button'); zb.type = 'button'; zb.textContent = pair[0];
          zb.setAttribute('aria-label', pair[1] > 0 ? 'تكبير الخط' : 'تصغير الخط');
          zb.style.cssText = 'min-width:52px;min-height:42px;border-radius:12px;border:1px solid var(--gold-line);background:var(--page);color:var(--ink);font-weight:800;cursor:pointer';
          zb.addEventListener('click', function () {
            scale = Math.min(1.6, Math.max(0.8, Math.round((scale + pair[1]) * 10) / 10));
            try { localStorage.setItem('noor.mushaf.zoom', String(scale)); } catch (e) {}
            apply();
          });
          row.appendChild(zb);
        });
        frame.parentNode.insertBefore(row, frame);
        apply();
      }
      /* حفظ موضع القراءة تلقائيًا + تنبيه العودة */
      var pgEl = $('pgNum');
      if (pgEl) {
        var last = localStorage.getItem('noor.mushaf.lastPage');
        var cur = (location.search.match(/[?&]p=(\d+)/) || [])[1];
        if (last && !cur && +last > 1 && !$('resumeNote')) {
          var note = document.createElement('div'); note.id = 'resumeNote';
          note.style.cssText = 'margin:10px auto;max-width:640px;padding:12px 16px;border:1px solid #d9c48a;border-radius:14px;background:#fff6dd;color:#4a3808;font-weight:700;text-align:center';
          note.innerHTML = 'توقفت آخر مرة عند صفحة ' + (+last).toLocaleString('ar-EG') + ' — <a href="?p=' + last + '" style="color:#0b3a2c">تابع من حيث توقفت ←</a>';
          var main = document.querySelector('main'); if (main) main.insertBefore(note, main.firstChild);
        }
        new MutationObserver(function () {
          var m = (pgEl.textContent || '').match(/(\d+)/);
          if (m) try { localStorage.setItem('noor.mushaf.lastPage', m[1]); } catch (e) {}
        }).observe(pgEl, { childList: true, characterData: true, subtree: true });
      }
    } catch (e) {}
  }

  enhanceReading();
  enhanceSheet(); syncSheet(); var sh=$('sheet'); if(sh&&!sh.__noorObs){sh.__noorObs=1;new MutationObserver(syncSheet).observe(sh,{attributes:true,attributeFilter:['hidden']});} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  var tries = 0;
  var iv = setInterval(function () { boot(); if (++tries > 40) clearInterval(iv); }, 300);
})();
