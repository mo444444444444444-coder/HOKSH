/* نور الإسلام — تحسين قراءة المصحف (v420): حجم خط محفوظ */
(function(){
'use strict';
var doc=document, KEY='noor-qsize';
function get(){try{return parseFloat(localStorage.getItem(KEY))||0}catch(e){return 0}}
function set(v){v=Math.max(22,Math.min(46,Math.round(v)));try{localStorage.setItem(KEY,v)}catch(e){}
  var q=doc.querySelector('.qpage'); if(q) q.style.setProperty('--qsize',v+'px');}
function apply(){var v=get(); if(v){var q=doc.querySelector('.qpage'); if(q) q.style.setProperty('--qsize',v+'px');}}
function build(){
  var bar=doc.querySelector('.mushaf-bar .navb'); if(!bar||doc.querySelector('.qsize-ctl')) return;
  var wrap=doc.createElement('div'); wrap.className='qsize-ctl';
  wrap.innerHTML='<button type="button" data-q="-" aria-label="تصغير خط المصحف">أ-</button><span class="lbl">حجم الخط</span><button type="button" data-q="+" aria-label="تكبير خط المصحف">أ+</button>';
  bar.appendChild(wrap);
  wrap.addEventListener('click',function(e){
    var b=e.target.closest('[data-q]'); if(!b) return;
    var q=doc.querySelector('.qpage');
    var cur=get()||parseFloat(getComputedStyle(q||doc.body).fontSize)||30;
    set(b.getAttribute('data-q')==='+'?cur+2:cur-2);
  });
}
function init(){ apply(); build();
  var mo=new MutationObserver(function(){ apply(); });
  var f=doc.getElementById('pageBody'); if(f) mo.observe(f,{childList:true});
}
if(doc.readyState==='loading') doc.addEventListener('DOMContentLoaded',init); else init();
})();
