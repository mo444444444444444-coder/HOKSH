/* NOOR ISLAM navigation hotfix v102 — one authoritative click route */
(()=>{'use strict';
const pageFor=id=>document.getElementById(id);
function navigate(id){
 const target=pageFor(id);
 if(!target||!target.classList.contains('page'))return false;
 document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p===target));
 document.querySelectorAll('[data-go]').forEach(el=>el.classList.toggle('active',el.dataset.go===id));
 document.getElementById('drawer')?.classList.remove('open');
 document.getElementById('scrim')?.classList.remove('open');
 if(location.hash!=='#'+id)history.pushState({page:id},'', '#'+id);
 window.scrollTo({top:0,behavior:'auto'});
 if(id==='search')document.getElementById('globalSearch')?.focus({preventScroll:true});
 if(id==='favorites'&&typeof window.renderFavorites==='function')window.renderFavorites();
 return true;
}
document.addEventListener('click',event=>{
 const control=event.target instanceof Element?event.target.closest('[data-go]'):null;
 if(!control)return;
 const id=control.getAttribute('data-go');
 if(!id||!pageFor(id)?.classList.contains('page'))return;
 event.preventDefault();
 event.stopImmediatePropagation();
 navigate(id);
},true);
function syncFromHash(){const id=location.hash.replace(/^#/,'')||'home';if(pageFor(id)?.classList.contains('page'))navigate(id)}
window.addEventListener('popstate',syncFromHash);
window.addEventListener('hashchange',syncFromHash);
window.NOOR_NAVIGATE=navigate;
})();