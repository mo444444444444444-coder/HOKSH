/* v486: install-as-app card (PWA) — يظهر بعد «ابدأ التصفح» فقط، ولا يظهر بعد التثبيت. */
(()=>{'use strict';let dp=null;const $=(s,r=document)=>r.querySelector(s);
const KEY='noorAppInstalled';
const installed=()=>{try{return localStorage.getItem(KEY)==='1'||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
if(installed())return;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;const b=$('#np7Btn');if(b)b.hidden=false});
addEventListener('appinstalled',()=>{try{localStorage.setItem(KEY,'1')}catch(e){};const c=$('#np7Install');if(c)c.remove()});
function ui(){if(installed())return;const host=$('#np6');if(!host||$('#np7Install',host))return;const s=document.createElement('section');s.className='np6-card np6-install';s.id='np7Install';
 s.innerHTML=`<div class="np6-ihead"><div><h2>ثبّت نور الإسلام على هاتفك</h2><p>تطبيق مجاني بلا متجر، يعمل بسرعة وبدون إنترنت.</p></div><button class="np6-btn" id="np7Btn" type="button" hidden>تثبيت</button></div>
 <details><summary>طريقة التثبيت</summary><div class="np6-steps2"><div><b>أندرويد (كروم)</b><ol><li>اضغط ⋮ أعلى اليمين</li><li>اختر «تثبيت التطبيق»</li></ol></div><div><b>آيفون (سفاري)</b><ol><li>اضغط زر المشاركة ⬆︎</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li></ol></div></div></details>`;
 host.appendChild(s);const b=$('#np7Btn');if(dp)b.hidden=false;b.onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;b.hidden=true}}
const started=()=>!document.getElementById('noorWelcome');
const start=()=>{
  if(started()){ui();new MutationObserver(ui).observe(document.body,{childList:true,subtree:true});return;}
  const w=new MutationObserver(()=>{if(started()){w.disconnect();ui();new MutationObserver(ui).observe(document.body,{childList:true,subtree:true});}});
  w.observe(document.body,{childList:true,subtree:true});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
