/* v118/v119 verified lesson videos: keyword-matched oEmbed-verified videos (whole-video, lazy facade)
   injected into the lesson reader + a "has verified video" chip on library cards. Additive only. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* Each rule: [regex on lesson title, video]. All IDs oEmbed-verified HTTP 200 on 2026-11-30. */
var RULES=[
 [/الطهارة|الوضوء/,{id:"K3WcrVH82yI",t:"كيفية الوضوء الصحيح خطوة بخطوة",c:"الشيخ محمد حسين يعقوب"}],
 [/الخشوع/,{id:"AEBCgOqcfnY",t:"الخشوع في الصلاة",c:"إذاعة القرآن الكريم"}],
 [/الصلاة|صلاة/,{id:"hlZ9i3MZ7-c",t:"تعلم صفة صلاة النبي ﷺ في ٢٦ دقيقة",c:"د. عثمان الخميس"}],
 [/الزكاة|زكاة/,{id:"Tv21dZ6gU0Q",t:"من شروط وجوب الزكاة (ملك النصاب)",c:"د. عثمان الخميس"}],
 [/الصيام|الصوم/,{id:"f_lJoaEysGw",t:"شروط وجوب الصيام",c:"د. عثمان الخميس"}],
 [/الحج|العمرة/,{id:"V9MhJ-YkfGE",t:"شرح الحج خطوة بخطوة — الدليل الكامل للحج",c:"قناة شرح خالد"}],
 [/الربا|المعاملات المالية/,{id:"LexQ9ZkKfPk",t:"الفرق بين ربا القروض وربا الديون وربا الفضل وربا النسيئة",c:"د. أحمد رجب"}],
 [/الإيمان بال|أركان الإيمان/,{id:"wwLgWZGgfzk",t:"أركان الإيمان",c:"د. عثمان الخميس"}],
 [/الموت|البرزخ/,{id:"R9R4J9WPY8U",t:"حقيقة حياة البرزخ — الوعد الحق",c:"د. عمر عبد الكافي"}],
 [/علامات الساعة/,{id:"OmupYp8aPko",t:"حسم الجدل في ترتيب علامات الساعة الكبرى",c:"د. راغب السرجاني"}],
 [/التجويد/,{id:"tIj45cBRx3E",t:"شرح كامل أحكام النون الساكنة والتنوين مع التدريبات",c:"فارس عنتر"}],
 [/بر الوالدين|حقوق الوالدين/,{id:"GwyFT_HFNvI",t:"خطبة مؤثرة عن برّ الوالدين",c:"الشيخ د. ياسر الدوسري"}],
 [/الغيبة|النميمة|حفظ اللسان/,{id:"gL4VoZIhPuo",t:"الاستهانة بالغيبة والنميمة",c:"د. كهلان بن نبهان الخروصي"}],
 [/التوبة/,{id:"1Cq959pLLfA",t:"التوبة النصوح — إذا تاب العبد",c:"د. محمد راتب النابلسي"}],
 [/الدعاء/,{id:"8DFI4fIDFUg",t:"ما هي شروط استجابة الدعاء؟",c:"الشيخ ابن عثيمين"}],
 [/طلب العلم/,{id:"p1ubIdnfQUM",t:"طلب العلم فريضة على كل مسلم ومسلمة",c:"أ.د. عبد السلام الشويعر"}],
 [/نزول الوحي/,{id:"d5vq2Ly9LBw",t:"قصة نزول الوحي على سيدنا محمد ﷺ",c:"نبيل العوضي"}],
 [/الهجرة/,{id:"4bg6CWAs6Yw",t:"الهجرة إلى المدينة",c:"د. راغب السرجاني — قصة الإسلام"}],
 [/حجة الوداع|وفاته/,{id:"fp4hdd-pyps",t:"حجة الوداع وآخر وصايا رسول الله ﷺ",c:"نبيل العوضي"}],
 [/أصحاب الكهف/,{id:"v4gIsxgobJc",t:"قصة أصحاب الكهف وماذا حدث لهم داخل الكهف",c:"نبيل العوضي"}],
 [/الخلفاء الراشدون/,{id:"6ihQH72CTUg",t:"أبو بكر الصديق أول الخلفاء الراشدين — السيرة الكاملة",c:"حياة وثائقية"}],
 [/الشمائل/,{id:"mEmv4YRbrgM",t:"صفات رسول الله ﷺ (الشمائل المحمدية)",c:"محمد بن شمس الدين"}],
 [/أركان الإسلام/,{id:"bbEga8YGHQE",t:"أركان الإسلام خمسة، ما هي؟",c:"العلامة صالح الفوزان"}],
 [/حديث جبريل/,{id:"vLF05m-WxV0",t:"الأربعون النووية — الحديث الثاني (حديث جبريل)",c:"د. عبد الرحمن العشماوي"}],
 [/الإخلاص|النية/,{id:"O3AsqLMYBDA",t:"شرح حديث إنما الأعمال بالنيات",c:"أحمد السيد"}],
 [/الإنفاق|الصدقة/,{id:"024ZHpwVQwo",t:"فضل الصدقة وأثرها على العبد",c:"الشيخ صالح المغامسي"}],
 [/مقاصد الشريعة/,{id:"sW_7qkHhAR4",t:"بناء الأحكام على المقاصد",c:"د. فهد بن صالح العجلان"}],
 [/أسباب النزول/,{id:"1bAi3OhQQpc",t:"البرهان في علوم القرآن — معرفة أسباب النزول",c:"أزهر تي في — د. يسري جبر"}],
 [/مصطلح الحديث/,{id:"n2w64HMQfbA",t:"دورة في مصطلح الحديث للمبتدئين",c:"الشيخ أبو الأشبال الزهيري"}],
 [/تربية الأبناء/,{id:"MH_jWdRQ2Eg",t:"التربية الإسلامية أساليب وطرق — مقدمات ومبادئ",c:"أكاديمية روَّاد — د. حسن عثمان"}],
 [/الاستخارة/,{id:"GVxxgv4ZVgA",t:"أهمية صلاة الاستخارة في حياة المسلم",c:"د. عثمان الخميس"}],
 [/البعث|النشور|يوم القيامة/,{id:"lNC7fRsGDXQ",t:"أحداث يوم القيامة — النفخ في الصور والصراط والشفاعة",c:"د. محمد العريفي"}],
 [/التلاوة|التدبر/,{id:"J2G8qX61TWs",t:"مع التلاوة — أهمية علم التجويد في قراءة القرآن الكريم",c:"قناة الناس — د. ماهر الفرماوي"}],
 [/جبريل|ميكائيل|الكرام الكاتبون|الملائكة/,{id:"bxpF_jS5pc8",t:"بعض أصناف الملائكة ومهامهم — الملائكة الحفظة",c:"العلامة صالح الفوزان"}],
 [/الصدق|الأمانة/,{id:"sdO4LVIJ0gg",t:"ركيزة الصدق وعظيم أثرها في الدارين",c:"الحبيب عمر بن حفيظ"}],
 [/صلة الرحم/,{id:"DZVX8gZcu58",t:"صلة الرحم",c:"د. عبد الله بن محمد المرحبي"}],
 [/الجار/,{id:"JRBfGM9WzYk",t:"شرح رياض الصالحين — باب حق الجار والوصية به",c:"أ.د. خالد المصلح"}],
 [/المسجد/,{id:"lT514KwzH6Q",t:"ما هي آداب الصلاة في المسجد؟",c:"د. يسري جبر"}],
 [/الوقف/,{id:"pk_YpzL69ZM",t:"ما هو الوقف في الإسلام؟",c:"د. طارق السويدان"}],
 [/الرحمة|الرفق/,{id:"VMDD1oDcbpE",t:"خُلق الرحمة",c:"د. عبد الله بن محمد المرحبي"}],
 [/الشكر/,{id:"FXqm_P8-DW4",t:"تعلم كيف تشكر الله على نعمه",c:"د. عمر عبد الكافي"}],
 [/حفظ القرآن|المراجعة/,{id:"LfmjrhcJSE4",t:"طريقة حفظ القرآن الكريم ومراجعته",c:"الشيخ عبد الله الغديان"}],
 [/البخاري/,{id:"0CuzNt2lb0w",t:"لماذا صنف الإمام البخاري كتاب صحيح البخاري؟",c:"الشيخ أبو إسحاق الحويني"}],
 [/الغزوات|السرايا/,{id:"dA0PWP29czg",t:"دروس وعبر غزوة أحد",c:"الشيخ خالد الراشد"}],
 [/صلح الحديبية/,{id:"mbsTyEaQmJY",t:"سلسلة السيرة النبوية — الدرس التاسع عشر: صلح الحديبية",c:"أحمد عامر"}],
 [/أبي بكر/,{id:"6ihQH72CTUg",t:"أبو بكر الصديق أول الخلفاء الراشدين — السيرة الكاملة",c:"حياة وثائقية"}],
 [/أصول الفقه/,{id:"nrk6AAmqpTw",t:"شرح الورقات في أصول الفقه — معنى أصول الفقه",c:"د. عثمان الخميس"}],
 [/التيمم/,{id:"OIcdjk0VCVg",t:"صفة التيمم",c:"د. عثمان الخميس"}],
 [/الزواج|الخطبة/,{id:"wUHp9nyB5cI",t:"النظرة الشرعية في مرحلة الخطبة",c:"د. عثمان الخميس"}],
 [/إعجاز القرآن/,{id:"DG7qD_McNjs",t:"الإعجاز في القرآن الكريم",c:"د. محمد راتب النابلسي"}],
 [/صحيح مسلم/,{id:"afcT_pP4OFk",t:"شرح صحيح الإمام مسلم — كتاب الإيمان",c:"الشيخ عبد العزيز الراجحي"}],
 [/التفسير بالمأثور/,{id:"Qgctu8a2Aqk",t:"مناهج التفسير والمفسرون — أساسياته واتجاهاته",c:"أكاديمية مِداد العلماء"}],
 [/الغسل/,{id:"1PUUpkQqgp8",t:"صفة غسل النبي ﷺ",c:"د. عثمان الخميس"}],
 [/الأضحية|الأضاحي/,{id:"mBUMSu3wHdw",t:"ما هي العيوب المؤثرة في الأضاحي؟",c:"د. عثمان الخميس"}],
 [/أمهات المؤمنين/,{id:"eZ1-3rsuIWM",t:"سلسلة أمهات المؤمنين — أم حبيبة رملة بنت أبي سفيان",c:"د. عثمان الخميس"}],
 [/جمع القرآن/,{id:"tLKm6AG0Azg",t:"مسألة جمع القرآن الكريم",c:"د. عثمان الخميس"}],
 [/شروط قبول العمل/,{id:"mVQ3u4ZaI_U",t:"الشروط الستة للعمل الصالح",c:"الشيخ سمير مصطفى"}],
 [/الاختلاف/,{id:"LSVEpGoOE5M",t:"أدب الاختلاف — الفريضة الغائبة",c:"قناة السبيل"}],
 [/التثبت|الأخبار/,{id:"AgEPNvJ88gQ",t:"التثبت في تلقي الأخبار",c:"الشيخ أحمد المحلاوي"}],
 [/حقوق المرأة/,{id:"ATZZo5XI804",t:"ظلم الإسلام للمرأة في الميراث؟ — الحقيقة",c:"د. عمر عبد الكافي"}],
 [/توحيد|الربوبية|الألوهية|الأسماء والصفات|الشرك/,{id:"KtLhN4XJ6Iw",t:"أقسام التوحيد",c:"د. عثمان الخميس"}],
 [/المذاهب|الفقه المقارن/,{id:"jb7bWF96oSs",t:"المذاهب الأربعة في الإسلام: كيف نشأت؟",c:"حياة وثائقية"}],
 [/الاستغفار/,{id:"JPrLQVn5uoo",t:"فضل الاستغفار للمؤمنين والمؤمنات",c:"قناة الرسالة — الشيخ خالد المصلح"}],
 [/الصحابة|الصحابيات|المبشرون/,{id:"7TsZ5g_aYso",t:"فضل الصحابة من الكتاب والسنة — سلسلة أولئك آبائي",c:"أ.د. محمود الحفناوي الأنصاري"}],
 [/الحساب والميزان|الميزان/,{id:"bURaQG6W8gA",t:"رحلة الخلود — الميزان: وزن الأعمال يوم القيامة",c:"قناة مكملين"}],
 [/القراءات/,{id:"P_cuJpvsdbs",t:"مدخل إلى علم القراءات القرآنية",c:"الدرر الحسان — د. أحمد أبو سمهدانة"}],
];
function matchVideo(title){
 var i;
 for(i=0;i<RULES.length;i++){if(RULES[i][0].test(title))return RULES[i][1]}
 /* prophet-story lessons reuse the oEmbed-verified prophet videos */
 var P=(window.NOOR_VIDEOS&&window.NOOR_VIDEOS.prophets)||{};
 var names=["يوسف","إبراهيم","إسماعيل","موسى","هارون","نوح","أيوب","داود","سليمان","يونس","عيسى","آدم","يعقوب","زكريا","يحيى","إلياس"];
 for(i=0;i<names.length;i++){
  if(title.indexOf(names[i])!==-1){
   var v=P[names[i]+" عليه السلام"];
   if(v)return Array.isArray(v)?v[0]:v;
  }
 }
 return null;
}
function facade(v){
 return '<div class="nv-wrap nlv-reader"><button type="button" class="nv-face" data-nv="'+esc(v.id)+'" aria-label="تشغيل الفيديو"><img src="/HOKSH/assets/thumbs/'+esc(v.id)+'.jpg" onerror="this.onerror=null;this.src=&quot;/HOKSH/assets/thumbs/_fallback.svg&quot;" alt="" loading="lazy" decoding="async"><span class="nv-play" aria-hidden="true">▶</span></button><div class="nv-meta">'+esc(v.t)+' — '+esc(v.c)+' <small>(يوتيوب، فيديو موثّق)</small></div></div>';
}
function injectReader(title){
 var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 var v=matchVideo(title);if(!v)return;
 if(r.querySelector('.nlv-reader'))return;
 var box=document.createElement('div');
 box.innerHTML='<h3><i class=ni-film></i> فيديو موثّق مرتبط بالمادة</h3>'+facade(v);
 var anchor=r.querySelector('#lessonEvidence');
 if(anchor){anchor.parentNode.insertBefore(box,anchor)}else{r.appendChild(box)}
}
function chipCards(){
 var g=document.getElementById('libraryGrid');if(!g)return 0;
 var n=0;
 g.querySelectorAll('article.content-card').forEach(function(card){
  var h=card.querySelector('h3');if(!h)return;
  if(card.querySelector('.nlv-chip'))return;
  if(matchVideo(h.textContent.trim())){
   var d=document.createElement('div');d.className='nlv-chip';d.innerHTML='<i class=ni-film></i> تتضمن فيديو موثّقًا';
   card.appendChild(d);n++;
  }
 });
 return n;
}
function boot(){
 var reader=document.getElementById('lessonReader');
 if(reader){
  var lastTitle='';
  new MutationObserver(function(){
   if(reader.classList.contains('hidden')){lastTitle='';return}
   var h=reader.querySelector('h2');if(!h)return;
   var t=h.textContent.trim();
   if(t===lastTitle&&reader.querySelector('.nlv-reader'))return;
   if(t!==lastTitle)lastTitle=t;
   injectReader(t);
  }).observe(reader,{attributes:true,attributeFilter:['class'],childList:true});
 }
 var grid=document.getElementById('libraryGrid');
 if(grid){
  var raf=null;
  new MutationObserver(function(){if(raf)return;raf=setTimeout(function(){raf=null;chipCards()},150)}).observe(grid,{childList:true});
 }
 chipCards();
}
var st=document.createElement('style');
st.textContent='.nlv-chip{margin-top:6px;font-size:.85rem;font-weight:600;color:#0f7a52}html body.dark .nlv-chip{color:#7fe0b2}.nlv-reader{margin:14px 0}';
document.head.appendChild(st);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,700)});else setTimeout(boot,700);
})();
