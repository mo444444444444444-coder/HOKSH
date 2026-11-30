/* v106: install-as-app card (PWA). */
(()=>{'use strict';let dp=null;const $=(s,r=document)=>r.querySelector(s);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;const b=$('#np7Btn');if(b)b.hidden=false});
function ui(){const host=$('#np6');if(!host||$('#np7Install',host))return;const s=document.createElement('section');s.className='np6-card np6-install';s.id='np7Install';
 s.innerHTML=`<div class="np6-ihead"><div><h2>ثبّت نور الإسلام على هاتفك</h2><p>تطبيق مجاني بلا متجر، يعمل بسرعة وبدون إنترنت.</p></div><button class="np6-btn" id="np7Btn" type="button" hidden>تثبيت</button></div>
 <details><summary>طريقة التثبيت</summary><div class="np6-steps2"><div><b>أندرويد (كروم)</b><ol><li>اضغط ⋮ أعلى اليمين</li><li>اختر «تثبيت التطبيق»</li></ol></div><div><b>آيفون (سفاري)</b><ol><li>اضغط زر المشاركة ⬆︎</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li></ol></div></div></details>`;
 host.appendChild(s);const b=$('#np7Btn');if(dp)b.hidden=false;b.onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;b.hidden=true}}
const start=()=>{ui();new MutationObserver(ui).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
