/* نور الإسلام — مشغّل يوتيوب موحّد داخل الموقع فقط (push15-prep-c)
   القاعدة: لا خروج من الموقع أبدًا. صورة مصغرة + زر تشغيل، ولا يُحمَّل يوتيوب
   إلا عند الضغط (سرعة). عند فشل التضمين: رسالة + إعادة محاولة + فيديو بديل
   (مجمع بتوقيت) داخل نفس الإطار — لا رابط خارجي.
   الاستخدام:
   <div class="noor-yt" data-yt-id="VIDEO_ID" data-yt-start="0"
        data-yt-title="العنوان" data-yt-channel="القناة"
        data-yt-alt-id="ALT_ID" data-yt-alt-start="34251"
        data-yt-alt-title="عنوان البديل" data-yt-alt-channel="قناة البديل"></div>
   أو برمجيًا: NoorYT.mount(el, {id,start,title,channel,alt:{id,start,title,channel}})
*/
(function () {
  'use strict';
  if (window.NoorYT) return;
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var clock = function (sec) {
    sec = Math.max(0, Math.floor(+sec || 0));
    if (!sec) return '';
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    var p = function (n) { return String(n).padStart(2, '0'); };
    return h ? h + ':' + p(m) + ':' + p(s) : m + ':' + p(s);
  };
  var validId = function (id) { return /^[A-Za-z0-9_-]{6,20}$/.test(String(id || '')); };

  function facadeHTML(v) {
    var start = Math.max(0, Math.floor(+v.start || 0));
    return '<button type="button" class="noor-yt-face" aria-label="تشغيل الفيديو داخل نور الإسلام: ' + esc(v.title || '') + '">' +
      '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg" alt="" loading="lazy" decoding="async" ' +
      'onerror="this.style.display=\'none\'">' +
      '<span class="noor-yt-play" aria-hidden="true">&#9654;</span>' +
      (start ? '<span class="noor-yt-start">يبدأ من ' + clock(start) + '</span>' : '') +
      '</button>' +
      '<div class="noor-yt-meta"><b>' + esc(v.title || '') + '</b>' +
      '<small>المصدر: ' + esc(v.channel || 'القناة الناشرة') + ' · يُعرض داخل نور الإسلام</small></div>';
  }

  function errorHTML(v, hasAlt) {
    return '<div class="noor-yt-error" role="alert">' +
      '<p>تعذّر تشغيل هذا الفيديو داخل الموقع الآن. قد يكون صاحب الفيديو منع التضمين، أو الاتصال ضعيفًا.</p>' +
      '<div class="noor-yt-actions">' +
      '<button type="button" class="noor-yt-retry">إعادة المحاولة هنا</button>' +
      (hasAlt ? '<button type="button" class="noor-yt-alt">تشغيل النسخة المجمعة هنا</button>' : '') +
      '</div><small>' + esc(v.title || '') + ' — ' + esc(v.channel || '') + '</small></div>';
  }

  /* تحميل IFrame API مرة واحدة عند أول ضغطة فقط، لاكتشاف أخطاء منع التضمين (101/150) */
  var apiPromise = null;
  function loadAPI() {
    if (window.YT && window.YT.Player) return Promise.resolve(true);
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(function (resolve) {
      var done = false;
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (prev) try { prev(); } catch (e) {}
        if (!done) { done = true; resolve(true); }
      };
      var s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = function () { if (!done) { done = true; resolve(false); } };
      document.head.appendChild(s);
      setTimeout(function () { if (!done) { done = true; resolve(!!(window.YT && window.YT.Player)); } }, 6000);
    });
    return apiPromise;
  }

  function play(el, v, isAlt) {
    var start = Math.max(0, Math.floor(+v.start || 0));
    el.innerHTML = '<div class="noor-yt-frame"><div class="noor-yt-slot"></div></div>' +
      '<div class="noor-yt-meta"><b>' + esc(v.title || '') + '</b>' +
      '<small>المصدر: ' + esc(v.channel || 'القناة الناشرة') +
      (start ? ' · يبدأ من ' + clock(start) : '') + ' · يُعرض داخل نور الإسلام</small></div>';
    var slot = el.querySelector('.noor-yt-slot');
    var failed = false;
    function fail() {
      if (failed) return; failed = true;
      var alt = !isAlt && el._noorAlt && validId(el._noorAlt.id) ? el._noorAlt : null;
      el.innerHTML = errorHTML(v, !!alt);
      var r = el.querySelector('.noor-yt-retry');
      if (r) r.onclick = function () { play(el, v, isAlt); };
      var a = el.querySelector('.noor-yt-alt');
      if (a && alt) a.onclick = function () { play(el, alt, true); };
    }
    loadAPI().then(function (ok) {
      if (!el.isConnected) return;
      if (ok && window.YT && window.YT.Player) {
        try {
          new window.YT.Player(slot, {
            host: 'https://www.youtube-nocookie.com',
            videoId: v.id,
            playerVars: { autoplay: 1, start: start, rel: 0, playsinline: 1 },
            events: { onError: fail }
          });
          return;
        } catch (e) { /* fall through to plain iframe */ }
      }
      /* بديل بلا API: iframe مباشر داخل الصفحة + مهلة تحميل */
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) +
        '?autoplay=1&rel=0&playsinline=1' + (start ? '&start=' + start : '');
      f.title = v.title || 'فيديو';
      f.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; web-share';
      f.setAttribute('allowfullscreen', '');
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      var loaded = false;
      f.onload = function () { loaded = true; };
      slot.replaceWith(f);
      setTimeout(function () { if (!loaded) fail(); }, 12000);
    });
  }

  function mount(el, v) {
    if (!el || !v || !validId(v.id)) return false;
    el.classList.add('noor-yt');
    el._noorAlt = (v.alt && validId(v.alt.id)) ? v.alt : null;
    el.innerHTML = facadeHTML(v);
    el.querySelector('.noor-yt-face').onclick = function () { play(el, v, false); };
    return true;
  }

  function fromDataset(el) {
    var d = el.dataset;
    return {
      id: d.ytId, start: +d.ytStart || 0, title: d.ytTitle || '', channel: d.ytChannel || '',
      alt: d.ytAltId ? { id: d.ytAltId, start: +d.ytAltStart || 0, title: d.ytAltTitle || '', channel: d.ytAltChannel || '' } : null
    };
  }

  function boot(root) {
    (root || document).querySelectorAll('.noor-yt[data-yt-id]:not([data-noor-yt-done])').forEach(function (el) {
      el.dataset.noorYtDone = '1';
      mount(el, fromDataset(el));
    });
  }

  window.NoorYT = { mount: mount, boot: boot, play: play };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(); });
  else boot();
  /* محتوى يُبنى ديناميكيًا (سيرة/دروس): راقب الإضافات بلا إعادة مسح كاملة */
  if (window.MutationObserver) {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      setTimeout(function () { pending = false; boot(); }, 200);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
