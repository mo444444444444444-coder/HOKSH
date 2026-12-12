/* v111 scholar-review badge mechanism (#14): if a lesson in NOOR_LESSONS carries reviewer:{name,date}, the reader shows a "راجعه" badge. No lesson has this flag by default; it only renders where the data is set. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function inject(){
 var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 var h=r.querySelector('h2');if(!h)return;
 var x=(window.NOOR_LESSONS||{})[h.textContent.trim()];if(!x||!x.reviewer||!x.reviewer.name)return;
 if(r.querySelector('.np-reviewed'))return;
 var d=document.createElement('div');d.className='np-reviewed';
 d.innerHTML='<i class=ni-check></i> <b>راجعه '+esc(x.reviewer.name)+'</b>'+(x.reviewer.date?' <small>بتاريخ '+esc(x.reviewer.date)+'</small>':'');
 h.after(d);
}
function boot(){new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});inject()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
