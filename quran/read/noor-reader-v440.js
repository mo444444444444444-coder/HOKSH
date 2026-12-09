/* v440 — طبقة الموبايل لقارئ المصحف: شريط رفيع، لوحة إعدادات، ضغطة طويلة، سحب للتقليب */
(function(){
  'use strict';
  if (window.__noorR440) return; window.__noorR440 = 1;
  var mq = window.matchMedia('(max-width:820px)');
  if (!mq.matches) return;
  document.documentElement.classList.add('noor-r440');

  function $(s, r){ return (r||document).querySelector(s); }
  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function toast(msg){
    var t = document.getElementById('r440Toast');
    if (!t) { t = el('div'); t.id = 'r440Toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t.__h); t.__h = setTimeout(function(){ t.classList.remove('show'); }, 1900);
  }

  function boot(){
    var head = $('header.qtop');
    if (!head) return;
    var bar = el('div', 'r440-top');
    var back = el('a', 'r440-back', '‹'); back.setAttribute('href', '../'); bar.appendChild(back);
    var title = el('div', 'r440-title');
    var info = $('#surahInfo');
    if (info) { info.style.display = ''; title.appendChild(info); }
    bar.appendChild(title);
    var bmStar = el('button', 'r440-btn', '☆'); bmStar.setAttribute('aria-label', 'علامة مرجعية');
    var gear = el('button', 'r440-btn', '☰'); gear.setAttribute('aria-label', 'الإعدادات');
    bar.appendChild(bmStar); bar.appendChild(gear);
    head.appendChild(bar);
    /* v441: زر «الرئيسية» ظاهر على الموبايل — شريط القراءة (header.qtop/.r440-top) مخفي في وضع المصحف html.mf2 */
    if (!document.getElementById('r440Home')) {
      var hb = el('a', 'r440-home', '⌂ الرئيسية');
      hb.id = 'r440Home'; hb.setAttribute('href', '../../'); hb.setAttribute('aria-label', 'الرئيسية');
      document.body.appendChild(hb);
    }
    /* زر «فوق» يتحول لعنصر في الهيدر بدل ما يغطي شريط التشغيل */
    function adoptTopBtn(){
      var tb = document.getElementById('noorTopBtn');
      if (tb && tb.parentNode !== bar) { bar.insertBefore(tb, gear); }
    }
    adoptTopBtn();
    try {
      new MutationObserver(adoptTopBtn).observe(document.body, { childList: true, subtree: true });
    } catch(e) { setInterval(adoptTopBtn, 1500); }
    bmStar.addEventListener('click', function(){ var b = $('#bmBtn'); if (b) b.click(); toast('علامة مرجعية على الصفحة'); });
    gear.addEventListener('click', openSheet);

    var sheet = el('div'); sheet.id = 'r440Sheet';
    sheet.innerHTML = '<div class="r440-veil"></div><div class="r440-panel">' +
      '<div class="r440-head"><b>إعدادات القارئ</b><button class="r440-x" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="r440-sec"><div class="r440-lbl">التنقل</div><div class="r440-nav"></div></div>' +
      '<div class="r440-sec"><div class="r440-lbl">المظهر</div><div class="r440-theme"></div></div>' +
      '<div class="r440-sec"><div class="r440-lbl">القارئ</div><div class="r440-rec"></div></div>' +
      '<div class="r440-sec"><div class="r440-lbl">التفسير</div><div class="r440-taf"></div></div>' +
      '<div class="r440-sec"><div class="r440-lbl">الصفحة</div><div class="r440-pg"></div></div>' +
      '<div class="r440-sec"><div class="r440-lbl">العلامات والمحفوظ</div><div class="r440-bm"></div></div>' +
      '<div class="r440-sec"><div class="r440-lbl">التلاوة (تكرار · تمرير · حجم الخط)</div><div class="r440-set"></div></div>' +
      '</div>';
    document.body.appendChild(sheet);
    function closeSheet(){ sheet.classList.remove('open'); }
    sheet.querySelector('.r440-x').addEventListener('click', closeSheet);
    sheet.querySelector('.r440-veil').addEventListener('click', closeSheet);

    var nav = $('header.qtop nav'); if (nav) sheet.querySelector('.r440-nav').appendChild(nav);
    var themes = $('header.qtop .qthemes'); if (themes) sheet.querySelector('.r440-theme').appendChild(themes);
    var rec = $('#reciter'); if (rec) sheet.querySelector('.r440-rec').appendChild(rec);
    var taf = $('#tafSel'); if (taf) sheet.querySelector('.r440-taf').appendChild(taf);
    var navb = $('.mushaf-bar .navb'); if (navb) sheet.querySelector('.r440-pg').appendChild(navb);
    var bmList = $('#bmList'); if (bmList) sheet.querySelector('.r440-bm').appendChild(bmList);
    var memBtn = $('#memBtn'); if (memBtn) sheet.querySelector('.r440-bm').appendChild(memBtn);
    var pset = $('#pset');
    if (pset) { sheet.querySelector('.r440-set').appendChild(pset); pset.classList.remove('hidden'); pset.style.display = 'block'; }

    /* اسم القارئ في الشريط السفلي + فتح لوحة الإعدادات منه */
    var player = document.querySelector('.player');
    if (player && !player.querySelector('.r440-chip')) {
      var recChip = document.createElement('button');
      recChip.type = 'button'; recChip.className = 'r440-chip';
      recChip.innerHTML = '<b>القارئ</b><span>▾</span>';
      player.insertBefore(recChip, player.firstChild);
      recChip.addEventListener('click', openSheet);
      var rs = document.getElementById('reciter');
      function syncRec(){ if (!rs) return; var t = rs.options[rs.selectedIndex]; if (t) recChip.querySelector('b').textContent = t.textContent; }
      syncRec();
      if (rs) rs.addEventListener('change', syncRec);
    }
    /* تلميح «اختر آية…» يظهر أول مرة بس */
    var nowEl = document.querySelector('.player .now');
    if (nowEl) {
      var seen = false;
      try { seen = localStorage.getItem('noor_quran_hint_seen') === '1'; } catch(e){}
      if (seen) { nowEl.classList.add('is-hint','hide'); nowEl.textContent = ''; }
      document.addEventListener('click', function(e){
        if (e.target.closest && e.target.closest('#pageBody .aya')) {
          try { localStorage.setItem('noor_quran_hint_seen','1'); } catch(err){}
        }
      }, true);
    }
    function openSheet(){ sheet.classList.add('open'); }

    var aya = el('div'); aya.id = 'r440Aya';
    aya.innerHTML = '<div class="r440-veil"></div><div class="r440-panel">' +
      '<div class="r440-aya-txt"></div><div class="r440-grid">' +
      '<button type="button" data-a="play"><span>▶</span>استماع</button>' +
      '<button type="button" data-a="tafsir"><span>📖</span>التفسير</button>' +
      '<button type="button" data-a="copy"><span>⧉</span>نسخ</button>' +
      '<button type="button" data-a="save"><span>☆</span>حفظ</button>' +
      '<button type="button" data-a="share"><span>↗</span>مشاركة</button>' +
      '<button type="button" data-a="full"><span>⛶</span>قراءة الصفحة كاملة</button>' +
      '</div></div>';
    document.body.appendChild(aya);
    var curAya = null;
    function closeAya(){ aya.classList.remove('open'); curAya = null; }
    aya.querySelector('.r440-veil').addEventListener('click', closeAya);

    function surahNameOf(node){
      var heads = document.querySelectorAll('#pageBody .surah-head .sn');
      var name = '';
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) name = heads[i].textContent.trim();
      }
      return name;
    }
    function ayaText(node){ return (node.textContent || '').trim(); }
    var PLAIN = {};
    function plainAyah(node, cb){
      var k = (node.getAttribute('data-k') || '').split(':');
      var s = parseInt(k[0] || node.dataset.s, 10);
      var a = parseInt(k[1] || node.dataset.a, 10);
      var dom = ayaText(node);
      if (!s || !a) { cb(dom); return; }
      if (!PLAIN[s]) {
        PLAIN[s] = fetch('../data/text/' + ('00' + s).slice(-3) + '.json')
          .then(function(r){ return r.ok ? r.json() : null; })
          .catch(function(){ return null; });
      }
      PLAIN[s].then(function(arr){
        var t = (arr && arr[a - 1]) ? String(arr[a - 1]).trim() : '';
        cb(t || dom);
      });
    }
    function ayaRef(node){
      var k = (node.getAttribute('data-k') || '').split(':');
      var n = String(k[1] || '').replace(/[0-9]/g, function(c){ return '٠١٢٣٤٥٦٧٨٩'[+c]; });
      return (surahNameOf(node) || 'القرآن') + ': ' + n;
    }
    aya.querySelectorAll('.r440-grid button').forEach(function(b){
      b.addEventListener('click', function(){
        var cur = curAya || window.__noorAyahNode || null;
        if (!cur) return;
        var act = b.getAttribute('data-a');
        if (act === 'play') { var n = cur; closeAya(); n.click(); markPlay(n); return; }
        if (act === 'tafsir') {
          var kp = (cur.getAttribute('data-k') || '').split(':');
          var ts = kp[0] || cur.dataset.s, ta = kp[1] || cur.dataset.a;
          closeAya();
          var tfn = (typeof window.openTafsir === 'function') ? window.openTafsir : (window.NOOR_READER && window.NOOR_READER.tafsir);
          if (typeof tfn === 'function' && ts && ta) { tfn(ts + ':' + ta); return; }
          cur.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
          return;
        }
        if (act === 'copy') {
          var cref = ayaRef(cur);
          closeAya();
          plainAyah(cur, function(txt){ copyText('﴿' + txt + '﴾\n[' + cref + ']', 'تم نسخ الآية'); });
          return;
        }
        if (act === 'save') {
          try {
            var key = 'noor_quran_aya_bm';
            var list = JSON.parse(localStorage.getItem(key) || '[]');
            var kk = cur.getAttribute('data-k') || (cur.dataset.s + ':' + cur.dataset.a);
            if (list.indexOf(kk) < 0) list.push(kk);
            localStorage.setItem(key, JSON.stringify(list));
            toast('تم حفظ الآية في المحفوظات'); cur.style.outline = '2px solid rgba(201,164,86,.6)';
          } catch(e){ toast('تعذر الحفظ'); }
          closeAya(); return;
        }
        if (act === 'share') {
          var sref = ayaRef(cur);
          closeAya();
          plainAyah(cur, function(txt){
            var st = '﴿' + txt + '﴾\n[' + sref + ']\nنور الإسلام';
            if (navigator.share) { navigator.share({ text: st }).catch(function(){}); }
            else { copyText(st, 'تم النسخ للمشاركة'); }
          });
          return;
        }
        if (act === 'full') { document.documentElement.classList.toggle('fullscreen'); closeAya(); return; }
      });
    });
    function copyText(txt, okMsg){
      function fallback(){
        var ta = el('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); toast(okMsg); } catch(e){ toast('تعذر النسخ'); }
        document.body.removeChild(ta);
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function(){ toast(okMsg); }, fallback);
        } else fallback();
      } catch(e){ fallback(); }
    }
    function markPlay(node){
      document.querySelectorAll('#pageBody .aya.on-play').forEach(function(x){ x.classList.remove('on-play'); });
      if (node) node.classList.add('on-play');
    }

    var pressTimer = null, longFired = false, startX = 0, startY = 0;
    var frame = document.getElementById('frame') || document.body;
    frame.addEventListener('touchstart', function(e){
      var t = e.target.closest('.aya, .mw'); if (!t) return;
      longFired = false;
      var p = e.touches[0]; startX = p.clientX; startY = p.clientY;
      pressTimer = setTimeout(function(){
        longFired = true;
        curAya = t; window.__noorAyahNode = t;
        /* الشيت الوحيد هو v550 — #r440Aya مبقاش يفتح من اللمس خالص */
        var kk = t.dataset && (t.dataset.k || ((t.dataset.s && t.dataset.a) ? (t.dataset.s + ':' + t.dataset.a) : null));
        if (kk && window.NOOR_AYAH_SHEET && typeof window.NOOR_AYAH_SHEET.open === 'function') {
          try { window.NOOR_AYAH_SHEET.open(kk); } catch (er) {}
          if (navigator.vibrate) { try { navigator.vibrate(12); } catch (err) {} }
        }
      }, 520);
    }, { passive: true });
    frame.addEventListener('touchmove', function(e){
      if (!pressTimer) return;
      var p = e.touches[0];
      if (Math.abs(p.clientX - startX) > 12 || Math.abs(p.clientY - startY) > 12) { clearTimeout(pressTimer); pressTimer = null; }
    }, { passive: true });
    frame.addEventListener('touchend', function(){ clearTimeout(pressTimer); pressTimer = null; }, { passive: true });
    document.addEventListener('click', function(e){
      if (longFired) { longFired = false; e.stopPropagation(); e.preventDefault(); }
    }, true);
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('#pageBody .aya');
      if (a) setTimeout(function(){ markPlay(a); }, 20);
    });

    var sx = 0, sy = 0, swiping = false, sT = 0;
    frame.addEventListener('touchstart', function(e){
      if (e.touches.length !== 1) { swiping = false; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiping = true; sT = Date.now();
    }, { passive: true });
    frame.addEventListener('touchend', function(e){
      if (!swiping) return; swiping = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - sT > 800) return;
      if (Math.abs(dx) < 70 || Math.abs(dy) > 60) return;
      if (window.NOOR_SWIPE_OK && !window.NOOR_SWIPE_OK()) return;
      if (window.NOOR_SWIPE_DONE) window.NOOR_SWIPE_DONE();
      var btn = document.getElementById(dx < 0 ? 'nextP' : 'prevP');
      if (btn) btn.click();
    }, { passive: true });

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
