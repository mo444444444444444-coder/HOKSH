/* New-Muslim guide (additive). Hadith by meaning with book/number/link; Quran text from the Uthmani simple text (AlQuran Cloud). Practical steps are general; rulings go to a scholar. */
(function(){
var S=function(i){return 'https://sunnah.com/'+i};
var STEPS=[
{id:'shahada',t:'١. الشهادتان: بداية الإسلام',b:['الدخول في الإسلام يكون بالشهادة بأن لا إله إلا الله وأن محمدًا رسول الله، مع الإيمان بها والرضا بها.','لا يشترط حضور شخص معيّن ولا مكان معيّن. من أراد أن يُعلن إسلامه رسميًا في بلده فليسأل أقرب مسجد أو مركز إسلامي عن الإجراءات.'],
 q:['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ'],qs:'سورة الإخلاص ١-٤',
 h:{ref:'صحيح البخاري 8',id:'bukhari:8',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: بُني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمدًا رسول الله، وإقام الصلاة، وإيتاء الزكاة، والحج، وصوم رمضان.'}},
{id:'pillars',t:'٢. أركان الإسلام الخمسة بإيجاز',b:['الشهادتان.','الصلاة: خمس مرات في اليوم والليلة. (انظر أوقات الصلاة في صفحة الأدوات.)','الزكاة: حق مالي لمن ملك النصاب وحال عليه الحول. (حاسبة الزكاة في صفحة الأدوات.)','صوم رمضان.','الحج لمن استطاع إليه سبيلًا.','ولا يُكلَّف المسلم الجديد بكل شيء في يوم واحد: ابدأ بما تستطيع وتعلّم تدريجيًا.']},
{id:'wudu',t:'٣. الوضوء خطوة بخطوة',b:['اغسل كفيك ثلاثًا.','تمضمض واستنشق الماء ثم انثره.','اغسل وجهك ثلاثًا.','اغسل يديك مع المرفقين ثلاثًا.','امسح رأسك.','اغسل قدميك مع الكعبين ثلاثًا.'],
 h:{ref:'صحيح البخاري 159',id:'bukhari:159',g:'صحيح (صحيح البخاري)',t:'وصف عثمان بن عفان رضي الله عنه وضوء النبي ﷺ على هذا الترتيب، ثم قال النبي ﷺ: من توضأ نحو وضوئي هذا وصلى ركعتين لا يحدّث فيهما نفسه غُفر له ما تقدم من ذنبه.'}},
{id:'prayer',t:'٤. الصلاة: كيف تبدأ',b:['ابدأ بأن تتعلم سورة الفاتحة ونطق التكبير والتشهد، واستعن بصوت مقرئ (زر الاستماع في صفحة القرآن).','ابدأ بالصلوات الخمس بقدر ما تحفظ، وسهّل على نفسك: تعلّم مع الوقت ولا تتوقف عن الصلاة لأنك لم تحفظ كل شيء.','أنسب طريقة للتعلّم: شاهد من يصلي في مسجد قريب أو اطلب من مسلم يعلّمك عمليًا.'],
 q:['الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'],qs:'سورة الفاتحة',
 h:{ref:'صحيح البخاري 631',id:'bukhari:631',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: صلّوا كما رأيتموني أصلّي.'}},
{id:'learn',t:'٥. كيف تتعلم بعد ذلك',b:['حافظ على الصلاة أولًا، ثم تعلّم أحكام الطهارة والصيام.','اقرأ سيرة النبي ﷺ من قسم السيرة، وقصص الأنبياء من قسم الأنبياء.','اسأل أهل العلم عن أي مسألة تخصك: استخدم زر "اسأل الشيخ" أو دار الإفتاء في بلدك. هذه الصفحة معلومات عامة وليست فتوى.']}
];
if(typeof module!=='undefined'){module.exports=STEPS;return}
var KEY='noor.nm.week1';
var TASKS=['نطقت الشهادتين وفهمت معناهما','تعلّمت الوضوء وطبّقته','عرفت أوقات الصلاة في بلدي (صفحة الأدوات)','صليت أول صلاة (ولو بالقدر الذي أحفظه)','سمعت سورة الفاتحة وبدأت أحفظها','تعرّفت على مسجد أو مركز إسلامي قريب (صفحة الأدوات)','سألت عن أول سؤال يشغلني'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function build(){var sec=document.getElementById('newmuslim');if(!sec)return;
 var done={};try{done=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
 var h='<div class="nm-wrap"><h2 class="oc-h">دليل المسلم الجديد</h2><p class="oc-sub">خطوات أولى مبسطة وبترتيب عملي. لا تحتاج أن تتعلم كل شيء اليوم. المعلومات عامة وليست فتوى، والأحاديث مذكورة بمعناها مع المصدر والدرجة.</p>';
 h+='<div class="nm-prog"><b>أسبوعك الأول</b> <span id="nmCount"></span><ul class="nm-tasks">'+TASKS.map(function(t,i){return '<li><label><input type="checkbox" data-nm="'+i+'"'+(done[i]?' checked':'')+'> <span>'+esc(t)+'</span></label></li>'}).join('')+'</ul></div>';
 STEPS.forEach(function(s){h+='<article class="oc-card nm-step" id="nm-'+s.id+'"><h3>'+esc(s.t)+'</h3><ul class="nm-list">'+s.b.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>';
  if(s.q)h+='<div class="oc-ev"><div class="oc-evt">﴿ '+s.q.map(esc).join(' ﴾<br>﴿ ')+' ﴾</div><div class="oc-src">المصدر: القرآن الكريم، '+esc(s.qs)+' (AlQuran Cloud)</div></div>';
  if(s.h)h+='<div class="oc-ev"><div class="oc-evt">'+esc(s.h.t)+'</div><div class="oc-src">المصدر: <a href="'+S(s.h.id)+'" target="_blank" rel="noopener">'+esc(s.h.ref)+'</a> <span class="oc-grade">'+esc(s.h.g)+'</span></div></div>';
  h+='</article>'});
 h+='<p class="rm-mut">For English readers: <a href="./en/new-muslim.html" target="_blank" rel="noopener">English new-Muslim guide</a> (machine-assisted, under review) · En français : <a href="./fr/new-muslim.html" target="_blank" rel="noopener">guide du nouveau musulman</a>.</p><div class="nm-go"><button class="btn btn-gold" data-go="tools">أوقات الصلاة والمساجد القريبة</button> <button class="btn" data-go="occasions">المناسبات الإسلامية</button> <button class="btn" data-go="community">اسأل الشيخ</button></div></div>';
 sec.innerHTML=h;
 function upd(){var n=sec.querySelectorAll('[data-nm]:checked').length;sec.querySelector('#nmCount').textContent=n+' من '+TASKS.length}upd();
 sec.addEventListener('change',function(e){var c=e.target.closest('[data-nm]');if(!c)return;done[c.dataset.nm]=c.checked?1:0;try{localStorage.setItem(KEY,JSON.stringify(done))}catch(x){}upd()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
