/* noor-upgrade-v418.js */
try{
/* نور الإسلام — طبقة التطوير (v418): تنقل سريع للموبايل + تحميل كسول للصور */
(function(){
'use strict';
var doc=document;
function root(){
  var ss=[].slice.call(doc.scripts), s=null;
  for(var i=0;i<ss.length;i++){ if(/noor-upgrade-v418\.js/.test(ss[i].src)) s=ss[i]; }
  return s? s.src.replace(/noor-upgrade-v418\.js(\?.*)?$/,'') : './';
}
function init(){
  var R=root();
  var menu=doc.getElementById('menuBtn');
  var dock=doc.createElement('nav');
  dock.className='noor-dock'; dock.setAttribute('aria-label','تنقل سريع');
  var items=[
    '<a href="'+R+'" aria-label="الرئيسية"><span aria-hidden="true">\u2302</span><span>الرئيسية</span></a>',
    '<a href="'+R+'quran/" aria-label="المصحف"><span aria-hidden="true">\u25c9</span><span>المصحف</span></a>',
    menu? '<button type="button" data-dock="menu" aria-label="الأقسام"><span aria-hidden="true">\u2630</span><span>الأقسام</span></button>' : '<a href="'+R+'bab/" aria-label="الأقسام"><span aria-hidden="true">\u2630</span><span>الأقسام</span></a>',
    '<a href="'+R+'library/" aria-label="المكتبة"><span aria-hidden="true">\u25a4</span><span>المكتبة</span></a>'
  ];
  dock.innerHTML=items.join('');
  doc.body.appendChild(dock);
  try{
    var here=location.pathname.replace(/index\.html$/,'');
    [].forEach.call(dock.querySelectorAll('a'),function(a){
      var ap=a.pathname.replace(/index\.html$/,'');
      if(ap!=='/'&&here.indexOf(ap)===0)a.classList.add('on');
    });
  }catch(e){}

  dock.addEventListener('click',function(e){
    var b=e.target.closest('[data-dock]'); if(!b) return;
    var a=b.getAttribute('data-dock');
    if(a==='menu'&&menu) menu.click();
    if(a==='top') window.scrollTo({top:0,behavior:'smooth'});
  });
  var top=doc.createElement('button');
  top.type='button'; top.className='noor-top'; top.setAttribute('aria-label','أعلى الصفحة'); top.textContent='\u2191';
  top.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  doc.body.appendChild(top);
  addEventListener('scroll',function(){ top.classList.toggle('on',(window.scrollY||0)>700); },{passive:true});
  var imgs=doc.querySelectorAll('img:not([loading])');
  for(var i=0;i<imgs.length;i++){ if(!imgs[i].hasAttribute('fetchpriority')){ imgs[i].loading='lazy'; imgs[i].decoding='async'; } }
}
if(doc.readyState==='loading') doc.addEventListener('DOMContentLoaded',init); else init();
})();
}catch(e){try{console.warn("[noor] noor-upgrade-v418.js",e)}catch(_){}}

