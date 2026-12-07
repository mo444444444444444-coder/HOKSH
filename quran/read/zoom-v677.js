/* v683 — تكبير/تصغير صفحة المصحف بعدد السطور: ١٩ / ١٧ / ١٥ / ١٣ / ١١ سطر
   نفس النص الكامل في كل نسخة، بدون قص: الخط بيتحسب تلقائي لعرض الشاشة. */
(function(){
 var LADDER=[19,17,15,13,11], KEY='noor_quran_lines', cur=15, box=null, lbl=null;
 function stored(){ try{ var v=+localStorage.getItem(KEY); if(LADDER.indexOf(v)>=0) return v; }catch(e){} return 15; }
 function toast(msg){
  var h=document.getElementById('mzHint');
  if(!h){ h=document.createElement('div'); h.id='mzHint'; h.className='mzoom-hint'; document.body.appendChild(h); }
  h.textContent=msg; h.classList.add('on');
  clearTimeout(h._t); h._t=setTimeout(function(){h.classList.remove('on')},1300);
 }
 function paint(){
  if(lbl) lbl.textContent='سطور: '+String(cur).replace(/[0-9]/g,function(c){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+c]});
  var i=LADDER.indexOf(cur);
  var out=document.getElementById('mzOut'), inn=document.getElementById('mzIn');
  document.documentElement.classList.toggle('mz-zoom', cur!==15);
  if(out) out.disabled=(i>=LADDER.length-1);
  if(inn) inn.disabled=(i<=0);
 }
 function apply(n,quiet){
  cur=n; try{localStorage.setItem(KEY,String(n))}catch(e){}
  if(window.NOOR_MUSHAF_SETLINES) window.NOOR_MUSHAF_SETLINES(n);
  paint();
  setTimeout(refit,120); setTimeout(refit,700);
  if(!quiet) toast(n>15?'تكبير: '+n+' سطرًا':(n<15?'تصغير: '+n+' سطرًا':'الحجم الأصلي: ١٥ سطرًا'));
 }

 function refit(){
  var mp=document.querySelector('#pageBody .mpage'); if(!mp) return;
  var linesNow=+(window.NOOR_MUSHAF_LINES||15);
  if(linesNow===15){ if(window.NOOR_MUSHAF_FIT) window.NOOR_MUSHAF_FIT(mp); return; }
  var w=mp.clientWidth||320;
  mp.style.setProperty('--mfs','20px');
  var max=0;
  mp.querySelectorAll('.mline-in').forEach(function(el){
   var s=0; for(var i=0;i<el.children.length;i++){ s+=el.children[i].getBoundingClientRect().width; }
   if(s>max) max=s;
  });
  if(max<10) return;
  var fs=20*(w/max)*0.985;
  fs=Math.max(9,Math.min(38,fs));
  mp.style.setProperty('--mfs',fs.toFixed(2)+'px');
 }
 function watch(){
  var body=document.getElementById('pageBody');
  if(!body||body._mzWatch) return; body._mzWatch=1;
  new MutationObserver(function(){ setTimeout(refit,60); }).observe(body,{childList:true});
 }
 function step(d){
  var i=LADDER.indexOf(cur)+d;
  if(i<0||i>=LADDER.length) return;
  apply(LADDER[i]);
 }
 function build(){
  if(document.getElementById('mzBox')) { paint(); return; }
  var host=document.getElementById('frame')||document.body;
  box=document.createElement('div'); box.id='mzBox'; box.className='mzbox';
  var out=document.createElement('button'); out.id='mzOut'; out.type='button'; out.setAttribute('aria-label','تصغير الخط'); out.textContent='أ−';
  lbl=document.createElement('span'); lbl.id='mzLbl'; lbl.className='mzlbl';
  var inn=document.createElement('button'); inn.id='mzIn'; inn.type='button'; inn.setAttribute('aria-label','تكبير الخط'); inn.textContent='أ+';
  out.addEventListener('click',function(){step(1)});
  inn.addEventListener('click',function(){step(-1)});
  box.appendChild(inn); box.appendChild(lbl); box.appendChild(out);
  host.appendChild(box);
  paint();
 }
 function boot(){
  cur=stored();
  window.NOOR_MUSHAF_LINES=cur;
  build(); watch(); setTimeout(refit,150);
  if(cur!==15 && window.NOOR_MUSHAF_SETLINES) window.NOOR_MUSHAF_SETLINES(cur);
 }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
 setTimeout(boot,1200);
 window.addEventListener('resize',refit);
})();
