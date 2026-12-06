/* نور الإسلام — بطاقة آيفون: شريط صغير أسفل الشاشة، مرة واحدة في الجلسة، ويختفي لوحده */
(function(){
  'use strict';
  var K='noorIosBarShown_v1';
  function seen(){try{return sessionStorage.getItem(K)==='1'}catch(e){return false}}
  function mark(){try{sessionStorage.setItem(K,'1')}catch(e){}}
  function removeOverlay(){var t=document.getElementById('noorIosTip');if(t&&t.parentNode)t.parentNode.removeChild(t)}
  function hide(){
    var b=document.getElementById('noorIosBar');
    if(b&&b.parentNode)b.parentNode.removeChild(b);
    try{document.body.style.removeProperty('padding-bottom')}catch(e){}
  }
  function isIOS(){return /iPad|iPhone|iPod/.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
  function style(){
    if(document.getElementById('noorIosBarCss'))return;
    var s=document.createElement('style');s.id='noorIosBarCss';
    s.textContent='#noorIosBar{position:fixed!important;inset:auto 0 0 0!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;z-index:2147482400!important;display:flex!important;align-items:center!important;gap:10px!important;padding:10px 12px calc(10px + env(safe-area-inset-bottom))!important;background:#0e3f2e!important;border-top:1px solid #d4a84b66!important;box-shadow:0 -8px 24px #0003!important;direction:rtl!important;animation:noorBarIn .25s ease-out both!important}'+
    '#noorIosBar .ib-tx{flex:1 1 auto!important;min-width:0!important}'+
    '#noorIosBar .ib-tx b{display:block!important;font:700 13px "Cairo",sans-serif!important;color:#fff8e8!important;-webkit-text-fill-color:#fff8e8!important;line-height:1.4!important}'+
    '#noorIosBar .ib-tx small{display:block!important;font-size:10.5px!important;color:#cfe3d8!important;-webkit-text-fill-color:#cfe3d8!important;line-height:1.5!important;margin-top:2px!important}'+
    '#noorIosBar .ib-x{flex:0 0 auto!important;width:30px!important;height:30px!important;border:0!important;border-radius:50%!important;background:#ffffff26!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-size:15px!important;line-height:1!important;cursor:pointer!important}'+
    '@keyframes noorBarIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}';
    document.head.appendChild(s);
  }
  function bar(){
    if(document.getElementById('noorIosBar')||seen())return;
    mark();style();
    var b=document.createElement('div');b.id='noorIosBar';
    b.setAttribute('role','note');
    b.innerHTML='<div class="ib-tx"><b>ثبّت نور الإسلام على شاشتك</b><small>زر المشاركة ⤴ ثم «إضافة إلى الشاشة الرئيسية»</small></div>'+
      '<button class="ib-x" type="button" aria-label="إغلاق">×</button>';
    document.body.appendChild(b);
    try{document.body.style.setProperty('padding-bottom','78px','important')}catch(e){}
    b.querySelector('.ib-x').addEventListener('click',hide);
    setTimeout(hide,9000);
  }
  function boot(){removeOverlay();if(isIOS())bar()}
  var mo=new MutationObserver(function(){
    if(document.getElementById('noorIosTip')){removeOverlay();if(isIOS())bar()}
  });
  mo.observe(document.documentElement,{childList:true,subtree:true});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  setTimeout(boot,1200);setTimeout(boot,3000);setTimeout(boot,6000);
  window.NoorIosBar={hide:hide,show:bar};
})();
