/* نور الإسلام — تحسينات مشتركة خفيفة (push15-prep-a): إضافة فقط، لا حذف لأي حرف/ميزة.
   1) Breadcrumb مرئي في صفحات المواضيع إن غاب + إصلاح BreadcrumbList schema
      (بعض الصفحات فيها موضعان 1 و3 فقط؛ يُبنى من الـcrumbs المرئي الموجود).
   2) توحيد عدّاد المواضيع: عدّ صفحات المواضيع الحقيقية فقط من sitemap
      (استبعاد فهرس /topic/ وصفحات الحروف letter-*) في كل [data-topic-count].
   3) alt ناقص للصور: يُستكمل من عنوان الصفحة/البطاقة المجاورة إن غاب.
   4) الروابط الخارجية الضرورية (واتساب/فيسبوك المطور): تفتح في تبويب جديد
      بـ rel آمن حتى لا تكسر تجربة التطبيق المثبّت؛ لا يُحذف أي رابط.
   5) رسالة خطأ عربية مفهومة عند فشل تحميل/طلب شبكة (بدل الصمت). */
(function () {
  'use strict';
  if (window.__noorEnhance) return;
  window.__noorEnhance = 1;

  var BASE = '/HOKSH/';
  var ORIGIN = 'https://mo444444444444444-coder.github.io';

  /* ---------- رسائل مفهومة ---------- */
  var toastEl = null, toastTimer = 0, lastToast = 0;
  window.NoorNotify = function (msg) {
    var now = Date.now();
    if (now - lastToast < 4000) return;
    lastToast = now;
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.setAttribute('role', 'status');
      toastEl.style.cssText = 'position:fixed;inset-inline:16px;top:calc(12px + env(safe-area-inset-top));z-index:9999;' +
        'background:#0b3a2c;color:#f4e7c3;border:1px solid #c9a24b;border-radius:14px;padding:12px 16px;' +
        'font-family:inherit;font-size:14px;font-weight:700;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,.3);direction:rtl';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.style.display = 'none'; }, 4500);
  };
  window.addEventListener('offline', function () {
    window.NoorNotify('انقطع الاتصال بالإنترنت — المحتوى المحفوظ ما زال متاحًا، وسيعود كل شيء عند رجوع الاتصال.');
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason;
    if (r && /fetch|network|load failed/i.test(String(r.message || r))) {
      window.NoorNotify('تعذّر تحميل جزء من المحتوى — تأكد من الاتصال ثم حدّث الصفحة.');
    }
  });

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    /* ---------- 1) Breadcrumb ---------- */
    var path = location.pathname;
    var topicMatch = path.match(/\/topic\/([^/]+)\/?$/);
    var isTopic = !!topicMatch && topicMatch[1].indexOf('letter-') !== 0;
    var crumbs = document.querySelector('.crumbs');
    if (isTopic && !crumbs) {
      /* لا قسم معروف في بيانات الصفحة: الرئيسية › كل المواضيع › الموضوع */
      var h1 = document.querySelector('h1');
      var title = h1 ? h1.textContent.trim() : document.title.split('|')[0].trim();
      crumbs = document.createElement('nav');
      crumbs.className = 'crumbs';
      crumbs.setAttribute('aria-label', 'مسار التنقل');
      crumbs.innerHTML = '<a href="' + BASE + '">الرئيسية</a><span>›</span>' +
        '<a href="' + BASE + 'topic/">كل المواضيع</a><span>›</span><span aria-current="page"></span>';
      crumbs.lastChild.textContent = title;
      var main = document.querySelector('main .wrap') || document.querySelector('main') || document.body;
      main.insertBefore(crumbs, main.firstChild);
    }
    if (crumbs) {
      /* إصلاح/استكمال BreadcrumbList من المرئي نفسه (القسم من رابط باب/…) */
      var items = [], pos = 1;
      crumbs.querySelectorAll('a').forEach(function (a) {
        items.push({ '@type': 'ListItem', position: pos++, name: a.textContent.trim(),
                     item: ORIGIN + new URL(a.getAttribute('href'), location.href).pathname });
      });
      var cur = crumbs.querySelector('[aria-current]') ||
                crumbs.lastElementChild;
      var curName = cur ? cur.textContent.trim() : '';
      if (curName && (!items.length || items[items.length - 1].name !== curName)) {
        items.push({ '@type': 'ListItem', position: pos, name: curName,
                     item: ORIGIN + path });
      }
      var existing = null;
      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
        try { var d = JSON.parse(s.textContent); if (d['@type'] === 'BreadcrumbList') existing = s; } catch (e) {}
      });
      var schema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
      if (existing) {
        var old = null;
        try { old = JSON.parse(existing.textContent); } catch (e) {}
        var oldPos = old && old.itemListElement ? old.itemListElement.map(function (i) { return i.position; }) : [];
        var sequential = oldPos.every(function (p, i) { return p === i + 1; });
        if (!sequential || oldPos.length !== items.length) existing.textContent = JSON.stringify(schema);
      } else if (items.length > 1) {
        var s = document.createElement('script');
        s.type = 'application/ld+json';
        s.textContent = JSON.stringify(schema);
        document.head.appendChild(s);
      }
    }

    /* ---------- 2) عدّاد مواضيع موحّد ---------- */
    var counters = document.querySelectorAll('[data-topic-count]');
    if (counters.length && window.fetch) {
      fetch(BASE + 'sitemap.xml').then(function (r) { return r.text(); }).then(function (t) {
        var urls = t.match(/<loc>[^<]+<\/loc>/g) || [];
        var n = urls.filter(function (u) {
          return /\/topic\//.test(u) && !/\/topic\/<\/loc>/.test(u) && u.indexOf('letter-') === -1;
        }).length;
        if (n > 0) {
          var v = n.toLocaleString('ar-EG');
          counters.forEach(function (e) { e.textContent = v; });
        }
      }).catch(function () { /* يبقى الرقم المكتوب في الصفحة كما هو */ });
    }

    /* ---------- 3) alt ناقص ---------- */
    document.querySelectorAll('img:not([alt]), img[alt=""]').forEach(function (img) {
      var card = img.closest('a, article, figure, .card, .tcard');
      var label = '';
      if (card) {
        var h = card.querySelector('h1,h2,h3,h4,strong,b');
        label = (h ? h.textContent : card.getAttribute('aria-label') || '').trim();
      }
      img.alt = label || 'صورة من موسوعة نور الإسلام';
    });

    /* ---------- 4) روابط خارجية ضرورية: تبويب جديد آمن ---------- */
    document.querySelectorAll('a[href^="http"]').forEach(function (a) {
      var u;
      try { u = new URL(a.href); } catch (e) { return; }
      if (u.origin === location.origin) return;
      /* مشاركة واتساب/فيسبوك وروابط المطور خارجية بطبيعتها وتبقى كما هي،
         لكن لا تستبدل صفحة التطبيق المثبّت */
      if (!a.target) a.target = '_blank';
      var rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
      ['noopener', 'noreferrer'].forEach(function (r) { if (rel.indexOf(r) === -1) rel.push(r); });
      a.setAttribute('rel', rel.join(' '));
    });
  });
})();