/* noor-home-v418.js */
try{
/* نور الإسلام — تطوير الرئيسية والتنقل (v418) */
(function(){
'use strict';
var doc=document;
function root(){var ss=[].slice.call(doc.scripts),s=null;for(var i=0;i<ss.length;i++){if(/noor-home-v418\.js/.test(ss[i].src))s=ss[i]}return s?s.src.replace(/noor-home-v418\.js(\?.*)?$/,''):'./';}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function nav(){
  var bar=doc.querySelector('header.topbar'); if(!bar) return;
  addEventListener('scroll',function(){bar.classList.toggle('nr-compact',(window.scrollY||0)>90)},{passive:true});
  var navEl=bar.querySelector('.desktop-nav'); if(!navEl) return;
  var kids=[].slice.call(navEl.children);
  if(kids.length<=7) return;
  var wrap=doc.createElement('div'); wrap.className='nr-more';
  var btn=doc.createElement('button'); btn.type='button'; btn.setAttribute('aria-haspopup','true'); btn.setAttribute('aria-expanded','false');
  btn.innerHTML='المزيد <span aria-hidden="true">\u25be</span>';
  var menu=doc.createElement('div'); menu.className='nr-menu'; menu.setAttribute('role','menu');
  for(var i=7;i<kids.length;i++){ menu.appendChild(kids[i]); }
  wrap.appendChild(btn); wrap.appendChild(menu);
  navEl.appendChild(wrap);
  btn.addEventListener('click',function(e){e.stopPropagation();var o=wrap.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false')});
  menu.addEventListener('click',function(){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false')});
  doc.addEventListener('click',function(e){ if(!wrap.contains(e.target)){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false')} });
}
function latest(){
  var home=doc.getElementById('home'); if(!home) return;
  var host=doc.createElement('div'); host.className='noor-latest-v418'; host.id='noorLatest';
  host.innerHTML='<div class="nl-head"><h2>أحدث ما أُضيف</h2><a href="'+root()+'feed.xml">تغذية المواضيع</a></div><div class="nl-grid" id="nlGrid"></div><a class="nl-more" href="'+root()+'bab/">تصفّح كل الأبواب \u2190</a>';
  var target=doc.getElementById('noorInspiration')||home;
  if(target && target.parentNode){ target.parentNode.insertBefore(host,target.nextSibling); } else { home.appendChild(host); }
  fetch(root()+'latest-topics-v418.json',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(d){
    var g=doc.getElementById('nlGrid'); if(!g) return;
    g.innerHTML=d.slice(0,8).map(function(x){
      return '<a class="nl-card" href="'+root()+x.u+'"><b>'+esc(x.t)+'</b><span>'+esc(x.d||'موضوع')+'</span>'+(x.i?'<p>'+esc(x.i)+'</p>':'')+'</a>';
    }).join('');
  }).catch(function(){});
}
function init(){ nav(); latest(); }
if(doc.readyState==='loading') doc.addEventListener('DOMContentLoaded',init); else init();
})();
}catch(e){try{console.warn("[noor] noor-home-v418.js",e)}catch(_){}}

/* noor-mobile-tools-v421.js */
try{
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
}catch(e){try{console.warn("[noor] noor-mobile-tools-v421.js",e)}catch(_){}}

/* noor-install-v430.js */
try{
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
}catch(e){try{console.warn("[noor] noor-install-v430.js",e)}catch(_){}}

/* noor-inner-v470.js */
try{
(function(){
  'use strict';
  if (window.__noorInner470) return; window.__noorInner470 = 1;
  function isHome(){
    var home = document.getElementById('home');
    if (!home) return true;
    return home.classList.contains('active') || home.classList.contains('page-active');
  }
  function sync(){
    document.body.classList.toggle('noor-is-home', isHome());
    forcePad();
    fixAccountBtn();
    topNav();
    paginateLibrary();
    pwaNotices();
  }

  function fixAccountBtn(){
    var b=document.querySelector('header .account-top-btn');
    if(!b) return;
    if(!b.getAttribute('aria-label')) b.setAttribute('aria-label','حسابي / تسجيل الدخول');
    if(!b.getAttribute('title')) b.setAttribute('title','حسابي / تسجيل الدخول');
  }



  function pwaNotices(){
    var net=document.getElementById('noorNetBanner');
    function paintNet(){
      if(navigator.onLine){ var b=document.getElementById('noorNetBanner'); if(b) b.parentNode.removeChild(b); return; }
      if(document.getElementById('noorNetBanner')) return;
      var d=document.createElement('div');
      d.id='noorNetBanner'; d.className='noor-net-banner';
      d.textContent='لا يوجد اتصال بالإنترنت — الصفحات المحفوظة تعمل';
      document.body.appendChild(d);
    }
    window.addEventListener('online',paintNet);
    window.addEventListener('offline',paintNet);
    paintNet();
    if(!('serviceWorker' in navigator)) return;
    var hadController=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange',function(){
      if(!hadController) return;
      if(document.getElementById('noorUpdateBanner')) return;
      var d=document.createElement('div');
      d.id='noorUpdateBanner'; d.className='noor-update-banner';
      var t=document.createElement('span'); t.textContent='فيه تحديث جديد للموقع';
      var b=document.createElement('button'); b.type='button'; b.textContent='تحديث';
      b.addEventListener('click',function(){ location.reload(); });
      var x=document.createElement('button'); x.type='button'; x.className='noor-update-x'; x.textContent='×';
      x.setAttribute('aria-label','إغلاق');
      x.addEventListener('click',function(){ if(d.parentNode) d.parentNode.removeChild(d); });
      d.appendChild(t); d.appendChild(b); d.appendChild(x);
      document.body.appendChild(d);
    });
  }
  function applyPaging(grid){
    var old=document.querySelector('.noor-load-more');
    if(old && old.parentNode) old.parentNode.removeChild(old);
    var kids=Array.prototype.filter.call(grid.children,function(c){
      return c.nodeType===1 && !(c.className||'').toString().match(/empty-state/);
    });
    if(kids.length<=20){
      kids.forEach(function(k){ k.style.display=''; });
      return;
    }
    var shown=20;
    var btn=document.createElement('button');
    btn.type='button'; btn.className='noor-load-more';
    function paint(){
      kids.forEach(function(k,i){ k.style.display = i<shown ? '' : 'none'; });
      if(shown>=kids.length){ if(btn.parentNode) btn.parentNode.removeChild(btn); return; }
      btn.textContent='عرض المزيد من الكتب ('+shown+' من '+kids.length+')';
    }
    btn.addEventListener('click',function(){ shown=Math.min(shown+20,kids.length); paint(); });
    paint();
    if(grid.parentNode) grid.parentNode.insertBefore(btn, grid.nextSibling);
  }
  function paginateLibrary(){
    var grid=document.querySelector('#library .content-grid');
    if(!grid) return;
    if(!grid.getAttribute('data-noor-paged')){
      grid.setAttribute('data-noor-paged','1');
      try{
        var mo=new MutationObserver(function(){ applyPaging(grid); });
        mo.observe(grid,{childList:true});
      }catch(e){}
    }
    applyPaging(grid);
  }
  function topNav(){
    if(document.getElementById('noorTopNav')) return;
    if(!window.matchMedia('(max-width:820px)').matches) return;
    var dn=document.querySelector('.desktop-nav'); if(!dn) return;
    var want=[['القرآن','القرآن'],['المكتبة','المكتبة'],['شورتس','شورتس'],['مواقيت الأذان','الأذان'],['المساعد الذكي','المساعد']];
    var strip=document.createElement('nav');
    strip.id='noorTopNav'; strip.className='noor-top-nav'; strip.setAttribute('aria-label','تنقل سريع');
    var all=Array.prototype.slice.call(dn.querySelectorAll('a,button'));
    want.forEach(function(pair){
      var src=null;
      for(var i=0;i<all.length;i++){ if(all[i].textContent.trim()===pair[0]){ src=all[i]; break; } }
      if(!src) return;
      var el=src.cloneNode(false);
      el.className=''; el.textContent=pair[1];
      el.removeAttribute('aria-expanded'); el.removeAttribute('aria-haspopup');
      strip.appendChild(el);
    });
    if(!strip.children.length) return;
    var hdr=document.querySelector('header');
    if(hdr&&hdr.parentNode) hdr.parentNode.insertBefore(strip,hdr.nextSibling);
  }
  function forcePad(){
    if (!window.matchMedia('(max-width:820px)').matches) return;
    document.querySelectorAll('.page').forEach(function(p){
      p.style.setProperty('padding-left','0','important');
      p.style.setProperty('padding-right','0','important');
    });
    var app=document.getElementById('app');
    if (app) { app.style.setProperty('padding-left','12px','important'); app.style.setProperty('padding-right','12px','important'); }
  }
  function headActions(){
    if (!window.matchMedia('(max-width:820px)').matches) return;
    var head = document.querySelector('#ai-assistant .page-head');
    if (!head || head.querySelector('.ai-head-actions')) return;
    var box = document.createElement('div');
    box.className = 'ai-head-actions';
    var btn = document.getElementById('aiNewChat');
    var st = document.getElementById('aiStatus');
    if (st) box.appendChild(st);
    if (btn) box.appendChild(btn);
    head.appendChild(box);
    var sym = head.querySelector('.head-symbol');
    if (sym) sym.style.display = 'none';
  }
  function boot(){
    sync();
  fixAccountBtn(); headActions();
    var pages = document.querySelectorAll('.page');
    if (window.MutationObserver && pages.length) {
      var mo = new MutationObserver(function(){ sync(); headActions(); });
      pages.forEach(function(p){ mo.observe(p, { attributes: true, attributeFilter: ['class'] }); });
    }
    window.addEventListener('hashchange', function(){ setTimeout(function(){ sync(); headActions(); }, 120); });
    document.addEventListener('click', function(e){
      if (e.target.closest && e.target.closest('[data-go], .desktop-nav button, .drawer-group button')) {
        setTimeout(function(){ sync(); headActions(); }, 160);
      }
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* noor-nav-v673: شريط موبايل 4 عناصر + قائمة «المزيد» زجاجية */
/* معاينة v668: شريط الموبايل = القرآن، المكتبة، السيرة + «المزيد» كقائمة زجاجية داكنة */
(function(){
  if(window.__noorNav668) return; window.__noorNav668=1;
  var tries=0;
  function build(){
    var strip=document.getElementById('noorTopNav');
    if(!strip){ if(tries++<80) return setTimeout(build,200); return; }
    if(document.querySelector('.noor-more-panel')) return;
    var dn=document.querySelector('.desktop-nav');
    function src(go){ return dn?dn.querySelector('[data-go="'+go+'"]'):null; }
    function srcLink(txt){ if(!dn) return null; var a=dn.querySelectorAll('a'); for(var i=0;i<a.length;i++){ if(a[i].textContent.trim()===txt) return a[i]; } return null; }
    strip.innerHTML='';
    [['quran','القرآن'],['library','المكتبة'],['seerah','السيرة']].forEach(function(p){
      var b=document.createElement('button'); b.type='button'; b.textContent=p[1];
      b.addEventListener('click',function(){ var t=src(p[0]); if(t) t.click(); });
      strip.appendChild(b);
    });
    var mb=document.createElement('button'); mb.type='button'; mb.className='noor-more-btn'; mb.id='noorMoreBtn668';
    mb.setAttribute('aria-haspopup','true'); mb.setAttribute('aria-expanded','false');
    mb.innerHTML='المزيد <span aria-hidden="true" class="nmb-caret">▾</span>';
    var ov=document.createElement('div'); ov.className='noor-more-ov'; ov.hidden=true;
    var panel=document.createElement('div'); panel.className='noor-more-panel'; panel.setAttribute('role','menu'); panel.dataset.open='0';
    var ICONS={'film':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M7 4.5v15M17 4.5v15M2.5 9.5h4.5M17 9.5h4.5M2.5 14.5h4.5M17 14.5h4.5"/></svg>','bell':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2a5.3 5.3 0 0 0-5.3 5.3v4.2L4.8 16h14.4l-1.9-3.3V8.5A5.3 5.3 0 0 0 12 3.2z"/><path d="M9.8 19.2a2.3 2.3 0 0 0 4.4 0"/></svg>','spark':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3.2l2.1 5 5 2.1-5 2.1-2.1 5-2.1-5-5-2.1 5-2.1z"/><path d="M18.6 14.6l1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1z"/></svg>','leaf':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.4C10 4.7 7.4 3.9 4.4 3.9v13.2c3 0 5.6.8 7.6 2.5 2-1.7 4.6-2.5 7.6-2.5V3.9c-3 0-5.6.8-7.6 2.5z"/><path d="M12 6.4v13.2"/></svg>','landmark':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5h17M4.8 10.5h14.4M12 3.5l7.2 5.4H4.8L12 3.5z"/><path d="M7.5 10.5v7M12 10.5v7M16.5 10.5v7"/></svg>','calendar':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="2.5"/><path d="M8 3.2v4M16 3.2v4M3.5 10.8h17"/></svg>','moon':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 13.3A8.4 8.4 0 1 1 10.7 3.5a6.6 6.6 0 0 0 9.8 9.8z"/></svg>','game':'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2.4" y="7.4" width="19.2" height="9.6" rx="4.2" fill="currentColor"/><path d="M7.6 10.1v4M5.6 12.1h4" stroke="#0d2a22" stroke-width="1.8" stroke-linecap="round"/><circle cx="15.9" cy="10.9" r="1.05" fill="#0d2a22"/><circle cx="18.2" cy="13.2" r="1.05" fill="#0d2a22"/></svg>','chat':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.6a8.6 8.6 0 0 1-8.6 8.6H7.2L3 23.2v-5.1A8.6 8.6 0 0 1 11.6 3h.8A8.6 8.6 0 0 1 21 11.6z"/><circle cx="8.8" cy="11.7" r=".95" fill="currentColor" stroke="none"/><circle cx="12.2" cy="11.7" r=".95" fill="currentColor" stroke="none"/><circle cx="15.6" cy="11.7" r=".95" fill="currentColor" stroke="none"/></svg>'};
    var ITEMS=[['link','./shorts/','film','شورتس'],['link','./adhan/','bell','مواقيت الأذان'],['sep'],['go','ai-assistant','spark','المساعد الذكي'],['go','prophets','leaf','الأنبياء'],['go','history','landmark','التاريخ'],['go','occasions','calendar','المناسبات'],['go','ramadan','moon','رمضان'],['go','games','game','الألعاب'],['go','community','chat','اسأل الشيخ']];
    var s1=srcLink('شورتس'), a1=srcLink('مواقيت الأذان');
    ITEMS.forEach(function(it){
      if(it[0]==='sep'){ var d=document.createElement('div'); d.className='nmp-sep'; panel.appendChild(d); return; }
      var node, icon=ICONS[it[2]], label=it[3];
      if(it[0]==='link'){ node=document.createElement('a'); node.href=(label==='شورتس'&&s1?s1.getAttribute('href'):(a1&&label==='مواقيت الأذان'?a1.getAttribute('href'):it[1])); }
      else { node=document.createElement('button'); node.type='button'; }
      node.setAttribute('role','menuitem');
      node.innerHTML='<span class="nmp-ico" aria-hidden="true">'+icon+'</span><span class="nmp-lbl">'+label+'</span>';
      node.addEventListener('click',function(){ hide(); if(it[0]==='go'){ var t=src(it[1]); if(t) t.click(); } });
      panel.appendChild(node);
    });
    document.body.appendChild(ov); document.body.appendChild(panel);
    function place(){ var r=mb.getBoundingClientRect(); var w=panel.offsetWidth||250;
      panel.style.top=(r.bottom+10)+'px';
      panel.style.left=Math.max(10, Math.min(r.left, window.innerWidth-w-10))+'px'; }
    function show(){ place(); ov.hidden=false; mb.setAttribute('aria-expanded','true');
      var done=false; function apply(){ if(done) return; done=true; ov.classList.add('on'); panel.dataset.open='1'; }
      requestAnimationFrame(function(){ requestAnimationFrame(apply); }); setTimeout(apply,40); }
    function hide(){ ov.classList.remove('on'); panel.dataset.open='0'; mb.setAttribute('aria-expanded','false'); setTimeout(function(){ ov.hidden=true; },180); }
    window.__noorNavHide668=hide;
    document.addEventListener('click',function(e){
      var t=e.target && e.target.closest ? e.target.closest('#noorMoreBtn668') : null;
      if(t===mb){ e.preventDefault(); e.stopPropagation(); if(panel.dataset.open==='1') hide(); else show(); return; }
      if(panel.dataset.open==='1' && !panel.contains(e.target)) hide();
    },true);
    window.addEventListener('resize',function(){ if(panel.dataset.open==='1') place(); });
    strip.appendChild(mb);
  }
  function start(){ build(); if(!document.querySelector('.noor-more-panel')){
      var mo=new MutationObserver(function(){ if(document.getElementById('noorTopNav') && !document.querySelector('.noor-more-panel')) build(); });
      mo.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){ try{mo.disconnect();}catch(e){} },20000);
    } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
}catch(e){try{console.warn("[noor] noor-inner-v470.js",e)}catch(_){}}

/* noor-audit-v486.js */
try{
(function(){
  var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420"><rect width="300" height="420" rx="18" fill="#0f3a2b"/><text x="150" y="228" font-size="72" fill="#c8a24a" text-anchor="middle">&#9790;</text></svg>';
  var PH='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  document.addEventListener('error',function(e){
    var t=e.target;
    if(!t||t.tagName!=='IMG'||t.dataset.noorPh)return;
    t.dataset.noorPh='1';
    t.classList.add('noor-img-fail');
    t.removeAttribute('srcset');
    t.src=PH;
  },true);
})();

/* 14) دعوة تثبيت واحدة بس: نشيل الشريط القديم لو ظهر بأي طريقة */
(function(){
  function kill(){
    var b=document.getElementById('noorInstall');
    if(b){ if(b.parentNode) b.parentNode.removeChild(b); b.style.display='none'; }
  }
  kill();
  try{
    new MutationObserver(kill).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
  var n=0,iv=setInterval(function(){ kill(); if(++n>60) clearInterval(iv); },500);
})();

/* 15) توست التحديث يختفي لوحده بعد 7 ثواني */
(function(){
  function watch(){
    var u=document.getElementById('noorUpdateBanner');
    if(u&&!u.dataset.noorAuto){
      u.dataset.noorAuto='1';
      setTimeout(function(){ if(u.parentNode)u.parentNode.removeChild(u); },7000);
    }
  }
  watch();
  try{ new MutationObserver(watch).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  var n=0,iv=setInterval(function(){ watch(); if(++n>120)clearInterval(iv); },1000);
})();

/* 16) ننقل شريط الآية من البلوك البصري للوحة الدخول (يبان كامل) */
(function(){
  function move(){
    var foot=document.querySelector('#community .login-visual>.login-visual-foot');
    var side=document.querySelector('#community .login-form-side');
    if(foot&&side&&!side.contains(foot)){ side.insertBefore(foot,side.firstChild); }
  }
  move();
  try{ new MutationObserver(move).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  var n=0,iv=setInterval(function(){ move(); if(++n>20)clearInterval(iv); },500);
})();
}catch(e){try{console.warn("[noor] noor-audit-v486.js",e)}catch(_){}}

/* noor-legibility-v1.js */
try{
/* noor-legibility-v1: full Arabic glyph rendering (no clipped descenders) + readable text contrast.
   Additive only: raises line-height/overflow for headings and fixes low-contrast text colour,
   including text dimmed by -webkit-text-fill-color. Never removes content. */
(function(){
if(window.__noorLegibility)return;window.__noorLegibility=1;
var N=":not(#noor-legibility-v1-css)";
var CSS=[
"h1"+N+",h2"+N+",h3"+N+",h4"+N+",h5"+N+",h6"+N+"{overflow:visible!important;padding-bottom:.16em!important}",
".eyebrow"+N+",.path-tag"+N+"{line-height:1.7!important;overflow:visible!important;padding-bottom:.16em!important}",
".noor-path-card b"+N+",.noor-path-card small"+N+",.noor-path-card i"+N+"{line-height:1.55!important;overflow:visible!important;padding-bottom:.12em!important}"
].join("\n");
var st=document.createElement("style");st.id="noor-legibility-v1-css";st.textContent=CSS;(document.head||document.documentElement).appendChild(st);

function rgb(c){var m=(c||"").match(/[\d.]+/g);return m?m.slice(0,3).map(Number):null}
function hex(c){var h=c.replace("#","");if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];if(h.length<6)return null;return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function lum(a){var s=a.map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*s[0]+0.7152*s[1]+0.0722*s[2]}
function cr(a,b){var l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}
function gradColor(img){
  if(/url\(/.test(img)&&!/gradient/.test(img))return null;
  var cols=[],m,re=/rgba?\(([^)]+)\)/g;
  while((m=re.exec(img))){var p=m[1].split(",").map(Number);if(p.length<3||(p.length>3&&p[3]<0.5))continue;cols.push([p[0],p[1],p[2]])}
  var re2=/#[0-9a-f]{3,6}/gi;while((m=re2.exec(img))){var c=hex(m[0]);if(c)cols.push(c)}
  if(!cols.length)return null;
  var av=[0,0,0];cols.forEach(function(c){av[0]+=c[0];av[1]+=c[1];av[2]+=c[2]});
  return av.map(function(v){return Math.round(v/cols.length)});
}
function bgOf(e){var p=e;while(p){var s=getComputedStyle(p);var bi=s.backgroundImage;if(bi&&bi!=="none"){if(/url\(/.test(bi)&&!/gradient/.test(bi))return null;var g=gradColor(bi);return g||null}var c=s.backgroundColor;if(c&&c!=="rgba(0, 0, 0, 0)"&&!/,\s*0\)$/.test(c)){var r=rgb(c);if(r)return r}p=p.parentElement}return [255,255,255]}
function protected_(e){return !!(e.closest&&e.closest(".noor-welcome-lock,#welcome,.welcome-card,#splash,.splash,#noor-splash"))}
function lift(col,bg,need){
  var dark=lum(bg)>0.4,out=col.slice();
  for(var i=0;i<26&&cr(out,bg)<need;i++){for(var k=0;k<3;k++){out[k]=dark?Math.max(0,Math.round(out[k]*0.9)):Math.min(255,Math.round(out[k]+(255-out[k])*0.14))}}
  return out;
}
function fix(e){
  var s=getComputedStyle(e);
  if(s.webkitBackgroundClip==="text"||/gradient/.test(s.backgroundImage))return;
  var bg=bgOf(e);if(!bg)return;
  var fs=parseFloat(s.fontSize)||14,bold=parseInt(s.fontWeight,10)>=700;
  var need=(fs>=24||(fs>=18.66&&bold))?3:4.6;
  var fill=rgb(s.webkitTextFillColor);
  if(fill&&s.webkitTextFillColor!==s.color&&cr(fill,bg)<need){
    e.style.setProperty("-webkit-text-fill-color","currentColor","important");
    var base=rgb(s.color)||[255,255,255];
    if(cr(base,bg)<need){var o=lift(base,bg,need);e.style.setProperty("color","rgb("+o.join(",")+")","important")}
    return;
  }
  var fg=rgb(s.color);if(!fg)return;
  if(cr(fg,bg)>=need)return;
  var out=lift(fg,bg,need);
  e.style.setProperty("color","rgb("+out.join(",")+")","important");
}
var SEL="p,span,small,div,b,strong,li,em,i,a,figcaption,h1,h2,h3,h4,label,td,th";
function sweep(){
  var els=document.querySelectorAll(SEL),n=0;
  for(var i=0;i<els.length;i++){
    var e=els[i];
    if(e.children.length>1)continue;
    var t=(e.textContent||"").trim();
    if(t.length<3)continue;
    if(protected_(e))continue;
    if(e.id==="noor-legibility-v1-css")continue;
    fix(e);n++;
  }
  window.__noorLegibilityScanned=n;
}
function heads(){
  var hs=document.querySelectorAll("h1,h2,h3,h4,h5,h6,.eyebrow,.path-tag");
  for(var i=0;i<hs.length;i++){
    var h=hs[i];
    if(protected_(h))continue;
    var s=getComputedStyle(h),lh=parseFloat(s.lineHeight)||0,fs=parseFloat(s.fontSize)||16;
    h.style.setProperty("overflow","visible","important");
    h.style.setProperty("padding-bottom","0.16em","important");
    if(lh&&lh<fs*1.42){h.style.setProperty("line-height",(fs*1.5).toFixed(1)+"px","important")}
  }
}
function go(){try{heads()}catch(err){}try{sweep()}catch(err){}}
if(document.readyState==="complete"){setTimeout(go,300)}else{window.addEventListener("load",function(){setTimeout(go,300)},{once:true})}
var t;function later(){clearTimeout(t);t=setTimeout(go,800)}
try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(err){}
window.noorLegibilitySweep=go;
})();
}catch(e){try{console.warn("[noor] noor-legibility-v1.js",e)}catch(_){}}

/* noor-apk-v634.js */
try{
/* v801: كارت تحميل APK اتشال من الرئيسية بطلب محمد — صفحة /app/ نفسها لسه موجودة ومش متلمسة */
(function(){
  window.__noorApk = 1; return;
  if (window.__noorApk) return; window.__noorApk = 1;

  var BASE = './';
  try { var _l = document.querySelector('link[href*="noor-home-css"]'); if (_l) { var _h = _l.getAttribute('href') || ''; BASE = _h.replace(/[^\/]*$/, ''); } } catch (e) {}
  var APK = BASE + 'app/';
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
      try { if (window.noorToast) window.noorToast('هنفتحلك صفحة التثبيت: تثبيت مباشر من المتصفح، وملف APK لو احتجته.'); } catch(e){}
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
}catch(e){try{console.warn("[noor] noor-apk-v634.js",e)}catch(_){}}

/* noor-nav-top-v651.js */
try{
/* noor-nav-top-v651 — when a section page is active, the "latest additions" strip
   (#noorLatest) must not sit above it. It stays on the home page only, so a tap on
   "المصحف" opens the Quran page at its heading instead of 600px of home content. */
(function () {
  'use strict';
  var busy = false, lastActive = null;
  function activeId() {
    var p = document.querySelector('.page.active');
    return p ? p.id : 'home';
  }
  function sync() {
    var strip = document.getElementById('noorLatest');
    var id = activeId();
    if (strip) {
      if (id === 'home') {
        if (strip.getAttribute('data-nnt-hidden') === '1') {
          strip.style.display = strip.getAttribute('data-nnt-disp') || '';
          strip.removeAttribute('data-nnt-hidden');
        }
      } else if (strip.getAttribute('data-nnt-hidden') !== '1') {
        strip.setAttribute('data-nnt-disp', strip.style.display || '');
        strip.style.display = 'none';
        strip.setAttribute('data-nnt-hidden', '1');
      }
    }
    /* v930: نرجّع لأول الصفحة بس لما القسم يتغيّر فعلاً — مش مع أي تغيير كلاس (ده اللي كان بيرجّع القراءة لفوق) */
    if (lastActive !== null && id !== lastActive && id !== 'home' && (window.scrollY || 0) > 2) {
      try { window.scrollTo(0, 0); } catch (e) {}
    }
    lastActive = id;
  }
  function queue() {
    if (busy) return;
    busy = true;
    requestAnimationFrame(function () { busy = false; try { sync(); } catch (e) {} });
  }
  function start() {
    sync();
    try {
      new MutationObserver(queue).observe(document.getElementById('app') || document.body, {
        subtree: true, attributes: true, attributeFilter: ['class']
      });
    } catch (e) {}
    window.addEventListener('hashchange', queue);
    window.addEventListener('popstate', queue);
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('[data-go]')) setTimeout(queue, 0);
    }, true);
    /* the strip is injected by noor-home-v418.js after load, so re-check a few times */
    [300, 900, 1800, 3200].forEach(function (t) { setTimeout(queue, t); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
}catch(e){try{console.warn("[noor] noor-nav-top-v651.js",e)}catch(_){}}

/* noor-sw-register-v654.js */
try{
/* v654: يسجّل السيرفس وركر على كل صفحة من أول تحميل — من غير ما نستنى أي تفاعل */
(function(){
  if(!('serviceWorker' in navigator)) return;
  if(window.__noorSwReg) return; window.__noorSwReg = 1;
  var s=document.currentScript, base='';
  try{ base = new URL('.', (s && s.src) ? s.src : location.href).href; }catch(e){ base = location.href.replace(/[^\/]*$/,''); }
  var url = base + 'sw.js';
  var tries = 0;
  function reg(){
    if(tries++) return;
    try{
      navigator.serviceWorker.register(url, {scope: base, updateViaCache: 'none'}).then(function(){
        try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist(); }catch(e){}
        setTimeout(function(){
          try{ navigator.serviceWorker.getRegistration(base).then(function(r){ if(r && r.waiting) r.waiting.postMessage({type:'skip-waiting'}); }); }catch(e){}
        }, 4000);
      }).catch(function(e){ console.warn('[noor] sw register failed:', e && e.message); });
    }catch(e){}
  }
  if(document.readyState === 'complete') reg();
  else window.addEventListener('load', reg);
  setTimeout(reg, 1500);
})();
}catch(e){try{console.warn("[noor] noor-sw-register-v654.js",e)}catch(_){}}

/* noor-hero-caption-v651.js */
try{
/* noor-hero-caption-v651 — شرح صورة الهيرو كعنصر حقيقي بدل الـpseudo-element
   (الـpseudo كان بيرسم «نور الإسلام» بحروف مقطوعة وطالعة برّه الكارت). */
(function () {
  'use strict';
  function add() {
    var art = document.querySelector('.hero-art.hero-photo-scene');
    if (!art || art.querySelector('.noor-hero-cap')) return;
    var s = document.createElement('span');
    s.className = 'noor-hero-cap';
    s.textContent = 'نور الإسلام';
    art.appendChild(s);
  }
  function start() {
    add();
    [400, 1200, 2600].forEach(function (t) { setTimeout(add, t); });
    try {
      new MutationObserver(function () { add(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
}catch(e){try{console.warn("[noor] noor-hero-caption-v651.js",e)}catch(_){}}

/* noor-feature-icons-v654.js */
try{
/* v654: real SVG icons for section cards (no font glyphs -> no empty boxes in any mode) */
(function(){
  var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">';
  var ICONS={
    quran:S+'<path d="M12 6.6C10.4 5.2 8.5 4.5 5.9 4.5H3.4v13h2.5c2.6 0 4.5.7 6.1 2 1.6-1.3 3.5-2 6.1-2h2.5v-13h-2.5c-2.6 0-4.5.7-6.1 2Z"/><path d="M12 6.6v13"/></svg>',
    hadith:S+'<path d="M6.2 4h10.6a1.8 1.8 0 0 1 1.8 1.8v12.4a1.8 1.8 0 0 0 1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8Z"/><path d="M6.2 4A1.8 1.8 0 0 0 4.4 5.8v.9h1.8"/><path d="M9.6 8.6h6.2M9.6 12h6.2M9.6 15.4h4.2"/></svg>',
    prophets:S+'<path d="M18.4 14.3A7.3 7.3 0 1 1 9.5 5.4a5.85 5.85 0 0 0 8.9 8.9Z"/><path d="M17.6 3.6l.85 2 2 .85-2 .85-.85 2-.85-2-2-.85 2-.85Z"/></svg>',
    seerah:S+'<path d="M12 3.4 20 7.8v8.4L12 20.6 4 16.2V7.8Z"/><path d="M4 7.8l8 4.4 8-4.4M12 12.2v8.4"/></svg>'
  };
  function pick(el){
    var card=el.closest?el.closest('.feature'):null;
    var go=card?String(card.getAttribute('data-go')||''):'';
    if(ICONS[go])return go;
    var g=String(el.textContent||'').replace(/\s+/g,'');
    if(g==='\u06E9')return 'hadith';
    if(g==='\u2301')return 'seerah';
    if(g==='\u263E')return 'quran';
    return null;
  }
  function paint(el){
    var dark=document.body.classList.contains('dark');
    el.style.setProperty('background',dark?'#1e3329':'#e6efe9','important');
    el.style.setProperty('border','1px solid '+(dark?'#3d5747':'#d2e0d7'),'important');
    el.style.setProperty('color',dark?'#e9d39a':'#12503a','important');
    el.style.setProperty('display','grid','important');
    el.style.setProperty('place-items','center','important');
    el.style.setProperty('line-height','0','important');
    el.style.setProperty('overflow','hidden','important');
  }
  function apply(){
    var els=document.querySelectorAll('.feature-icon');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.querySelector('svg')){paint(el);continue;}
      var k=pick(el);
      if(!k)continue;
      el.innerHTML=ICONS[k];
      el.setAttribute('aria-hidden','true');
      paint(el);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
  window.addEventListener('load',apply);
  setTimeout(apply,1200);
  try{
    new MutationObserver(function(){var els=document.querySelectorAll('.feature-icon');for(var i=0;i<els.length;i++)paint(els[i]);})
      .observe(document.body,{attributes:true,attributeFilter:['class']});
  }catch(e){}
})();
}catch(e){try{console.warn("[noor] noor-feature-icons-v654.js",e)}catch(_){}}

/* noor-normalize-v658.js */
try{
/* v658: تطبيع الحروف الفارسية في النصوص الجاية من مصادر خارجية (ی<i class=ni-right></i>ي، ک<i class=ni-right></i>ك، ۀ<i class=ni-right></i>ة، ٩/٦ عربية)
   بيشتغل على محتوى التفسير وأسماء الطبعات بس — النص القرآني العثماني مش بيتمس */
(function(){
  if(window.__noorNorm) return; window.__noorNorm = 1;
  var MAP = {'\u06CC':'\u064A','\u06A9':'\u0643','\u06C1':'\u0647','\u06D2':'\u064A'};
  var RE = /[\u06CC\u06A9\u06C1\u06D2]/g;
  function fix(s){
    if(!s || !RE.test(s)) return s;
    RE.lastIndex = 0;
    return s.replace(RE, function(ch){ return MAP[ch] || ch; });
  }
  function walk(node){
    var i, n, changed = 0;
    if(node.nodeType === 3){
      var v = node.nodeValue;
      var nv = fix(v);
      if(nv !== v){ node.nodeValue = nv; changed++; }
      return changed;
    }
    if(node.nodeType !== 1) return 0;
    var tag = node.tagName;
    if(tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') return 0;
    for(i = 0; i < node.childNodes.length; i++) changed += walk(node.childNodes[i]);
    return changed;
  }
  function targets(){
    var list = [];
    var t = document.getElementById('tafsirResult'); if(t) list.push(t);
    var sel = document.getElementById('tafsirEdition');
    if(sel){ for(var k = 0; k < sel.options.length; k++) list.push(sel.options[k]); }
    return list;
  }
  function run(){
    var list = targets();
    for(var i = 0; i < list.length; i++){ try{ walk(list[i]); }catch(e){} }
  }
  function start(){
    run();
    try{
      var t = document.getElementById('tafsirResult');
      if(t){
        new MutationObserver(function(){ run(); }).observe(t, {childList:true, subtree:true, characterData:true});
      }
      var sel = document.getElementById('tafsirEdition');
      if(sel){ new MutationObserver(function(){ run(); }).observe(sel, {childList:true, subtree:true, characterData:true}); }
    }catch(e){}
    setTimeout(run, 1500);
    setTimeout(run, 4000);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('load', run);
  window.noorNorm = fix;
})();
}catch(e){try{console.warn("[noor] noor-normalize-v658.js",e)}catch(_){}}

/* noor-offline-warm-v659.js */
try{
/* v659: تسخين كاش الباكات في الخلفية بعد تحميل الصفحة — الأوفلاين يبقى كامل من غير ما نبطّئ 1.6MB
   في وقت التثبيت. بيقرأ نفس قائمة الباكات اللي الصفحة بتحمّلها (window.NOOR_PACKS). */
(function(){
  if(window.__noorWarm) return; window.__noorWarm = 1;
  function packs(){
    var P = window.NOOR_PACKS;
    if(!P || !P.length){ return []; }
    return [].slice.call(P);
  }
  function warm(){
    var list = packs();
    if(!list.length) return;
    for(var i = 0; i < list.length; i++){
      try{
        var l = document.createElement('link');
        l.rel = 'prefetch';
        l.as = 'script';
        l.href = list[i];
        document.head.appendChild(l);
      }catch(e){}
    }
  }
  /* v693: لا نسخّن 1.6MB من الباكات على نت ضعيف — التسخين كان بينافس تحميل الصفحة نفسها */
  function slowNet(){
    try{
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if(!c) return false;
      if(c.saveData) return true;
      var t = String(c.effectiveType||'');
      return t==='slow-2g' || t==='2g' || t==='3g';
    }catch(e){ return false; }
  }
  function later(){
    if(slowNet()) return;
    if(!packs().length){ setTimeout(later, 1500); return; }
    /* v701: الباكات بقت تتحمّل عند الضغط مش قبلها — التسخين يستنى ٣٠ ثانية فعليًا، مش أول خمول */
    setTimeout(function(){
      if('requestIdleCallback' in window) requestIdleCallback(warm, {timeout: 8000});
      else warm();
    }, 30000);
  }
  if(document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();
}catch(e){try{console.warn("[noor] noor-offline-warm-v659.js",e)}catch(_){}}

/* noor-perf-lazy-v637.js */
try{
/* noor-perf-lazy-v637.js — توفير بيانات: تحميل الصور المضافَة من السكربتات عند الحاجة فقط */
(function(){
  if (window.__noorLazy) return; window.__noorLazy = 1;
  var vh = function(){ return window.innerHeight || 700; };
  function tune(img){
    try {
      if (!img || img.tagName !== 'IMG') return;
      if (img.dataset.noorLazy === '1') return;
      img.dataset.noorLazy = '1';
      var r = img.getBoundingClientRect();
      var near = r.top < vh() * 1.2;
      if (!img.getAttribute('loading')) img.setAttribute('loading', near ? 'eager' : 'lazy');
      if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
      var src = img.getAttribute('src') || '';
      var m = /\/assets\/photos\/([^\/"']+)\.webp/.exec(src);
      if (m && !img.getAttribute('srcset') && !/-s\.webp$/.test(m[1])) {
        img.setAttribute('srcset', src.replace(/\.webp$/, '-s.webp') + ' 480w, ' + src + ' 820w');
        img.setAttribute('sizes', '(max-width:430px) 340px, 420px');
      }
    } catch(e){}
  }
  function scan(root){
    if (!root || !root.querySelectorAll) return;
    if (root.tagName === 'IMG') tune(root);
    var list = root.querySelectorAll('img');
    for (var i = 0; i < list.length; i++) tune(list[i]);
  }
  function start(){
    scan(document);
    try {
      new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          var added = muts[i].addedNodes;
          for (var j = 0; j < added.length; j++) scan(added[j]);
        }
      }).observe(document.documentElement, {childList: true, subtree: true});
    } catch(e){}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  window.addEventListener('load', function(){ setTimeout(start, 800); });
})();
}catch(e){try{console.warn("[noor] noor-perf-lazy-v637.js",e)}catch(_){}}

/* noor-gateway-v642.js */
try{
/* noor-gateway-v642.js — سبلا�� 1.2 ثانية + شاشة ترحيب اختيارية لا تحجب المحتوى ولا تعتمد على أي ملف خارجي */
(function(){
  var K = 'noor_welcome_seen_v2';

  function root(){ return document.documentElement; }

  function unlock(){
    try {
      root().classList.remove('noor-welcome-lock');
      root().classList.remove('noor-booting');
      root().style.removeProperty('overflow');
      document.body.style.removeProperty('overflow');
      document.body.style.removeProperty('touch-action');
    } catch(e){}
  }

  function sectionIntent(){
    try {
      var h = (location.hash || '').replace('#', '');
      if (h && h !== 'home') return true;
      var p = location.pathname || '/';
      if (!/(\/HOKSH)?\/?(index\.html)?$/.test(p)) return true;
    } catch(e){}
    return false;
  }

  function welcomeEl(){ return document.getElementById('noorWelcome'); }

  function hideWelcome(){
    var w = welcomeEl();
    if (w) {
      try {
        w.style.setProperty('display', 'none', 'important');
        w.setAttribute('hidden', '');
        w.setAttribute('aria-hidden', 'true');
      } catch(e){}
    }
    unlock();
  }

  function closeWelcome(goAccount){
    var w = welcomeEl();
    hideWelcome();
    if (w) {
      try {
        w.style.transition = 'opacity .3s ease';
        w.style.opacity = '0';
      } catch(e){}
      setTimeout(function(){ try { if (w.parentNode) w.parentNode.removeChild(w); } catch(e){} }, 340);
    }
    if (goAccount) {
      try { location.hash = '#community'; } catch(e){}
      setTimeout(function(){
        var b = document.querySelector('.account-top-btn,#accountBtn,[aria-label*="حسابي"],#welcomeLogin');
        if (b) { try { b.click(); } catch(e){} }
      }, 380);
    }
  }

  function showWelcome(){
    var w = welcomeEl();
    if (!w) return;
    try { if (localStorage.getItem(K) === '1') { hideWelcome(); return; } } catch(e){}
    if (sectionIntent()) { hideWelcome(); return; }

    try { localStorage.setItem(K, '1'); } catch(e){}
    unlock();                       // never lock the page
    try {
      w.style.display = '';
      w.removeAttribute('hidden');
      w.style.setProperty('pointer-events', 'none');            // الصفحة تفضل قابلة للسكرول تحت الشاشة
      var card = document.getElementById('welcomeCard');
      if (card) card.style.setProperty('pointer-events', 'auto');
      var acts = w.querySelectorAll('button,a');
      for (var i = 0; i < acts.length; i++) acts[i].style.setProperty('pointer-events', 'auto');
    } catch(e){}

    var start = document.getElementById('welcomeStart');
    if (start) start.addEventListener('click', function(e){ e.preventDefault(); closeWelcome(false); });
    var login = document.getElementById('welcomeLogin');
    if (login) login.addEventListener('click', function(e){ e.preventDefault(); closeWelcome(true); });

    document.addEventListener('click', function(e){
      if (!w.contains(e.target)) closeWelcome(false);
    }, true);
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') closeWelcome(false);
    });
    window.addEventListener('wheel', function(){ closeWelcome(false); }, { passive: true, once: true });
    window.addEventListener('touchmove', function(){ closeWelcome(false); }, { passive: true, once: true });
    setTimeout(function(){ closeWelcome(false); }, 6000);
  }

  function splash(){
    var el = document.getElementById('noorSplash');
    root().classList.remove('noor-booting');
    if (!el) return;
    var gone = false;
    function drop(){ try { if (el.parentNode) el.parentNode.removeChild(el); } catch(e){} }
    function out(){
      if (gone) return; gone = true;
      try { el.classList.add('ns-out'); } catch(e){}
      var removed = false;
      function rm(){ if (removed) return; removed = true; drop(); }
      try { el.addEventListener('transitionend', function(ev){ if (!ev || ev.propertyName === 'opacity') rm(); }, { once: true }); } catch(e){}
      setTimeout(rm, 620);
    }
    setTimeout(out, 2950);
    setTimeout(function(){ if (el.parentNode) { try { if (getComputedStyle(el).visibility !== 'hidden') out(); } catch(e){ out(); } } }, 2600);
    setTimeout(function(){ if (el.parentNode) drop(); }, 3400);
    ['pointerdown','keydown','wheel','touchmove'].forEach(function(ev){
      document.addEventListener(ev, out, { capture: true, once: true, passive: true });
    });
  }

  function boot(){ splash(); hideWelcome(); unlock(); }  /* v644: الترحيب مخفي لحد ما أزراره تتأكد */

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function(){ unlock(); });
  setTimeout(unlock, 2500);
  window.noorHideWelcome = hideWelcome;
  window.noorShowWelcome = showWelcome;   /* للاختبار فقط، مش بيتنفذ تلقائي */
})();
}catch(e){try{console.warn("[noor] noor-gateway-v642.js",e)}catch(_){}}

/* noor-supabase-lazy-v642.js */
try{
/* noor-supabase-lazy-v642.js — supabase-js محلي ويتحمّل وقت الحاجة فقط (تسجيل الدخول)، وفشله ما يوقفش الصفحة */
(function(){
  var started=false, done=false, waiting=[];
  function flush(err){
    done=true;
    var list=waiting.slice(); waiting.length=0;
    list.forEach(function(cb){ try{ cb(err); }catch(e){} });
  }
  function load(cb){
    if (cb) { if (done) { try{ cb(window.supabase?null:new Error('supabase unavailable')); }catch(e){} } else waiting.push(cb); }
    if (started) return;
    started=true;
    var s=document.createElement('script');
    s.src='./assets/vendor/supabase.min.js';
    s.async=true;
    s.onload=function(){ flush(null); };
    s.onerror=function(){ started=false; flush(new Error('supabase failed')); };
    (document.head||document.documentElement).appendChild(s);
  }
  window.noorLoadSupabase=load;
  window.noorSupabaseReady=function(cb){ load(cb); };

  function intent(e){
    var t=e.target;
    if(!t||!t.closest) return;
    try{
      if(t.closest('.account-top-btn,#accountBtn,#welcomeLogin,[data-go="community"],[data-go="login"],[aria-label*="حسابي"],[aria-label*="تسجيل الدخول"],#visitorAuth')) load();
    }catch(err){}
  }
  document.addEventListener('pointerdown',intent,true);
  document.addEventListener('focusin',intent,true);
  document.addEventListener('click',intent,true);
})();
}catch(e){try{console.warn("[noor] noor-supabase-lazy-v642.js",e)}catch(_){}}

/* noor-ios-tip-bar-v619.js */
try{
/* نور الإسلام — شيب آيفون صغير عائم (v652)
   - يظهر بعد تمرير 60% من الصفحة أو بعد 20 ثانية، مش أول ما الصفحة تفتح.
   - أول ما يتقفل ما يرجعش تاني (localStorage).
   - شيب صغير عائم، مش شريط ملزوق فوق المحتوى، ومش بيزحزح الصفحة. */
(function(){
  'use strict';
  var K='noorIosBarClosed_v2';
  function closed(){try{return localStorage.getItem(K)==='1'}catch(e){return false}}
  function markClosed(){try{localStorage.setItem(K,'1')}catch(e){}}
  function removeOverlay(){var t=document.getElementById('noorIosTip');if(t&&t.parentNode)t.parentNode.removeChild(t)}
  function isIOS(){return /iPad|iPhone|iPod/.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
  function style(){
    if(document.getElementById('noorIosBarCss'))return;
    var s=document.createElement('style');s.id='noorIosBarCss';
    s.textContent=
      '#noorIosBar{position:fixed!important;inset:auto 12px calc(12px + env(safe-area-inset-bottom,0px)) auto!important;'+
      'left:auto!important;right:12px!important;bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;top:auto!important;'+
      'z-index:2147482400!important;display:flex!important;align-items:center!important;gap:8px!important;'+
      'max-width:min(268px,calc(100vw - 24px))!important;padding:9px 11px!important;'+
      'background:rgba(14,63,46,.96)!important;border:1px solid rgba(212,168,75,.45)!important;border-radius:14px!important;'+
      'box-shadow:0 10px 26px rgba(0,0,0,.32)!important;direction:rtl!important;'+
      'animation:noorBarIn .28s ease-out both!important}'+
      '#noorIosBar .ib-tx{flex:1 1 auto!important;min-width:0!important}'+
      '#noorIosBar .ib-tx b{display:block!important;font:700 12px/1.4 "Cairo",sans-serif!important;color:#fff8e8!important;-webkit-text-fill-color:#fff8e8!important}'+
      '#noorIosBar .ib-tx small{display:block!important;font-size:10px!important;line-height:1.5!important;color:#cfe3d8!important;-webkit-text-fill-color:#cfe3d8!important;margin-top:1px!important}'+
      '#noorIosBar .ib-x{flex:0 0 auto!important;width:24px!important;height:24px!important;border:0!important;border-radius:50%!important;'+
      'background:#ffffff26!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-size:13px!important;line-height:1!important;cursor:pointer!important}'+
      '@keyframes noorBarIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}';
    document.head.appendChild(s);
  }
  var armed=false, shown=false, timer=null;
  function hide(permanent){
    clearTimeout(timer);timer=null;
    var b=document.getElementById('noorIosBar');
    if(b&&b.parentNode)b.parentNode.removeChild(b);
    if(permanent)markClosed();
  }
  function show(){
    if(shown||closed())return;
    if(document.getElementById('noorIosBar'))return;
    var w=document.getElementById('noorWelcome');
    if(w){var cs=getComputedStyle(w);if(cs.display!=='none'&&cs.visibility!=='hidden'&&w.getBoundingClientRect().height>40)return;}
    shown=true;style();
    var b=document.createElement('div');b.id='noorIosBar';
    b.setAttribute('role','note');
    b.innerHTML='<div class="ib-tx"><b>ثبّت نور الإسلام على شاشتك</b><small>زر المشاركة ⤴ ثم «إضافة إلى الشاشة الرئيسية»</small></div>'+
      '<button class="ib-x" type="button" aria-label="إغلاق">×</button>';
    document.body.appendChild(b);
    b.querySelector('.ib-x').addEventListener('click',function(){hide(true)});
    timer=setTimeout(function(){hide(false)},16000);
  }
  function pct(){
    try{
      var d=document.documentElement;
      var max=(d.scrollHeight||0)-(window.innerHeight||0);
      if(max<60)return (window.scrollY||0)>40?1:0;
      return (window.scrollY||0)/max;
    }catch(e){return 0}
  }
  function arm(){
    if(armed||closed())return;
    armed=true;
    var t20=setTimeout(function(){window.removeEventListener('scroll',onScroll);show()},20000);
    function onScroll(){
      if(pct()>=0.6){window.removeEventListener('scroll',onScroll);clearTimeout(t20);show()}
    }
    window.addEventListener('scroll',onScroll,{passive:true});
  }
  function boot(){
    removeOverlay();
    if(!isIOS()||closed())return;
    if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',arm,{once:true});return}
    arm();
  }
  var mo=new MutationObserver(function(){
    if(document.getElementById('noorIosTip')){removeOverlay();if(isIOS())boot()}
  });
  try{mo.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  boot();
  window.NoorIosBar={hide:function(){hide(true)},show:show};
})();
}catch(e){try{console.warn("[noor] noor-ios-tip-bar-v619.js",e)}catch(_){}}


/* v977: بصمة النسخة ظاهرة في الفوتر — تُقرأ من sw.js نفسه */
(function(){
  function badge(b){
    try{
      if(!b||document.getElementById('noorVerBadge'))return;
      var d=document.createElement('div'); d.id='noorVerBadge'; d.setAttribute('data-latin',''); d.textContent=b;
      d.setAttribute('aria-label','إصدار الموقع '+b);
      d.style.cssText='position:fixed;bottom:6px;left:8px;z-index:40;font:600 10.5px/1 system-ui,Tahoma,sans-serif;color:#5d5334;background:rgba(255,253,247,.85);border:1px solid rgba(150,120,60,.35);border-radius:999px;padding:4px 7px;opacity:.85;pointer-events:none;letter-spacing:0';
      document.body.appendChild(d);
    }catch(e){}
  }
  /* v985: النسخة محفورة في الملف نفسه — مفيش تأخير CDN */
  var BUILD='v1086';
  badge(BUILD);
  try{fetch('sw.js?b='+BUILD,{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){var m=/SW_BUILD\s*=\s*'([^']+)'/.exec(t);if(m&&m[1]!==BUILD)badge(m[1])}).catch(function(){})}catch(e){}
})();
