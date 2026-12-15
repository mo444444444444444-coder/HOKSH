/* أرقام عربية-هندية — نسخة نظيفة: تعالج النصوص المضافة فقط، بلا مسح متكرر للصفحة كلها. */
(function(){
  'use strict';
  var ARD='٠١٢٣٤٥٦٧٨٩', TH='٬';
  function conv(s){return s.replace(/(\d),(?=\d{3}(\D|$))/g,'$1'+TH).replace(/[0-9]/g,function(d){return ARD[+d]})}
  function group(v){var s=String(v==null?'':v);if(s.replace(/[^0-9]/g,'').length<4)return conv(s);return conv(s.replace(/\B(?=(\d{3})+(?!\d))/g,TH))}
  window.NoorArN=group;
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CODE:1};
  function ok(el){return el&&!SKIP[el.nodeName]&&!(el.closest&&el.closest('.ver,input,textarea,script,style,code'))}
  function walk(root){
    if(!root)return;
    if(root.nodeType===3){if(ok(root.parentNode)&&/[0-9]/.test(root.nodeValue))root.nodeValue=conv(root.nodeValue);return}
    if(root.nodeType!==1||!ok(root))return;
    var it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
    while((n=it.nextNode()))list.push(n);
    for(var i=0;i<list.length;i++){var t=list[i];if(ok(t.parentNode)&&/[0-9]/.test(t.nodeValue))t.nodeValue=conv(t.nodeValue)}
  }
  function start(){
    walk(document.body);
    var queue=[],scheduled=false;
    var mo=new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var m=muts[i];
        if(m.type==='characterData')queue.push(m.target);
        for(var j=0;j<m.addedNodes.length;j++)queue.push(m.addedNodes[j]);
      }
      if(scheduled||!queue.length)return;scheduled=true;
      requestAnimationFrame(function(){
        scheduled=false;var q=queue;queue=[];
        mo.disconnect();
        for(var i=0;i<q.length;i++)walk(q[i]);
        mo.observe(document.body,{childList:true,subtree:true,characterData:true});
      });
    });
    mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
