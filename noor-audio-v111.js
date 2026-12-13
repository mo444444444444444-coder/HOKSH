/* v111 audio library: full-surah recitations from the open Islamic Network / AlQuran Cloud audio CDN. Streaming only; no account. Surahs that were played once stay available offline via the service worker cache. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var RECITERS=[['ar.alafasy','مشاري راشد العفاسي'],['ar.husary','محمود خليل الحصري'],['ar.husarymujawwad','الحصري (مجوّد)'],['ar.abdulbasitmurattal','عبد الباسط عبد الصمد (مرتل)'],['ar.abdulsamad','عبد الصمد'],['ar.abdurrahmaansudais','عبد الرحمن السديس'],['ar.shaatree','أبو بكر الشاطري'],['ar.hanirifai','هاني الرفاعي'],['ar.hudhaify','علي الحذيفي'],['ar.ahmedajamy','أحمد بن علي العجمي'],['ar.ibrahimakhbar','إبراهيم الأخضر'],['ar.abdullahbasfar','عبد الله بصفر']];
var A=null;
function build(){
 var sec=document.getElementById('audiolib');if(!sec)return;
 var S=window.NOOR_SURAHS||[];
 var h='<div class="au-wrap"><h2 class="oc-h"><i class=ni-audio></i> المكتبة الصوتية</h2><p class="oc-sub">استمع إلى المصحف كاملًا بصوت مقرئين مشهورين، سورة كاملة أو آية بآية من صفحة القرآن. الصوت يُبثّ من خدمة AlQuran Cloud / Islamic Network المفتوحة، ويبقى ما استمعت إليه متاحًا دون اتصال بعد أول مرة. التشغيل يحتاج اتصالًا بالإنترنت في أول مرة.</p>';
 h+='<div class="au-ctl"><label>القارئ: <select id="auRec" class="field">'+RECITERS.map(function(r){return '<option value="'+r[0]+'">'+esc(r[1])+'</option>'}).join('')+'</select></label><label>السورة: <select id="auSurah" class="field">'+S.map(function(s,i){return '<option value="'+(i+1)+'">'+(i+1)+'. '+esc(s[0])+'</option>'}).join('')+'</select></label><button class="btn btn-gold" id="auPlay" type="button">▶ استمع</button></div>';
 h+='<div class="au-now" id="auNow" hidden><div class="au-meta" id="auMeta"></div><audio id="auAudio" controls preload="none" style="width:100%"></audio><div class="au-btns"><button class="btn" id="auPrev" type="button">السورة السابقة</button><button class="btn" id="auNext" type="button">السورة التالية</button></div></div>';
 h+='<p class="oc-note">للاستماع آية بآية مع النص، افتح <button class="rm-link" data-go="quran" type="button">قسم القرآن الكريم</button> واضغط زر الاستماع بجوار أي آية. مصدر الصوت: cdn.islamic.network (AlQuran Cloud). <a class="rm-link" href="reciters/" style="font-weight:700">كل القراء (٢١٣ مصحفًا كاملًا) <i class=ni-left></i></a></p></div>';
 sec.innerHTML=h;
 var audio=sec.querySelector('#auAudio'),cur=0;
 function play(n){
  var rec=sec.querySelector('#auRec').value;
  cur=Math.max(1,Math.min(114,n));
  audio.src='https://cdn.islamic.network/quran/audio-surah/128/'+rec+'/'+cur+'.mp3';
  sec.querySelector('#auMeta').innerHTML='<b>'+esc(S[cur-1]?S[cur-1][0]:cur)+'</b> — '+esc((RECITERS.find(function(r){return r[0]===rec})||[])[1]||'');
  sec.querySelector('#auNow').hidden=false;
  var p=audio.play();if(p&&p.catch)p.catch(function(){sec.querySelector('#auMeta').innerHTML+=' <span class="rm-mut">اضغط زر التشغيل في المشغل.</span>'});
 }
 sec.querySelector('#auPlay').addEventListener('click',function(){play(+sec.querySelector('#auSurah').value)});
 sec.querySelector('#auPrev').addEventListener('click',function(){play(cur-1)});
 sec.querySelector('#auNext').addEventListener('click',function(){play(cur+1)});
 audio.addEventListener('ended',function(){if(cur<114)play(cur+1)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
