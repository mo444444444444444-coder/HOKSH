/* v222 SEO: inject schema.org Article JSON-LD + document title + meta description
   whenever a library article is opened. Reads the open article from #lessonReader.
   Additive; changes nothing when no article is open. */
(function(){
'use strict';
var SITE='نور الإسلام',BASE='https://mo444444444444444-coder.github.io/HOKSH/';
var PUBLISHER={'@type':'Organization','name':'نور الإسلام','url':BASE,'founder':{'@type':'Person','name':'محمد شعبان'}};
var AUTHOR={'@type':'Person','name':'محمد شعبان'};
function ensureMeta(){
 var d=document.querySelector('meta[name="description"]');
 if(!d){d=document.createElement('meta');d.name='description';document.head.appendChild(d)}
 return d;
}
var DEFAULT_DESC='نور الإسلام: موسوعة عربية شاملة في القرآن والتفسير والحديث والعقيدة والفقه والسيرة والتاريخ والأخلاق، مع مكتبة فيديو وأذكار وأدوات.';
function setArticle(title){
 var L=window.NOOR_LESSONS||{};var x=L[title];if(!x)return;
 document.title=title+' | '+SITE;
 ensureMeta().content=String(x.intro||'').slice(0,155)||DEFAULT_DESC;
 var old=document.getElementById('noor-article-schema');if(old)old.remove();
 var s=document.createElement('script');s.type='application/ld+json';s.id='noor-article-schema';
 s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Article',
  headline:title,description:String(x.intro||'').slice(0,300),inLanguage:'ar',
  mainEntityOfPage:BASE+'index.html#topic='+encodeURIComponent(title),
  publisher:PUBLISHER,author:AUTHOR});
 document.head.appendChild(s);
}
/* internal linking: related articles appended to the open article (additive, in-memory only) */
function normT(s){return String(s||'').replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function related(title){
 var L=window.NOOR_LESSONS||{};var words=normT(title).split(/\s+/).filter(function(w){return w.length>2});
 if(!words.length)return [];
 var stop={'في':1,'من':1,'الي':1,'علي':1,'عن':1,'هذا':1,'هذه':1,'ذلك':1,'بين':1,'غير':1,'الله':1};
 words=words.filter(function(w){return !stop[w]});
 var scored=[];
 Object.keys(L).forEach(function(t){if(t===title)return;var nt=normT(t),sc=0;
  words.forEach(function(w){if(nt.indexOf(w)>-1)sc+=w.length>4?2:1});
  if(sc>0)scored.push([sc,t])});
 scored.sort(function(a,b){return b[0]-a[0]});
 return scored.slice(0,6).map(function(x){return x[1]});
}
function injectRelated(title){
 var host=document.getElementById('lessonReader');if(!host||host.classList.contains('hidden'))return;
 if(document.getElementById('noor-related'))return;
 var rel=related(title);if(!rel.length)return;
 var div=document.createElement('div');div.id='noor-related';div.className='notice';
 div.innerHTML='<h3>موضوعات ذات صلة داخل الموسوعة</h3><p>'+rel.map(function(t){
  return '<a href="#topic='+encodeURIComponent(t)+'" data-noor-related="1">'+t.replace(/[&<>"]/g,'')+'</a>'}).join(' · ')+'</p>';
 host.appendChild(div);
}
document.addEventListener('click',function(e){
 var a=e.target instanceof Element&&e.target.closest('[data-noor-related]');
 if(!a)return;
 setTimeout(function(){var h=location.hash||'';if(h.indexOf('#topic=')===0){try{var t=decodeURIComponent(h.slice(7));injectRelated(t)}catch(e2){}}},1200);
},true);
document.addEventListener('click',function(e){
 var b=e.target instanceof Element&&e.target.closest('[data-lesson],[data-search-lesson],[data-open-lesson],[data-noor-lesson],[data-companion-topic]');
 if(!b)return;
 var t=b.getAttribute('data-lesson')||b.getAttribute('data-search-lesson')||b.getAttribute('data-open-lesson')||b.getAttribute('data-noor-lesson')||b.getAttribute('data-companion-topic');
 if(t)setTimeout(function(){setArticle(t);injectRelated(t)},400);
},true);
window.addEventListener('hashchange',function(){
 var h=location.hash||'';
 if(h.indexOf('#topic=')===0){try{var t=decodeURIComponent(h.slice(7));setArticle(t);injectRelated(t)}catch(e){}}
});
window.addEventListener('load',function(){
 var h=location.hash||'';
 if(h.indexOf('#topic=')===0){try{setTimeout(function(){var t=decodeURIComponent(h.slice(7));setArticle(t);injectRelated(t)},1500)}catch(e){}}
 else ensureMeta().content=DEFAULT_DESC;
});
})();
