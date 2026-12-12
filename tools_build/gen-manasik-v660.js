// يولّد قسم دليل المناسك (الحج والعمرة خطوة بخطوة) بصفحات ثابتة بنفس تصميم صفحات المواضيع.
// الأدلة: نص القرآن من quran/data/text (عثماني) + أحاديث بأرقامها من نفس نسخ الحديث المستخدمة في الموقع.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const B = 'https://mo444444444444444-coder.github.io/HOKSH/';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ayah = (s, a) => {
  const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'quran/data/text', String(s).padStart(3, '0') + '.json'), 'utf8'));
  return d[a - 1];
};
const AR = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const SURA = { 2: 'البقرة', 3: 'آل عمران', 5: 'المائدة', 9: 'التوبة', 22: 'الحج' };

// CSS: نأخذ تنسيق صفحات المواضيع نفسه حتى يبقى القسم متطابقًا بصريًا مع بقية الموقع.
const ref = fs.readFileSync(path.join(ROOT, 'topic/أركان-الحج-وواجباته-وسننه/index.html'), 'utf8');
const baseCss = ref.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const extraCss = `
.mk-bar{position:sticky;top:52px;z-index:40;background:linear-gradient(135deg,rgba(192,154,83,.16),rgba(192,154,83,.06));border:1px solid var(--line);border-radius:14px;padding:10px 14px;margin:14px 0;display:flex;align-items:center;gap:12px;flex-wrap:wrap;backdrop-filter:blur(6px)}
.mk-bar b{font-size:1rem;color:var(--gold2)}
.mk-bar .mk-track{flex:1;min-width:140px;height:9px;border-radius:99px;background:rgba(192,154,83,.22);overflow:hidden}
.mk-bar .mk-fill{height:100%;width:0;background:linear-gradient(90deg,var(--gold2),var(--gold));transition:width .35s ease}
.mk-bar small{color:var(--muted);font-size:.85rem}
.mk-reset{background:none;border:1px solid var(--line);color:var(--muted);border-radius:9px;padding:4px 10px;font-family:inherit;font-size:.8rem;cursor:pointer}
.mk-steps{list-style:none;counter-reset:st;margin:14px 0;padding:0}
.mk-steps li{counter-increment:st;position:relative;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:14px 14px 14px 14px;margin:10px 0;box-shadow:var(--shadow)}
.mk-steps li::before{content:counter(st,arabic-indic);position:absolute;inset-inline-start:12px;top:12px;width:30px;height:30px;border-radius:50%;background:var(--deep);color:#f0e6cf;display:grid;place-items:center;font-size:.9rem;font-weight:700}
.mk-steps li .mk-body{margin-inline-start:42px}
.mk-steps h3{font-size:1.08rem;margin:0 0 6px;color:var(--gold2)}
.mk-steps p{margin:0 0 6px;color:var(--ink)}
.mk-steps .mk-src{font-size:.82rem;color:var(--muted)}
.mk-check{position:absolute;inset-inline-end:12px;top:14px;display:flex;align-items:center;gap:6px;font-size:.8rem;color:var(--muted);cursor:pointer;user-select:none}
.mk-check input{width:20px;height:20px;accent-color:#0d2a22;cursor:pointer}
.mk-steps li.done{background:linear-gradient(135deg,rgba(192,154,83,.14),rgba(192,154,83,.05));border-color:var(--gold)}
.mk-steps li.done .mk-body h3{text-decoration:line-through;text-decoration-thickness:1px;opacity:.85}
.mk-day{margin:22px 0 6px;padding:8px 12px;border-inline-start:4px solid var(--gold);background:rgba(192,154,83,.1);border-radius:8px;font-weight:700;color:var(--gold2)}
.mk-note{border:1px dashed var(--gold);border-radius:12px;padding:12px 14px;background:rgba(192,154,83,.07);margin:12px 0;font-size:.95rem}
.mk-note b{color:var(--gold2)}
.mk-tags{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.toc ol{list-style-type:arabic-indic}
.mk-tags span{background:rgba(192,154,83,.13);border:1px solid var(--line);border-radius:99px;padding:3px 11px;font-size:.85rem;color:var(--gold2)}
@media(max-width:520px){.mk-bar{gap:8px}.mk-bar .mk-track{order:3;flex-basis:100%}.mk-bar b{order:1}.mk-bar small{order:2;margin-inline-start:auto}}
@media print{header.site,.tools,.mk-check,.mk-bar .mk-reset{display:none!important}.mk-steps li{break-inside:avoid}}
`;

