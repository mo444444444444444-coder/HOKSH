/* نور الإسلام — v2: الدخلة مرة واحدة، حركة ظهور خفيفة، وتحميل الملفات الصغيرة بعد أول رسم */
(function(){
 'use strict';
 var doc=document, root=doc.documentElement;
 window.__noorErrors=[];
 window.addEventListener('error',function(e){try{window.__noorErrors.push((e.message||'')+' @ '+(e.filename||'').split('/').pop()+':'+e.lineno)}catch(_){}} ,true);
 try{root.classList.add('v2-js')}catch(e){}

 /* ١) الدخلة: تظهر مرة واحدة بس، تقفل فورًا، ومتعطلش اللمس */
 try{
  var seen=localStorage.getItem('noor_splash_seen');
  if(seen){root.classList.add('noor-seen-splash')}
  else{localStorage.setItem('noor_splash_seen','1')}
 }catch(e){}
 function killSplash(){
  var el=doc.getElementById('noorSplash');
  if(!el)return;
  el.style.pointerEvents='none';
  el.classList.add('ns-out');
  setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},300);
 }
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',function(){setTimeout(killSplash,320)});
 else setTimeout(killSplash,120);
 setTimeout(killSplash,1400);

 /* ٢) حركة ظهور للكروت الكبيرة، وتقف لو المستخدم طالب تقليل الحركة */
 try{
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!reduce&&'IntersectionObserver' in window){
   var targets=doc.querySelectorAll('.hero-grid,.noor-command-center,.noor-path-card,.panel,.page-head,.noor-prayer-card');
   var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
     if(en.isIntersecting){en.target.classList.add('v2-on');io.unobserve(en.target)}
    });
   },{rootMargin:'0px 0px -8% 0px',threshold:.06});
   for(var i=0;i<targets.length;i++){targets[i].classList.add('v2-in');io.observe(targets[i])}
   setTimeout(function(){
    var left=doc.querySelectorAll('.v2-in:not(.v2-on)');
    for(var k=0;k<left.length;k++)left[k].classList.add('v2-on');
   },2600);
  }
 }catch(e){}

 /* ٣) تحميل مؤجّل لملفات الأقسام الصغيرة بعد أول رسم (مش بنحذف أي محتوى) */
 var later=['./noor-asbab-nuzul-v1.js?v=2','./noor-ahkam-quran-v1.js?v=2','./noor-quran-read-v692.js?v=692'];
 function load(src){
  return new Promise(function(res){
   var s=doc.createElement('script');s.src=src;s.async=true;s.onload=s.onerror=function(){res()};
   doc.head.appendChild(s);
  });
 }
 function queue(){
  var run=function(){later.forEach(load)};
  if(window.requestIdleCallback)requestIdleCallback(run,{timeout:2200});
  else setTimeout(run,1200);
 }
 if(doc.readyState==='complete')queue();
 else window.addEventListener('load',queue,{once:true});

 /* ٤) تحديث الـservice worker بهدوء لو فيه نسخة جديدة */
 if('serviceWorker' in navigator){
  window.addEventListener('load',function(){
   navigator.serviceWorker.register('./sw.js').then(function(r){try{r.update()}catch(e){}}).catch(function(){});
  },{once:true});
 }

 /* ٤) تباين الهيرو: بنثبّت الألوان inline عشان القديم بيلزق !important على العناصر */
 function heroContrast(){
  try{
   var h=doc.getElementById('home'); if(!h)return;
   var map=[
    ['.v2h-kicker',{'color':'#f2e2b4','-webkit-text-fill-color':'#f2e2b4','background':'rgba(9,32,24,.42)','border-color':'rgba(242,226,180,.36)'}],
    ['.v2h-hero h1',{'color':'#f8f2e2','-webkit-text-fill-color':'#f8f2e2'}],
    ['.v2h-hero .v2h-dot',{'color':'#e9cd8c','-webkit-text-fill-color':'#e9cd8c'}],
    ['.v2h-lead',{'color':'rgba(247,241,226,.92)','-webkit-text-fill-color':'rgba(247,241,226,.92)'}],
    ['.v2h-stats b',{'color':'#f5e8c0','-webkit-text-fill-color':'#f5e8c0'}],
    ['.v2h-stats span',{'color':'rgba(247,241,226,.74)','-webkit-text-fill-color':'rgba(247,241,226,.74)'}],
    ['.v2h-btn-gold',{'color':'#0d2a22','-webkit-text-fill-color':'#0d2a22','background':'linear-gradient(160deg,#e9d093,#d2ab5b)','border-color':'transparent'}],
    ['.v2h-btn-glass',{'color':'#f8f2e2','-webkit-text-fill-color':'#f8f2e2','background':'rgba(9,32,24,.45)','border-color':'rgba(247,241,226,.36)'}],
    ['.v2h-btn-ghost',{'color':'#f8f2e2','-webkit-text-fill-color':'#f8f2e2','background':'transparent','border-color':'rgba(247,241,226,.3)'}],
    ['.v2h-bottom h2',{'color':'#fbf6e9','-webkit-text-fill-color':'#fbf6e9'}],
    ['.v2h-bottom p',{'color':'rgba(246,240,226,.85)','-webkit-text-fill-color':'rgba(246,240,226,.85)'}],
    ['.v2h-bottom .v2h-kicker',{'color':'#f2e2b4','-webkit-text-fill-color':'#f2e2b4','background':'rgba(9,32,24,.45)','border-color':'rgba(242,226,180,.36)'}],
    ['.v2h-orn',{'color':'rgba(236,214,158,.88)','-webkit-text-fill-color':'rgba(236,214,158,.88)'}]
   ];
   for(var m=0;m<map.length;m++){
    var els=h.querySelectorAll(map[m][0]);
    for(var i=0;i<els.length;i++){var st=els[i].style,o=map[m][1];for(var k in o){st.setProperty(k,o[k],'important')}}
   }
  }catch(e){}
 }
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',function(){setTimeout(heroContrast,60);setTimeout(heroContrast,900)});
 else{setTimeout(heroContrast,60);setTimeout(heroContrast,900)}

 /* ٥) شبكة أبواب الموسوعة: الحزم بتتحمل عند أول لمسة — بنحفّزها بعد أول رسم، وبنخفي القسم لو فضي */
 function fillCats(){
  try{
   window.__v2fill=1;
   var h=doc.getElementById('homeCategories'); if(!h)return;
   var t=doc.getElementById('noorKnowledgeTitle');
   var show=function(){ h.style.removeProperty('display'); if(t)t.style.removeProperty('display') };
   var hide=function(){ if(!h.querySelector('.category-item')){ h.style.setProperty('display','none','important'); if(t)t.style.setProperty('display','none','important') } };
   var kick=function(){
    try{ if(typeof window.noorLoadPacks==='function') window.noorLoadPacks() }catch(e){}
    try{ doc.dispatchEvent(new Event('pointerover',{bubbles:true})) }catch(e){}
   };
   if(!h.querySelector('.category-item')){
    /* الحزم تقيلة (حوالي ٢ ميجا) — مش بنحمّلها غير لما القسم يقرب يبان */
    try{
     if('IntersectionObserver' in window){
      var io2=new IntersectionObserver(function(en){ for(var q=0;q<en.length;q++){ if(en[q].isIntersecting){ io2.disconnect(); kick(); } } },{rootMargin:'300px'});
      io2.observe(h);
     } else { kick(); }
    }catch(e){ kick() }
   }
   setTimeout(hide,3500);setTimeout(hide,8000);
  }catch(e){}
 }
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',function(){setTimeout(fillCats,500)});
 else setTimeout(fillCats,500);
})();
