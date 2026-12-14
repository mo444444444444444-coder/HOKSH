/* نور الإسلام — تحسينات المصحف v998
   - قائمة ١٢ قارئ (الافتراضي: المنشاوي) مع تحويل مسار الصوت تلقائيًا
   - إخفاء سهمَي prev/next والتنقل بلمس الحواف
   لا يحذف أي فيتشر: الأسهم تفضل موجودة في الكود وترجع تظهر على الأجهزة بفأرة. */
(function () {
  'use strict';
  var V = 'v998';
  if (window.__noorMushafUX === V) return;
  window.__noorMushafUX = V;

  var RECITERS = [
    { f: 'Minshawy_Murattal_128kbps', n: 'محمد صديق المنشاوي (مرتل)' },
    { f: 'Minshawy_Mujawwad_192kbps', n: 'محمد صديق المنشاوي (مجود)' },
    { f: 'Husary_128kbps', n: 'محمود خليل الحصري' },
    { f: 'Abdul_Basit_Murattal_192kbps', n: 'عبد الباسط عبد الصمد (مرتل)' },
    { f: 'Abdul_Basit_Mujawwad_128kbps', n: 'عبد الباسط عبد الصمد (مجود)' },
    { f: 'Mohammad_al_Tablaway_128kbps', n: 'الطبلاوي' },
    { f: 'Muhammad_AbdulKareem_128kbps', n: 'محمد عبد الكريم' },
    { f: 'Muhammad_Ayyoub_128kbps', n: 'محمد أيوب' },
    { f: 'Mustafa_Ismail_48kbps', n: 'مصطفى إسماعيل' },
    { f: 'Abdurrahmaan_As-Sudais_192kbps', n: 'السديس' },
    { f: 'Saood_ash-Shuraym_128kbps', n: 'الشريم' },
    { f: 'MaherAlMuaiqly128kbps', n: 'المعيقلي' },
    { f: 'Ghamadi_40kbps', n: 'الغامدي' },
    { f: 'ahmed_ibn_ali_al_ajamy_128kbps', n: 'العجمي' },
    { f: 'Muhammad_Jibreel_128kbps', n: 'محمد جبريل' },
    { f: 'Ahmed_Neana_128kbps', n: 'أحمد نعينع' },
    { f: 'Ali_Hajjaj_AlSuesy_128kbps', n: 'علي حجاج السويسي' },
    { f: 'Nasser_Alqatami_128kbps', n: 'ناصر القطامي' },
    { f: 'Hudhaify_128kbps', n: 'علي الحذيفي' },
    { f: 'Yasser_Ad-Dussary_128kbps', n: 'ياسر الدوسري' },
    { f: 'Fares_Abbad_64kbps', n: 'فارس عباد' }
  ];
  var KEY = 'noor.reciter';
  var cur = RECITERS[0].f;
  try {
    var saved = localStorage.getItem(KEY);
    for (var i = 0; i < RECITERS.length; i++) if (RECITERS[i].f === saved) cur = saved;
  } catch (e) {}

  /* --- ١) تحويل مسار الصوت لأي قارئ مختار --- */
  function fix(u) {
    if (typeof u !== 'string' || u.indexOf('everyayah.com/data/') < 0) return u;
    return u.replace(/everyayah\.com\/data\/[^\/]+\//, 'everyayah.com/data/' + cur + '/');
  }
  try {
    var d = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src');
    if (d && d.set) {
      Object.defineProperty(HTMLMediaElement.prototype, 'src', {
        configurable: true,
        get: d.get,
        set: function (v) { return d.set.call(this, fix(v)); }
      });
    }
  } catch (e) {}
  try {
    var OA = window.Audio;
    if (OA && !OA.__noorFixed) {
      var NA = function (u) {
        var a = u ? new OA(fix(u)) : new OA();
        try { (window.__noorAudios = window.__noorAudios || []).push(a); } catch (e) {}
        return a;
      };
      NA.prototype = OA.prototype;
      NA.__noorFixed = 1;
      window.Audio = NA;
    }
  } catch (e) {}
  try {
    var osa = Element.prototype.setAttribute;
    if (!osa.__noorFixed) {
      var nsa = function (n, v) {
        if (n === 'src' && this.tagName === 'AUDIO') v = fix(v);
        return osa.call(this, n, v);
      };
      nsa.__noorFixed = 1;
      Element.prototype.setAttribute = nsa;
    }
  } catch (e) {}

  /* --- ٢) الستايل --- */
  function css() {
    if (document.getElementById('noorUxCss')) return;
    var s = document.createElement('style');
    s.id = 'noorUxCss';
    s.textContent = [
      '#prev,#next{display:none!important}',
      'html.noor-fine #prev,html.noor-fine #next{display:inline-flex!important}',
      '@media (pointer:coarse){#prev,#next{display:inline-flex!important;width:46px!important;height:46px!important;font-size:22px!important;line-height:1!important;padding:0!important;align-items:center;justify-content:center}}',
      '@media (pointer:coarse){.pnav{padding-left:72px!important}#noorVerBadge{pointer-events:none}}',
      '.noor-edge{position:fixed;top:64px;bottom:110px;width:12%;z-index:40;',
      'background:transparent;border:0;padding:0;margin:0;-webkit-tap-highlight-color:transparent;',
      'transition:background .15s}',
      '.noor-edge.on{background:rgba(184,148,63,.14)}',
      '#noorEdgeL{left:0;border-radius:0 22px 22px 0}',
      '#noorEdgeR{right:0;border-radius:22px 0 0 22px}',
      '#noorRecWrap{display:flex;align-items:center;justify-content:center;gap:6px;',
      'padding:4px 8px 6px;direction:rtl}',
      '#noorRecSel{font-family:inherit;font-size:13px;padding:4px 8px;border-radius:10px;',
      'border:1px solid #c9a94a;background:#fffdf6;color:#3b2f12;max-width:78vw}',
      '#noorRecWrap label{font-size:12px;color:#7a6520}'
    ].join('');
    document.head.appendChild(s);
  }

  /* --- ٣) الأسهم + مناطق اللمس --- */
  var zonesBuilt = false;
  function arrows() {
    var pv = document.getElementById('prev'), nx = document.getElementById('next');
    if (!pv || !nx) return false;
    if (window.matchMedia && window.matchMedia('(pointer:fine)').matches) {
      document.documentElement.classList.add('noor-fine');
    }
    if (zonesBuilt) return true;
    zonesBuilt = true;
    [['noorEdgeL', pv], ['noorEdgeR', nx]].forEach(function (pair) {
      var z = document.createElement('button');
      z.id = pair[0];
      z.className = 'noor-edge';
      z.type = 'button';
      z.setAttribute('aria-label', pair[0] === 'noorEdgeL' ? 'الصفحة السابقة' : 'الصفحة التالية');
      var t0 = 0, moved = false;
      z.addEventListener('pointerdown', function (e) { t0 = Date.now(); moved = false; z.classList.add('on'); });
      z.addEventListener('pointermove', function () { moved = true; });
      z.addEventListener('pointercancel', function () { z.classList.remove('on'); });
      z.addEventListener('pointerup', function (e) {
        z.classList.remove('on');
        var quick = Date.now() - t0 < 700;
        var sel = '';
        try { sel = String(window.getSelection() || ''); } catch (er) {}
        if (!quick || moved || sel) return;
        e.preventDefault();
        pair[1].click();
      });
      document.body.appendChild(z);
    });
    return true;
  }

  /* --- ٤) قائمة القارئ --- */
  var selBuilt = false;
  function reciterUI() {
    if (selBuilt || document.getElementById('noorRecSel')) return true;
    var pv = document.getElementById('prev');
    var bar = pv ? pv.parentElement : null;
    if (!bar) return false;
    selBuilt = true;
    var wrap = document.createElement('div');
    wrap.id = 'noorRecWrap';
    var lb = document.createElement('label');
    lb.setAttribute('for', 'noorRecSel');
    lb.textContent = 'القارئ';
    var sel = document.createElement('select');
    sel.id = 'noorRecSel';
    RECITERS.forEach(function (r) {
      var o = document.createElement('option');
      o.value = r.f;
      o.textContent = r.n;
      if (r.f === cur) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      cur = sel.value;
      try { localStorage.setItem(KEY, cur); } catch (e) {}
      var list = [];
      var dom = document.querySelectorAll('audio');
      for (var i = 0; i < dom.length; i++) list.push(dom[i]);
      (window.__noorAudios || []).forEach(function (a) { if (list.indexOf(a) < 0) list.push(a); });
      list.forEach(function (a) {
        var u = a.getAttribute('src') || a.src || '';
        var m = /everyayah\.com\/data\/[^\/]+\/(.+)$/.exec(u);
        if (m) { a.src = 'https://everyayah.com/data/' + cur + '/' + m[1]; }
      });
      var stop = document.getElementById('shPlay');
      if (stop && /إيقاف/.test(stop.textContent || '')) stop.click();
    });
    wrap.appendChild(lb);
    wrap.appendChild(sel);
    var r = bar.getBoundingClientRect();
    var pos = window.getComputedStyle(bar).position;
    var fixedBar = (pos === 'fixed' || pos === 'absolute') && r.height > 0;
    if (fixedBar) {
      wrap.style.position = 'fixed';
      wrap.style.left = '0';
      wrap.style.right = '0';
      wrap.style.bottom = Math.round(window.innerHeight - r.top + 4) + 'px';
      wrap.style.zIndex = '41';
      wrap.style.background = 'linear-gradient(to top,rgba(247,242,228,.98),rgba(247,242,228,.86))';
    }
    bar.parentNode.insertBefore(wrap, bar.nextSibling);
    return true;
  }

  function boot() {
    css();
    arrows();
    reciterUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  var tries = 0;
  var iv = setInterval(function () {
    boot();
    if (++tries > 40 || (zonesBuilt && selBuilt)) clearInterval(iv);
  }, 250);

  if (window.MutationObserver) {
    new MutationObserver(function () { arrows(); reciterUI(); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }
})();
