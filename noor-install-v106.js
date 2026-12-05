/* v487: install-as-app — بانر الرئيسية (مرة واحدة) + كارت صفحة الأدوات، ولا يعود بعد التثبيت أو الإغلاق. */
(()=>{'use strict';let dp=null;const $=(s,r=document)=>r.querySelector(s);
const K_INSTALLED='noorAppInstalled', K_BANNER='noorInstallBannerSeen';
const installed=()=>{try{return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: minimal-ui)').matches||navigator.standalone===true}catch(e){return false}};
const seen=()=>{try{const v=localStorage.getItem(K_BANNER);if(!v)return false;const t=Number(v);if(!t||isNaN(t))return false;return (Date.now()-t)<86400000}catch(e){return false}};
if(installed())return;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;const b=$('#np7Btn');if(b)b.hidden=false;const g=$('#noorInstallGo');if(g)g.hidden=false});
addEventListener('appinstalled',()=>{try{localStorage.setItem(K_INSTALLED,'1')}catch(e){};const c=$('#np7Install');if(c)c.remove();const h=$('#noorInstallHome');if(h)h.remove()});

function homeBanner(){
  if(installed()||seen())return;
  if($('#noorInstallHome'))return;
  const host=document.querySelector('#app .page.active')||document.getElementById('home');
  if(!host)return;
  const d=document.createElement('div');
  d.id='noorInstallHome';d.className='noor-install-home';
  d.innerHTML='<span class="nih-ic" aria-hidden="true">⤓</span>'+
    '<div class="nih-tx"><b>ثبّت نور الإسلام على هاتفك</b><small>تطبيق مجاني بلا متجر، يفتح أسرع ويعمل بدون إنترنت.</small></div>'+
    '<button class="nih-go" id="noorInstallGo" type="button">تثبيت</button>'+
    '<button class="nih-x" type="button" aria-label="إغلاق بانر التثبيت">×</button>'+
    '<div class="nih-steps" hidden><b>أندرويد (كروم):</b> ⋮ أعلى اليمين ← «تثبيت التطبيق». <b>آيفون (سفاري):</b> زر المشاركة ⬆︎ ← «إضافة إلى الشاشة الرئيسية».</div>';
  host.insertBefore(d,host.firstChild);
  const bt=d.querySelector('b'), sm=d.querySelector('small'), go=d.querySelector('.nih-go'), xb=d.querySelector('.nih-x');
  if(bt){bt.style.setProperty('color','#fdf6e3','important');bt.style.setProperty('-webkit-text-fill-color','#fdf6e3','important')}
  if(sm){sm.style.setProperty('color','#f5e6c2','important');sm.style.setProperty('-webkit-text-fill-color','#f5e6c2','important')}
  if(go){go.style.setProperty('color','#0f3a2b','important');go.style.setProperty('-webkit-text-fill-color','#0f3a2b','important');go.style.setProperty('background','#f0d79a','important');go.style.setProperty('border','1px solid #fffaf0','important')}
  if(xb){xb.style.setProperty('color','#ffffff','important');xb.style.setProperty('background','#ffffff33','important')}
  try{localStorage.setItem(K_BANNER,String(Date.now()))}catch(e){}
  d.querySelector('.nih-x').onclick=()=>d.remove();
  d.querySelector('.nih-go').onclick=()=>{
    if(dp){dp.prompt();dp.userChoice&&dp.userChoice.then(()=>{dp=null;d.remove()});return}
    const s=d.querySelector('.nih-steps');if(s)s.hidden=!s.hidden;
  };
}

function toolsCard(){if(installed())return;const host=$('#np6');if(!host||$('#np7Install',host))return;const s=document.createElement('section');s.className='np6-card np6-install';s.id='np7Install';
 s.innerHTML=`<div class="np6-ihead"><div><h2>ثبّت نور الإسلام على هاتفك</h2><p>تطبيق مجاني بلا متجر، يعمل بسرعة وبدون إنترنت.</p></div><button class="np6-btn" id="np7Btn" type="button" hidden>تثبيت</button></div>
 <details><summary>طريقة التثبيت</summary><div class="np6-steps2"><div><b>أندرويد (كروم)</b><ol><li>اضغط ⋮ أعلى اليمين</li><li>اختر «تثبيت التطبيق»</li></ol></div><div><b>آيفون (سفاري)</b><ol><li>اضغط زر المشاركة ⬆︎</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li></ol></div></div></details>`;
 host.appendChild(s);const b=$('#np7Btn');if(dp)b.hidden=false;b.onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;b.hidden=true}}

const ui=()=>{homeBanner();toolsCard()};
const started=()=>!document.getElementById('noorWelcome');
const start=()=>{
  if(started()){ui();new MutationObserver(ui).observe(document.body,{childList:true,subtree:true});return;}
  const w=new MutationObserver(()=>{if(started()){w.disconnect();ui();new MutationObserver(ui).observe(document.body,{childList:true,subtree:true});}});
  w.observe(document.body,{childList:true,subtree:true});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
