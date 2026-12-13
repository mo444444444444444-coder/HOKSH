/* v1037: تشغيل البحث تلقائيًا لما الصفحة تتفتح بـ?q= — قبل كده الرابط كان بيفتح الصفحة ومبيدورش خالص */
(function(){
  function run(){
    var q='';
    try{ q=(new URLSearchParams(location.search).get('q')||'').trim(); }catch(e){}
    if(!q) return;
    var inp=document.getElementById('homeSearchInput')||document.getElementById('homeSearchInput2')||document.querySelector('input[type=search]');
    if(!inp) return;
    inp.value=q;
    try{ inp.dispatchEvent(new Event('input',{bubbles:true})); }catch(e){}
    setTimeout(function(){
      try{
        var box=document.querySelector('.nis-box')||document.querySelector('[class*=nis]');
        if(box&&!box.hidden){ var t=document.querySelector('.nis-count'); if(t&&/مفيش نتائج/.test(t.textContent)) box.scrollIntoView({block:'center'}); }
      }catch(e){}
    },1200);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
  window.addEventListener('load',run);
})();
