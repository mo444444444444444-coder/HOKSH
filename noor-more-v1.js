/* نور الإسلام — توسيع الأقسام الأنحف (إضافة فقط) v1
   كل بند بمصدره: آيات بالمرجع، وأحاديث برقمها ودرجتها واسم العالم. لا حذف لأي محتوى قائم. */
(function () {
  'use strict';
  var AHLBAYT = [
    { t: 'فاطمة بنت النبي ﷺ', b: 'ابنة النبي ﷺ من خديجة رضي الله عنها، وزوجة علي بن أبي طالب، وأم الحسن والحسين. وجاء في فضلها حديث في سنن الترمذي صححه الألباني.', r: 'سنن الترمذي ٣٨٦٩ — صحيح (الألباني)؛ الأحزاب ٣٣' },
    { t: 'الحسن والحسين', b: 'ابنا فاطمة وعلي، ومن أهل بيت النبي ﷺ، وجاء في فضلهما حديث في سنن الترمذي صححه الألباني.', r: 'سنن الترمذي ٣٧٦٨ — صحيح (الألباني)' },
    { t: 'أمهات المؤمنين', b: 'سمّاهن الله في القرآن أمهات المؤمنين، ولهن أحكام في سورة الأحزاب، ومنهن خديجة وعائشة رضي الله عنهما.', r: 'الأحزاب ٦؛ الأحزاب ٢٨–٣٤' }
  ];
  var ANGELS = [
    { t: 'ملك الموت', b: 'وكّل الله ملك الموت بقبض الأرواح، وذُكر في القرآن، وجاء في السنن خبر إرساله إلى موسى عليه السلام.', r: 'السجدة ١١؛ سنن النسائي ٢٠٨٩ — صحيح (الألباني)' },
    { t: 'الملائكة في ليلة القدر', b: 'تتنزل الملائكة والروح في ليلة القدر بإذن ربهم.', r: 'القدر ٤' },
    { t: 'استغفار الملائكة للمؤمنين', b: 'تسبّح الملائكة بحمد ربها وتستغفر للمؤمنين.', r: 'غافر ٧؛ الشورى ٥' }
  ];
  var ETHICS = [
    { t: 'الأمانة', b: 'الأمانة من صفات المؤمن، وتشمل حفظ ما استُؤمن عليه من مال أو سر أو عمل؛ وأداؤها أمر قرآني، وجاء في السنن الحث عليها.', r: 'النساء ٥٨؛ سنن أبي داود ٣٢٥٣ — صحيح (الألباني)؛ سنن الترمذي ٢١٧٩ — صحيح (الألباني)' },
    { t: 'حسن الخلق', b: 'حسن الخلق من أعظم ما يُثقل ميزان العبد، وقد أثنى الله على نبيه ﷺ بخلقه العظيم، وجاء في السنن الحث عليه.', r: 'القلم ٤؛ سنن أبي داود ٤٧٩٩ — صحيح (الألباني)؛ سنن الترمذي ٢٠٠٣ — صحيح (الألباني)' },
    { t: 'الصدق', b: 'أمر الله المؤمنين بأن يكونوا مع الصادقين، والصدق خلق يتبعه البر.', r: 'التوبة ١١٩؛ الأحزاب ٧٠' }
  ];
  var FAMILY = [
    { t: 'بر الوالدين', b: 'قرن الله الإحسان إلى الوالدين بعبادته، وجعل لهما حقًا عظيمًا في الطاعة والمعروف.', r: 'الإسراء ٢٣–٢٤؛ سنن الترمذي ١٧٣ — صحيح (الألباني)' },
    { t: 'صلة الرحم', b: 'صلة الرحم من صفات أولي الألباب الذين يصلون ما أمر الله به أن يوصل.', r: 'الرعد ٢١؛ سنن الترمذي ١٩٧٩ — صحيح (الألباني)' },
    { t: 'السكن والمودة بين الزوجين', b: 'جعل الله بين الزوجين مودة ورحمة، وجعل الزواج آية من آياته.', r: 'الروم ٢١؛ النساء ١' }
  ];
  var AFTERLIFE = [
    { t: 'البرزخ', b: 'البرزخ هو ما بين الموت والبعث، وذكره القرآن في سياق حال المحتضرين.', r: 'المؤمنون ٩٩–١٠٠' },
    { t: 'الحساب والميزان', b: 'تُوزن أعمال العباد يوم القيامة بميزان لا يظلم مثقال ذرة.', r: 'الأنبياء ٤٧؛ القارعة ٦–٩' },
    { t: 'الجنة والنار', b: 'الجنة دار النعيم أعدها الله للمتقين، والنار دار العذاب، وقد ذُكرتا في القرآن في مواضع كثيرة.', r: 'آل عمران ١٣٣؛ التحريم ٦' }
  ];
  var AQEEDAH = [
    { t: 'توحيد الربوبية', b: 'إفراد الله بالخلق والملك والتدبير؛ فلا خالق ولا مالك ولا مدبّر لغيره سبحانه.', r: 'الأعراف ٥٤؛ الزمر ٦٢' },
    { t: 'توحيد الألوهية', b: 'إفراد الله بالعبادة وحده، وهو معنى شهادة «لا إله إلا الله»، وما أرسل الله الرسل إلا به.', r: 'الذاريات ٥٦؛ الأنبياء ٢٥؛ النساء ٣٦' },
    { t: 'أسماء الله وصفاته', b: 'يُثبت لله ما أثبته لنفسه من الأسماء والصفات، من غير تحريف ولا تعطيل ولا تمثيل ولا تكييف.', r: 'الأعراف ١٨٠؛ الشورى ١١' }
  ];
  var HIJRAH = [
    { t: 'معنى الهجرة', b: 'المهاجر من هجر ما نهى الله عنه؛ فالهجرة ليست انتقالًا في الأرض فقط، بل ترك للمحرمات.', r: 'صحيح البخاري ١٠ — صحيح' },
    { t: 'الهجرة في القرآن', b: 'ذكر القرآن الهجرة وأهلها، ووعد من يهاجر في سبيل الله بأن يجد في الأرض مراغمًا كثيرًا وسعة وأجرًا.', r: 'النساء ١٠٠؛ التوبة ٤٠؛ النحل ٤١' },
    { t: 'لا هجرة بعد الفتح', b: 'انتهت الهجرة بمعنى الانتقال من دار الكفر بعد فتح مكة، وبقي الجهاد والنية.', r: 'سنن الترمذي ١٥٩٠ — صحيح (الألباني)' }
  ];
  var PATH = {
    level: 'مسار المراجعة السريعة',
    desc: 'مراجعة مركزة لأساسيات الدين في ستة دروس قصيرة، لمن أنهى المستوى الأول أو يريد تثبيت الأساسيات قبل التعمق.',
    lessons: ['أركان الإسلام الخمسة', 'أركان الإيمان الستة', 'الطهارة والوضوء والغسل والتيمم', 'الصلاة: مكانتها وشروطها وأركانها', 'الصوم وآدابه ومبطلاته', 'التوبة النصوح والاستغفار']
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }); }
  function card(x, cls) {
    return '<article class="' + esc(cls || 'content-card') + '" data-noor-more="1"><h3 style="overflow:visible!important;padding-bottom:0.16em!important">' + esc(x.t) + '</h3><p>' + esc(x.b) + '</p><small class="ref">' + esc(x.r) + '</small></article>';
  }
  function addCards(sectionId, list) {
    var sec = document.getElementById(sectionId);
    if (!sec) return false;
    if (sec.querySelector('[data-noor-more]')) return true;
    var first = sec.querySelector('article.content-card') || sec.querySelector('article');
    if (!first) return false;
    var holder = first.parentNode;
    if (!holder) return false;
    var cls = first.className || 'content-card';
    list.forEach(function (x) { holder.insertAdjacentHTML('beforeend', card(x, cls)); });
    return true;
  }
  function addPath() {
    var sec = document.getElementById('paths');
    if (!sec) return false;
    var wrap = sec.querySelector('.pt-wrap');
    if (!wrap) return false;
    if (wrap.getAttribute('data-noor-more-done') === '1') return true;
    var anchor = wrap.querySelector('article.pt-card');
    if (!anchor) return false;
    if (sec.querySelector('[data-noor-more]')) return true;
    var items = PATH.lessons.map(function (l) {
      return '<li><button class="rm-link" data-np-lesson="' + esc(l) + '" type="button">' + esc(l) + '</button></li>';
    }).join('');
    var html = '<article class="oc-card pt-card" data-noor-more="1"><h3 style="overflow:visible!important;padding-bottom:0.16em!important">' + esc(PATH.level) + '</h3>' +
      '<p class="pt-mut">' + esc(PATH.desc) + '</p><ol class="pt-list">' + items + '</ol></article>';
    anchor.insertAdjacentHTML('afterend', html);
    return true;
  }
  var tries = 0;
  function tick() {
    tries++;
    var a = addCards('ahlbayt', AHLBAYT);
    var b = addCards('angels', ANGELS);
    var d = addCards('ethics', ETHICS);
    var e = addCards('family', FAMILY);
    var f = addCards('afterlife', AFTERLIFE);
    var g = addCards('aqeedah', AQEEDAH);
    var h = addCards('hijrah', HIJRAH);
    var c = addPath();
    if ((a && b && c && d && e && f && g && h) || tries > 40) return;
    setTimeout(tick, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
})();
