/* ===== noor-fix-v902.js ===== */
/* v902: يثبّت زرار الأدوات وزرار أعلى الصفحة جوه الشاشة (بعض الستايلات بتحرّكهم بـtransform) */
(function () {
  function fix() {
    [['noorToolsFab', 'calc(16px + env(safe-area-inset-bottom,0px))'],
     ['noorTopBtn', 'calc(76px + env(safe-area-inset-bottom,0px))']].forEach(function (p) {
      var e = document.getElementById(p[0]);
      if (!e) return;
      e.style.setProperty('transform', 'none', 'important');
      e.style.setProperty('bottom', p[1], 'important');
      e.style.setProperty('top', 'auto', 'important');
    });
  }
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', fix);
  var n = 0, t = setInterval(function () { fix(); if (++n > 24) clearInterval(t); }, 500);
  setTimeout(fix, 1200); setTimeout(fix, 3000);
})();

/* ===== noor-icons-v962.js ===== */
/* noor-icons-v962.js — أيقونات SVG حقيقية لكل باب (بدل الرموز النصية المكرّرة والمربعات الفاضية) */
(function(){
  'use strict';
  var S={
    tafsir:'<path d="M12 6.5C10.5 5.2 8.4 4.6 5 4.6H3v13h2.2c3.2 0 5.3.6 6.8 1.9 1.5-1.3 3.6-1.9 6.8-1.9H21v-13h-2c-3.4 0-5.5.6-7 1.9Z"/><path d="M12 6.5v13"/>',
    aqeedah:'<path d="M12 2.5 14.6 9.4 21.5 12l-6.9 2.6L12 21.5 9.4 14.6 2.5 12l6.9-2.6Z"/>',
    angels:'<path d="M20.5 4.5c-6.5.6-11 4.2-11 9.4v3.3"/><path d="M9.5 13.6c2.6 0 5.4-1.6 7.2-4.1"/><path d="M9.5 17.2c2.9 0 6.4-1.9 8.4-4.8"/><path d="M6 21l3.5-3.8"/>',
    fiqh:'<path d="M12 3.5v17"/><path d="M7.5 20.5h9"/><path d="M4 7h16"/><path d="M4 7 2.2 11.8h3.6Z"/><path d="M20 7l-1.8 4.8h3.6Z"/>',
    ethics:'<path d="M12 20.3s-7.5-4.6-7.5-9.6A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 3.1c0 5-7.5 9.6-7.5 9.6Z"/>',
    adhkar:'<circle cx="12" cy="3.6" r="1.4"/><circle cx="17.6" cy="6.4" r="1.4"/><circle cx="20" cy="12" r="1.4"/><circle cx="17.6" cy="17.6" r="1.4"/><circle cx="12" cy="20.4" r="1.4"/><circle cx="6.4" cy="17.6" r="1.4"/><circle cx="4" cy="12" r="1.4"/><circle cx="6.4" cy="6.4" r="1.4"/>',
    afterlife:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/>',
    family:'<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 9.8v10h12.4v-10"/><path d="M10 19.8v-5h4v5"/>',
    history:'<path d="M7 3h10M7 21h10"/><path d="M8.2 3v2.4c0 2.6 3.8 3.6 3.8 6.6s-3.8 4-3.8 6.6V21"/><path d="M15.8 3v2.4c0 2.6-3.8 3.6-3.8 6.6s3.8 4 3.8 6.6V21"/>',
    ahlbayt:'<path d="M12 2.5v2"/><path d="M9 4.5h6l1.4 3.2H7.6Z"/><path d="M7.6 7.7h8.8l-1 9.3H8.6Z"/><path d="M10.4 17v2.4h3.2V17"/><path d="M12 19.4v2.1"/>',
    companions:'<circle cx="9" cy="8.4" r="3.2"/><path d="M2.8 20.5c0-3.4 2.8-6.2 6.2-6.2s6.2 2.8 6.2 6.2"/><path d="M16.2 5.6a3.2 3.2 0 0 1 0 5.6"/><path d="M18.4 14.6c1.7 1 2.8 2.9 2.8 5"/>',
    tools:'<path d="M12 2.8 20.2 7v10L12 21.2 3.8 17V7Z"/><path d="M3.8 7 12 11.2 20.2 7"/><path d="M12 11.2v10"/>'
  };
  function svg(k){
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+S[k]+'</svg>';
  }
  function paint(host){
    if(!host) return;
    var items=host.querySelectorAll('[data-go]');
    for(var i=0;i<items.length;i++){
      var k=items[i].getAttribute('data-go'), sp=items[i].querySelector('span');
      if(!S[k]||!sp) continue;
      if(sp.getAttribute('data-ni')===k) continue;
      sp.setAttribute('data-ni',k);
      sp.innerHTML=svg(k);
      sp.style.setProperty('display','inline-flex','important');
      sp.style.setProperty('align-items','center','important');
      sp.style.setProperty('justify-content','center','important');
      sp.style.setProperty('line-height','1','important');
      sp.style.setProperty('font-size','0','important');
    }
  }
  function run(){
    paint(document.getElementById('homeCategories'));
    paint(document.querySelector('.category-grid'));
    paint(document.querySelector('#drawer .drawer-grid'));
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
  setTimeout(run,600); setTimeout(run,1800); setTimeout(run,3500);
  try{
    var mo=new MutationObserver(function(){ run(); });
    ['homeCategories'].forEach(function(id){ var el=document.getElementById(id); if(el) mo.observe(el,{childList:true}); });
  }catch(e){}
})();

/* ===== noor-quran-read-v692.js ===== */
/* v692 — every Quran entry point on the homepage opens the full mushaf reader */
(function () {
  var DEST = './quran/read/';
  var SEL = '[data-go="quran"],[data-open="quran"],a[href="#quran"]';
  function pick(t) {
    try { return t && t.closest ? t.closest(SEL) : null; } catch (e) { return null; }
  }
  document.addEventListener('click', function (e) {
    var el = pick(e.target);
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    location.href = DEST;
  }, true);
})();
