/* v676: آخر موضع في المصحف — يحفظ الصفحة ويتيح المتابعة من حيث توقفت */
(function(){
  if(window.__noorResume) return; window.__noorResume=1;
  var KEY='noor_quran_lastpage';
  function ar(n){return String(n).replace(/[0-9]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]})}
  function cur(){try{return (window.NOOR_READER&&window.NOOR_READER.page)?window.NOOR_READER.page():0}catch(e){return 0}}
  function save(){var p=cur(); if(p>0){try{localStorage.setItem(KEY,String(p))}catch(e){}}}
  var last=0;
  setInterval(function(){var p=cur(); if(p&&p!==last){last=p;save();}},1200);
  window.addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')save()});
  function chip(){
    var q=new URLSearchParams(location.search);
    if(q.get('p')||q.get('s')) return;
    var p=0; try{p=+localStorage.getItem(KEY)||0}catch(e){}
    if(!p||p<2) return;
    var now=cur();
    if(now&&Math.abs(now-p)<1) return;
    if(document.getElementById('nrChip')) return;
    var b=document.createElement('button');
    b.id='nrChip'; b.type='button'; b.className='nr-chip';
    b.innerHTML='<span aria-hidden="true">↩</span> متابعة من صفحة '+ar(p);
    b.addEventListener('click',function(){
      b.remove();
      if(window.NOOR_READER&&window.NOOR_READER.go) window.NOOR_READER.go(p);
    });
    document.body.appendChild(b);
    setTimeout(function(){ if(b.parentNode) b.remove(); },12000);
  }
  function boot(){ setTimeout(chip,1500); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
