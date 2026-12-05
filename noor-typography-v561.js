/* noor-typography-v561 — حد أدنى لمقاس النصوص على الموبايل (بيدوّر على النص الفعلي بس) */
(function () {
  'use strict';
  if (window.innerWidth > 560) return;
  var MIN = 12.5, BADGE = 11.5;
  var SKIP = /^(SCRIPT|STYLE|LINK|META|OPTION|svg|path|IMG)$/;
  function fix(el) {
    if (!el || el.nodeType !== 1 || SKIP.test(el.tagName)) return;
    var t = el.textContent || '';
    if (t.trim().length < 3 || el.children.length) return;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    var fs = parseFloat(cs.fontSize);
    if (!(fs > 0)) return;
    var isBadge = el.closest && (el.closest('.badge') || el.classList.contains('badge') || el.classList.contains('eyebrow'));
    var target = isBadge ? BADGE : MIN;
    if (fs < target) {
      el.style.setProperty('font-size', target + 'px', 'important');
      if (parseFloat(cs.lineHeight) < target * 1.5) el.style.setProperty('line-height', '1.65', 'important');
    }
  }
  function sweep(root) {
    var nodes = root.querySelectorAll ? root.querySelectorAll('p,span,small,b,i,em,strong,li,a,button,div,figcaption,td,th,label,h1,h2,h3,h4,h5,h6') : [];
    for (var i = 0; i < nodes.length; i++) fix(nodes[i]);
  }
  function idle(fn) { (window.requestIdleCallback || function (f) { setTimeout(f, 60); })(fn, { timeout: 1200 }); }
  var queued = false;
  function run() {
    if (queued) return; queued = true;
    idle(function () { queued = false; try { sweep(document.body); } catch (e) {} });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  // محتوى بيتضاف بعدين (المكتبة/البحث)
  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) if (muts[i].addedNodes.length) { run(); return; }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('load', run);
})();
