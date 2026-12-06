/* noor-mobile-tools-v421: زرار أدوات واحد للموبايل */
(function () {
  if (window.__noorMobileTools) return;
  window.__noorMobileTools = 1;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  var fab = el('button', null,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="#0d2a22"/>' +
    '<circle cx="15" cy="12" r="2.2" fill="#0d2a22"/><circle cx="10" cy="17" r="2.2" fill="#0d2a22"/></svg>');
  fab.id = 'noorToolsFab';
  fab.type = 'button';
  fab.setAttribute('aria-label', 'أدوات القراءة');
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'noorToolsSheet');

  var sheet = el('div', null,
    '<div class="nt-backdrop"></div><div class="nt-panel" role="dialog" aria-label="أدوات القراءة">' +
    '<b class="nt-title">أدوات القراءة</b><div class="nt-grid">' +
    '<button type="button" data-act="fs-up">أ+</button>' +
    '<button type="button" data-act="fs-down">أ−</button>' +
    '<button type="button" data-act="theme">الوضع الليلي</button>' +
    '<button type="button" data-act="help">مساعدة</button>' +
    '</div></div>');
  sheet.id = 'noorToolsSheet';
  sheet.hidden = true;

  function close() {
    sheet.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
  }
  function open() {
    sheet.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
  }

  function clickIn(sel) {
    var b = document.querySelector(sel);
    if (b) { b.click(); return true; }
    return false;
  }

  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    return t === 'dark' || t === 'night';
  }

  var baseFs = null;
  function stepFont(dir) {
    if (clickIn('#npComfort [data-k="size"][data-v="' + dir + '"]')) return;
    var root = document.documentElement;
    if (baseFs === null) baseFs = parseFloat(getComputedStyle(root).fontSize) || 16;
    var cur = parseFloat(getComputedStyle(root).fontSize) || 16;
    var next = Math.min(24, Math.max(13, cur + (dir === '+' ? 1 : -1)));
    root.style.fontSize = next + 'px';
  }

  function toggleTheme() {
    var dark = !isDark();
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try { document.body.classList.toggle('dark', dark); } catch (e) {}
    try { localStorage.setItem('noor.theme', dark ? 'dark' : 'light'); } catch (e) {}
    try { localStorage.setItem('noor_quran_theme', dark ? 'night' : 'day'); } catch (e) {}
    try {
      var tb = document.querySelector('#noorToolsSheet [data-act="theme"]');
      if (tb) tb.textContent = dark ? 'الوضع النهاري' : 'الوضع الليلي';
    } catch (e) {}
  }

  sheet.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) { if (e.target.closest('.nt-backdrop')) close(); return; }
    var act = b.getAttribute('data-act');
    if (act === 'fs-up') stepFont('+');
    else if (act === 'fs-down') stepFont('-');
    else if (act === 'theme') toggleTheme();
    else if (act === 'help') {
      if (!clickIn('.noor-help-dock button') && !clickIn('#helpBtn') && !clickIn('[data-help]')) {
        window.location.href = '#help';
      }
    }
    if (act !== 'help') close();
  });

  fab.addEventListener('click', function () {
    if (sheet.hidden) open(); else close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !sheet.hidden) close();
  });


  var topBtn = el('button', null,
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 19V6"/><path d="M6 12l6-6 6 6"/></svg>');
  topBtn.id = 'noorTopBtn';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'أعلى الصفحة');
  topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var ticking = false;
  function syncTop() {
    var show = (window.pageYOffset || document.documentElement.scrollTop || 0) > 400;
    topBtn.classList.toggle('show', show);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    (window.requestAnimationFrame || function (f) { setTimeout(f, 60); })(syncTop);
  }, { passive: true });

  function restoreTheme() {
    try {
      if (localStorage.getItem('noor.theme') === 'dark') {
        document.body.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
        var tb0 = document.querySelector('#noorToolsSheet [data-act="theme"]');
        if (tb0) tb0.textContent = 'الوضع النهاري';
      }
    } catch (e) {}
  }
  function mount() {
    restoreTheme();
    if (!document.getElementById('noorToolsFab')) document.body.appendChild(fab);
    if (!document.getElementById('noorToolsSheet')) document.body.appendChild(sheet);
    if (!document.getElementById('noorTopBtn')) document.body.appendChild(topBtn);
    syncTop();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
