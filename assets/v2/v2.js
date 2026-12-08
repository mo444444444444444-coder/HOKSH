/* نور الإسلام — v2: الدخلة مرة واحدة، حركة ظهور خفيفة، وتحميل الملفات الصغيرة بعد أول رسم */
(function(){
 'use strict';
 var doc=document, root=doc.documentElement;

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
})();
