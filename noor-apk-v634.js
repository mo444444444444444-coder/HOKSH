/* noor-apk-v634.js — زر تحميل تطبيق الأندرويد المستقل (APK) بدل كارت التثبيت القديم */
(function(){
  if (window.__noorApk) return; window.__noorApk = 1;

  var BASE = './';
  try { var _l = document.querySelector('link[href*="noor-home-css"]'); if (_l) { var _h = _l.getAttribute('href') || ''; BASE = _h.replace(/[^\/]*$/, ''); } } catch (e) {}
  var APK = BASE + 'app/noor-islam-1.0.8.apk';
  var REL = 'https://github.com/mo444444444444444-coder/HOKSH/releases/latest';

  function ua(){ return navigator.userAgent || ''; }
  function inApp(){ return ua().indexOf('NoorIslamApp') >= 0; }
  function isIOS(){ return /iPad|iPhone|iPod/.test(ua()) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }

  var css = ''
    + '#noorInstall,#noorInstallCard,#noorInstallBar,#iosInstall,#noorIosTip,.noor-install-card,[id^="noorInstall"],[id^="iosInstall"],[id^="noorIosTip"]{display:none!important}'
    + '.noor-app-dl{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:16px 0 4px;padding:14px 16px;border-radius:16px;'
    + 'background:linear-gradient(135deg,#0f3b2e,#12513c 55%,#0d3327);border:1px solid rgba(212,175,55,.35);'
    + 'box-shadow:0 10px 24px rgba(10,40,30,.18)}'
    + '.noor-app-dl-ico{flex:0 0 auto;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:22px;'
    + 'background:rgba(212,175,55,.16);border:1px solid rgba(212,175,55,.35);color:#f2d98a}'
    + '.noor-app-dl-txt{flex:1 1 210px;min-width:0;text-align:right;line-height:1.5}'
    + '.noor-app-dl-txt b{display:block;color:#fdf8e9!important;-webkit-text-fill-color:#fdf8e9;font-size:15px;font-weight:800}'
    + '.noor-app-dl-txt small{display:block;color:#cfe3d8!important;-webkit-text-fill-color:#cfe3d8;font-size:12px;margin-top:2px}'
    + '.noor-app-dl-btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:12px;'
    + 'background:linear-gradient(135deg,#e9c85c,#d4af37);color:#1b2a22!important;-webkit-text-fill-color:#1b2a22;'
    + 'font-size:14px;font-weight:800;text-decoration:none;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.22)}'
    + '.noor-app-dl-btn:hover{filter:brightness(1.06)}'
    + '.noor-app-dl-alt{flex:1 1 100%;text-align:right;font-size:11.5px;color:#a9c7b7!important;-webkit-text-fill-color:#a9c7b7}'
    + '.noor-app-dl-alt a{color:#f2d98a!important;-webkit-text-fill-color:#f2d98a;text-decoration:none;border-bottom:1px dotted rgba(242,217,138,.5)}'
    + '@media(max-width:430px){.noor-app-dl{padding:12px 12px;gap:10px}.noor-app-dl-btn{width:100%;justify-content:center}'
    + '.noor-app-dl-ico{width:38px;height:38px;font-size:19px}}';

  var st = document.createElement('style');
  st.id = 'noorAppDlCss';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function build(){
    var panel = document.createElement('div');
    panel.className = 'noor-app-dl';
    panel.id = 'noorAppDl';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'تحميل تطبيق نور الإسلام للأندرويد');
    panel.innerHTML =
      '<span class="noor-app-dl-ico" aria-hidden="true">\u2B07</span>' +
      '<span class="noor-app-dl-txt">' +
        '<b>تطبيق نور الإسلام للأندرويد</b>' +
        '<small>تطبيق مستقل بملء الشاشة، من غير متصفح، ويعمل من غير إنترنت بعد أول فتح.</small>' +
      '</span>' +
      '<a class="noor-app-dl-btn" id="noorApkBtn" href="' + APK + '" rel="noopener">\u2B07 حمّل التطبيق (APK)</a>' +
      '<span class="noor-app-dl-alt">مجاني بالكامل · أندرويد 6 وأحدث · <a href="' + REL + '" target="_blank" rel="noopener">كل الإصدارات</a>' +
      (isIOS() ? ' · للآيفون: افتح الموقع من سفاري و«أضف إلى الشاشة الرئيسية».' : '') +
      '</span>';
    return panel;
  }

  function killLegacy(){
    var sel = '#noorInstallCard,#noorInstall,#noorInstallBar,#iosInstall,#noorIosTip,[id^="noorInstall"],[id^="iosInstall"],[id^="noorIosTip"]';
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) {
      try {
        list[i].style.setProperty('display', 'none', 'important');
        list[i].setAttribute('aria-hidden', 'true');
      } catch (e) {}
    }
  }

  function place(){
    if (inApp()) return;
    if (document.getElementById('noorAppDl')) return;
    var host = document.querySelector('.hero-copy .hero-trust') || document.querySelector('.hero-copy') || document.querySelector('.hero-grid');
    var panel = build();
    if (host && host.parentNode) {
      if (host.classList.contains('hero-trust')) host.parentNode.insertBefore(panel, host.nextSibling);
      else host.appendChild(panel);
    } else {
      var home = document.querySelector('main#app');
      if (home) home.insertBefore(panel, home.firstChild);
    }
    var btn = document.getElementById('noorApkBtn');
    if (btn) {
      btn.style.setProperty('color', '#1b2a22', 'important');
      btn.style.setProperty('-webkit-text-fill-color', '#1b2a22', 'important');
      btn.style.setProperty('background', 'linear-gradient(135deg,#e9c85c,#d4af37)', 'important');
    }
    if (btn) btn.addEventListener('click', function(){
      try { if (window.noorToast) window.noorToast('بيبدأ التحميل… افتح الملف بعد ما ينزل واسمح بالتثبيت من هذا المصدر.'); } catch(e){}
    });
  }

  function drawerLink(){
    if (inApp()) return;
    var nav = document.getElementById('drawer');
    if (!nav || document.getElementById('noorApkDrawer')) return;
    var g = document.createElement('div');
    g.className = 'drawer-group';
    g.id = 'noorApkDrawer';
    g.innerHTML = '<small>التطبيق</small><a href="' + APK + '" rel="noopener" style="display:block;text-align:right;padding:10px;border-radius:10px;color:var(--ink);font-size:13px;text-decoration:none;font-weight:600">\u2B07 تحميل التطبيق (APK)</a>';
    var anchor = nav.querySelector('.drawer-search') || nav.querySelector('.drawer-group');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(g, anchor.nextSibling);
    else nav.appendChild(g);
  }

  function init(){ killLegacy(); place(); drawerLink(); killLegacy(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 300);
  setTimeout(init, 1200);
  setTimeout(init, 3000);
  try {
    new MutationObserver(function(){ killLegacy(); }).observe(document.documentElement, {childList: true, subtree: true});
  } catch (e) {}
})();
