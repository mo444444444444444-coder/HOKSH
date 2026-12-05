/* نور الإسلام — طبقة التطوير (v418): تنقل سريع للموبايل + تحميل كسول للصور */
(function(){
'use strict';
var doc=document;
function root(){
  var ss=[].slice.call(doc.scripts), s=null;
  for(var i=0;i<ss.length;i++){ if(/noor-upgrade-v418\.js/.test(ss[i].src)) s=ss[i]; }
  return s? s.src.replace(/noor-upgrade-v418\.js(\?.*)?$/,'') : './';
}
function init(){
  var R=root();
  var menu=doc.getElementById('menuBtn');
  var dock=doc.createElement('nav');
  dock.className='noor-dock'; dock.setAttribute('aria-label','تنقل سريع');
  var items=[
    '<a href="'+R+'" aria-label="الرئيسية"><span aria-hidden="true">\u2302</span><span>الرئيسية</span></a>',
    '<a href="'+R+'quran/" aria-label="المصحف"><span aria-hidden="true">\u25c9</span><span>المصحف</span></a>',
    menu? '<button type="button" data-dock="menu" aria-label="الأقسام"><span aria-hidden="true">\u2630</span><span>الأقسام</span></button>' : '<a href="'+R+'bab/" aria-label="الأقسام"><span aria-hidden="true">\u2630</span><span>الأقسام</span></a>',
    '<a href="'+R+'library/" aria-label="المكتبة"><span aria-hidden="true">\u25a4</span><span>المكتبة</span></a>'
  ];
  dock.innerHTML=items.join('');
  doc.body.appendChild(dock);
  try{
    var here=location.pathname.replace(/index\.html$/,'');
    [].forEach.call(dock.querySelectorAll('a'),function(a){
      var ap=a.pathname.replace(/index\.html$/,'');
      if(ap!=='/'&&here.indexOf(ap)===0)a.classList.add('on');
    });
  }catch(e){}

  dock.addEventListener('click',function(e){
    var b=e.target.closest('[data-dock]'); if(!b) return;
    var a=b.getAttribute('data-dock');
    if(a==='menu'&&menu) menu.click();
    if(a==='top') window.scrollTo({top:0,behavior:'smooth'});
  });
  var top=doc.createElement('button');
  top.type='button'; top.className='noor-top'; top.setAttribute('aria-label','أعلى الصفحة'); top.textContent='\u2191';
  top.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  doc.body.appendChild(top);
  addEventListener('scroll',function(){ top.classList.toggle('on',(window.scrollY||0)>700); },{passive:true});
  var imgs=doc.querySelectorAll('img:not([loading])');
  for(var i=0;i<imgs.length;i++){ if(!imgs[i].hasAttribute('fetchpriority')){ imgs[i].loading='lazy'; imgs[i].decoding='async'; } }
}
if(doc.readyState==='loading') doc.addEventListener('DOMContentLoaded',init); else init();
})();
