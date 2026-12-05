/* نور الإسلام — تطوير الرئيسية والتنقل (v418) */
(function(){
'use strict';
var doc=document;
function root(){var ss=[].slice.call(doc.scripts),s=null;for(var i=0;i<ss.length;i++){if(/noor-home-v418\.js/.test(ss[i].src))s=ss[i]}return s?s.src.replace(/noor-home-v418\.js(\?.*)?$/,''):'./';}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function nav(){
  var bar=doc.querySelector('header.topbar'); if(!bar) return;
  addEventListener('scroll',function(){bar.classList.toggle('nr-compact',(window.scrollY||0)>90)},{passive:true});
  var navEl=bar.querySelector('.desktop-nav'); if(!navEl) return;
  var kids=[].slice.call(navEl.children);
  if(kids.length<=7) return;
  var wrap=doc.createElement('div'); wrap.className='nr-more';
  var btn=doc.createElement('button'); btn.type='button'; btn.setAttribute('aria-haspopup','true'); btn.setAttribute('aria-expanded','false');
  btn.innerHTML='المزيد <span aria-hidden="true">\u25be</span>';
  var menu=doc.createElement('div'); menu.className='nr-menu'; menu.setAttribute('role','menu');
  for(var i=7;i<kids.length;i++){ menu.appendChild(kids[i]); }
  wrap.appendChild(btn); wrap.appendChild(menu);
  navEl.appendChild(wrap);
  btn.addEventListener('click',function(e){e.stopPropagation();var o=wrap.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false')});
  menu.addEventListener('click',function(){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false')});
  doc.addEventListener('click',function(e){ if(!wrap.contains(e.target)){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false')} });
}
function latest(){
  var home=doc.getElementById('home'); if(!home) return;
  var host=doc.createElement('div'); host.className='noor-latest-v418'; host.id='noorLatest';
  host.innerHTML='<div class="nl-head"><h2>أحدث ما أُضيف</h2><a href="'+root()+'feed.xml">تغذية المواضيع</a></div><div class="nl-grid" id="nlGrid"></div><a class="nl-more" href="'+root()+'bab/">تصفّح كل الأبواب \u2190</a>';
  var target=doc.getElementById('noorInspiration')||home;
  if(target && target.parentNode){ target.parentNode.insertBefore(host,target.nextSibling); } else { home.appendChild(host); }
  fetch(root()+'latest-topics-v418.json',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(d){
    var g=doc.getElementById('nlGrid'); if(!g) return;
    g.innerHTML=d.slice(0,8).map(function(x){
      return '<a class="nl-card" href="'+root()+x.u+'"><b>'+esc(x.t)+'</b><span>'+esc(x.d||'موضوع')+'</span>'+(x.i?'<p>'+esc(x.i)+'</p>':'')+'</a>';
    }).join('');
  }).catch(function(){});
}
function init(){ nav(); latest(); }
if(doc.readyState==='loading') doc.addEventListener('DOMContentLoaded',init); else init();
})();
