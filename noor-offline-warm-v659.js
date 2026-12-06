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
  function later(){
    if(!packs().length){ setTimeout(later, 1500); return; }
    if('requestIdleCallback' in window) requestIdleCallback(warm, {timeout: 6000});
    else setTimeout(warm, 3000);
  }
  if(document.readyState === 'complete') later();
  else window.addEventListener('load', later);
})();
