(function(){
  if (window.__noorInstall) return; window.__noorInstall = 1;
  var KEY_DONE = 'noor_installed', KEY_SKIP = 'noor_install_skipped';
  function ls(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
  function setls(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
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

  var bar = null;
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
      '<button class="ni-close" type="button" aria-label="إغلاق">✕</button>';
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
  function show(){
    if (standalone() || ls(KEY_DONE) || ls(KEY_SKIP)) return;
    build().classList.add('show');
  }
  function hide(permanent){
    if (!bar) return;
    bar.classList.remove('show');
    if (permanent) setTimeout(function(){ if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }, 400);
  }
  function arm(){
    var start = document.getElementById('welcomeStart');
    if (start && !start.__noorInstallArmed) {
      start.__noorInstallArmed = 1;
      start.addEventListener('click', function(){ setTimeout(show, 450); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm); else arm();
})();
