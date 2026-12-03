/* v222 SEO: inject schema.org Article JSON-LD + document title + meta description
   whenever a library article is opened. Reads the open article from #lessonReader.
   Additive; changes nothing when no article is open. */
(function(){
'use strict';
var SITE='نور الإسلام',BASE='https://mo444444444444444-coder.github.io/HOKSH/';
var PUBLISHER={'@type':'Organization','name':'نور الإسلام','url':BASE,'founder':{'@type':'Person','name':'محمد شعبان محارب'}};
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
  publisher:PUBLISHER,author:PUBLISHER});
 document.head.appendChild(s);
}
document.addEventListener('click',function(e){
 var b=e.target instanceof Element&&e.target.closest('[data-lesson],[data-search-lesson],[data-open-lesson],[data-noor-lesson],[data-companion-topic]');
 if(!b)return;
 var t=b.getAttribute('data-lesson')||b.getAttribute('data-search-lesson')||b.getAttribute('data-open-lesson')||b.getAttribute('data-noor-lesson')||b.getAttribute('data-companion-topic');
 if(t)setTimeout(function(){setArticle(t)},400);
},true);
window.addEventListener('hashchange',function(){
 var h=location.hash||'';
 if(h.indexOf('#topic=')===0){try{setArticle(decodeURIComponent(h.slice(7)))}catch(e){}}
});
window.addEventListener('load',function(){
 var h=location.hash||'';
 if(h.indexOf('#topic=')===0){try{setTimeout(function(){setArticle(decodeURIComponent(h.slice(7)))},1500)}catch(e){}}
 else ensureMeta().content=DEFAULT_DESC;
});
})();
