/* v658: تطبيع الحروف الفارسية في النصوص الجاية من مصادر خارجية (ی<i class=ni-right></i>ي، ک<i class=ni-right></i>ك، ۀ<i class=ni-right></i>ة، ٩/٦ عربية)
   بيشتغل على محتوى التفسير وأسماء الطبعات بس — النص القرآني العثماني مش بيتمس */
(function(){
  if(window.__noorNorm) return; window.__noorNorm = 1;
  var MAP = {'\u06CC':'\u064A','\u06A9':'\u0643','\u06C1':'\u0647','\u06D2':'\u064A'};
  var RE = /[\u06CC\u06A9\u06C1\u06D2]/g;
  function fix(s){
    if(!s || !RE.test(s)) return s;
    RE.lastIndex = 0;
    return s.replace(RE, function(ch){ return MAP[ch] || ch; });
  }
  function walk(node){
    var i, n, changed = 0;
    if(node.nodeType === 3){
      var v = node.nodeValue;
      var nv = fix(v);
      if(nv !== v){ node.nodeValue = nv; changed++; }
      return changed;
    }
    if(node.nodeType !== 1) return 0;
    var tag = node.tagName;
    if(tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') return 0;
    for(i = 0; i < node.childNodes.length; i++) changed += walk(node.childNodes[i]);
    return changed;
  }
  function targets(){
    var list = [];
    var t = document.getElementById('tafsirResult'); if(t) list.push(t);
    var sel = document.getElementById('tafsirEdition');
    if(sel){ for(var k = 0; k < sel.options.length; k++) list.push(sel.options[k]); }
    return list;
  }
  function run(){
    var list = targets();
    for(var i = 0; i < list.length; i++){ try{ walk(list[i]); }catch(e){} }
  }
  function start(){
    run();
    try{
      var t = document.getElementById('tafsirResult');
      if(t){
        new MutationObserver(function(){ run(); }).observe(t, {childList:true, subtree:true, characterData:true});
      }
      var sel = document.getElementById('tafsirEdition');
      if(sel){ new MutationObserver(function(){ run(); }).observe(sel, {childList:true, subtree:true, characterData:true}); }
    }catch(e){}
    setTimeout(run, 1500);
    setTimeout(run, 4000);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('load', run);
  window.noorNorm = fix;
})();