// ---------- البيانات ----------
const fazl = [
  { q: [3, 97], t: 'الحج ركن من أركان الإسلام على من استطاع إليه سبيلًا.' },
  { h: { book: 'صحيح البخاري', n: 1521, url: 'https://sunnah.com/bukhari:1521', txt: 'من حج لله فلم يرفث ولم يفسق رجع كيوم ولدته أمه' } },
  { h: { book: 'صحيح البخاري', n: 1773, url: 'https://sunnah.com/bukhari:1773', txt: 'العمرة إلى العمرة كفارة لما بينهما، والحج المبرور ليس له جزاء إلا الجنة' } }
];

const anwa = [
  { n: 'التمتع', d: 'أن يعتمر في أشهر الحج ثم يتحلل، ثم يحرم بالحج في نفس السفر. وعلى المتمتع هدي إن لم يكن من حاضري المسجد الحرام، فإن لم يجد صام ثلاثة أيام في الحج وسبعة إذا رجع.' },
  { n: 'الإفراد', d: 'أن يحرم بالحج وحده، فإذا فرغ منه اعتمر إن شاء. ولا هدي عليه في الإفراد.' },
  { n: 'القران', d: 'أن يحرم بالحج والعمرة معًا بأفعال الحج، وعليه هدي كالمتمتع.' }
];

const mawaqit = [
  { n: 'الزمانية', d: 'أشهر الحج المعلومات: شوال وذو القعدة وعشر من ذي الحجة، ويبدأ الإحرام بالحج فيها.' },
  { n: 'المكانية', d: 'ذو الحليفة لأهل المدينة، والجحفة لأهل الشام ومن جاء من جهتهم، وقرن المنازل لأهل نجد، ويلملم لأهل اليمن، ومن كان دون هذه المواقيت فمن حيث أنشأ، وأهل مكة من مكة.' }
];

const umrahSteps = [
  { t: 'الإحرام من الميقات', d: 'الغسل والتطيب قبل الإحرام، ثم لبس إزار ورداء للرجل، والمرأة تلبس ثيابها الساترة بغير زينة ولا نقاب ولا قفازين في قول جمهور أهل العلم. ثم نية الدخول في العمرة والتلبية.', src: 'المواقيت: صحيح البخاري ١٥٢٤' },
  { t: 'التلبية في الطريق', d: 'يستمر المُلبي بالتلبية حتى يصل إلى البيت، ويقطعها عند بدء الطواف. صيغة التلبية الثابتة: «لبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك، لا شريك لك».', src: 'صحيح البخاري ١٥٤٩' },
  { t: 'الطواف سبعًا', d: 'سبعة أشواط حول الكعبة، تبدأ من الحجر الأسود وتنتهي عنده، والبيت عن يسارك. ويُستلم الحجر الأسود ويُقبَّل إن تيسر من غير مزاحمة، وإلا أشار إليه وكبّر.', src: 'قال تعالى: ثم ليقضوا تفثهم وليوفوا نذورهم وليطوفوا بالبيت العتيق — الحج: ٢٩' },
  { t: 'صلاة ركعتين بعد الطواف', d: 'يصلي ركعتين خلف مقام إبراهيم إن تيسر، وإلا في أي موضع من المسجد، ويقرأ فيهما بسورتي الكافرون والإخلاص.', src: 'سنة ثابتة في حجة النبي ﷺ' },
  { t: 'السعي بين الصفا والمروة', d: 'سبعة أشواط، يبدأ بالصفا وينتهي بالمروة، ويُسن للرجل الإسراع بين العلمين الأخضرين.', src: 'قال تعالى: إن الصفا والمروة من شعائر الله… — البقرة: ١٥٨' },
  { t: 'الحلق أو التقصير', d: 'يحلق الرجل رأسه أو يقصّر من جميع نواحيه، والمرأة تقصّر من أطراف شعرها قدر أنملة. وبذلك تتم العمرة.', src: 'قال تعالى: ولا تحلقوا رءوسكم حتى يبلغ الهدي محله — البقرة: ١٩٦' },
  { t: 'التحلل ولبس الثياب', d: 'بالحلق أو التقصير يحل المُعتمر من إحرامه، فيلبس ثيابه ويحل له ما كان محرمًا عليه.' }
];

