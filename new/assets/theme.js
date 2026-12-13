/* نور الإسلام — وضع ليلي موحّد لصفحات /new/ (v1040)
   بيحفظ اختيار الزائر في localStorage ويطبّقه قبل الرسم عشان مفيش وميض. */
(function(){
  var KEY='noor.theme';
  function saved(){try{return localStorage.getItem(KEY)||''}catch(e){return ''}}
  function apply(t){
    var h=document.documentElement;
    if(t==='dark'||t==='light') h.setAttribute('data-theme',t); else h.removeAttribute('data-theme');
    var b=document.getElementById('noorThemeBtn');
    if(b){b.textContent=(t==='dark')?'☀':'☾';b.setAttribute('aria-label',(t==='dark')?'الوضع النهاري':'الوضع الليلي')}
  }
  var t=saved();
  if(t) apply(t);
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
  ready(function(){
    if(document.getElementById('noorThemeBtn'))return;
    var b=document.createElement('button');
    b.id='noorThemeBtn'; b.type='button';
    b.style.cssText='position:fixed;left:12px;bottom:14px;z-index:60;width:44px;height:44px;border-radius:14px;border:1px solid var(--line,#e3ded0);background:var(--paper,#fffdf8);color:var(--green,#0b3a2c);font-size:19px;line-height:1;display:grid;place-items:center;box-shadow:0 6px 18px rgba(11,58,44,.18);cursor:pointer';
    var cur=document.documentElement.getAttribute('data-theme')||saved()||'light';
    b.textContent=(cur==='dark')?'☀':'☾';
    b.addEventListener('click',function(){
      var now=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
      try{localStorage.setItem(KEY,now)}catch(e){}
      apply(now);
    });
    document.body.appendChild(b);
  });
})();
