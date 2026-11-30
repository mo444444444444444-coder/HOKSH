(()=>{'use strict';
// YouTube is loaded only after the visitor chooses to play.
const wrap=()=>document.querySelectorAll('.video-frame iframe:not([data-ready])').forEach(f=>{
 f.dataset.ready='1';const src=f.getAttribute('src')||'';const id=(src.match(/embed\/([\w-]+)/)||[])[1];if(!id)return;
 const b=document.createElement('button');b.type='button';b.className='np-video-play';b.setAttribute('aria-label','تشغيل '+(f.title||'الفيديو'));
 const im=document.createElement('img');im.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';im.alt='';im.loading='lazy';
 const p=document.createElement('span');p.textContent='▶';const t=document.createElement('b');t.textContent='شغّل الفيديو';b.append(im,p,t);
 const parent=f.parentNode;f.remove();parent.append(b);
 b.addEventListener('click',()=>{b.replaceWith(f);f.src=src+'&autoplay=1';f.allow+='; autoplay'});
});
const start=()=>{wrap();new MutationObserver(wrap).observe(document.body,{childList:true,subtree:true});
 const foot=document.querySelector('footer');if(foot){const io=new IntersectionObserver(es=>{const on=es.some(e=>e.isIntersecting);document.body.classList.toggle('np-at-footer',on)},{threshold:0});io.observe(foot)}
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
