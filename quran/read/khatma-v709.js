/* khatma-v706.js — خطة الختمة: احسب لنفسك وردًا يوميًا ثابتًا حتى تختم المصحف */
(function () {
  if (window.__noorKhatma) return;
  window.__noorKhatma = 1;

  var KEY = 'noor_khatma_v1';
  var TOTAL = 604;

  function ar(n) {
    var s = String(n);
    var d = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return s.replace(/[0-9]/g, function (c) { return d[+c]; });
  }
  function read() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); return (o && o.days > 0 && o.start > 0) ? o : null; }
    catch (e) { return null; }
  }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function clear() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function curPage() {
    try { if (window.NOOR_READER && window.NOOR_READER.page) { var p = +window.NOOR_READER.page(); if (p > 0) return p; } } catch (e) {}
    var i = document.getElementById('pageIn');
    var v = i ? +i.value : 0;
    return v > 0 ? v : 1;
  }
  function goPage(n) {
    n = Math.max(1, Math.min(TOTAL, n | 0));
    try { if (window.NOOR_READER && window.NOOR_READER.go) { window.NOOR_READER.go(n); return true; } } catch (e) {}
    var i = document.getElementById('pageIn'), b = document.getElementById('goP');
    if (i && b) { i.value = n; b.click(); return true; }
    return false;
  }
  function perDay(plan) { return Math.max(1, Math.ceil((TOTAL - plan.start + 1) / plan.days)); }
  function dayIndex(plan) {
    var ms = Date.now() - plan.startedAt;
    var d = Math.floor(ms / 86400000);
    return d < 0 ? 0 : d;
  }
  function todayRange(plan) {
    var pd = perDay(plan), di = dayIndex(plan);
    var from = plan.start + pd * di;
    var to = Math.min(TOTAL, from + pd - 1);
    return { from: Math.min(from, TOTAL), to: to };
  }
  function fmtDate(ts) {
    try { return new Date(ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return ''; }
  }

  var css = ''
    + "@font-face{font-family:'Amiri Quran';font-style:normal;font-weight:400;font-display:swap;"
    + "src:url('../../assets/fonts/amiri-400-ar.woff2') format('woff2')}"
    + '.nk-scrim{position:fixed;inset:0;background:rgba(8,24,18,.55);z-index:99988;opacity:0;transition:opacity .18s;pointer-events:none}'
    + '.nk-scrim.on{opacity:1;pointer-events:auto}'
    + '.nk-panel{position:fixed;z-index:99989;left:0;right:0;bottom:0;max-height:86vh;overflow:auto;'
    + 'background:linear-gradient(160deg,#0f3b2e,#12513c 60%,#0d3327);color:#fdf8e9;'
    + 'border-top:1px solid rgba(212,175,55,.45);border-radius:20px 20px 0 0;'
    + 'box-shadow:0 -12px 40px rgba(0,0,0,.35);padding:16px 16px calc(18px + env(safe-area-inset-bottom));'
    + 'transform:translateY(102%);transition:transform .22s ease;direction:rtl;text-align:right;'
    + 'font-family:inherit;font-size:15px;line-height:1.6}'
    + '.nk-panel.on{transform:translateY(0)}'
    + '.nk-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}'
    + '.nk-head b{font-size:17px;color:#f2d98a;font-weight:800}'
    + '.nk-x{flex:0 0 auto;width:34px;height:34px;border-radius:10px;border:1px solid rgba(212,175,55,.35);'
    + 'background:rgba(255,255,255,.06);color:#fdf8e9;font-size:16px;cursor:pointer}'
    + '.nk-sub{font-size:12.5px;color:#a9c7b7;margin:0 0 12px}'
    + '.nk-lbl{display:block;font-size:13px;color:#cfe3d8;margin:14px 0 7px;font-weight:700}'
    + '.nk-chips{display:flex;flex-wrap:wrap;gap:8px}'
    + '.nk-chip{flex:0 0 auto;padding:9px 14px;border-radius:11px;border:1px solid rgba(212,175,55,.35);'
    + 'background:rgba(255,255,255,.05);color:#fdf8e9;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}'
    + '.nk-chip.on{background:linear-gradient(135deg,#e9c85c,#d4af37);color:#1b2a22;border-color:transparent}'
    + '.nk-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:6px}'
    + '.nk-row2{margin-top:10px}'
    + '.nk-or{font-size:13px;color:#a9c7b7}'
    + '.nk-sel{flex:1 1 auto;width:auto;min-width:150px;max-width:240px;font-size:13.5px;text-align:center;cursor:pointer;padding:10px 8px}'
    + '.nk-num{width:92px;padding:9px 10px;border-radius:11px;border:1px solid rgba(212,175,55,.35);'
    + 'background:rgba(255,255,255,.07);color:#fdf8e9;font-size:15px;text-align:center;font-family:inherit}'
    + '.nk-out{margin-top:14px;padding:13px 14px;border-radius:14px;background:rgba(212,175,55,.1);'
    + 'border:1px solid rgba(212,175,55,.3);font-size:14px}'
    + '.nk-out b{color:#f2d98a}'
    + '.nk-out .big{display:block;font-size:20px;font-weight:800;color:#fdf8e9;margin-bottom:4px}'
    + '.nk-bar{height:9px;border-radius:99px;background:rgba(255,255,255,.13);overflow:hidden;margin:12px 0 6px}'
    + '.nk-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#e9c85c,#d4af37);transition:width .25s}'
    + '.nk-acts{display:flex;gap:10px;margin-top:16px}'
    + '.nk-btn{flex:1 1 0;padding:13px 12px;border-radius:13px;border:none;font-size:15px;font-weight:800;'
    + 'font-family:inherit;cursor:pointer;background:linear-gradient(135deg,#e9c85c,#d4af37);color:#1b2a22}'
    + '.nk-btn.ghost{background:rgba(255,255,255,.08);color:#fdf8e9;border:1px solid rgba(212,175,55,.35)}'
    + '.nk-btn[disabled]{opacity:.45;cursor:default}'
    + '.nk-foot{font-size:11.5px;color:#a9c7b7;margin-top:12px;text-align:center}'
    + '.nk-fab{position:fixed;z-index:70;inset-inline-end:12px;bottom:calc(88px + env(safe-area-inset-bottom));'
    + 'display:inline-flex;align-items:center;gap:7px;padding:10px 14px;border-radius:999px;'
    + 'border:1px solid rgba(200,156,85,.65);background:#173d30;color:#f2d98a;'
    + 'font-family:inherit;font-size:13px;font-weight:800;cursor:pointer;'
    + 'box-shadow:0 8px 20px rgba(8,30,22,.28);line-height:1}'
    + '.nk-fab span{font-size:14px}'
    + '@media(max-width:430px){.nk-fab{padding:9px 12px;font-size:12.5px}}'
    + '.nk-pinfo{display:flex;align-items:center;justify-content:space-between;gap:10px;'
    + 'max-width:760px;margin:6px auto 0;padding:0 14px;font-size:12px;line-height:1.5;color:#6b8a7a;'
    + 'direction:rtl;font-family:inherit}'
    + '.nk-pinfo:empty{display:none}'
    + 'html.mf2 .nk-pinfo{max-width:100%;margin-top:2px}'
    + 'html[data-theme="night"] .nk-pinfo{color:#9fb8ac}'
    + '.nk-pi-s{font-weight:700;opacity:.95;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.nk-pi-b{display:inline-flex;align-items:center;gap:8px;flex:0 0 auto}'
    + '.nk-pi-p{opacity:.75}'
    + '.nk-pi-sj{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;'
    + 'border:1px solid rgba(200,156,85,.6);color:#8a6a1f;font-weight:800;font-size:11.5px;background:rgba(212,175,55,.14)}'
    + 'html[data-theme="night"] .nk-pinfo{color:#9fb8ac}'
    + '.nk-mfinfo{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#6b8a7a}'
    + '#mfBar .nk-pi-sj{line-height:1.5;padding:2px 8px;font-size:11px}'
    + '#mfBar .nk-mfinfo{line-height:1.5}'
    + 'html[data-theme="night"] .nk-mfinfo{color:#9fb8ac}'
    + '.nk-mfinfo .nk-pi-x{font-weight:700;max-width:38vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + "#mfBar .mf-s,.nk-pi-s,.nk-mfinfo{font-family:'Amiri Quran',serif}"
    + '.mtext{width:100%;text-align:justify;text-align-last:center;font-size:var(--mfs,20px);line-height:2.02;font-family:\'Amiri Quran\',serif}'
    + '.mpage-skel{display:flex;flex-direction:column;justify-content:space-between;padding:14px 16px}'
    + '.mpage-skel .skl{height:14px;border-radius:7px;background:linear-gradient(90deg,#eee6d3,#f7f2e5,#eee6d3);opacity:.8}'
    + 'html.mf2 .mpage-txt,.mpage-txt{justify-content:flex-start!important;align-content:flex-start!important}'
    + '.mpage.mline-pack{justify-content:flex-start!important;align-content:flex-start!important;padding-top:2px}'
    + 'html.mf2 .nsi-btn{position:fixed!important;bottom:calc(40px + env(safe-area-inset-bottom,0px))!important;z-index:72!important}html.mf2 .nk-fab{position:fixed!important;bottom:calc(40px + env(safe-area-inset-bottom,0px))!important;z-index:72!important}html.mf2 body::after{content:"";position:fixed;left:0;right:0;bottom:0;height:calc(96px + env(safe-area-inset-bottom,0px));background:#f6eed9;border-top:1px solid rgba(150,120,60,.28);z-index:68;pointer-events:none}html.mf2 #mfFoot{z-index:73!important;background:#f6eed9!important}'
    + 'html.mf2 #pageBody.mp-body,#pageBody.mp-body{width:100%!important;max-width:100%!important}\nhtml body .mpage.mp-grid,html.mf2 .mpage.mp-grid,.mpage.mp-grid{display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-content:flex-start!important;height:100%!important;min-height:0!important;padding:4px 3px 100px!important;box-sizing:border-box!important;gap:0!important}'
    + 'html.mf2 .mpage.mp-grid .mline,.mpage.mp-grid .mline{flex:0 0 var(--rowh,40px)!important;height:var(--rowh,40px)!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow:visible!important;margin:0!important;min-width:0!important;max-width:100%!important}'
    + '.mpage.mp-grid .mline-in{display:inline-block!important;white-space:nowrap!important;font-family:var(--qfam,serif)!important;font-size:var(--mfs,18px)!important;line-height:1!important;text-align:center!important;letter-spacing:0!important;word-spacing:0!important}'
    + '.mpage.mp-grid .mline-in.mline-just{display:flex!important;width:100%!important;justify-content:space-between!important}.mpage.mp-grid .mline-bas .mline-in{font-family:\'Amiri Quran\',serif!important;font-size:calc(var(--mfs,18px) * .58)!important;line-height:1!important;max-height:100%!important;text-align:center!important;width:100%!important}.mpage.mp-grid .msurah .msnum{font-family:\'Tajawal\',sans-serif!important;font-size:.92em!important;opacity:.9}.mpage.mp-grid .msurah .msn{font-family:\'Amiri Quran\',serif!important}.mpage.mp-grid .mline-in .mw{display:inline-block!important}'
    + '.mpage.mp-grid .mline-surah .msurah{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;border:1px solid rgba(150,120,60,.55)!important;border-radius:6px!important;padding:0 10px!important;background:rgba(255,252,240,.75)!important;font-family:\'Amiri Quran\',serif!important;font-size:calc(var(--mfs,18px) * .48)!important;line-height:1.1!important;max-width:100%!important;max-height:100%!important;overflow:hidden!important}.mpage.mp-grid .mline-surah{overflow:visible!important}'
    + '.mpage.mp-grid .mp-skel .skl{height:12px!important;width:100%!important;border-radius:6px!important;background:linear-gradient(90deg,#eee6d3,#f7f2e5,#eee6d3)!important}'
    + '.mtext{margin-top:4px}'
    + '.mtext .aynum{min-width:calc(var(--mfs,20px) * .82)!important;height:calc(var(--mfs,20px) * .82)!important;font-size:calc(var(--mfs,20px) * .44)!important;margin:0 5px!important}'
    + '#pageBody.mp-body .mtext .aya,.mtext .aya{display:inline!important;font-family:\'Amiri Quran\',serif!important;padding:0!important;background:none!important;border:0!important;border-radius:0!important}'
    + '.mtext .mline-head{display:flex;justify-content:center;margin:2px 0 6px}'
    + '.mtext .mline-head span{font-family:\'Amiri Quran\',serif!important}'
    + '.mtext .mline-basmala{font-family:\'Amiri Quran\',serif!important;text-align:center;margin:0 0 8px}'
    + '.mtext .aynum{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;margin:0 4px;font-family:\'Tajawal\',sans-serif}'
    + '@media (max-width:820px),(pointer:coarse){*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}'
    + '.scene-float,#noorWelcome .portal-arch-outer,#noorWelcome .portal-star,body #noorIosTip .it-arrow{animation:none!important}}'
    + 'html.mf2 .page-frame{max-width:100%!important}'
    + '@media(min-width:700px){.nk-panel{left:auto;right:50%;transform:translate(50%,102%);width:430px;border-radius:20px;bottom:18px}'
    + '.nk-panel.on{transform:translate(50%,0)}}';

  var st = document.createElement('style');
  st.id = 'nkCss';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  var scrim, panel, elDays, elStart, elOut, elBar, elBarTxt, elStartBtn, elCancelBtn;

  function build() {
    scrim = document.createElement('div');
    scrim.className = 'nk-scrim';
    scrim.id = 'nkScrim';
    panel = document.createElement('div');
    panel.className = 'nk-panel';
    panel.id = 'nkPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', 'خطة الختمة');
    panel.innerHTML =
      '<div class="nk-head"><b>خطة الختمة</b><button class="nk-x" id="nkX" aria-label="إغلاق"><i class=ni-x></i></button></div>' +
      '<p class="nk-sub">حدّد عدد الأيام، والنور هيحسب لك وردًا ثابتًا كل يوم لحد ما تختم المصحف.</p>' +
      '<label class="nk-lbl" id="nkLblDays">في كام يوم تحب تختم؟</label>' +
      '<div class="nk-chips" id="nkDays"></div>' +
      '<label class="nk-lbl" id="nkLblStart">تبدأ من صفحة</label>' +
      '<div class="nk-row"><input class="nk-num" id="nkStart" type="number" min="1" max="604" inputmode="numeric">' +
      '<button class="nk-chip" id="nkHere" type="button">الصفحة الحالية</button></div>' +
      '<div class="nk-row nk-row2"><span class="nk-or">أو ابدأ من</span>' +
      '<select class="nk-num nk-sel" id="nkJuz" aria-label="ابدأ من جزء"><option value="">اختر جزءًا…</option></select></div>' +
      '<div class="nk-out" id="nkOut"></div>' +
      '<div class="nk-bar" id="nkBarWrap"><i id="nkBar"></i></div>' +
      '<div class="nk-foot" id="nkBarTxt"></div>' +
      '<div class="nk-acts"><button class="nk-btn" id="nkStartBtn" type="button">ابدأ الخطة</button>' +
      '<button class="nk-btn ghost" id="nkCancelBtn" type="button">إلغاء</button></div>' +
      '<div class="nk-foot">الخطة بتتحفظ على جهازك بس، ومش بترفع أي حاجة.</div>';
    document.body.appendChild(scrim);
    document.body.appendChild(panel);

    elDays = panel.querySelector('#nkDays');
    elStart = panel.querySelector('#nkStart');
    elOut = panel.querySelector('#nkOut');
    elBar = panel.querySelector('#nkBar');
    elBarTxt = panel.querySelector('#nkBarTxt');
    elStartBtn = panel.querySelector('#nkStartBtn');
    elCancelBtn = panel.querySelector('#nkCancelBtn');

    [30, 60, 90, 180, 365].forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'nk-chip';
      b.setAttribute('data-days', d);
      b.textContent = ar(d) + ' يوم';
      b.addEventListener('click', function () { state.days = d; paint(); });
      elDays.appendChild(b);
    });

    panel.querySelector('#nkX').addEventListener('click', close);
    scrim.addEventListener('click', close);
    loadJuz();
    panel.querySelector('#nkHere').addEventListener('click', function () {
      elStart.value = curPage(); paint();
    });
    elStart.addEventListener('input', paint);
    elStartBtn.addEventListener('click', function () {
      if (state.plan) { var r = todayRange(state.plan); goPage(r.from); close(); return; }
      var s = Math.max(1, Math.min(TOTAL, +elStart.value || curPage()));
      state.plan = { start: s, days: state.days, startedAt: Date.now() };
      save(state.plan);
      paint();
      var r2 = todayRange(state.plan);
      goPage(r2.from);
      close();
    });
    elCancelBtn.addEventListener('click', function () {
      if (state.plan) { clear(); state.plan = null; paint(); return; }
      close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('on')) close();
    });
  }

  var state = { days: 60, plan: null };

  function paint() {
    var plan = state.plan;
    Array.prototype.forEach.call(elDays.children, function (b) {
      b.classList.toggle('on', +b.getAttribute('data-days') === state.days && !plan);
    });
    elDays.style.display = plan ? 'none' : '';
    elStart.parentNode.style.display = plan ? 'none' : '';
    var l1 = document.getElementById('nkLblDays'), l2 = document.getElementById('nkLblStart');
    if (l1) l1.style.display = plan ? 'none' : '';
    if (l2) l2.style.display = plan ? 'none' : '';
    var r2 = elStart.parentNode.parentNode.querySelector('.nk-row2');
    if (r2) r2.style.display = plan ? 'none' : '';
    elStart.value = elStart.value || curPage();

    if (!plan) {
      var start = Math.max(1, Math.min(TOTAL, +elStart.value || curPage()));
      var left = TOTAL - start + 1;
      var pd = Math.max(1, Math.ceil(left / state.days));
      var end = new Date(Date.now() + (state.days - 1) * 86400000);
      elOut.innerHTML = '<span class="big">' + ar(pd) + ' صفحة كل يوم</span>' +
        'تبدأ من صفحة <b>' + ar(start) + '</b> وتخلص عند صفحة <b>' + ar(TOTAL) + '</b> في <b>' + ar(state.days) + ' يوم</b>' +
        '<br>آخر يوم في الخطة: <b>' + fmtDate(end.getTime()) + '</b>';
      elBar.style.width = '0%';
      elBarTxt.textContent = 'لسه ما بدأتش خطة';
      elStartBtn.textContent = 'ابدأ الخطة';
      elCancelBtn.textContent = 'إلغاء';
      elCancelBtn.disabled = false;
      return;
    }

    var pd2 = perDay(plan);
    var r = todayRange(plan);
    var done = Math.max(0, Math.min(TOTAL - plan.start + 1, curPage() - plan.start + 1));
    var total = TOTAL - plan.start + 1;
    var pct = Math.round(done / total * 100);
    var di = dayIndex(plan);
    var finish = new Date(plan.startedAt + (plan.days - 1) * 86400000);
    elOut.innerHTML = '<span class="big">وردك النهارده: صفحة ' + ar(r.from) + ' <i class=ni-right></i> ' + ar(r.to) + '</span>' +
      'اليوم <b>' + ar(di + 1) + '</b> من <b>' + ar(plan.days) + '</b> · <b>' + ar(pd2) + ' صفحة كل يوم</b>' +
      '<br>باقي <b>' + ar(Math.max(0, total - done)) + ' صفحة</b> و<b>' + ar(Math.max(0, plan.days - di - 1)) + ' يوم</b>' +
      '<br>آخر يوم في الخطة: <b>' + fmtDate(finish.getTime()) + '</b>';
    elBar.style.width = Math.max(0, Math.min(100, pct)) + '%';
    elBarTxt.textContent = 'خلصت ' + ar(done) + ' من ' + ar(total) + ' صفحة (' + ar(pct) + '٪)';
    elStartBtn.textContent = 'افتح صفحة النهارده';
    elCancelBtn.textContent = 'إلغاء الخطة';
    elCancelBtn.disabled = false;
  }

  var juzLoaded = false;
  function loadJuz() {
    if (juzLoaded) return;
    juzLoaded = true;
    var sel = document.getElementById('nkJuz');
    if (!sel) return;
    fetch('../data/page-hizb.json', { cache: 'force-cache' }).then(function (r) { return r.json(); }).then(function (map) {
      var starts = {}, p, hz, j;
      for (p = 1; p <= TOTAL; p++) {
        hz = map[String(p)];
        if (!hz) continue;
        j = Math.ceil(hz / 2);
        if (!starts[j]) starts[j] = p;
      }
      var html = '<option value="">اختر جزءًا…</option>';
      for (j = 1; j <= 30; j++) {
        if (!starts[j]) continue;
        html += '<option value="' + starts[j] + '">الجزء ' + ar(j) + ' · صفحة ' + ar(starts[j]) + '</option>';
      }
      sel.innerHTML = html;
      sel.addEventListener('change', function () {
        if (!sel.value) return;
        elStart.value = sel.value;
        paint();
      });
    }).catch(function () { sel.style.display = 'none'; });
  }

  function open() {
    if (!panel || !document.getElementById('nkPanel')) { mount(); }
    if (!panel || !document.getElementById('nkPanel')) { setTimeout(open, 500); return; }
    state.plan = read();
    if (elStart && !elStart.value) elStart.value = curPage();
    paint();
    scrim.classList.add('on');
    panel.classList.add('on');
  }
  function close() {
    scrim.classList.remove('on');
    panel.classList.remove('on');
  }

  /* ---- معلومات الصفحة: أسماء السور اللي في الصفحة + موضع السجدة ---- */
  var sajdaMap = null, infoEl = null, lastKey = '';

  function ensureInfo() {
    if (infoEl && document.body.contains(infoEl)) return infoEl;
    var mf = document.getElementById('mfBar');
    if (mf) {
      infoEl = document.createElement('span');
      infoEl.id = 'nkPageInfo';
      infoEl.className = 'nk-mfinfo';
      infoEl.style.display = 'none';
      mf.appendChild(infoEl);
      return infoEl;
    }
    var bar = document.querySelector('.mushaf-bar') || document.getElementById('frame');
    if (!bar || !bar.parentNode) return null;
    infoEl = document.createElement('div');
    infoEl.id = 'nkPageInfo';
    infoEl.className = 'nk-pinfo';
    bar.parentNode.insertBefore(infoEl, bar.nextSibling);
    return infoEl;
  }

  function updateInfo() {
    var el = ensureInfo();
    if (!el) return;
    var pg = curPage();
    var names = [], i;
    var heads = document.querySelectorAll('#pageBody .surah-head .sn, #pageBody .mline-head > span');
    for (i = 0; i < heads.length; i++) {
      var t = (heads[i].textContent || '').trim();
      if (t && names.indexOf(t) === -1) names.push(t);
    }
    if (!names.length) {
      var si = document.getElementById('surahInfo');
      var t2 = si ? (si.textContent || '').split('\u0627\u0644\u062c\u0632\u0621')[0].trim() : '';
      if (t2) names.push(t2);
    }
    var sj = sajdaMap && sajdaMap[String(pg)];
    var key = pg + '|' + names.join(',') + '|' + (sj || '');
    if (key === lastKey) return;
    lastKey = key;

    if (el.parentNode && el.parentNode.id === 'mfBar') {
      var extra = names.length > 1 ? names.slice(1).join(' \u00b7 ') : '';
      el.innerHTML = (extra ? '<span class="nk-pi-x">' + extra + '</span>' : '') +
        (sj ? '<span class="nk-pi-sj" title="\u0645\u0648\u0636\u0639 \u0633\u062c\u062f\u0629 \u062a\u0644\u0627\u0648\u0629">\u06E9 \u0633\u062c\u062f\u0629</span>' : '');
      el.style.display = (extra || sj) ? '' : 'none';
      return;
    }

    var html = '<span class="nk-pi-s">' + names.join(' \u00b7 ') + '</span><span class="nk-pi-b">';
    if (sj) html += '<span class="nk-pi-sj" title="\u0645\u0648\u0636\u0639 \u0633\u062c\u062f\u0629 \u062a\u0644\u0627\u0648\u0629">\u06E9 \u0633\u062c\u062f\u0629</span>';
    html += '<span class="nk-pi-p">\u0635\u0641\u062d\u0629 ' + ar(pg) + '</span></span>';
    el.innerHTML = html;
  }

  function loadSajda() {
    fetch('../data/sajda.json', { cache: 'force-cache' }).then(function (r) { return r.json(); })
      .then(function (m) { sajdaMap = m || {}; lastKey = ''; updateInfo(); })
      .catch(function () { sajdaMap = {}; });
  }

  function watchPage() {
    var pb = document.getElementById('pageBody');
    if (!pb) return false;
    try {
      new MutationObserver(function () { setTimeout(updateInfo, 30); }).observe(pb, { childList: true });
    } catch (e) { return false; }
    return true;
  }

  function mount() {
    if (document.getElementById('nkPanel')) return;
    build();
    var btn = document.createElement('button');
    btn.id = 'noorKhatmaBtn';
    btn.type = 'button';
    btn.title = 'خطة الختمة';
    btn.className = 'nk-fab';
    btn.innerHTML = '<span aria-hidden="true">◉</span> خطة الختمة';
    btn.addEventListener('click', open);
    document.body.appendChild(btn);
    if (read()) { try { btn.innerHTML = '<span aria-hidden="true">◉</span> خطتك'; } catch (e) {} }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  if (/#khatma\b/.test(location.hash)) setTimeout(open, 600);
  setTimeout(mount, 400);
  setTimeout(function () { loadSajda(); if (!watchPage()) setTimeout(watchPage, 800); }, 700);
  setTimeout(mount, 1500);
  setTimeout(mount, 3500);
  try { window.NOOR_KHATMA = { open: open, close: close, plan: read }; } catch (e) {}
})();
