/* noor-reciters-v112.js — كل القراء الذين سجّلوا المصحف كاملًا.
   Data: window.NOOR_RECITERS (from noor-reciters-data.js, built from the MP3Quran open API v3).
   Surah names: window.NOOR_SURAHS (noor-hifz-data.js). Streaming only — no audio is copied into this repo. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var pad=function(n){return (n<100?(n<10?'00':'0'):'')+n};

function build(){
  var list=document.getElementById('rlist'); if(!list) return;
  var R=window.NOOR_RECITERS||[], S=window.NOOR_SURAHS||[];
  var q=document.getElementById('q'), cnt=document.getElementById('count'), empty=document.getElementById('empty');
  var player=document.getElementById('player'), audio=document.getElementById('pAudio'), pTitle=document.getElementById('pTitle');

  var names={}; R.forEach(function(r){names[r.n]=1});
  if(cnt) cnt.textContent=R.length+' مصحفًا كاملًا · '+Object.keys(names).length+' قارئًا';

  var frag=document.createDocumentFragment();
  R.forEach(function(r,i){
    var card=document.createElement('div'); card.className='rcard';
    card.dataset.q=(r.n+' '+r.m).toLowerCase();
    card.innerHTML='<h2>'+esc(r.n)+' <span class="rew">'+esc(r.m)+'</span></h2>'+
      '<button class="rbtn" type="button" aria-expanded="false">استمع للسور (114)</button>'+
      '<div class="panel" hidden></div>';
    frag.appendChild(card);
  });
  list.appendChild(frag);

  function openSurahs(card,reciter){
    var panel=card.querySelector('.panel'), btn=card.querySelector('.rbtn');
    if(!panel.dataset.built){
      var h='<div class="sgrid" role="group" aria-label="سور القرآن">';
      for(var n=1;n<=114;n++){
        var nm=(S[n-1]&&S[n-1][0])||('سورة '+n);
        h+='<button class="sbtn" type="button" data-n="'+n+'">'+n+'. '+esc(nm)+'</button>';
      }
      h+='</div>';
      panel.innerHTML=h; panel.dataset.built='1';
      panel.addEventListener('click',function(e){
        var b=e.target.closest('.sbtn'); if(!b) return;
        var n=+b.dataset.n, nm=(S[n-1]&&S[n-1][0])||('سورة '+n);
        play(reciter,n,nm);
      });
    }
    var open=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',open?'false':'true');
    panel.hidden=open;
  }

  function play(reciter,n,nm){
    var url=reciter.s+pad(n)+'.mp3';
    pTitle.textContent=nm+' — '+reciter.n+(reciter.m?(' ('+reciter.m+')'):'');
    player.hidden=false;
    audio.src=url;
    var p=audio.play();
    if(p&&p.catch)p.catch(function(){/* المتصفح يحتاج ضغطة تشغيل */});
    player.scrollIntoView({behavior:'smooth',block:'center'});
  }

  list.addEventListener('click',function(e){
    var btn=e.target.closest('.rbtn'); if(!btn) return;
    var card=btn.closest('.rcard'); if(!card) return;
    var idx=Array.prototype.indexOf.call(list.children,card);
    openSurahs(card,R[idx]);
  });

  if(q){
    q.addEventListener('input',function(){
      var v=q.value.trim().toLowerCase(), shown=0;
      Array.prototype.forEach.call(list.children,function(card){
        var hit=!v||card.dataset.q.indexOf(v)>-1;
        card.hidden=!hit; if(hit)shown++;
      });
      if(empty) empty.hidden=shown>0;
    });
  }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
