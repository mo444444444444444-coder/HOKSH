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
