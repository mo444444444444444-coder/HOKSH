/* Eye comfort toolbar: theme (normal/sepia/night), text size, handwriting font. Saved on the device. */
(()=>{'use strict';
const KEY='noorComfort';let s={};try{s=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{}
s.theme=s.theme||'normal';s.size=s.size||1;s.font=s.font||'default';
const root=document.documentElement;
function apply(){root.dataset.npTheme=s.theme;root.dataset.npFont=s.font;document.body&&(document.body.style.zoom=s.size===1?'':s.size);try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}
 document.querySelectorAll('#npComfort [data-k]').forEach(b=>b.classList.toggle('on',(b.dataset.k==='theme'&&b.dataset.v===s.theme)||(b.dataset.k==='font'&&b.dataset.v===s.font)))}
function build(){if(document.getElementById('npComfort'))return;
 const d=document.createElement('div');d.id='npComfort';d.innerHTML='<button class="np-c-fab" type="button" aria-label="راحة العين والخط" aria-expanded="false">Aa</button><div class="np-c-panel" hidden><b>راحة العين</b><div class="np-c-row"><button data-k="theme" data-v="normal">عادي</button><button data-k="theme" data-v="sepia">ورقي دافئ</button><button data-k="theme" data-v="night">ليلي</button></div><b>حجم الخط</b><div class="np-c-row"><button data-k="size" data-v="-">أ-</button><button data-k="size" data-v="reset">الأصلي</button><button data-k="size" data-v="+">أ+</button></div><b>نوع الخط</b><div class="np-c-row"><button data-k="font" data-v="default">القاهرة</button><button data-k="font" data-v="hand">خط اليد</button><button data-k="font" data-v="naskh">نسخ</button></div></div>';
 document.body.appendChild(d);
 const fab=d.querySelector('.np-c-fab'),p=d.querySelector('.np-c-panel');
 fab.onclick=()=>{p.hidden=!p.hidden;fab.setAttribute('aria-expanded',String(!p.hidden))};
 d.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,v=b.dataset.v;
  if(k==='size'){s.size=v==='reset'?1:Math.min(1.3,Math.max(.85,+(s.size+(v==='+'?.05:-.05)).toFixed(2)))}else s[k]=v;apply()});
 apply()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
