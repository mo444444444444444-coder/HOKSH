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
