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
