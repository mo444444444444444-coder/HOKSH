/* v151: monthly prayer timetable + qibla calibration note, built on window.NOOR_PRAYER (local calc). Additive. */
(function(){
'use strict';
var N={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
function hm(v){if(v==null||isNaN(v))return'—';var m=Math.floor(v*60);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
var mon=null;
function ar(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function build(){
 var box=document.getElementById('np6Month');if(!box)return;
 var L=window.NOOR_LAST,V=window.NOOR_VIEW,P=window.NOOR_PRAYER;
 if(!L||!V||!P){box.innerHTML='<div class="np6-empty">حدّد موقعك أو اختر مدينة أولًا لعرض جدول الشهر</div>';return}
 if(!mon)mon={y:V.view.y,m:V.view.m};
 var days=new Date(mon.y,mon.m,0).getDate(),rows='';
 for(var d=1;d<=days;d++){
  var tz=P.offsetAt(V.zone,mon.y,mon.m,d);
  var t=P.compute(new Date(mon.y,mon.m-1,d),L.lat,L.lng,tz,L.key,L.h);
  var cur=(V.view.y===mon.y&&V.view.m===mon.m&&V.view.d===d);
  rows+='<tr'+(cur?' class="cur"':'')+'><th>'+ar(d)+'</th>'+Object.keys(N).map(function(k){return '<td dir="ltr">'+hm(t[k])+'</td>'}).join('')+'</tr>';
 }
 var title=new Intl.DateTimeFormat('ar-EG',{timeZone:'UTC',month:'long',year:'numeric'}).format(new Date(Date.UTC(mon.y,mon.m-1,15)));
 box.innerHTML='<div class="pm-bar"><button type="button" id="pmPrev">الشهر السابق</button><b>'+title+'</b><button type="button" id="pmNext">الشهر التالي</button></div>'+
 '<div class="pm-scroll"><table class="pm-table"><thead><tr><th>اليوم</th>'+Object.keys(N).map(function(k){return '<th>'+N[k]+'</th>'}).join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+
 '<small class="pm-note">حساب فلكي محلي حسب الطريقة المختارة في الأعلى؛ قد تختلف الأوقات دقيقة أو دقيقتين عن تقويم مسجدك المحلي، فاعتمد تقويم بلدك الرسمي عند الاختلاف.</small>';
 document.getElementById('pmPrev').onclick=function(){mon.m--;if(mon.m<1){mon.m=12;mon.y--}build()};
 document.getElementById('pmNext').onclick=function(){mon.m++;if(mon.m>12){mon.m=1;mon.y++}build()};
}
function mount(){
 var q=document.getElementById('np6Qibla');if(!q)return;
 var card=q.closest('.np6-card');
 if(card&&!card.querySelector('.pm-cal')){var s=document.createElement('small');s.className='pm-cal';s.textContent='للحصول على اتجاه بوصلة دقيق: أبعد الجوال عن المعادن والمغناطيس، وحرّكه على شكل رقم ٨ لمعايرة المستشعر، وضعه أفقيًا. الرقم بالدرجات هو اتجاه القبلة من الشمال، وهو محسوب فلكيًا ولا يتأثر بالمعايرة.';card.appendChild(s)}
 if(document.getElementById('pmCard'))return;
 var pr=document.getElementById('np6Prayer');if(!pr)return;
 var c=document.createElement('section');c.className='np6-card';c.id='pmCard';
 c.innerHTML='<h2>جدول الشهر</h2><button type="button" class="np6-btn np6-ghost" id="pmOpen">عرض جدول مواقيت الشهر</button><div id="np6Month"></div>';
 pr.insertAdjacentElement('afterend',c);
 document.getElementById('pmOpen').onclick=function(){mon=null;build()};
}
function go(){mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
