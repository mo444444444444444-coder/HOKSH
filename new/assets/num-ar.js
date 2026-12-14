/* /new/assets/num-ar.js — أرقام عربية-هندية وفاصل آلاف عربي في كل نص معروض داخل /new/
   بيشتغل على نصوص العناصر فقط، وبيتجاهل: حقول الإدخال، الوسم <script>/<style>، وبادج النسخة .ver */
(function(){
  'use strict';
  var ARD='٠١٢٣٤٥٦٧٨٩', TH='٬';
  function conv(s){
    return s.replace(/(\d),(?=\d{3}(\D|$))/g,'$1'+TH).replace(/[0-9]/g,function(d){return ARD[+d]});
  }
  function group(v){ var d=String(v==null?'':v).replace(/[^0-9]/g,''); if(d.length<4) return conv(String(v==null?'':v)); return conv(String(v==null?'':v).replace(/\B(?=(\d{3})+(?!\d))/g,TH)); }
  window.NoorArN=group;
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CODE:1};
  function ok(el){
    if(!el) return false;
    if(SKIP[el.nodeName]) return false;
    if(el.closest && el.closest('.ver,input,textarea,script,style,code')) return false;
    return true;
  }
  function walk(root){
    if(!root) return;
    var it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
    var n, list=[];
    while((n=it.nextNode())) list.push(n);
    for(var i=0;i<list.length;i++){
      var t=list[i], p=t.parentNode;
      if(!ok(p)) continue;
      if(!/[0-9]/.test(t.nodeValue)) continue;
      t.nodeValue=conv(t.nodeValue);
    }
  }
  function start(){
    walk(document.body);
    var pend=false;
    new MutationObserver(function(){
      if(pend) return; pend=true;
      setTimeout(function(){ pend=false; walk(document.body) },120);
    }).observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start);
  else start();
})();
