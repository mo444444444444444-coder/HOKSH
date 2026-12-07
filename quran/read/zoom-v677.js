/* v677 — يربط شريط حجم الخط بتكبير صفحة المصحف + يثبت الوضع الليلي */
(function(){
 var KEY='noor_quran_set', BASE=30, mp=null, hint=null;
 function factor(){
  var f=BASE; try{var s=JSON.parse(localStorage.getItem(KEY)||'{}'); if(s&&s.fsz) f=+s.fsz;}catch(e){}
  var r=f/BASE; if(!isFinite(r)||r<=0) r=1; return Math.max(0.8,Math.min(1.7,r));
 }
 function target(){ return document.querySelector('#pageBody .mpage'); }
 function apply(){
  var r=factor(), t=target(); if(!t) return;
  t.style.zoom=''; t.style.transform='';
  if(Math.abs(r-1)<0.02){ t.style.width=''; document.documentElement.classList.remove('zoom-on'); if(window.NOOR_MUSHAF_FIT) window.NOOR_MUSHAF_FIT(t); return; }
  t.style.width=(r*100).toFixed(1)+'%';
  document.documentElement.classList.add('zoom-on');
  if(window.NOOR_MUSHAF_FIT) window.NOOR_MUSHAF_FIT(t);
  document.documentElement.classList.add('zoom-on');
 }
 function toast(msg){
  if(!hint){ hint=document.createElement('div'); hint.className='mzoom-hint'; document.body.appendChild(hint); }
  hint.textContent=msg; hint.classList.add('on');
  clearTimeout(hint._t); hint._t=setTimeout(function(){hint.classList.remove('on')},1300);
 }
 function hookSlider(){
  var s=document.getElementById('fsz'); if(!s||s._v677) return; s._v677=1;
  s.addEventListener('input',function(e){
   var v=+e.target.value; apply();
   toast('حجم الخط: '+Math.round((v/BASE)*100)+'%');
  });
  s.addEventListener('change',apply);
 }
 function boot(){
  hookSlider(); apply();
  var body=document.getElementById('pageBody');
  if(body&&!body._v677){
   body._v677=1;
   new MutationObserver(function(){apply()}).observe(body,{childList:true,subtree:false});
  }
  document.querySelectorAll('.qthemes button').forEach(function(b){
   if(b._v677) return; b._v677=1;
   b.addEventListener('click',function(){setTimeout(apply,60)});
  });
 }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
 setTimeout(boot,900); setTimeout(boot,2000);
 window.addEventListener('resize',apply);
})();
