(function(){
  var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420"><rect width="300" height="420" rx="18" fill="#0f3a2b"/><text x="150" y="228" font-size="72" fill="#c8a24a" text-anchor="middle">&#9790;</text></svg>';
  var PH='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  document.addEventListener('error',function(e){
    var t=e.target;
    if(!t||t.tagName!=='IMG'||t.dataset.noorPh)return;
    t.dataset.noorPh='1';
    t.classList.add('noor-img-fail');
    t.removeAttribute('srcset');
    t.src=PH;
  },true);
})();
