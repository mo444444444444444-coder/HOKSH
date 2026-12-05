/* v450 — يحقن رابط «شورتس» في التنقل العلوي بعد ما يتحدد مساره في window.NOOR_SHORTS_PATH */
(function(){
  var path = window.NOOR_SHORTS_PATH || (/(^|\/)quran\//.test(location.pathname) ? '../../shorts/' : './shorts/');
  if (!path) return;
  function inject(){
    var nav = document.querySelector('header.qtop nav') || document.querySelector('header nav');
    if (!nav || nav.querySelector('.noor-shorts-link')) return;
    var a = document.createElement('a');
    a.className = 'noor-shorts-link';
    a.href = path;
    a.innerHTML = '<i>▶</i>شورتس';
    nav.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject); else inject();
})();
