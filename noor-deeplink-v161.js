/* v161: deep links to library articles. Open  index.html#topic=<encoded title>  to land on the article. Additive. */
(function(){'use strict';
function title(){var h=location.hash||'';if(h.indexOf('#topic=')!==0)return null;try{return decodeURIComponent(h.slice(7))}catch(e){return null}}
function w(ms){return new Promise(function(r){setTimeout(r,ms)})}
async function open(){var t=title();if(!t)return;
 for(var i=0;i<30&&!document.getElementById('librarySearch');i++)await w(300);
 var gate=[].slice.call(document.querySelectorAll('button,a')).find(function(b){return /ابدأ التصفح/.test(b.textContent)&&b.offsetParent});if(gate){gate.click();await w(500)}
 var nav=document.querySelector('[data-go="library"]');if(nav)nav.click();await w(500);
 var s=document.getElementById('librarySearch'),b=document.getElementById('librarySearchBtn');if(!s||!b)return;
 s.value=t;b.click();await w(600);
 var card=[].slice.call(document.querySelectorAll('#libraryGrid article')).find(function(a){var h=a.querySelector('h3');return h&&h.textContent.trim()===t});
 var btn=card&&card.querySelector('button');if(btn){btn.click();history.replaceState(null,'','#topic='+encodeURIComponent(t))}
}
window.addEventListener('load',function(){setTimeout(open,600)});
window.addEventListener('hashchange',function(){if(title())open()});
})();