const hajjDays = [
  { day: 'اليوم الثامن — يوم التروية', steps: [
    { t: 'الإحرام بالحج إن لم يكن محرمًا', d: 'من كان بمكة أحرم بالحج من مكانه، ويُسن له الغسل والتطيب والتلبية.' },
    { t: 'التوجه إلى منى والمبيت بها', d: 'يخرج إلى منى فيصلي بها الظهر والعصر والمغرب والعشاء والفجر قصرًا بلا جمع، ويبيت بها ليلة التاسع.' }
  ]},
  { day: 'اليوم التاسع — يوم عرفة', steps: [
    { t: 'الوقوف بعرفة', d: 'هو الركن الأعظم، ووقته من زوال الشمس يوم عرفة إلى غروبها. ومن أدرك عرفة قبل طلوع فجر يوم النحر فقد أدرك الحج.', src: 'قال ﷺ: «الحج عرفة…» — جامع الترمذي ٨٨٩ (صحّحه الألباني وشاكر)' },
    { t: 'الجمع بين الظهر والعصر', d: 'يصلي الظهر والعصر جمع تقديم قصرًا بأذان واحد وإقامتين، ثم يقف بالدعاء والذكر حتى الغروب.', src: 'قال تعالى: فإذا أفضتم من عرفات فاذكروا الله عند المشعر الحرام — البقرة: ١٩٨' },
    { t: 'المبيت بالمزدلفة', d: 'بعد الغروب يدفع إلى مزدلفة فيصلي بها المغرب والعشاء جمع تأخير، ويبيت بها، ويصلي الفجر، ويقف بالدعاء عند المشعر الحرام.' }
  ]},
  { day: 'اليوم العاشر — يوم النحر', steps: [
    { t: 'رمي جمرة العقبة', d: 'سبع حصيات، كل حصاة تكبيرة، ويكبّر مع كل رمية. ويبدأ الرمي بعد طلوع الفجر، والسنة أن يكون بعد طلوع الشمس.', src: 'قال ﷺ: «لتأخذوا مناسككم» — صحيح مسلم ١٢٩٧ وسنن أبي داود ١٩٧٠' },
    { t: 'الهدي للمتمتع والقارن', d: 'يذبح هدي التمتع أو القران إن كان عليه، ويأكل منه ويهدي ويتصدق. ومن لم يجد صام ثلاثة أيام في الحج وسبعة إذا رجع.', src: 'قال تعالى: فمن تمتع بالعمرة إلى الحج فما استيسر من الهدي… — البقرة: ١٩٦' },
    { t: 'الحلق أو التقصير', d: 'يحلق أو يقصّر، وهو من أسباب التحلل الأول مع رمي الجمرة والهدي.' },
    { t: 'طواف الإفاضة', d: 'هو ركن، ويجوز تأخيره إلى بعد أيام التشريق. وهو طواف الحج الذي لا يتم الحج إلا به.', src: 'قال تعالى: ثم ليقضوا تفثهم… وليطوفوا بالبيت العتيق — الحج: ٢٩' },
    { t: 'السعي بعد طواف الإفاضة', d: 'يسعى بين الصفا والمروة إن لم يكن سعى قبل ذلك في عمرته أو حجه.' },
    { t: 'التحلل الثاني', d: 'بإكمال الطواف والسعي يحل الحاج من كل محظورات الإحرام.' }
  ]},
  { day: 'أيام التشريق — ١١ و١٢ و١٣', steps: [
    { t: 'المبيت بمنى', d: 'يبيت الحاج بمنى ليالي التشريق، ويصلي بها الصلوات قصرًا بلا جمع.' },
    { t: 'رمي الجمرات الثلاث', d: 'بعد زوال الشمس يرمي الجمرة الصغرى ثم الوسطى ثم الكبرى، كل واحدة بسبع حصيات مع التكبير، ويدعو بعد الصغرى والوسطى.', src: 'قال تعالى: واذكروا الله في أيام معدودات… — البقرة: ٢٠٣' },
    { t: 'التعجل أو التأخر', d: 'لمن شاء أن يتعجل في يومين فينفر بعد رمي جمرات اليوم الثاني عشر، ولمن شاء أن يتأخر إلى الثالث عشر، ولا إثم في واحد منهما لمن اتقى.' },
    { t: 'طواف الوداع', d: 'إذا أراد السفر طاف بالبيت سبعًا ثم خرج، وهو آخر ما يفعله الحاج في مكة.' }
  ]}
];

