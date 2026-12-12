(function(){
  if (window.__noorInstall) return; window.__noorInstall = 1;
  var KEY_DONE = 'noor_installed', KEY_SKIP = 'noor_install_skipped', KEY_SHOWN = 'noor_install_shown';
  function ls(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function setls(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
  function ss(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } }
  function setss(k,v){ try { sessionStorage.setItem(k,v); } catch(e){} }
  function standalone(){
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
             (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) ||
             window.navigator.standalone === true;
    } catch(e){ return false; }
  }
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault(); deferred = e;
  });
  window.addEventListener('appinstalled', function(){
    setls(KEY_DONE,'1'); hide(true);
  });

  var bar = null, autoTimer = null;
  function build(){
    if (bar) return bar;
    bar = document.createElement('div');
    bar.id = 'noorInstall';
    bar.setAttribute('role','dialog');
    bar.setAttribute('aria-label','تثبيت التطبيق');
    bar.innerHTML =
      '<img class="ni-icon" src="./assets/icon-192.png" alt="">'+
      '<div class="ni-body"><p class="ni-title">ثبّت نور الإسلام على شاشتك</p>'+
      '<p class="ni-sub">يفتح زي أي تطبيق، ويشتغل من غير نت في القراءة.</p></div>'+
      '<button class="ni-cta" type="button">تثبيت</button>'+
      '<button class="ni-close" type="button" aria-label="إغلاق"><i class=ni-x></i></button>';
    document.body.appendChild(bar);
    bar.querySelector('.ni-close').addEventListener('click', function(){ setls(KEY_SKIP,'1'); hide(true); });
    bar.querySelector('.ni-cta').addEventListener('click', function(){
      if (deferred && deferred.prompt) {
        deferred.prompt();
        deferred.userChoice && deferred.userChoice.then(function(choice){
          if (choice && choice.outcome === 'accepted') setls(KEY_DONE,'1');
          deferred = null; hide(true);
        });
        return;
      }
      var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
      var msg = ios
        ? 'اضغط زر المشاركة في سفاري، ثم «إضافة إلى الشاشة الرئيسية».'
        : 'من قائمة المتصفح اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
      var sub = bar.querySelector('.ni-sub'); if (sub) sub.textContent = msg;
      var cta = bar.querySelector('.ni-cta'); if (cta) cta.textContent = 'تمام';
    });
    return bar;
  }
  function overlayOpen(){
    var w = document.getElementById('noorWelcome');
    if (!w) return false;
    var cs = getComputedStyle(w);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return w.getBoundingClientRect().height > 40;
  }
  function show(){
    if (standalone() || ls(KEY_DONE) || ls(KEY_SKIP) || ss(KEY_SHOWN)) return;
    if (overlayOpen()) return;
    setss(KEY_SHOWN,'1');
    document.body.classList.add('noor-install-open');
    build().classList.add('show');
    clearTimeout(autoTimer);
    autoTimer = setTimeout(function(){ hide(false); }, 16000);
  }
  function hide(permanent){
    document.body.classList.remove('noor-install-open');
    clearTimeout(autoTimer);
    if (!bar) return;
    bar.classList.remove('show');
    if (permanent) setTimeout(function(){ if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }, 400);
  }
  function arm(){
    var start = document.getElementById('welcomeStart');
    if (start && !start.__noorInstallArmed) {
      start.__noorInstallArmed = 1;
      start.addEventListener('click', function(){
        var tries = 0;
        var wait = setInterval(function(){
          tries++;
          if (!overlayOpen() || tries > 40) { clearInterval(wait); queue(); }
        }, 150);
      });
    }
  }
  /* v652: ممنوع يظهر أول ما الصفحة تفتح — بعد تمرير 60% أو بعد 20 ثانية بس */
  function queue(){
    if (ls(KEY_SKIP) || ls(KEY_DONE)) return;
    var done = false;
    function pct(){
      try {
        var d = document.documentElement;
        var max = (d.scrollHeight || 0) - (window.innerHeight || 0);
        if (max < 60) return (window.scrollY || 0) > 40 ? 1 : 0;
        return (window.scrollY || 0) / max;
      } catch(e){ return 0; }
    }
    function fire(){ if (done) return; done = true; window.removeEventListener('scroll', onScroll); clearTimeout(t2); show(); }
    function onScroll(){ if (pct() >= 0.6) fire(); }
    window.addEventListener('scroll', onScroll, { passive: true });
    var t2 = setTimeout(fire, 20000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm); else arm();
})();
