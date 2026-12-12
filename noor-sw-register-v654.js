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
      navigator.serviceWorker.register(url, {scope: base, updateViaCache: 'none'}).then(function(reg){
        try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist(); }catch(e){}
        /* v942: بصّ على إصدار جديد كل شوية ومن غير ما المستخدم يعمل حاجة */
        try{
          var upd=function(){ try{ reg.update() }catch(e){} };
          setTimeout(upd, 8000);
          setInterval(upd, 15*60*1000);
          document.addEventListener('visibilitychange', function(){ if(!document.hidden) upd() });
          window.addEventListener('online', upd);
        }catch(e){}
        setTimeout(function(){
          try{ navigator.serviceWorker.getRegistration(base).then(function(r){ if(r && r.waiting) r.waiting.postMessage({type:'skip-waiting'}); }); }catch(e){}
        }, 4000);
      }).catch(function(e){ console.warn('[noor] sw register failed:', e && e.message); });
    }catch(e){}
  }
  /* v943: لو الإصدار اتغيّر والـSW الجديد خد التحكم، الصفحة تعمل reload مرة واحدة بس. */
  try{
    var hadController = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function(){
      if(!hadController || reloaded) return;
      try{ if(sessionStorage.getItem('noor_sw_reload')==='1') return; sessionStorage.setItem('noor_sw_reload','1'); }catch(e){}
      reloaded = true;
      location.reload();
    });
  }catch(e){}
  if(document.readyState === 'complete') reg();
  else window.addEventListener('load', reg);
  setTimeout(reg, 1500);
})();