const mahzurat = [
  'حلق شعر الرأس أو تقصيره بغير عذر.',
  'تقليم الأظافر.',
  'استعمال الطيب في البدن أو الثوب بعد الإحرام.',
  'عقد النكاح لنفسه أو لغيره، ويصح منه نكاح غيره على قول جمهور أهل العلم.',
  'الجماع ومقدماته، وهو أعظم المحظورات.',
  'قتل الصيد البري، ويجب فيه الجزاء المذكور في القرآن.',
  'لبس الرجل المخيط على صفة اللباس المعتاد، وتغطية الرأس بما يلاصقه.',
  'الفسوق والجدال في الحج.'
];

const dumaa = [
  { n: 'هدي التمتع والقران', d: 'شاة أو سُبع بدنة أو بقرة، ومن لم يجد صام ثلاثة أيام في الحج وسبعة إذا رجع.' },
  { n: 'فدية الأذى', d: 'من حلق لمرض أو أذى برأسه: صيام ثلاثة أيام، أو صدقة على ستة مساكين، أو ذبح شاة، وهو مخيّر بينها.' },
  { n: 'جزاء الصيد', d: 'مثله من النعم يُحكم به ذوا عدل، أو كفارة طعام مساكين، أو عدل ذلك صيامًا، وهو مخيّر بينها.' },
  { n: 'دم الإحصار', d: 'من مُنع من إتمام النسك فما استيسر من الهدي، ولا يحلق حتى يبلغ الهدي محله.' }
];

const akhta = [
  'تجاوز الميقات بغير إحرام ثم الإحرام من جدة أو من داخل الحرم، والصواب الإحرام من الميقات الذي يمر به.',
  'الطواف أو السعي بسرعة مزاحمة تُؤذي الآخرين وتُخلّ بالأشواط، والصواب الطمأنينة وتحرّي عدد الأشواط.',
  'الرمي قبل زوال الشمس في أيام التشريق، والسنة أن يكون بعد الزوال، ويجوز قبل الزوال في يوم النحر وحده على قول جمهور أهل العلم.',
  'الحلق قبل ذبح الهدي أو قبل الرمي اتباعًا لترتيب غير معتبر، والترتيب المذكور سنة عند الجمهور، فمن أخلّ به صحّ حجه ولا دم عليه عند الأكثر.',
  'الوقوف بعرفة يوم التاسع في غير وقته الشرعي، أو الانصراف قبل الغروب.',
  'تغطية المرأة وجهها بنقاب يلاصق الوجه في الإحرام، والصواب تغطية الرأس وإرخاء الخمار على الوجه دون النقاب.',
  'ترك المبيت بمنى في ليالي التشريق بغير عذر.'
];

