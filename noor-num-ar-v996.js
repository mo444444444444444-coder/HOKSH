/* noor-num-ar-v996.js — أرقام عربية هندية في حاويات العرض (بلا تحويل عام للصفحة)
   بيصدّر window.NoorAr للاستخدام المباشر في أي موديول. */
(function(){
  var ARD='٠١٢٣٤٥٦٧٨٩';
  window.NoorAr=window.NoorAr||function(v){return String(v==null?'':v).replace(/[0-9]/g,function(d){return ARD[+d]})};
  var AR='٠١٢٣٤٥٦٧٨٩';
  function conv(s){return s.replace(/[0-9]/g,function(d){return AR[+d]})}
  var SEL=['#hadithResults','#nhBody','#hadith .nh-card','#hadith .hadith-card','#npcCd','#libraryCount','#mediaCount','.v2h-cd'];
  var SKIP={SCRIPT:1,STYLE:1,INPUT:1,TEXTAREA:1,CODE:1,PRE:1};
  function fix(node){
    if(!node)return;
    var w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT,null),n;
    while(n=w.nextNode()){ var pe=n.parentElement; if(pe&&SKIP[pe.tagName])continue; if(pe&&(pe.id==='noorBuildTag'||pe.id==='noorVerBadge'))continue; if(/[0-9]/.test(n.nodeValue||'')) n.nodeValue=conv(n.nodeValue); }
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
