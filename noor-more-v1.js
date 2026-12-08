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
  var PATH = {
    level: 'مسار المراجعة السريعة',
    desc: 'مراجعة مركزة لأساسيات الدين في ستة دروس قصيرة، لمن أنهى المستوى الأول أو يريد تثبيت الأساسيات قبل التعمق.',
    lessons: ['أركان الإسلام الخمسة', 'أركان الإيمان الستة', 'الطهارة والوضوء والغسل والتيمم', 'الصلاة: مكانتها وشروطها وأركانها', 'الصوم وآدابه ومبطلاته', 'التوبة النصوح والاستغفار']
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }); }
  function card(x) {
    return '<article class="content-card" data-noor-more="1"><h3 style="overflow:visible!important;padding-bottom:0.16em!important">' + esc(x.t) + '</h3><p>' + esc(x.b) + '</p><small class="ref">' + esc(x.r) + '</small></article>';
  }
  function addCards(sectionId, list) {
    var sec = document.getElementById(sectionId);
    if (!sec) return false;
    var first = sec.querySelector('article.content-card');
    if (!first) return false;
    var holder = first.parentNode;
    if (!holder || holder.getAttribute('data-noor-more-done') === '1') return true;
    holder.setAttribute('data-noor-more-done', '1');
    list.forEach(function (x) { holder.insertAdjacentHTML('beforeend', card(x)); });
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
    wrap.setAttribute('data-noor-more-done', '1');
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
    var c = addPath();
    if ((a && b && c) || tries > 40) return;
    setTimeout(tick, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
})();