const nisa = [
  'المرأة تلبس ما شاءت من الثياب الساترة بغير زينة ولا طيب.',
  'الحائض والنفساء تغتسلان وتحرمان وتقضيان المناسك كلها غير الطواف بالبيت حتى تطهر.',
  'المعتدة والمستحاضة لهما تفصيل يرجع فيه إلى أهل العلم.'
];

// ---------- بناء الصفحة ----------
const ayahBlock = (s, a) => `<div class="d" style="margin:10px 0;padding:10px 12px;border-inline-start:4px solid var(--gold);background:rgba(192,154,83,.08);border-radius:8px"><span class="ayah">﴿ ${esc(ayah(s, a))} ﴾</span><br><small style="color:var(--muted);font-size:.82rem">المصدر: القرآن الكريم، سورة ${SURA[s]}: ${AR(a)} — النص العثماني كما يرد من AlQuran Cloud</small></div>`;
const hadithBlock = h => `<div class="d" style="margin:10px 0;padding:10px 12px;border-radius:8px;background:var(--card);border:1px solid var(--line)"><b>«${esc(h.txt)}»</b><br><small style="color:var(--muted);font-size:.82rem">المصدر: <a href="${h.url}" rel="noopener">${esc(h.book)} ${AR(h.n)}</a> — الترقيم يتبع النسخة الرقمية المنشورة</small></div>`;

const stepItem = (s, i, group) => `<li data-step="${group}-${i}"><label class="mk-check"><input type="checkbox" data-mk="${group}-${i}"><span>تم</span></label><div class="mk-body"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${s.src ? `<p class="mk-src">الدليل: ${esc(s.src)}</p>` : ''}</div></li>`;

const sections = [];
sections.push(`<section id="s1"><h2>فضل الحج والعمرة</h2><p>الحج ركن من أركان الإسلام، يجب مرة واحدة في العمر على من استطاع إليه سبيلًا، والعمرة عبادة مستقلة في أي وقت.</p>${ayahBlock(3, 97)}${fazl.filter(x => x.h).map(x => hadithBlock(x.h)).join('')}</section>`);

sections.push(`<section id="s2"><h2>أنواع النسك الثلاثة</h2><p>الإحرام بالحج على ثلاث صفات، ولكل صفة أحكامها في الهدي والصيام.</p>${ayahBlock(2, 196)}<ul style="margin:12px 0 0;padding-inline-start:20px">${anwa.map(a => `<li style="margin-bottom:10px"><b style="color:var(--gold2)">${esc(a.n)}:</b> ${esc(a.d)}</li>`).join('')}</ul></section>`);

sections.push(`<section id="s3"><h2>المواقيت</h2>${ayahBlock(2, 197)}${ayahBlock(2, 189)}<ul style="margin:12px 0 0;padding-inline-start:20px">${mawaqit.map(m => `<li style="margin-bottom:10px"><b style="color:var(--gold2)">${esc(m.n)}:</b> ${esc(m.d)}</li>`).join('')}</ul>${hadithBlock({ book: 'صحيح البخاري', n: 1524, url: 'https://sunnah.com/bukhari:1524', txt: 'وقّت النبي ﷺ لأهل المدينة ذا الحليفة، ولأهل الشام الجحفة، ولأهل نجد قرن المنازل، ولأهل اليمن يلملم…' })}</section>`);

sections.push(`<section id="s4"><h2>خطوات العمرة</h2><p>سبع خطوات مرتبة، علّم على كل خطوة تُنجزها ليُحفظ تقدمك على جهازك.</p><ol class="mk-steps">${umrahSteps.map((s, i) => stepItem(s, i + 1, 'umrah')).join('')}</ol></section>`);

