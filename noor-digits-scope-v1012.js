/* v1012: أرقام عربية هندية داخل حاويات العرض فقط (الحديث) — مش تحويل عام للصفحة */
(function(){
  var AR='٠١٢٣٤٥٦٧٨٩';
  function conv(s){return s.replace(/[0-9]/g,function(d){return AR[+d]})}
  var SEL=['#hadithResults','#nhBody','#hadith .nh-card','#hadith .hadith-card'];
  function fix(node){
    if(!node)return;
    var w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT,null),n;
    while(n=w.nextNode()){ if(/[0-9]/.test(n.nodeValue||'')) n.nodeValue=conv(n.nodeValue); }
  }
  function run(){ SEL.forEach(function(s){ document.querySelectorAll(s).forEach(fix); }); }
  var mo=new MutationObserver(function(){ run(); });
  function boot(){
    run();
    SEL.forEach(function(s){ document.querySelectorAll(s).forEach(function(el){ mo.observe(el,{childList:true,subtree:true}); }); });
    var body=document.getElementById('hadith')||document.body;
    mo.observe(body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  window.addEventListener('load',boot);
})();
