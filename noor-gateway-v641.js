/* noor-gateway-v641.js — ضمان إن مفيش شاشة بتحجب المحتوى عن الزائر: الترحيب يبقى اختياري فقط */
(function(){
  if (window.__noorGatewayGuard) return; window.__noorGatewayGuard = 1;

  function unlock(){
    try {
      document.documentElement.classList.remove('noor-welcome-lock');
      document.documentElement.classList.remove('noor-booting');
      document.documentElement.style.removeProperty('overflow');
      document.body.style.removeProperty('overflow');
      document.body.style.removeProperty('touch-action');
    } catch(e){}
  }

  function hideWelcome(){
    var w = document.getElementById('noorWelcome');
    if (!w) return;
    try {
      if (getComputedStyle(w).display !== 'none') {
        w.style.setProperty('display', 'none', 'important');
        w.setAttribute('hidden', '');
        w.setAttribute('aria-hidden', 'true');
      }
      unlock();
    } catch(e){}
  }

  function run(){ hideWelcome(); unlock(); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 400);
  setTimeout(run, 1500);
  window.addEventListener('load', run);
  try {
    new MutationObserver(function(){ hideWelcome(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['class','style'], childList: true, subtree: false});
  } catch(e){}
})();
