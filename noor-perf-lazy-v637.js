/* noor-perf-lazy-v637.js — توفير بيانات: تحميل الصور المضافَة من السكربتات عند الحاجة فقط */
(function(){
  if (window.__noorLazy) return; window.__noorLazy = 1;
  var vh = function(){ return window.innerHeight || 700; };
  function tune(img){
    try {
      if (!img || img.tagName !== 'IMG') return;
      if (img.dataset.noorLazy === '1') return;
      img.dataset.noorLazy = '1';
      var r = img.getBoundingClientRect();
      var near = r.top < vh() * 1.2;
      if (!img.getAttribute('loading')) img.setAttribute('loading', near ? 'eager' : 'lazy');
      if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
      var src = img.getAttribute('src') || '';
      var m = /\/assets\/photos\/([^\/"']+)\.webp/.exec(src);
      if (m && !img.getAttribute('srcset') && !/-s\.webp$/.test(m[1])) {
        img.setAttribute('srcset', src.replace(/\.webp$/, '-s.webp') + ' 480w, ' + src + ' 820w');
        img.setAttribute('sizes', '(max-width:430px) 340px, 420px');
      }
    } catch(e){}
  }
  function scan(root){
    if (!root || !root.querySelectorAll) return;
    if (root.tagName === 'IMG') tune(root);
    var list = root.querySelectorAll('img');
    for (var i = 0; i < list.length; i++) tune(list[i]);
  }
  function start(){
    scan(document);
    try {
      new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          var added = muts[i].addedNodes;
          for (var j = 0; j < added.length; j++) scan(added[j]);
        }
      }).observe(document.documentElement, {childList: true, subtree: true});
    } catch(e){}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  window.addEventListener('load', function(){ setTimeout(start, 800); });
})();
