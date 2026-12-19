/* نور الإسلام — غلاف نظيف واحد: وضع ليلي + تكبير خط + تحديث تلقائي + صعود لأعلى.
   مدمج في هذا الملف نفسه بدل طبقات إصلاح متراكمة. */
(function(){
  'use strict';
  var KEY='noor.theme', FKEY='noor.fontScale';
  function saved(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
  function applyTheme(t){
    var h=document.documentElement;
    if(t==='dark'||t==='light')h.setAttribute('data-theme',t);else h.removeAttribute('data-theme');
    var b=document.getElementById('noorThemeBtn');
    if(b){b.textContent=(t==='dark')?'☀':'☾';b.setAttribute('aria-label',(t==='dark')?'الوضع النهاري':'الوضع الليلي')}
  }
  function applyFont(s){
    var v=parseFloat(s); if(!(v>=0.9&&v<=1.4))v=1;
    document.documentElement.style.fontSize=(16*v)+'px';
    try{localStorage.setItem(FKEY,String(v))}catch(e){}
    return v;
  }
  var t=saved(KEY); if(t)applyTheme(t);
  if(saved(FKEY))applyFont(saved(FKEY));
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
  ready(function(){
    var bar=document.querySelector('header .bar')||document.querySelector('header');
    function mkBtn(id,label,text){
      var b=document.createElement('button');b.id=id;b.type='button';b.textContent=text;
      b.setAttribute('aria-label',label);b.title=label;
      b.style.cssText='flex:0 0 auto;margin-inline-start:6px;width:38px;height:38px;border-radius:12px;border:1px solid var(--line,#e3ded0);background:var(--paper,#fffdf8);color:var(--green,#0b3a2c);font-size:17px;line-height:1;display:grid;place-items:center;cursor:pointer;font-family:inherit';
      if(bar)bar.appendChild(b);else{b.style.position='fixed';b.style.left='12px';b.style.top='64px';b.style.zIndex='60';document.body.appendChild(b)}
      return b;
    }
    if(!document.getElementById('noorThemeBtn')){
      var cur=document.documentElement.getAttribute('data-theme')||saved(KEY)||'light';
      var tb=mkBtn('noorThemeBtn','الوضع الليلي',(cur==='dark')?'☀':'☾');
      tb.addEventListener('click',function(){
        var now=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
        try{localStorage.setItem(KEY,now)}catch(e){}
        applyTheme(now);
      });
    }
    if(!document.getElementById('noorFontBtn')){
      var fb=mkBtn('noorFontBtn','تكبير الخط','A+');
      fb.addEventListener('click',function(){
        var v=parseFloat(saved(FKEY))||1; v=v>=1.3?1:Math.round((v+0.15)*100)/100; applyFont(v);
      });
    }
    var top=document.getElementById('backTop');
    if(top){
      var ticking=false;
      addEventListener('scroll',function(){
        if(ticking)return;ticking=true;
        requestAnimationFrame(function(){ticking=false;top.classList.toggle('show',scrollY>600)});
      },{passive:true});
      top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
    }
  });
  /* تحديث تلقائي للزائر العائد: تسجيل Service Worker وفحص تحديث، وإعادة تحميل مرة واحدة عند تفعيل نسخة جديدة */
  if('serviceWorker' in navigator){
    var hadController=!!navigator.serviceWorker.controller, reloaded=false;
    navigator.serviceWorker.addEventListener('controllerchange',function(){
      if(hadController&&!reloaded){reloaded=true;location.reload()}
    });
    addEventListener('load',function(){
      navigator.serviceWorker.register('/HOKSH/sw.js',{scope:'/HOKSH/'}).then(function(reg){
        reg.update().catch(function(){});
        setInterval(function(){reg.update().catch(function(){})},60*60*1000);
      }).catch(function(){});
    });
  }
})();

/* تحسينات نور (breadcrumb/عدّاد/روابط آمنة) على كل الصفحات،
   والمشغل الصوتي جوه قسم القرآن بس — ما يظهرش على الصفحة الرئيسية ولا بره. */
(function () {
  if (window.__noorSharedLoader) return;
  window.__noorSharedLoader = 1;
  var inQuran = /\/HOKSH\/(new\/quran|quran)(\/|$)/.test(location.pathname);
  var srcs = ['/HOKSH/assets/noor-enhance.js?v=push15'];
  if (inQuran) srcs.push('/HOKSH/assets/noor-player.js?v=push16');
  srcs.forEach(function (src) {
    var s = document.createElement('script');
    s.src = src; s.defer = true;
    document.head.appendChild(s);
  });
})();
