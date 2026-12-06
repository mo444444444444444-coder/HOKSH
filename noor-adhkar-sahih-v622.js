/* نور الإسلام — أدعية وأذكار ثابتة في الصحيحين (تحميل عند الطلب) v1 */
(function(){
var DATA='adhkar/data/adhkar-v1.json',data=null,busy=false;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function style(){
  if(document.getElementById('adStyle'))return;
  var s=document.createElement('style');s.id='adStyle';
  s.textContent=[
  '#adPanel{border:1px solid #e2ddd2;background:#fff;border-radius:20px;padding:18px;margin:0 0 18px;box-shadow:0 10px 30px #183b2b0d}',
  '#adPanel .ad-head{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}',
  '#adPanel .ad-head b{font-family:Amiri,serif;font-size:20px;color:#043927!important;-webkit-text-fill-color:#043927!important}',
  '#adPanel .ad-sub{font-size:11.5px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin:6px 0 0}',
  'body.dark #adPanel{background:#111927;border-color:#293548}',
  'body.dark #adPanel .ad-head b{color:#d5e8dd!important;-webkit-text-fill-color:#d5e8dd!important}',
  'body.dark #adPanel .ad-sub{color:#b6c4ba!important;-webkit-text-fill-color:#b6c4ba!important}',
  '#adPanel .ad-btn{border:1px solid #043927;background:#043927;color:#fff!important;-webkit-text-fill-color:#fff!important;border-radius:12px;padding:11px 16px;font-size:12.5px;font-weight:700}',
  '.ad-card{border:1px solid #e2ddd2;border-radius:16px;padding:14px;margin:0 0 10px;background:#fff}',
  'body.dark .ad-card{background:#111927;border-color:#293548}',
  '.ad-card .ad-t{font-size:13px;font-weight:700;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
  'body.dark .ad-card .ad-t{color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}',
  '.ad-card .ad-d{font-size:10.5px;font-weight:700;color:#8a6a2a!important;-webkit-text-fill-color:#8a6a2a!important;border:1px solid #e6d9b8;border-radius:20px;padding:3px 9px}',
  '.ad-card .ad-x{font-family:Amiri,serif;font-size:17.5px;line-height:2.05;color:#173c2e!important;-webkit-text-fill-color:#173c2e!important;text-align:justify;margin-top:9px;white-space:pre-wrap}',
  'body.dark .ad-card .ad-x{color:#f1ead8!important;-webkit-text-fill-color:#f1ead8!important}',
  '.ad-card .ad-s{font-size:10.5px;line-height:1.9;color:#526258!important;-webkit-text-fill-color:#526258!important;margin-top:10px;border-top:1px dashed #e2ddd2;padding-top:8px}',
  'body.dark .ad-card .ad-s{color:#c5d2c8!important;-webkit-text-fill-color:#c5d2c8!important}',
  '.ad-card .ad-s a{color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important}'
  ].join('');
  document.head.appendChild(s);
}
function panel(){
  if(document.getElementById('adPanel'))return true;
  var page=document.getElementById('adhkar');if(!page)return false;
  var box=document.createElement('div');box.id='adPanel';
  box.innerHTML='<div class="ad-head"><b>أدعية وأذكار ثابتة في صحيح البخاري</b><button class="ad-btn" id="adLoad">تحميل الأذكار</button></div>'+
  '<p class="ad-sub">نصوص دعاء وذكر ثابتة في صحيح البخاري، منقولة حرفيًا، لكل ذكر: متنه، وراويه، ورقم الحديث في كتاب الدعوات، وحكمه. تُحمَّل عند الطلب فقط. (مسلم يُضاف بعد التحقق من رواته.)</p><div id="adBody"></div>';
  var first=page.querySelector('.panel')||page.querySelector('.page-head');
  if(first&&first.parentNode===page)page.insertBefore(box,first.nextSibling);else page.appendChild(box);
  document.getElementById('adLoad').onclick=load;
  return true;
}
function load(){
  if(busy)return;if(data){render();return}
  busy=true;var b=document.getElementById('adBody');b.innerHTML='<p class="ad-sub">جارٍ تحميل الأذكار…</p>';
  fetch(DATA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(function(j){data=j;busy=false;render()}).catch(function(e){
    busy=false;b.innerHTML='<p class="ad-sub">تعذر التحميل الآن. أعد المحاولة.</p><button class="ad-btn" id="adRetry">إعادة المحاولة</button>';
    var r=document.getElementById('adRetry');if(r)r.onclick=load;console.warn('[seerah]',e&&e.message);
  });
}
function render(){
  var b=document.getElementById('adBody');if(!b||!data)return;
  b.innerHTML=data.items.map(function(x){
    return '<article class="ad-card"><div class="ad-t">'+esc(x.c)+'</div>'+
      '<div class="ad-x">'+esc(x.t)+'</div>'+
      '<div class="ad-s">'+(x.rc?'الراوي: ':'أول الإسناد: ')+esc(x.r)+' · المصدر: '+esc(x.bn)+' — حديث رقم '+esc(x.n)+' · الحكم: '+esc(x.g)+' ('+esc(x.gs)+')</div></article>';
  }).join('')+'<p class="ad-sub">'+data.items.length+' ذكرًا موثّقًا. النص حرفي، والترقيم يتبع النسخة الرقمية لا الطبعة الورقية.</p>';
}
function boot(){style();panel()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.NoorAdhkarSahih={open:function(){panel();load()},count:function(){return data?data.items.length:0}};
})();
