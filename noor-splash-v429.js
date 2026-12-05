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
    '<div class="sp-name">نور الإسلام<span class="sp-pen"></span></div>'+
    '<div class="sp-author">محمد شعبان محارب</div>';
  function start(){ el.classList.add('go'); }
  function mount(){ document.body.appendChild(el);
    var fonts = (document.fonts && document.fonts.load) ? Promise.all([
      document.fonts.load('700 48px "Aref Ruqaa"'),
      document.fonts.load('600 15px "Cairo"')
    ]).catch(function(){}) : Promise.resolve();
    Promise.race([fonts, new Promise(function(r){ setTimeout(r, 900); })]).then(function(){
      requestAnimationFrame(function(){ requestAnimationFrame(start); });
    });
    var total = reduce ? 600 : 2500;
    setTimeout(function(){ el.classList.add('hide'); try{sessionStorage.setItem('noor_splash_done','1')}catch(e){}
      setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 500);
    }, total);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
