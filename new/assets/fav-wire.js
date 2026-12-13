/* ربط زرار «حفظ» في أي صفحة فيها لوحة (#sheet + #shTitle + #shFav) */
(function(){
  function ready(fn){if(document.readyState!=='loading')fn();else document.addEventListener('DOMContentLoaded',fn)}
  ready(function(){
    var btn=document.getElementById('shFav'); if(!btn||!window.NoorFav) return;
    var sh=document.getElementById('shShare');
    function key(){
      if(sh&&sh.getAttribute('data-i')!==null) return location.pathname+'#'+sh.getAttribute('data-i');
      var m=/[?&]s=(\d+).*?[?&]a=(\d+)/.exec(location.search);
      var t=(document.getElementById('shTitle')||{}).textContent||'';
      return location.pathname+'#'+t;
    }
    function item(){
      var title=(document.getElementById('shTitle')||{}).textContent||'';
      var body=(document.getElementById('body')||document.getElementById('ntBody')||{}).innerText||'';
      var url=location.origin+location.pathname+location.search;
      if(sh&&sh.getAttribute('data-i')!==null) url=location.origin+location.pathname+'?i='+sh.getAttribute('data-i');
      return {k:key(),type:(document.title||'').split('|')[0].trim(),title:title,text:body.replace(/\s+/g,' ').slice(0,180),url:url,t:Date.now()};
    }
    function paint(){
      var on=window.NoorFav.has(item().k);
      btn.textContent=on?'محفوظ ✓':'حفظ';
    }
    btn.addEventListener('click',function(){
      var it=item(); var added=window.NoorFav.toggle(it);
      btn.textContent=added?'محفوظ ✓':'حفظ';
    });
    var ob=document.getElementById('shTitle');
    if(ob&&window.MutationObserver){new MutationObserver(function(){setTimeout(paint,80)}).observe(ob,{childList:true,characterData:true,subtree:true})}
  });
})();
