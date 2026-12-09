/* v654: يسجّل السيرفس وركر على كل صفحة من أول تحميل — من غير ما نستنى أي تفاعل */
(function(){
  if(!('serviceWorker' in navigator)) return;
  if(window.__noorSwReg) return; window.__noorSwReg = 1;
  var s=document.currentScript, base='';
  try{ base = new URL('.', (s && s.src) ? s.src : location.href).href; }catch(e){ base = location.href.replace(/[^\/]*$/,''); }
  var url = base + 'sw.js';
  var tries = 0;
  var hadController = !!navigator.serviceWorker.controller;
  var reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', function(){
    if(!hadController || reloading) return;
    reloading = true;
    try{
      if(sessionStorage.getItem('noor_sw_reloaded')) return;
      sessionStorage.setItem('noor_sw_reloaded','1');
    }catch(e){}
    location.reload();
  });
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
