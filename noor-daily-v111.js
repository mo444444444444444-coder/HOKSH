/* Daily personal path (additive): today's hijri date, occasion today, rotating ayah/hadith/lesson, and a personal wird checklist with a streak. Local state only. Hadith by meaning with source+grade. */
(function(){
var AR='ar-EG';
var hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});
function hij(dt){var o={};hf.formatToParts(dt).forEach(function(p){o[p.type]=+p.value});return{y:o.year,m:o.month,d:o.day}}
var HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
function dayKey(dt){return 'noor.daily.'+dt.getFullYear()+'-'+(dt.getMonth()+1)+'-'+dt.getDate()}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var S=function(i){return 'https://sunnah.com/'+i};
var AYAT=[
{ref:'الرعد ٢٨',t:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ'},
{ref:'الطلاق ٢',t:'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا'},
{ref:'الشرح ٦',t:'إِنَّ مَعَ ٱلْعُسْرِ يُسْرًۭا'},
{ref:'البقرة ١٥٢',t:'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ'},
{ref:'الزمر ٥٣',t:'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ'},
{ref:'البقرة ٢٠١',t:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ'},
{ref:'طه ١١٤',t:'وَقُل رَّبِّ زِدْنِي عِلْمًا'},
{ref:'الأحزاب ٥٦',t:'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا'},
{ref:'هود ٨٨',t:'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ'},
{ref:'البقرة ٢٨٦',t:'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا'},
{ref:'هود ١١٥',t:'وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ'},
{ref:'الذاريات ٥٥',t:'وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ'}
];
var HADITH=[
{ref:'صحيح البخاري ٨',id:'bukhari:8',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: بُني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمدًا رسول الله، وإقام الصلاة، وإيتاء الزكاة، والحج، وصوم رمضان.'},
{ref:'صحيح مسلم ٨٥٤',id:'muslim:854',g:'صحيح (صحيح مسلم)',t:'قال النبي ﷺ: خير يوم طلعت عليه الشمس يوم الجمعة، فيه خُلق آدم وفيه أُدخل الجنة وفيه أُخرج منها.'},
{ref:'صحيح البخاري ١٥٩',id:'bukhari:159',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: من توضأ نحو وضوئي هذا وصلى ركعتين لا يحدّث فيهما نفسه غُفر له ما تقدم من ذنبه.'},
{ref:'صحيح البخاري ٦٣١',id:'bukhari:631',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: صلّوا كما رأيتموني أصلّي.'},
{ref:'صحيح البخاري ١٩٥٧',id:'bukhari:1957',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: لا يزال الناس بخير ما عجّلوا الفطر.'},
{ref:'جامع الترمذي ٧٦١',id:'tirmidhi:761',g:'حسن (حكم دار السلام)',t:'قال النبي ﷺ لأبي ذر: إذا صمت من الشهر ثلاثة أيام فصم ثلاث عشرة وأربع عشرة وخمس عشرة.'},
{ref:'صحيح مسلم ١١٦٤',id:'muslim:1164',g:'صحيح (صحيح مسلم)',t:'قال النبي ﷺ: من صام رمضان ثم أتبعه ستًّا من شوال كان كصيام الدهر.'},
{ref:'صحيح البخاري ٩٦٩',id:'bukhari:969',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: ما العمل في أيام أفضل منها في هذه العشر (عشر ذي الحجة).'},
{ref:'صحيح البخاري ٢٠١٤',id:'bukhari:2014',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه.'},
{ref:'سنن أبي داود ٢٣٥٧',id:'abudawud:2357',g:'حسن (الألباني)',t:'كان رسول الله ﷺ إذا أفطر قال: ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله.'}
];
var WIRD=['صلاة الفجر','صلاة الظهر','صلاة العصر','صلاة المغرب','صلاة العشاء','أذكار الصباح','أذكار المساء','ورد القرآن اليومي'];
function streak(){
 var n=0,dt=today();
 if(!(load(dayKey(dt),{}).__full))dt=new Date(dt.getTime()-864e5);
 for(;;){var d=load(dayKey(dt),{});if(d.__full){n++;dt=new Date(dt.getTime()-864e5)}else break}
 return n;
}
function build(){
 var sec=document.getElementById('daily');if(!sec)return;
 var t=today(),hh=hij(t);
 var doy=Math.floor((t-new Date(t.getFullYear(),0,0))/864e5);
 var ay=AYAT[doy%AYAT.length],hd=HADITH[doy%HADITH.length];
 var lessons=window.NOOR_LESSONS?Object.keys(window.NOOR_LESSONS):[];
 var ls=lessons.length?lessons[doy%lessons.length]:null;
 var occ=window.NOOR_OCCASIONS?window.NOOR_OCCASIONS.filter(function(o){var w=o.when;if(w.weekly)return w.weekly.indexOf(t.getDay())>-1;if(w.monthly)return w.monthly.indexOf(hh.d)>-1;return hh.m===w.m&&[].concat(w.d).indexOf(hh.d)>-1}):[];
 var k=dayKey(t),done=load(k,{});
 var h='<div class="dy-wrap"><h1 class="oc-h"><i class=ni-cal></i> مسارك اليوم</h1><p class="oc-sub">'+t.toLocaleDateString(AR,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' الموافق '+hh.d+' '+HM[hh.m-1]+' '+hh.y+' هـ تقريبًا.</p>';
 if(occ.length)h+='<div class="dy-occ">مناسبة اليوم: '+occ.map(function(o){return '<button class="rm-link" data-go="occasions" type="button">'+esc(o.title)+'</button>'}).join('، ')+'</div>';
 h+='<div class="dy-grid"><article class="oc-card"><h3>﴿ آية اليوم ﴾</h3><p class="dy-ayah">'+esc(ay.t)+'</p><p class="rm-mut">'+esc(ay.ref)+' — المصدر: القرآن الكريم (AlQuran Cloud)</p></article>';
 h+='<article class="oc-card"><h3>حديث اليوم</h3><p class="dy-hd">'+esc(hd.t)+'</p><p class="rm-mut">بالمعنى. المصدر: <a href="'+S(hd.id)+'" target="_blank" rel="noopener">'+esc(hd.ref)+'</a> <span class="oc-grade">'+esc(hd.g)+'</span></p></article>';
 if(ls){var lo=window.NOOR_LESSONS[ls]||{};h+='<article class="oc-card"><h3>درس اليوم</h3><p class="dy-hd"><b>'+esc(ls)+'</b></p><p class="dy-hd2">'+esc(String(lo.intro||'').slice(0,160))+'…</p><button class="btn" data-go="library" type="button">اقرأ الدرس كاملًا في المكتبة</button></article>'}
 h+='</div>';
 /* wird */
 h+='<article class="oc-card dy-wird"><h3>وردك اليوم</h3><p class="rm-mut">علّم ما أنجزته. تُحفظ متابعتك على جهازك فقط، وتُحسب الأيام المتتالية التي أتممت فيها وردك كاملًا.</p><div class="dy-tasks">'+WIRD.map(function(w,i){return '<label class="rm-j'+(done[i]?' on':'')+'"><input type="checkbox" data-dy="'+i+'"'+(done[i]?' checked':'')+'><span>'+esc(w)+'</span></label>'}).join('')+'</div><p id="dyStat" class="rm-mut"></p></article>';
 h+='<div class="nm-go"><button class="btn btn-gold" data-go="tools" type="button">مواقيت الصلاة</button> <button class="btn" data-go="adhkar" type="button">الأذكار</button> <button class="btn" data-go="quran" type="button">القرآن الكريم</button> <button class="btn" data-go="ramadan" type="button">رفيق رمضان</button></div>';
 h+='<p class="oc-note">الآيات من القرآن الكريم، والأحاديث بمعناها مع المصدر والدرجة كما في المصدر المذكور. المتابعة والأيام المتتالية محفوظة على جهازك فقط ولا تُرسل لأي خادم.</p></div>';
 sec.innerHTML=h;
 function full(){var f=WIRD.every(function(_,i){return done[i]});done.__full=f?1:0;save(k,done);return f}
 function upd(){var n=WIRD.filter(function(_,i){return done[i]}).length;var f=full(),st=streak();sec.querySelector('#dyStat').textContent='أنجزت '+n+' من '+WIRD.length+' اليوم.'+(f?' أتممت وردك كاملًا اليوم، تقبّل الله.':'')+' الأيام المتتالية بورد كامل: '+st+'.'}
 upd();
 sec.addEventListener('change',function(e){var c=e.target.closest('[data-dy]');if(!c)return;done[c.dataset.dy]=c.checked?1:0;if(!c.checked)delete done[c.dataset.dy];save(k,done);c.closest('.rm-j').classList.toggle('on',c.checked);upd()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
