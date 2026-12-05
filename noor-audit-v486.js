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

/* 14) شريط التثبيت السفلي الثابت: inline مش بيغطي المحتوى + علامة × جوّه الكارت */
(function(){
  var css='#noorInstall{position:static!important;left:auto!important;right:auto!important;bottom:auto!important;transform:none!important;opacity:1!important;margin:14px 12px 26px!important;padding:34px 12px 12px!important;flex-wrap:wrap!important;gap:10px!important;z-index:auto!important;box-shadow:0 6px 18px rgba(0,0,0,.16)!important}'
   +'#noorInstall:not(.show){display:none!important}'
   +'#noorInstall .ni-close{position:absolute!important;top:6px!important;left:6px!important;right:auto!important;width:28px!important;height:28px!important;font-size:14px!important;line-height:1!important;border-radius:50%!important;background:rgba(255,255,255,.10)!important;color:#cfe0d6!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important}'
   +'#noorInstall .ni-title{font-size:13.5px!important;line-height:1.5!important}'
   +'#noorInstall .ni-sub{font-size:11.5px!important;line-height:1.6!important}'
   +'#noorInstall .ni-cta{padding:9px 14px!important;font-size:12.5px!important;min-height:38px!important;white-space:nowrap!important}';
  var st=document.createElement('style');st.id='noorInstallFix';st.textContent=css;(document.head||document.documentElement).appendChild(st);
  var n=0,iv=setInterval(function(){
    n++;
    var b=document.getElementById('noorInstall');
    var home=document.getElementById('noorInstallHome');
    var seen=false;try{seen=localStorage.getItem('noorInstallBannerSeen')==='1'}catch(e){}
    if(b&&(home||seen)){b.style.display='none';b.setAttribute('aria-hidden','true');}
    if(n>25)clearInterval(iv);
  },400);
})();