sections.push(`<section id="s5"><h2>خطوات الحج يومًا بيوم</h2><p>من الثامن إلى الثالث عشر من ذي الحجة، والترتيب كما ورد في حجة النبي ﷺ.</p>${hajjDays.map((d, di) => `<div class="mk-day">${esc(d.day)}</div><ol class="mk-steps">${d.steps.map((s, i) => stepItem(s, i + 1, 'hajj' + (di + 1))).join('')}</ol>`).join('')}</section>`);

sections.push(`<section id="s6"><h2>محظورات الإحرام</h2><p>يمتنع المحرم عن هذه الأمور من حين الإحرام إلى التحلل، والتحلل الأول يحصل بفعل اثنين من ثلاثة عند جمهور أهل العلم: رمي جمرة العقبة، والحلق أو التقصير، وطواف الإفاضة. فإذا فعل اثنين منها حلّ له كل شيء إلا الجماع.</p>${ayahBlock(2, 197)}${ayahBlock(5, 95)}${ayahBlock(5, 96)}<ul style="margin:12px 0 0;padding-inline-start:20px">${mahzurat.map(m => `<li style="margin-bottom:6px">${esc(m)}</li>`).join('')}</ul></section>`);

sections.push(`<section id="s7"><h2>الدماء والفدية والبدل</h2><p>ما يجب على المحرم بسبب ترك واجب أو فعل محظور، وأصله في القرآن.</p>${ayahBlock(2, 196)}<ul style="margin:12px 0 0;padding-inline-start:20px">${dumaa.map(d => `<li style="margin-bottom:10px"><b style="color:var(--gold2)">${esc(d.n)}:</b> ${esc(d.d)}</li>`).join('')}</ul></section>`);

sections.push(`<section id="s8"><h2>أخطاء شائعة</h2><p>أخطاء يتكرر وقوعها، وبيان الصواب فيها على المشهور عند أهل العلم.</p><ul style="margin:12px 0 0;padding-inline-start:20px">${akhta.map(a => `<li style="margin-bottom:10px">${esc(a)}</li>`).join('')}</ul></section>`);

sections.push(`<section id="s9"><h2>أحكام تخص النساء</h2><ul style="margin:12px 0 0;padding-inline-start:20px">${nisa.map(n => `<li style="margin-bottom:10px">${esc(n)}</li>`).join('')}</ul>${hadithBlock({ book: 'سنن أبي داود', n: 1744, url: 'https://sunnah.com/abudawud:1744', txt: 'الحائض والنفساء إذا أتتا على الوقت تغتسلان وتحرمان وتقضيان المناسك كلها غير الطواف بالبيت' })}</section>`);

sections.push(`<section id="s10"><h2>المصادر والمنهج</h2>
<p>نص القرآن الكريم معروض بالنص العثماني الكامل التشكيل من نسخة AlQuran Cloud المستخدمة في المصحف داخل الموقع، وأرقام الآيات مذكورة مع كل نص.</p>
<p>الأحاديث منقولة باختصار على موضع الشاهد (ويُشار إلى الاختصار بثلاث نقاط) من النسخ الرقمية لصحيح البخاري وصحيح مسلم وسنن أبي داود وجامع الترمذي المستخدمة في قسم موسوعة الحديث داخل الموقع، مع رقم الحديث في النسخة الرقمية ورابط الصفحة في sunnah.com حيث تتوفر.</p>
<p>ترتيب المناسك على المشهور عند جمهور أهل العلم، والمسائل الخلافية أُشير إليها بلفظ «عند الجمهور» أو «على قول». وهذا دليل تعليمي لا يُغني عن سؤال عالم أو جهة إفتاء في الحالة الخاصة.</p>
<div class="mk-note"><b>تنبيه:</b> الأرقام في النسخ الرقمية قد تختلف عن ترقيم الطبعات الورقية بحدود حديث أو حديثين، فراجع رقم الحديث في الطبعة التي بين يديك عند التوثيق.</div></section>`);

