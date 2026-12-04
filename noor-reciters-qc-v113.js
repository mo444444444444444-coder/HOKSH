/* noor-reciters-qc-v113.js — second source: Quran.com recitations, played ayah by ayah.
   Data: window.NOOR_QC_RECITERS. Audio: verses.quran.com (streamed; nothing copied into this repo).
   API: https://api.quran.com/api/v4/recitations/{id}/by_chapter/{surah} */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function arNum(n){return String(n).split('').map(function(d){return AR[+d]}).join('')}
var QC=window.NOOR_QC_RECITERS||[], S=window.NOOR_SURAHS||[];
var audio=null, list=[], idx=0, curRec=null, curSurah=1, statusEl=null, playing=false;

function stop(){ if(audio){audio.pause();audio.removeAttribute('src')} playing=false; if(statusEl) statusEl.textContent=''; }

function playNext(){
  if(idx>=list.length){ if(statusEl) statusEl.textContent='انتهت السورة — '+((S[curSurah-1]&&S[curSurah-1][0])||curSurah); return; }
  var f=list[idx];
  audio.src='https://verses.quran.com/'+f.url;
  if(statusEl) statusEl.textContent='▶ '+((S[curSurah-1]&&S[curSurah-1][0])||('سورة '+curSurah))+' · آية '+arNum(Number(String(f.verse_key).split(':')[1]))+' — '+curRec.n;
  var p=audio.play(); if(p&&p.catch)p.catch(function(){});
  playing=true;
}

function loadSurah(rec,surah){
  stop(); curRec=rec; curSurah=surah; idx=0; list=[];
  if(statusEl) statusEl.textContent='جارٍ التحميل…';
  fetch('https://api.quran.com/api/v4/recitations/'+rec.id+'/by_chapter/'+surah+'?per_page=300')
    .then(function(r){return r.json()})
    .then(function(d){
      list=(d&&d.audio_files)||[];
      if(!list.length){ if(statusEl) statusEl.textContent='لا يوجد صوت لهذه السورة في هذا المصدر.'; return }
      playNext();
    })
    .catch(function(){ if(statusEl) statusEl.textContent='تعذر تحميل الصوت (تحقق من الاتصال).' });
}

function build(){
  var host=document.getElementById('qcSection'); if(!host||!QC.length) return;
  var h='<h2 style="font-size:20px;margin:26px 0 6px">مصدر ثانٍ: Quran.com — تشغيل آية بآية</h2>'+
        '<p class="sub" style="margin:0 0 12px">12 تلاوة من واجهة Quran.com، تُبثّ آية بآية من خوادمهم وتتتابع تلقائيًا حتى آخر السورة. الاستماع مجاني، والملفات مستضافة عند المصدر ولا ننسخها.</p>'+
        '<div class="rlist" id="qcList"></div>';
  host.innerHTML=h;
  var wrap=host.querySelector('#qcList');
  QC.forEach(function(rec){
    var card=document.createElement('div'); card.className='rcard';
    card.innerHTML='<h2>'+esc(rec.n)+(rec.st?' <span class="rew">'+esc(rec.st)+'</span>':'')+'</h2>'+
      '<button class="rbtn" type="button" aria-expanded="false">استمع للسور (114)</button>'+
      '<div class="panel" hidden></div>';
    wrap.appendChild(card);
    var panel=card.querySelector('.panel'), btn=card.querySelector('.rbtn');
    btn.addEventListener('click',function(){
      if(!panel.dataset.built){
        var g='<div class="sgrid" role="group" aria-label="سور القرآن">';
        for(var n=1;n<=114;n++){
          var nm=(S[n-1]&&S[n-1][0])||('سورة '+n);
          g+='<button class="sbtn" type="button" data-n="'+n+'">'+n+'. '+esc(nm)+'</button>';
        }
        g+='</div>';
        panel.innerHTML=g; panel.dataset.built='1';
        panel.addEventListener('click',function(e){
          var b=e.target.closest('.sbtn'); if(!b) return;
          loadSurah(rec,+b.dataset.n);
        });
      }
      var open=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded',open?'false':'true');
      panel.hidden=open;
    });
  });

  var player=document.createElement('div'); player.className='player';
  player.innerHTML='<b id="qcStatus">اختر قارئًا ثم سورة.</b><audio id="qcAudio" controls preload="none"></audio>'+
    '<div style="margin-top:8px;display:flex;gap:8px"><button class="rbtn" type="button" id="qcStop">إيقاف</button></div>';
  host.appendChild(player);
  audio=player.querySelector('#qcAudio'); statusEl=player.querySelector('#qcStatus');
  audio.addEventListener('ended',function(){ idx++; playNext() });
  player.querySelector('#qcStop').addEventListener('click',stop);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
