/* noor-deepen-v128.js */
/* v128 content deepening batch 2: ADDS sourced points/sections to 10 thin lessons. Additive only. */
(function(){
'use strict';
var E={
"الجن والشياطين وحدود المعرفة":{
 points:["الجن خلق من مخلوقات الله مكلفون كالإنس: ﴿وما خلقت الجن والإنس إلا ليعبدون﴾ (الذاريات ٥٦)، ومنهم المسلمون والكافرون: ﴿وأنا منا المسلمون ومنا القاسطون﴾ (الجن ١٤).",
 "الشياطين هم الكفرة من الجن، وإبليس من الجن: ﴿كان من الجن ففسق عن أمر ربه﴾ (الكهف ٥٠).",
 "حدود المعرفة: لا يجوز ادعاء علم الغيب أو التصرفات الخفية بلا نص؛ الغيب لا يعلمه إلا الله.",
 "التحصن المشروع: أذكار الصباح والمساء، وقراءة آية الكرسي، والمعوذتين، والبسملة عند الدخول والأكل.",
 "الوسوسة علاجها الإعراض والاستعاذة وعدم الاسترسال مع الخواطر."],
 sections:[["ضوابط التعامل مع هذه الموضوعات","يُمنع الاستعانة بالجن والكهانة، ومن أتى كاهنًا فصدقه فقد كفر بما أنزل على محمد ﷺ كما في الحديث. والعلاج الشرعي للمريض هو الرقية بالقرآن والأدعية الثابتة لا الطلاسم والتمائم المجهولة."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"الإحسان وحديث جبريل":{
 points:["مراتب الدين ثلاث جمعها حديث جبريل عليه السلام: الإسلام والإيمان والإحسان (رواه مسلم).",
 "الإسلام: الأركان الظاهرة الخمسة: الشهادتان والصلاة والزكاة والصيام والحج.",
 "الإيمان: أن تؤمن بالله وملائكته وكتبه ورسله واليوم الآخر وتؤمن بالقدر خيره وشره.",
 "الإحسان أعلى المراتب: أن تعبد الله كأنك تراه فإن لم تكن تراه فإنه يراك.",
 "سؤال عن الساعة وعلاماتها ختم الحديث، وفيه بيان أن العلم الغيبي لا يُدعى إلا بوحي."],
 sections:[["لماذا سمي السنّة؟","سمي هذا الحديث أم السنّة لأن الدين كله يرجع إليه؛ جاء جبريل في صورة رجل شديد بياض الثياب يسأل والنبي ﷺ يجيب ليعلّم الأمة دينها في صورة سؤال وجواب."]],
 source:"المصدر: صحيح مسلم + شرح حديث جبريل (islamhouse.com/ar/books/407380)"},
"السنة النبوية وحجيتها ومكانتها":{
 points:["السنة هي الوحي الثاني: ﴿وما ينطق عن الهوى إن هو إلا وحي يوحى﴾ (النجم 3-4).",
 "حجيتها منصوصة: ﴿وما آتاكم الرسول فخذوه وما نهاكم عنه فانتهوا﴾ (الحشر ٧).",
 "السنة تفسر القرآن وتبينه: ﴿وأنزلنا إليك الذكر لتبين للناس ما نزل إليهم﴾ (النحل ٤٤).",
 "طاعة الرسول من طاعة الله: ﴿من يطع الرسول فقد أطاع الله﴾ (النساء ٨٠).",
 "حفظ الله السنة عبر علم الحديث: الرواية بالإسناد، والجرح والتعديل، وتدوين الصحاح والسنن."],
 sections:[["أقسام حكم السنة","من السنة ما يأتي مؤكدًا لحكم القرآن، ومنها ما يأتي مفسرًا ومبينًا، ومنها ما يأتي بأحكام استقل بها كتحريم كل ذي ناب من السباع؛ والعلماء ألفوا في مكانة السنة في التشريع الإسلامي رسائل متعددة."]],
 source:"المصدر: IslamHouse — مكانة السنة في الإسلام / السنة ومكانتها في التشريع الإسلامي (islamhouse.com/ar/books/388630)"},
"الموت والبرزخ والبعث":{
 points:["الموت حق مكتوب: كل نفس ذائقة الموت (آل عمران ١٨٥)، وكل من عليها فان (الرحمن ٢٦).",
 "سكرات الموت ثابتة: وجاءت سكرة الموت بالحق (ق ١٩)، وأوصى النبي ﷺ بتلقين المحتضر لا إله إلا الله.",
 "البرزخ: حياة بين الدنيا والآخرة، فيه سؤال الملكين ونصيب من نعيم أو عذاب كما صحت به الأحاديث.",
 "البعث حق: ﴿كما بدأنا أول خلق نعيده﴾ (الأنبياء ١٠٤)، وإنكار البعث مردود: أئذا كنا عظامًا ورفاتًا أإنا لمبعوثون خلقًا جديدًا.",
 "الاستعداد: التوبة وأداء الحقوق قبل فوات الأوان، فالعمل خير زاد."],
 sections:[["ما بعد البعث","بعد البعث: الحشر ثم الحساب ثم الصراط، ثم الجنة دار المقامة لأهل الإيمان أو النار لأهل الكفر والعياذ بالله؛ وتفصيل ذلك في آيات البعث وأحاديث أهوال يوم القيامة."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"الجنة والنار في القرآن والسنة":{
 points:["الجنة أعدت للمتقين: ﴿وسارعوا إلى مغفرة من ربكم وجنة عرضها السماوات والأرض أعدت للمتقين﴾ (آل عمران ١٣٣).",
 "فيها ما لا عين رأت ولا أذن سمعت ولا خطر على قلب بشر كما في الحديث المتفق عليه.",
 "أعلى نعيمها رؤية الله: للذين أحسنوا الحسنى وزيادة (يونس ٢٦).",
 "النار أعدت للكافرين: وأعدت للكافرين (البقرة ٢٤)، وعذابها أشد العذاب.",
 "النجاة بفضل الله ثم العمل: قال ﷺ: لن يدخل أحدكم الجنة بعمله، قالوا ولا أنت؟ قال ولا أنا إلا أن يتغمدني الله برحمة."],
 sections:[["ميزان الرجاء والخوف","المؤمن يعمل بين رجاء الجنة وخوف النار؛ فلا يأمن مكر الله ولا ييأس من روح الله، ويستعيذ بالله من النار كل يوم ويسأله الجنة."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"التوبة وشروط قبولها":{
 points:["التوبة واجبة فورًا: وتوبوا إلى الله جميعًا أيها المؤمنون لعلكم تفلحون (النور ٣١).",
 "شروطها النصية: الإخلاص لله، والندم على الذنب، والإقلاع عنه، والعزم على ألا يعود.",
 "إن كانت في حق آدمي زاد شرط رد المظلمة أو تحلل صاحبها.",
 "وقت القبول: ما لم تطلع الشمس من مغربها أو يصل العبد إلى الغرغرة.",
 "الله يفرح بتوبة عبده: أشد فرحًا من الراقي الفاقد لراحلته، كما في الحديث المتفق عليه."],
 sections:[["علامات صدق التوبة","من علاماتها: المبادرة دون تأخير، وتغيير الصحبة والبيئة المعينة على الذنب، وكثرة الاستغفار، وإحسان بعد الإساءة: ﴿وإني لغفار لمن تاب وآمن وعمل صالحًا ثم اهتدى﴾ (طه ٨٢)."]],
 source:"المصدر: IslamHouse — التوبة وشروطها.. وممن تقبل ومتى؟ لسليمان اللاحم (islamhouse.com)"},
"بناء الدولة في المدينة ووثيقة المجتمع":{
 points:["أول خطوات النبي ﷺ في المدينة: بناء المسجد، والمؤاخاة بين المهاجرين والأنصار، ووثيقة المدينة.",
 "المسجد كان مركز الدولة: للعبادة والتعليم وشؤون المجتمع والقضاء.",
 "المؤاخاة نظام تكافل غير مسبوق: تقاسم الأنصار دورهم وأموالهم مع إخوانهم المهاجرين.",
 "وثيقة المدينة عقد اجتماعي: ضبطت علاقة المسلمين ببعضهم وبغيرهم، وحقوق اليهود وواجباتهم في المدينة.",
 "من ثوابت البناء: وحدة المرجعية، وحرية العبادة، وحفظ الحقوق، والتعاون على الدفاع."],
 sections:[["دروس معاصرة من التأسيس","درس المدينة أن بناء المجتمعات يقوم على عقيدة صحيحة وعدل وتكافل ومؤسسات؛ لا على القوة وحدها. وقراءة الوثيقة بإنصاف تبيّن سبق الإسلام في تنظيم التعدد والمواطنة."]],
 source:"المصدر: السيرة النبوية (الهجرة ووثيقة المدينة) — مراجع السيرة المعتمدة"},
"العلماء المسلمون ومناهج البحث":{
 points:["مكانة العلماء: ﴿يرفع الله الذين آمنوا منكم والذين أوتوا العلم درجات﴾ (المجادلة ١١).",
 "علماء التفسير والحديث أرسوا مناهج التوثيق: الإسناد، والجرح والتعديل، والعنعنة وشروطها.",
 "الفقهاء أسسوا أصول الاستنباط: القياس والاجماع والاستحسان والمصالح المرسلة وسد الذرائع.",
 "الحضارة الإسلامية أبدعت في التدوين: من الجامع لعبد الرزاق ومصنف ابن أبي شيبة إلى الصحاح الستة.",
 "منهج البحث عندهم قائم على النقل الموثوق والنظر المنضبط معًا."],
 sections:[["كيف يقرأ المعاصر تراث العلماء؟","بفهم سياق كل علم وأدواته، وترك التسطيح: فليس كل اختلاف ضعفًا، ولا كل رأي قديم متجاوزًا؛ والإنصاف في قراءة التراث منهج من أعلامه ابن تيمية والذهبي والنووي."]],
 source:"المصدر: تاريخ العلوم الإسلامية — مراجع التراث المعتمدة"},
"حقوق الوالدين وصلة الرحم":{
 points:["قرن الله حقه بحق الوالدين: ﴿واعبدوا الله ولا تشركوا به شيئًا وبالوالدين إحسانًا﴾ (النساء ٣٦).",
 "بر الأم مقدم: جاء رجل فقال يا رسول الله من أحق الناس بحسن صحابتي؟ قال: أمك، ثم أمك، ثم أمك، ثم أبوك (متفق عليه).",
 "البر واجب ولو أساءا أو أمرا بالشرك: ﴿وإن جاهداك على أن تشرك بي ما ليس لك به علم فلا تطعهما وصاحبهما في الدنيا معروفًا﴾ (لقمان ١٥).",
 "صلة الرحم واجبة وقطيعتها كبيرة: لا يدخل الجنة قاطع رحم (متفق عليه).",
 "صور البر: الدعاء لهما، وصلتهما بالمال والزيارة، والإحسان إلى أصدقائهما بعد موتهما."],
 sections:[["البر عند الكبر","قال تعالى: ﴿إما يبلغن عندك الكبر أحدهما أو كلاهما فلا تقل لهما أف ولا تنهرهما وقل لهما قولًا كريمًا واخفض لهما جناح الذل من الرحمة﴾ (الإسراء 23-24)؛ فكلمة التذمر الصغيرة ممنوعة فما دونها من باب أولى."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"التوحيد: إفراد الله بالعبادة":{
 points:["التوحيد أول دعوة الرسل جميعًا: ﴿ولقد بعثنا في كل أمة رسولًا أن اعبدوا الله واجتنبوا الطاغوت﴾ (النحل ٣٦).",
 "معناه: إفراد الله بالربوبية والألوهية والأسماء والصفات.",
 "العبادة كلها له: الدعاء والخوف والرجاء والتوكل والذبح والنذر، فصرفها لغير الله شرك.",
 "الشرك أعظم الذنوب: ﴿إنه من يشرك بالله فقد حرم الله عليه الجنة﴾ (المائدة ٧٢).",
 "التوحيد يحرر العبد من عبودية المخلوقين والأهواء."],
 sections:[["ثمار التوحيد في حياة العبد","الطمأنينة وقوة اليقين، وصدق التوكل، والعزة بلا كبر، والخوف من الله وحده؛ ولهذا كان التوحيد هو المقصد الأعظم الذي خُلقت له الجن والإنس."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"}
};
function run(){
 var L=window.NOOR_LESSONS||{};var n=0;
 Object.keys(E).forEach(function(t){
  var x=L[t],e=E[t];if(!x||x.__deep128)return;x.__deep128=true;
  x.points=(x.points||[]).concat(e.points);
  x.sections=(x.sections||[]).concat(e.sections);
  x.sources=(x.sources||[]).concat([e.source]);
  n++;
 });
 window.NOOR_DEEPEN_V128=n;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

;
/* noor-ramadan-data.js */
/* Ramadan companion data (additive). Hadith wording is a paraphrase of the meaning (Arabic), with book, number, grade and sunnah.com link. Juz boundaries follow the conventional 30-part division. */
(function(root){
const S=(id)=>'https://sunnah.com/'+id;
const H=(ref,id,grade,text)=>({ref,url:S(id),grade,text});
/* Conventional juz boundaries: [juz, start "surah ayah", end "surah ayah"] */
const JUZ=[
[1,'الفاتحة ١','البقرة ١٤١'],[2,'البقرة ١٤٢','البقرة ٢٥٢'],[3,'البقرة ٢٥٣','آل عمران ٩٢'],
[4,'آل عمران ٩٣','النساء ٢٣'],[5,'النساء ٢٤','النساء ١٤٧'],[6,'النساء ١٤٨','المائدة ٨١'],
[7,'المائدة ٨٢','الأنعام ١١٠'],[8,'الأنعام ١١١','الأعراف ٨٧'],[9,'الأعراف ٨٨','الأنفال ٤٠'],
[10,'الأنفال ٤١','التوبة ٩٢'],[11,'التوبة ٩٣','هود ٥'],[12,'هود ٦','يوسف ٥٢'],
[13,'يوسف ٥٣','إبراهيم ٥٢'],[14,'الحجر ١','النحل ١٢٨'],[15,'الإسراء ١','الكهف ٧٤'],
[16,'الكهف ٧٥','طه ١٣٥'],[17,'الأنبياء ١','الحج ٧٨'],[18,'المؤمنون ١','الفرقان ٢٠'],
[19,'الفرقان ٢١','النمل ٥٥'],[20,'النمل ٥٦','العنكبوت ٤٥'],[21,'العنكبوت ٤٦','الأحزاب ٣٠'],
[22,'الأحزاب ٣١','يس ٢٧'],[23,'يس ٢٨','الزمر ٣١'],[24,'الزمر ٣٢','فصلت ٤٦'],
[25,'فصلت ٤٧','الجاثية ٣٧'],[26,'الأحقاف ١','الذاريات ٣٠'],[27,'الذاريات ٣١','الحديد ٢٩'],
[28,'المجادلة ١','التحريم ١٢'],[29,'الملك ١','المرسلات ٥٠'],[30,'النبأ ١','الناس ٦']
];
const DUAS=[
{t:'دعاء الصائم إذا أفطر',txt:'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ.',
 h:H('سنن أبي داود ٢٣٥٧','abudawud:2357','حسن (الألباني)','كان رسول الله ﷺ إذا أفطر قال: ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله.')},
{t:'دعاء ليلة القدر',txt:'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي.',
 h:H('جامع الترمذي ٣٥١٣','tirmidhi:3513','صحيح (حكم دار السلام)','قالت عائشة رضي الله عنها: قلت يا رسول الله أرأيت إن علمت أيّ ليلة ليلة القدر ما أقول فيها؟ قال: قولي اللهم إنك عفو كريم تحب العفو فاعف عني.')},
{t:'فضل تعجيل الفطر',
 h:H('صحيح البخاري ١٩٥٧','bukhari:1957','صحيح (صحيح البخاري)','قال النبي ﷺ: لا يزال الناس بخير ما عجّلوا الفطر.')},
{t:'فضل صيام رمضان',
 h:H('صحيح البخاري ٣٨','bukhari:38','صحيح (صحيح البخاري)','قال النبي ﷺ: من صام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه.')}
];
const QIYAM={
intro:'قيام رمضان (التراويح والتهجد) سنة مؤكدة، وفضله ثابت بالنص. لا يوجد عدد واحد متفق عليه: صحّ عن النبي ﷺ قيام إحدى عشرة ركعة مع الوتر، وعمل الناس في المدينة على عهد عمر رضي الله عنه على عشرين ركعة، وكلا الأمرين من القيام المشروع.',
diff:'اختلف أهل العلم في عدد التراويح: الجمهور على عشرين ركعة، وذهب بعضهم إلى إحدى عشرة مع الوتر كما في حديث عائشة رضي الله عنها. واتفقوا على مشروعية القيام وعلى أن الإكثار أفضل. من اقتصر على ما صحّ فقد أصاب.',
ev:[
 H('صحيح البخاري ٣٧','bukhari:37','صحيح (صحيح البخاري)','قال النبي ﷺ: من قام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه.'),
 H('صحيح البخاري ١١٤٧','bukhari:1147','صحيح (صحيح البخاري)','سُئلت عائشة رضي الله عنها: كيف كانت صلاة رسول الله ﷺ في رمضان؟ فقالت: ما كان يزيد في رمضان ولا في غيره على إحدى عشرة ركعة، يصلي أربعًا، ثم يصلي أربعًا، ثم يصلي ثلاثًا (الوتر).'),
 H('صحيح البخاري ٢٠١٧','bukhari:2017','صحيح (صحيح البخاري)','قال النبي ﷺ: تحرّوا ليلة القدر في الوتر من العشر الأواخر من رمضان.')
],
plans:[
 {t:'ختمة في التراويح',b:'اقرأ نحو جزء في ليلة: يكفي القارئ مع الإمام ختمة كاملة إذا ختم المسجد، ومن أراد لنفسه فنحو ٢٠ صفحة بعد العشاء تكفيه لجزء اليوم.'},
 {t:'نصف ختمة',b:'نحو ١٠ صفحات كل ليلة، وتُكمل الختمة في شهرين.'},
 {t:'العشر الأواخر',b:'زاد النبي ﷺ جهد العبادة في العشر الأواخر: قيام أطول وإحياء لليالي الوتر وسؤال دعاء ليلة القدر.'}
]};
const FITR={
intro:'زكاة الفطر واجبة على كل مسلم عن نفسه وعمن يعول، وتُخرج طعامًا من قوت أهل البلد قبل صلاة العيد، تطهرةً للصائم وطعمةً للمساكين.',
points:[
 'القدر: صاع، أي نحو أربع حفنات، ويقدَّر في عصرنا بنحو ٢٫٥ إلى ٣ كيلوجرامات بحسب نوع الطعام.',
 'الوقت: يجوز إخراجها قبل العيد بيوم أو يومين، وتنتهي قبل صلاة العيد؛ فمن أخرجها بعد الصلاة كانت صدقة من الصدقات.',
 'تُخرج عن كل فرد، حتى الصغير والكبير.',
 'اختلف أهل العلم في إخراجها نقدًا: جمهورهم على إخراجها طعامًا، وأجاز فريق منهم إخراج القيمة نقدًا لمصلحة المحتاج. من أراد الأخذ بقول فريق فليسأل جهة الإفتاء في بلده.'
],
ev:[H('صحيح البخاري ١٥٠٣','bukhari:1503','صحيح (صحيح البخاري)','فرض رسول الله ﷺ زكاة الفطر صاعًا من تمر أو صاعًا من شعير، على العبد والحر والذكر والأنثى والصغير والكبير من المسلمين، وأمر بها أن تُؤدّى قبل خروج الناس إلى الصلاة.')],
ev2:[H('سنن أبي داود ١٦٠٩','abudawud:1609','حسن (الألباني)','قال النبي ﷺ: زكاة الفطر طهرة للصائم من اللغو والرفث وطعمة للمساكين، من أدّاها قبل الصلاة فهي زكاة مقبولة ومن أدّاها بعد الصلاة فهي صدقة من الصدقات.')]
};
root.NOOR_RAMADAN={JUZ:JUZ,DUAS:DUAS,QIYAM:QIYAM,FITR:FITR};
if(typeof module!=='undefined')module.exports=root.NOOR_RAMADAN;
})(typeof window!=='undefined'?window:globalThis);

;
/* noor-ramadan-v111.js */
/* Ramadan companion (additive): khatm tracker, imsakiyya via Aladhan (free, no key), Ramadan duas, qiyam, zakat al-fitr. Local state only; no account needed. */
(function(){
if(!window.NOOR_RAMADAN)return;
var R=window.NOOR_RAMADAN,AR='ar-EG';
var hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});
function hij(dt){var o={};hf.formatToParts(dt).forEach(function(p){o[p.type]=+p.value});return{y:o.year,m:o.month,d:o.day}}
var HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
function gfmt(dt){return dt.toLocaleDateString(AR,{weekday:'long',day:'numeric',month:'long'})}
/* next 1 Ramadan on/after t; returns {g:Date,h:hij} */
function nextRamadan(t){
 var dt=new Date(t.getTime());
 for(var i=0;i<800;i++){var h=hij(dt);if(h.m===9&&h.d===1)return{g:dt,h:h};dt=new Date(dt.getTime()+864e5)}
 return null;
}
function hRef(h){var y=h.m>=9?h.y:h.y;/* Ramadan year */return h.m>9?y+1:y}
var KKEY='noor.ramadan.khatm.v1',IKEY='noor.ramadan.imsak.v1';
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function evHtml(e){
 return '<div class="rm-ev"><div class="rm-evtxt">'+esc(e.text)+'</div><div class="oc-src">المصدر: <a href="'+e.url+'" target="_blank" rel="noopener">'+esc(e.ref)+'</a> <span class="oc-grade">'+esc(e.grade)+'</span></div></div>';
}
function build(){
 var sec=document.getElementById('ramadan');if(!sec)return;
 var t=today(),hh=hij(t),inRam=hh.m===9,nx=nextRamadan(t);
 var h='<div class="rm-wrap"><h2 class="oc-h"><i class=ni-moon></i> رفيق رمضان</h2>';
 var ARD=function(s){return String(s).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
 h+='<p class="oc-sub">'+(inRam?'النهارده <b>'+ARD(hh.d)+' رمضان '+ARD(hh.y)+'هـ</b> تقريبًا، الموافق '+esc(ARD(gfmt(t)))+'.'
  :'النهارده <b>'+ARD(hh.d)+' '+HM[hh.m-1]+' '+ARD(hh.y)+'هـ</b> تقريبًا، ورمضان القادم يبدأ '+(nx?'حسب الحساب '+esc(ARD(gfmt(nx.g)))+' (١ رمضان '+ARD(nx.h.y)+'هـ)':'قريبًا')+'؛ ودخول الشهر يثبت بالرؤية حسب إعلان جهة الإفتاء في بلدك.')+'</p>';
 /* Khatm tracker */
 var done=load(KKEY,{});var dn=Object.keys(done).filter(function(k){return done[k]}).length;
 h+='<article class="oc-card rm-card"><h3><i class=ni-book></i> متابعة الختمة</h3><p class="rm-mut">علّم الأجزاء التي قرأتها. تُحفظ المتابعة على جهازك فقط. تقسيم الأجزاء تقليدي.</p><div class="rm-bar"><div id="rmBar"></div></div><p id="rmPct" class="rm-mut"></p>';
 if(inRam)h+='<p class="rm-mut">لختمة واحدة في الشهر: جزء اليوم هو الجزء رقم '+Math.min(hh.d,30)+'.</p>';
 h+='<div class="rm-juz">';
 R.JUZ.forEach(function(j){h+='<label class="rm-j'+(done[j[0]]?' on':'')+'"><input type="checkbox" data-rmj="'+j[0]+'"'+(done[j[0]]?' checked':'')+'><span><b>جزء '+ARD(j[0])+'</b> من '+esc(ARD(j[1]))+' إلى '+esc(ARD(j[2]))+'</span></label>'});
 h+='</div><button class="btn" id="rmReset" type="button">بدء متابعة جديدة</button></article>';
 /* Imsakiyya */
 h+='<article class="oc-card rm-card"><h3><i class=ni-clock></i> إمساكية رمضان</h3><p class="rm-mut">أوقات الإمساك والإفطار لشهر رمضان، محسوبة بطريقة الهيئة المصرية العامة للمساحة عبر خدمة Aladhan المجانية. قد تختلف عن إعلان بلدك يومًا؛ اتبع التقويم الرسمي لبلدك.</p><div class="rm-imrow"><input class="field" id="rmCity" placeholder="المدينة، مثل: القاهرة"><input class="field" id="rmCountry" placeholder="الدولة، مثل: مصر"><button class="btn btn-gold" id="rmLoad" type="button">اعرض الإمساكية</button></div><div id="rmOut"></div></article>';
 /* Duas */
 h+='<article class="oc-card rm-card"><h3><i class=ni-hands></i> أدعية الصائم</h3>';
 R.DUAS.forEach(function(d){h+='<div class="rm-dua"><b>'+esc(d.t)+'</b>'+(d.txt?'<p class="rm-duatxt">'+esc(d.txt)+'</p>':'')+evHtml(d.h)+'</div>'});
 h+='<p class="rm-mut">أذكار الصباح والمساء والأدعية المأثورة موجودة في قسم <button class="rm-link" data-go="adhkar" type="button">الأذكار والدعاء</button>.</p></article>';
 /* Qiyam */
 h+='<article class="oc-card rm-card"><h3><i class=ni-stars></i> القيام والتراويح</h3><p class="rm-mut">'+esc(R.QIYAM.intro)+'</p>';
 R.QIYAM.plans.forEach(function(p){h+='<div class="rm-plan"><b>'+esc(p.t)+':</b> '+esc(p.b)+'</div>'});
 h+='<div class="oc-diff"><b>اختلاف أهل العلم:</b> '+esc(R.QIYAM.diff)+'</div>';
 R.QIYAM.ev.forEach(function(e){h+=evHtml(e)});h+='</article>';
 /* Zakat al-fitr */
 h+='<article class="oc-card rm-card"><h3><i class=ni-gift></i> زكاة الفطر</h3><p class="rm-mut">'+esc(R.FITR.intro)+'</p><ul class="rm-list">'+R.FITR.points.map(function(p){return '<li>'+esc(p)+'</li>'}).join('')+'</ul>';
 R.FITR.ev.concat(R.FITR.ev2).forEach(function(e){h+=evHtml(e)});h+='</article>';
 h+='<p class="oc-note">الأحاديث هنا بمعناها بالعربية مع الكتاب والرقم والدرجة كما في المصدر المذكور، وهي مجمّعة من مصادر موثقة وليست مراجعة من جهة علمية. للفتوى الخاصة ارجع إلى دار الإفتاء أو عالم موثوق.</p></div>';
 sec.innerHTML=h;
 function upd(){var n=sec.querySelectorAll('[data-rmj]:checked').length;var pct=Math.round(n/30*100);sec.querySelector('#rmBar').style.width=pct+'%';sec.querySelector('#rmPct').innerHTML='<b>أنجزت '+ARD(n)+' من ٣٠ جزءًا ('+ARD(pct)+'٪)</b>'+(n===30?' تقبّل الله! ختمت المصحف كاملًا.':'<span>بقي '+ARD(30-n)+' جزءًا</span>')}
 upd();
 sec.addEventListener('change',function(e){var c=e.target.closest('[data-rmj]');if(!c)return;done[c.dataset.rmj]=c.checked?1:0;if(!c.checked)delete done[c.dataset.rmj];save(KKEY,done);c.closest('.rm-j').classList.toggle('on',c.checked);upd()});
 sec.querySelector('#rmReset').addEventListener('click',function(){done={};save(KKEY,done);sec.querySelectorAll('[data-rmj]').forEach(function(c){c.checked=false;c.closest('.rm-j').classList.remove('on')});upd()});
 /* Imsakiyya loader */
 var out=sec.querySelector('#rmOut');
 function renderIm(rows,city,country,hy){
  var s='<table class="rm-t"><thead><tr><th>اليوم</th><th>التاريخ</th><th>الإمساك</th><th>الفجر</th><th>الإفطار</th></tr></thead><tbody>';
  rows.forEach(function(r){var tm=r.timings,cl=function(x){return String(tm[x]||'').replace(/\s*\(.*$/,'')};s+='<tr'+(inRam&&r.date.hijri.day==String(hh.d)?' class="rm-today"':'')+'><td>'+r.date.hijri.day+'</td><td>'+esc(r.date.gregorian.date)+'</td><td>'+cl('Imsak')+'</td><td>'+cl('Fajr')+'</td><td>'+cl('Maghrib')+'</td></tr>'});
  s+='</tbody></table><p class="rm-mut">رمضان '+hy+' هـ — '+esc(city)+'، '+esc(country)+'. طريقة الحساب: الهيئة المصرية العامة للمساحة. المصدر: Aladhan API.</p>';
  out.innerHTML=s;
 }
 sec.querySelector('#rmLoad').addEventListener('click',function(){
  var city=sec.querySelector('#rmCity').value.trim()||'القاهرة';
  var country=sec.querySelector('#rmCountry').value.trim()||'مصر';
  var hy=nx?nx.h.y:hh.y;
  var ck=IKEY+'|'+hy+'|'+city+'|'+country;
  var cached=load(ck,null);
  if(cached){renderIm(cached,city,country,hy);return}
  out.innerHTML='<p class="rm-mut">جارٍ تحميل الإمساكية…</p>';
  fetch('https://api.aladhan.com/v1/hijriCalendarByCity/'+hy+'/9?city='+encodeURIComponent(city)+'&country='+encodeURIComponent(country)+'&method=5')
   .then(function(r){return r.json()})
   .then(function(d){if(d.code!==200||!Array.isArray(d.data))throw new Error('bad');save(ck,d.data);renderIm(d.data,city,country,hy)})
   .catch(function(){out.innerHTML='<p class="rm-mut">تعذر تحميل الإمساكية الآن. تحقق من اتصالك بالإنترنت وحاول مرة أخرى، أو اعتمد التقويم المطبوع لبلدك.</p>'});
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

;
/* noor-newmuslim-v108.js */
/* New-Muslim guide (additive). Hadith by meaning with book/number/link; Quran text from the Uthmani simple text (AlQuran Cloud). Practical steps are general; rulings go to a scholar. */
(function(){
var S=function(i){return 'https://sunnah.com/'+i};
var STEPS=[
{id:'shahada',t:'١. الشهادتان: بداية الإسلام',b:['الدخول في الإسلام يكون بالشهادة بأن لا إله إلا الله وأن محمدًا رسول الله، مع الإيمان بها والرضا بها.','لا يشترط حضور شخص معيّن ولا مكان معيّن. من أراد أن يُعلن إسلامه رسميًا في بلده فليسأل أقرب مسجد أو مركز إسلامي عن الإجراءات.'],
 q:['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ'],qs:'سورة الإخلاص ١-٤',
 h:{ref:'صحيح البخاري ٨',id:'bukhari:8',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: بُني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمدًا رسول الله، وإقام الصلاة، وإيتاء الزكاة، والحج، وصوم رمضان.'}},
{id:'pillars',t:'٢. أركان الإسلام الخمسة بإيجاز',b:['الشهادتان.','الصلاة: خمس مرات في اليوم والليلة. (انظر أوقات الصلاة في صفحة الأدوات.)','الزكاة: حق مالي لمن ملك النصاب وحال عليه الحول. (حاسبة الزكاة في صفحة الأدوات.)','صوم رمضان.','الحج لمن استطاع إليه سبيلًا.','ولا يُكلَّف المسلم الجديد بكل شيء في يوم واحد: ابدأ بما تستطيع وتعلّم تدريجيًا.']},
{id:'wudu',t:'٣. الوضوء خطوة بخطوة',b:['اغسل كفيك ثلاثًا.','تمضمض واستنشق الماء ثم انثره.','اغسل وجهك ثلاثًا.','اغسل يديك مع المرفقين ثلاثًا.','امسح رأسك.','اغسل قدميك مع الكعبين ثلاثًا.'],
 h:{ref:'صحيح البخاري ١٥٩',id:'bukhari:159',g:'صحيح (صحيح البخاري)',t:'وصف عثمان بن عفان رضي الله عنه وضوء النبي ﷺ على هذا الترتيب، ثم قال النبي ﷺ: من توضأ نحو وضوئي هذا وصلى ركعتين لا يحدّث فيهما نفسه غُفر له ما تقدم من ذنبه.'}},
{id:'prayer',t:'٤. الصلاة: كيف تبدأ',b:['ابدأ بأن تتعلم سورة الفاتحة ونطق التكبير والتشهد، واستعن بصوت مقرئ (زر الاستماع في صفحة القرآن).','ابدأ بالصلوات الخمس بقدر ما تحفظ، وسهّل على نفسك: تعلّم مع الوقت ولا تتوقف عن الصلاة لأنك لم تحفظ كل شيء.','أنسب طريقة للتعلّم: شاهد من يصلي في مسجد قريب أو اطلب من مسلم يعلّمك عمليًا.'],
 q:['الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'],qs:'سورة الفاتحة',
 h:{ref:'صحيح البخاري ٦٣١',id:'bukhari:631',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: صلّوا كما رأيتموني أصلّي.'}},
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

;
/* noor-ayah-audio-v108.js */
/* Ayah audio: plays synchronously inside the tap (works on iOS/Android), same audio in mushaf and list views. Additive; falls back to old handlers if anything throws. */
(function(){
var A=new Audio();A.preload='none';var cur=0,label='';
var bar=document.createElement('div');bar.id='noorAyahBar';bar.setAttribute('role','status');bar.hidden=true;
bar.innerHTML='<button type="button" data-a="pp" aria-label="إيقاف مؤقت"><i class=ni-bars></i><i class=ni-bars></i></button><span class="ab-t"></span><button type="button" data-a="next" aria-label="الآية التالية">⏭</button><button type="button" data-a="stop" aria-label="إغلاق المشغل"><i class=ni-x></i></button>';
function mount(){if(!bar.isConnected)document.body.appendChild(bar)}
function reciter(){var s=document.getElementById('quranReciter');return (s&&s.value)||'ar.alafasy'}
function url(n){return 'https://cdn.islamic.network/quran/audio/128/'+encodeURIComponent(reciter())+'/'+n+'.mp3'}
function show(msg){mount();bar.hidden=false;bar.querySelector('.ab-t').textContent=msg}
function play(n,lab){
  cur=n;label=lab||('الآية رقم '+n);A.src=url(n);
  show('جارٍ التحميل… '+label);
  var p=A.play();
  if(p&&p.catch)p.catch(function(e){show('تعذر تشغيل الصوت (تحقق من الاتصال أو اسمح بالصوت) · '+label)});
}
A.addEventListener('playing',function(){show('▶ '+label+' · '+(document.getElementById('quranReciter')?.selectedOptions?.[0]?.textContent||'مشاري العفاسي'));bar.querySelector('[data-a=pp]').innerHTML='<i class=ni-bars></i><i class=ni-bars></i>'});
A.addEventListener('pause',function(){bar.querySelector('[data-a=pp]').textContent='▶'});
A.addEventListener('error',function(){show('تعذر تحميل صوت هذه الآية · '+label)});
A.addEventListener('ended',function(){if(cur>0&&cur<6236)play(cur+1,'الآية التالية (رقم '+(cur+1)+')')});
bar.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;if(a==='pp'){A.paused?A.play():A.pause()}if(a==='next'&&cur<6236)play(cur+1);if(a==='stop'){A.pause();A.removeAttribute('src');bar.hidden=true;cur=0}});
document.addEventListener('click',function(e){
  try{
   var mb=e.target.closest&&e.target.closest('.mushaf-ayah-menu [data-act="audio"]');
   if(mb){var menu=mb.closest('.mushaf-ayah-menu');var ay=menu.parentElement&&menu.parentElement.querySelector('.mushaf-ayah[data-global].active,.mushaf-ayah[data-global].selected');
     var n=Number((ay&&ay.dataset.global)||menu.dataset.global||window.__noorMenuAyah||0);
     if(!n){var all=window.__noorLastAyah;n=Number(all||0)}
     if(n){e.stopImmediatePropagation();e.preventDefault();var t=menu.querySelector('b');play(n,t?t.textContent:'');menu.remove();return}
   }
   var db=e.target.closest&&e.target.closest('[data-audio]');
   if(db&&db.dataset.audio&&!db.closest('.mushaf-ayah-menu')){var n2=Number(db.dataset.audio);if(n2){e.stopImmediatePropagation();e.preventDefault();var art=db.closest('[id^="ayah-"]');play(n2,art?('الآية '+(art.querySelector('.ayah-num')?.textContent||n2)):'')}}
  }catch(err){}
},true);
/* remember which ayah opened the menu (menu itself carries only the title) */
document.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('.mushaf-ayah[data-global]');if(s)window.__noorLastAyah=s.dataset.global},true);
})();

;
/* noor-search-v418.js */
/* نور الإسلام — بحث فوري في كل المواضيع (v418) */
(function(){
'use strict';
var doc=document, idx=null, loading=false, waiters=[], el=null, input=null, list=null, sel=-1, results=[], lastFocus=null;
function scriptRoot(){
  var ss=[].slice.call(doc.scripts), s=null;
  for(var i=0;i<ss.length;i++){ if(/noor-search-v418\.js/.test(ss[i].src)) s=ss[i]; }
  if(!s) return './';
  return s.src.replace(/noor-search-v418\.js(\?.*)?$/,'');
}
var ROOT=scriptRoot();
function norm(s){
  return (s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/[\u0624\u0626]/g,'\u0621').replace(/\s+/g,' ').trim().toLowerCase();
}
function load(cb){
  if(idx) return cb();
  waiters.push(cb);
  if(loading) return; loading=true;
  fetch(ROOT+'search-index-v418.json',{credentials:'same-origin'}).then(function(r){return r.json()}).then(function(d){
    idx=d.map(function(x){return {t:x.t,u:ROOT+x.u,d:x.d,i:x.i,n:norm(x.t),m:norm(x.i)}});
    var w=waiters.slice(); waiters=[]; w.forEach(function(f){f()});
  }).catch(function(){ loading=false; var w=waiters.slice(); waiters=[]; w.forEach(function(f){f()}); });
}
function build(){
  if(el) return;
  el=doc.createElement('div'); el.className='nq'; el.hidden=true; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','البحث في نور الإسلام');
  el.innerHTML='<div class="nq-panel"><div class="nq-bar"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg></span>'+
    '<input id="nqInput" type="text" autocomplete="off" spellcheck="false" placeholder="ابحث في مواضيع الموسوعة…" aria-label="كلمة البحث">'+
    '<button class="nq-x" type="button" aria-label="إغلاق">\u2715</button></div>'+
    '<div class="nq-hint">ابحث في 1325 موضوعًا: العقيدة، الفقه، السيرة، الحديث، التفسير، الأذكار، التاريخ.</div>'+
    '<ul class="nq-list" id="nqList" role="listbox"></ul>'+
    '<div class="nq-foot"><span><kbd>\u2191</kbd> <kbd>\u2193</kbd> للتنقل \u2022 <kbd>Enter</kbd> للفتح \u2022 <kbd>Esc</kbd> للإغلاق</span><span>Ctrl + K</span></div></div>';
  doc.body.appendChild(el);
  input=el.querySelector('#nqInput'); list=el.querySelector('#nqList');
  input.addEventListener('input',function(){render(input.value)});
  el.querySelector('.nq-x').addEventListener('click',close);
  list.addEventListener('click',function(e){ var a=e.target.closest('a'); if(a) close(); });
  el.addEventListener('mousedown',function(e){ if(e.target===el) close(); });
}
function open(){
  build(); lastFocus=doc.activeElement; el.hidden=false; doc.documentElement.style.overflow='hidden';
  input.value=''; render('');
  setTimeout(function(){input.focus()},20);
  load(function(){ if(el && !el.hidden) render(input.value); });
}
function close(){
  if(!el) return; el.hidden=true; doc.documentElement.style.overflow='';
  if(lastFocus&&lastFocus.focus) try{lastFocus.focus()}catch(e){}
}
function render(q){
  if(!list) return;
  var nq=norm(q), toks=nq?nq.split(' '):[];
  sel=-1;
  if(!idx){ list.innerHTML='<li class="nq-empty">جارٍ تحميل الفهرس…</li>'; return; }
  if(!toks.length){
    results=idx.slice(0,10).map(function(x){return {x:x,score:0}});
  } else {
    var out=[];
    for(var i=0;i<idx.length;i++){
      var it=idx[i], score=0, ok=true;
      for(var j=0;j<toks.length;j++){
        var t=toks[j];
        if(it.n.indexOf(t)===0) score+=6;
        else if(it.n.indexOf(t)>0) score+=4;
        else if(it.m.indexOf(t)>=0) score+=2;
        else { ok=false; break; }
      }
      if(ok) out.push({x:it,score:score});
    }
    out.sort(function(a,b){ return b.score-a.score || a.x.t.length-b.x.t.length });
    results=out.slice(0,14);
  }
  if(!results.length){ list.innerHTML='<li class="nq-empty">لا نتائج مطابقة. جرّب كلمة أخرى أو صيغة أقصر.</li>'; return; }
  var h='';
  for(var k=0;k<results.length;k++){
    var x=results[k].x;
    h+='<li role="option"><a href="'+x.u+'"><span class="t">'+esc(x.t)+'</span>'+(x.d?'<span class="d">'+esc(x.d)+'</span>':'')+'<span class="s">'+esc(x.i)+'</span></a></li>';
  }
  list.innerHTML=h;
}
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function move(d){
  var as=list?list.querySelectorAll('a'):[]; if(!as.length) return;
  sel=(sel+d+as.length)%as.length;
  for(var i=0;i<as.length;i++){ as[i].classList.toggle('sel', i===sel); }
  as[sel].scrollIntoView({block:'nearest'});
}
function go(){
  var as=list?list.querySelectorAll('a'):[]; if(!as.length) return;
  if(sel<0) sel=0;
  as[sel].click(); close();
}
window.noorSearchOpen=open; window.noorSearchClose=close;
doc.addEventListener('keydown',function(e){
  var k=e.key||'';
  if((e.ctrlKey||e.metaKey)&&(k==='k'||k==='K')){ e.preventDefault(); if(el&&!el.hidden) close(); else open(); return; }
  var tag=((doc.activeElement&&doc.activeElement.tagName)||'').toUpperCase();
  if(k==='/'&&tag!=='INPUT'&&tag!=='TEXTAREA'&&tag!=='SELECT'&&!(el&&!el.hidden)){ e.preventDefault(); open(); return; }
  if(!el||el.hidden) return;
  if(k==='Escape'){ e.preventDefault(); close(); }
  else if(k==='ArrowDown'){ e.preventDefault(); move(1); }
  else if(k==='ArrowUp'){ e.preventDefault(); move(-1); }
  else if(k==='Enter'){ e.preventDefault(); go(); }
},true);
doc.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('[data-noor-search],#globalSearchBtn'):null;
  if(t){ e.preventDefault(); e.stopPropagation(); open(); }
},true);
})();

;
/* noor-typography-v561.js */
/* noor-typography-v561 — حد أدنى لمقاس النصوص على الموبايل (بيدوّر على النص الفعلي بس) */
(function () {
  'use strict';
  if (window.innerWidth > 560) return;
  var MIN = 12.5, BADGE = 11.5;
  var SKIP = /^(SCRIPT|STYLE|LINK|META|OPTION|svg|path|IMG)$/;
  function fix(el) {
    if (!el || el.nodeType !== 1 || SKIP.test(el.tagName)) return;
    var t = el.textContent || '';
    if (t.trim().length < 3 || el.children.length) return;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    var fs = parseFloat(cs.fontSize);
    if (!(fs > 0)) return;
    var isBadge = el.closest && (el.closest('.badge') || el.classList.contains('badge') || el.classList.contains('eyebrow'));
    var target = isBadge ? BADGE : MIN;
    if (fs < target) {
      el.style.setProperty('font-size', target + 'px', 'important');
      if (parseFloat(cs.lineHeight) < target * 1.5) el.style.setProperty('line-height', '1.65', 'important');
    }
  }
  function sweep(root) {
    var nodes = root.querySelectorAll ? root.querySelectorAll('p,span,small,b,i,em,strong,li,a,button,div,figcaption,td,th,label,h1,h2,h3,h4,h5,h6') : [];
    for (var i = 0; i < nodes.length; i++) fix(nodes[i]);
  }
  function idle(fn) { (window.requestIdleCallback || function (f) { setTimeout(f, 60); })(fn, { timeout: 1200 }); }
  var queued = false;
  function run() {
    if (queued) return; queued = true;
    idle(function () { queued = false; try { sweep(document.body); } catch (e) {} });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  // محتوى بيتضاف بعدين (المكتبة/البحث)
  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) if (muts[i].addedNodes.length) { run(); return; }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('load', run);
})();
