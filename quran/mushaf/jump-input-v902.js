/* v902 — خانة «اذهب» في المصحف تفهم «سورة:آية» كمان، وترفض المدخل غير المفهوم برسالة واضحة.
   إضافة فقط: سلوك رقم الصفحة القديم زي ما هو. */
(function () {
  'use strict';
  var input = document.getElementById('jump');
  var btn = document.getElementById('go');
  if (!input || !btn) return;

  window.__jumpV902 = true;
  var map = null, loading = false, msgEl = null;

  function lat(s) {
    return String(s)
      .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
      .trim();
  }

  function say(text, ok) {
    try {
      if (!msgEl) {
        msgEl = document.createElement('div');
        msgEl.id = 'jumpMsg';
        msgEl.setAttribute('role', 'status');
        msgEl.style.cssText = 'position:fixed;inset-inline:12px;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:9999;text-align:center;font-size:.82rem;line-height:1.7;padding:9px 12px;border-radius:12px;font-weight:700;box-shadow:0 10px 24px rgba(0,0,0,.18)';
        document.body.appendChild(msgEl);
      }
      msgEl.textContent = text;
      msgEl.style.display = 'block';
      msgEl.style.background = ok ? '#e7f3ee' : '#fdeaea';
      msgEl.style.color = ok ? '#0a5240' : '#8a1f1f';
      msgEl.style.border = '1px solid ' + (ok ? 'rgba(10,82,64,.35)' : 'rgba(160,40,40,.35)');
      clearTimeout(say._t);
      say._t = setTimeout(function () { if (msgEl) msgEl.style.display = 'none'; }, 6000);
    } catch (e) {}
  }

  function goToPage(p) {
    var u = location.pathname + '?p=' + p;
    location.href = u;
  }

  function loadMap(cb) {
    if (map) return cb(map);
    if (loading) return setTimeout(function () { loadMap(cb); }, 120);
    loading = true;
    fetch('../data/ayah-page.json', { cache: 'force-cache' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (d) { map = d; loading = false; cb(map); })
      .catch(function () { loading = false; cb(null); });
  }

  function handle() {
    var raw = lat(input.value);
    if (!raw) return 'pass';
    if (/^\d+$/.test(raw)) return 'pass';            // رقم صفحة: السلوك القديم
    var m = /^(\d+)\s*[:\uFF1A\/\-]\s*(\d+)$/.exec(raw);
    if (!m) { input.value = ''; say('الإدخال غير مفهوم. اكتب رقم صفحة (مثال ١٠٠) أو سورة:آية (مثال 2:255).'); return 'bad'; }
    var s = +m[1], a = +m[2];
    if (!(s >= 1 && s <= 114) || a < 1) { say('رقم السورة لازم يكون من ١ إلى ١١٤، ورقم الآية ١ أو أكثر.'); return 'bad'; }
    loadMap(function (d) {
      if (!d) { say('تعذر التحقق من رقم الآية الآن. اكتب رقم الصفحة بدلًا منها.'); return; }
      var page = d[s + ':' + a];
      if (!page) { say('مفيش آية برقم ' + a + ' في السورة ' + s + '. راجع الرقم وحاول تاني.'); return; }
      say('فاتح سورة:آية ' + s + ':' + a + ' — صفحة ' + page, true);
      location.href = location.pathname + '?a=' + s + ':' + a + '#p' + page;
    });
    return 'handled';
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || t.id !== 'go') return;
    var r = handle();
    if (r === 'bad') { e.preventDefault(); e.stopPropagation(); }
    else if (r === 'handled') { e.preventDefault(); e.stopPropagation(); }
    else if (!/^\d+$/.test(lat(input.value))) { e.preventDefault(); e.stopPropagation(); say('الإدخال غير مفهوم. اكتب رقم صفحة (١٠٠) أو سورة:آية (2:255).'); }
  }, true);
})();
