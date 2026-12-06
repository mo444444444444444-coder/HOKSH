/* v654: real SVG icons for section cards (no font glyphs -> no empty boxes in any mode) */
(function(){
  var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">';
  var ICONS={
    quran:S+'<path d="M12 6.6C10.4 5.2 8.5 4.5 5.9 4.5H3.4v13h2.5c2.6 0 4.5.7 6.1 2 1.6-1.3 3.5-2 6.1-2h2.5v-13h-2.5c-2.6 0-4.5.7-6.1 2Z"/><path d="M12 6.6v13"/></svg>',
    hadith:S+'<path d="M6.2 4h10.6a1.8 1.8 0 0 1 1.8 1.8v12.4a1.8 1.8 0 0 0 1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8Z"/><path d="M6.2 4A1.8 1.8 0 0 0 4.4 5.8v.9h1.8"/><path d="M9.6 8.6h6.2M9.6 12h6.2M9.6 15.4h4.2"/></svg>',
    prophets:S+'<path d="M18.4 14.3A7.3 7.3 0 1 1 9.5 5.4a5.85 5.85 0 0 0 8.9 8.9Z"/><path d="M17.6 3.6l.85 2 2 .85-2 .85-.85 2-.85-2-2-.85 2-.85Z"/></svg>',
    seerah:S+'<path d="M12 3.4 20 7.8v8.4L12 20.6 4 16.2V7.8Z"/><path d="M4 7.8l8 4.4 8-4.4M12 12.2v8.4"/></svg>'
  };
  function pick(el){
    var card=el.closest?el.closest('.feature'):null;
    var go=card?String(card.getAttribute('data-go')||''):'';
    if(ICONS[go])return go;
    var g=String(el.textContent||'').replace(/\s+/g,'');
    if(g==='\u06E9')return 'hadith';
    if(g==='\u2301')return 'seerah';
    if(g==='\u263E')return 'quran';
    return null;
  }
  function paint(el){
    var dark=document.body.classList.contains('dark');
    el.style.setProperty('background',dark?'#1e3329':'#e6efe9','important');
    el.style.setProperty('border','1px solid '+(dark?'#3d5747':'#d2e0d7'),'important');
    el.style.setProperty('color',dark?'#e9d39a':'#12503a','important');
    el.style.setProperty('display','grid','important');
    el.style.setProperty('place-items','center','important');
    el.style.setProperty('line-height','0','important');
    el.style.setProperty('overflow','hidden','important');
  }
  function apply(){
    var els=document.querySelectorAll('.feature-icon');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.querySelector('svg')){paint(el);continue;}
      var k=pick(el);
      if(!k)continue;
      el.innerHTML=ICONS[k];
      el.setAttribute('aria-hidden','true');
      paint(el);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
  window.addEventListener('load',apply);
  setTimeout(apply,1200);
  try{
    new MutationObserver(function(){var els=document.querySelectorAll('.feature-icon');for(var i=0;i<els.length;i++)paint(els[i]);})
      .observe(document.body,{attributes:true,attributeFilter:['class']});
  }catch(e){}
})();
