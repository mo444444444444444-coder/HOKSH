(function(){
  if (window.__noorSplash) return; window.__noorSplash = 1;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (sessionStorage.getItem('noor_splash_done')) return; } catch(e){}
  var el = document.createElement('div');
  el.id = 'noorSplash';
  el.setAttribute('role','presentation');
  el.innerHTML = '<div class="sp-pattern"></div>'+
    '<div class="sp-icon"><span class="sp-halo"></span>'+
    '<img src="./assets/icon-192.png" alt="نور الإسلام" onerror="this.style.display=\'none\'"></div>'+
    '<div class="sp-name">نور الإسلام<span class="sp-caret"></span></div>'+
    '<div class="sp-author">محمد شعبان محارب</div>';
  function mount(){ document.body.appendChild(el); requestAnimationFrame(function(){ el.classList.add('go'); });
    var total = reduce ? 500 : 2200;
    setTimeout(function(){ el.classList.add('hide'); try{sessionStorage.setItem('noor_splash_done','1')}catch(e){}
      setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 500);
    }, total);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