const toc = [['s1', 'فضل الحج والعمرة'], ['s2', 'أنواع النسك'], ['s3', 'المواقيت'], ['s4', 'خطوات العمرة'], ['s5', 'خطوات الحج يومًا بيوم'], ['s6', 'محظورات الإحرام'], ['s7', 'الدماء والفدية'], ['s8', 'أخطاء شائعة'], ['s9', 'أحكام تخص النساء'], ['s10', 'المصادر والمنهج']];

const head = (title, desc, canonical, extraHead) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} | نور الإسلام</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#0d2a22">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="نور الإسلام"><meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="article">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${B}assets/og-noor-v106.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icon.svg">
<link rel="stylesheet" href="../noor-search-v418.css?v=419">
<link rel="stylesheet" href="../noor-upgrade-v418.css?v=426">
<link rel="stylesheet" href="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.css?v=473">
<style>${baseCss}${extraCss}</style>
${extraHead || ''}
</head>`;

const header = `<body class="">
<div id="progress"></div>
<header class="site"><div class="bar">
<a class="brand" href="../"><i class=ni-hilal></i> نور الإسلام</a>
<nav><a href="../">الرئيسية</a><a href="../quran/">المصحف</a><a href="../quran/read/">القارئ</a><a href="../reciters/">القراء</a><a href="../library/">المكتبة</a></nav>
<div class="tools">
<button type="button" data-noor-search aria-label="بحث" title="بحث (Ctrl+K)"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg></button>
<button type="button" data-act="down" aria-label="تصغير الخط" title="تصغير الخط">أ-</button>
<button type="button" data-act="up" aria-label="تكبير الخط" title="تكبير الخط">أ+</button>
<button type="button" data-act="theme" aria-label="الوضع الليلي" title="الوضع الليلي"><i class=ni-moon></i></button>
<button type="button" data-act="share" aria-label="مشاركة" title="مشاركة">⤴</button>
<button type="button" data-act="print" aria-label="طباعة" title="طباعة">⎙</button>
</div></div></header>`;

const scripts = `<script>
(function(){var d=document,key='noor-manasik-v1';
var boxes=[].slice.call(d.querySelectorAll('input[data-mk]'));
function load(){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch(e){return {}}}
function save(o){try{localStorage.setItem(key,JSON.stringify(o))}catch(e){}}
var st=load();
boxes.forEach(function(b){var id=b.getAttribute('data-mk');if(st[id]){b.checked=true;b.closest('li').classList.add('done')}});
function upd(){var o={};boxes.forEach(function(b){if(b.checked)o[b.getAttribute('data-mk')]=1});save(o);
var n=boxes.filter(function(b){return b.checked}).length,p=boxes.length?Math.round(n*100/boxes.length):0;
var f=d.getElementById('mkFill'),c=d.getElementById('mkCount');var ar=function(x){try{return Number(x).toLocaleString('ar-EG')}catch(e){return x}};if(f)f.style.width=p+'%';if(c)c.textContent='أنجزت '+ar(n)+' من '+ar(boxes.length)+' خطوة';}
boxes.forEach(function(b){b.addEventListener('change',function(){b.closest('li').classList.toggle('done',b.checked);upd()})});
var r=d.getElementById('mkReset');if(r)r.addEventListener('click',function(){boxes.forEach(function(b){b.checked=false;b.closest('li').classList.remove('done')});upd()});
upd();
var a=d.querySelectorAll('[data-act]');
a.forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-act');
if(t==='theme'){var cur=d.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';d.documentElement.setAttribute('data-theme',cur);localStorage.setItem('theme',cur);b.innerHTML=cur==='dark'?'<i class=ni-sun></i>':'<i class=ni-moon></i>'}
if(t==='up'||t==='down'){var c=parseFloat(localStorage.getItem('fs')||'1');c=t==='up'?Math.min(1.45,c+0.06):Math.max(0.88,c-0.06);localStorage.setItem('fs',c);d.documentElement.style.setProperty('--fs',(1.12*c).toFixed(2)+'rem')}
if(t==='share'){if(navigator.share){navigator.share({title:d.title,url:location.href}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(location.href)}}
if(t==='print'){print()}
})});
var th=localStorage.getItem('theme');if(th==='dark')d.documentElement.setAttribute('data-theme','dark');
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){var l=d.querySelector('.toc a[href="#'+e.target.id+'"]');if(!l)return;if(e.isIntersecting){d.querySelectorAll('.toc a').forEach(function(x){x.classList.remove('active')});l.classList.add('active')}})},{rootMargin:'-70px 0px -70% 0px'}):null;
if(io)d.querySelectorAll('article section[id]').forEach(function(s){io.observe(s)});
})();
</script>
<script src="../noor-search-v418.js?v=419" defer></script>
<script src="../noor-upgrade-v418.js?v=426" defer></script>
<script src="https://mo444444444444444-coder.github.io/HOKSH/noor-mobile-tools-v421.js?v=473" defer></script></body></html>`;

const canonical = B + 'manasik/';
const title = 'دليل المناسك: الحج والعمرة خطوة بخطوة';
const desc = 'دليل مرتب للمناسك: أنواع النسك، المواقيت، خطوات العمرة والحج يومًا بيوم بعلامات إنجاز، محظورات الإحرام، الدماء والفدية، وأخطاء شائعة، بأدلة من القرآن والسنة.';

const body = `${header}
<main><div class="wrap">
<div class="crumbs"><a href="../">الرئيسية</a><span>›</span><a href="../bab/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9-%D9%88%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%AF%D8%A7%D8%AA/">باب الصلاة والعبادات</a><span>›</span><span>دليل المناسك</span></div>
<h1>دليل المناسك: الحج والعمرة خطوة بخطوة</h1>
<div class="meta"><span class="chip">مدة القراءة: ١٢ دقيقة</span><span class="chip">قسم جديد</span><span class="chip">أدلة موثقة</span></div>
<div class="intro">دليل تعليمي مرتب يبدأ من الميقات وينتهي بطواف الوداع: أنواع النسك، مواقيت الإحرام، خطوات العمرة، وخطوات الحج يومًا بيوم مع علامات إنجاز تُحفظ على جهازك.</div>
<div class="mk-tags"><span>عمرة في ٧ خطوات</span><span>حج في ٤ أيام</span><span>محظورات الإحرام</span><span>الدماء والفدية</span><span>أحكام النساء</span></div>
<div class="mk-bar"><b>تقدمك</b><div class="mk-track"><div class="mk-fill" id="mkFill"></div></div><small id="mkCount">أنجزت ٠ من ٠ خطوة</small><button type="button" class="mk-reset" id="mkReset">إعادة الضبط</button></div>
<nav class="toc" aria-label="محتويات الدليل"><h2>محتويات الدليل</h2><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>
<article>${sections.join('\n')}</article>
<p style="margin:22px 0;color:var(--muted);font-size:.9rem">للمزيد: <a href="../topic/%D8%A3%D8%B1%D9%83%D8%A7%D9%86-%D8%A7%D9%84%D8%AD%D8%AC-%D9%88%D9%88%D8%A7%D8%AC%D8%A8%D8%A7%D8%AA%D9%87-%D9%88%D8%B3%D9%86%D9%86%D9%87/">أركان الحج وواجباته وسننه</a> · <a href="../adhan/">مواقيت الصلاة</a> · <a href="../">الرئيسية</a></p>
</div></main>
${scripts}`;

fs.mkdirSync(path.join(ROOT, 'manasik'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'manasik/index.html'), head(title, desc, canonical) + body, 'utf8');
console.log('manasik/index.html', fs.statSync(path.join(ROOT, 'manasik/index.html')).size, 'bytes');
