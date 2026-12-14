# -*- coding: utf-8 -*-
"""مصادر موثّقة من داخل الريبو نفسه: نص القرآن العثماني، ومتون الأحاديث مع درجتها.
يُستخدم لتوليد صفحات مواضيع جديدة بنصوص مقتبسة حرفيًا (آيات/أحاديث) لا يُكتب منها شيء من الذاكرة."""
import json, os, re, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://mo444444444444444-coder.github.io/HOKSH/'

SURA = {1:'الفاتحة',2:'البقرة',3:'آل عمران',4:'النساء',5:'المائدة',6:'الأنعام',7:'الأعراف',8:'الأنفال',9:'التوبة',10:'يونس',11:'هود',12:'يوسف',13:'الرعد',14:'إبراهيم',15:'الحجر',16:'النحل',17:'الإسراء',18:'الكهف',19:'مريم',20:'طه',21:'الأنبياء',22:'الحج',23:'المؤمنون',24:'النور',25:'الفرقان',26:'الشعراء',27:'النمل',28:'القصص',29:'العنكبوت',30:'الروم',31:'لقمان',32:'السجدة',33:'الأحزاب',34:'سبأ',35:'فاطر',36:'يس',37:'الصافات',38:'ص',39:'الزمر',40:'غافر',41:'فصلت',42:'الشورى',43:'الزخرف',44:'الدخان',45:'الجاثية',46:'الأحقاف',47:'محمد',48:'الفتح',49:'الحجرات',50:'ق',51:'الذاريات',52:'الطور',53:'النجم',54:'القمر',55:'الرحمن',56:'الواقعة',57:'الحديد',58:'المجادلة',59:'الحشر',60:'الممتحنة',61:'الصف',62:'الجمعة',63:'المنافقون',64:'التغابن',65:'الطلاق',66:'التحريم',67:'الملك',68:'القلم',69:'الحاقة',70:'المعارج',71:'نوح',72:'الجن',73:'المزمل',74:'المدثر',75:'القيامة',76:'الإنسان',77:'المرسلات',78:'النبأ',79:'النازعات',80:'عبس',81:'التكوير',82:'الانفطار',83:'المطففين',84:'الانشقاق',85:'البروج',86:'الطارق',87:'الأعلى',88:'الغاشية',89:'الفجر',90:'البلد',91:'الشمس',92:'الليل',93:'الضحى',94:'الشرح',95:'التين',96:'العلق',97:'القدر',98:'البينة',99:'الزلزلة',100:'العاديات',101:'القارعة',102:'التكاثر',103:'العصر',104:'الهمزة',105:'الفيل',106:'قريش',107:'الماعون',108:'الكوثر',109:'الكافرون',110:'النصر',111:'المسد',112:'الإخلاص',113:'الفلق',114:'الناس'}

_ayat_cache = {}
def ayah(s, a):
    """نص الآية حرفيًا من ملفات المصحف في الريبو (نص عثماني)."""
    if s not in _ayat_cache:
        with open(os.path.join(ROOT, 'quran/data/text/%03d.json' % s), encoding='utf-8') as f:
            _ayat_cache[s] = json.load(f)
    t = _ayat_cache[s][a - 1]
    t = re.sub(r'[\u06de\u06e9\u06dd\u06e8\u06e6\u06e7]', '', t)
    return re.sub(r'\s+', ' ', t).strip()

def A(s, a, extra=''):
    """ماركب آية: نص + مرجع."""
    t = ayah(s, a)
    return ('<span class="ayah">﴿%s﴾<span class="ref">%s %s</span></span>%s'
            % (html.escape(t), SURA[s], ARNUM(a), extra))

def AY(s, a):  # نص الآية وحده
    return '﴿%s﴾' % ayah(s, a)

AR = '٠١٢٣٤٥٦٧٨٩'
def ARNUM(n):
    return ''.join(AR[int(c)] for c in str(n))

# ---------- الأحاديث ----------
_BOOKS = [
    ('hadith/data/sahih-v2.json', 'b'),
    ('hadith/data/sahih-extra-v1.json', 'b'),
    ('hadith/data/sunan/abudawud-v1.json', None),
    ('hadith/data/sunan/tirmidhi-v1.json', None),
    ('hadith/data/sunan/nasai-v1.json', None),
    ('hadith/data/sunan/ibnmajah-v1.json', None),
]
_KEY = {'abudawud': ('abudawud', 'أبو داود', 'سنن أبي داود'),
        'tirmidhi': ('tirmidhi', 'الترمذي', 'جامع الترمذي'),
        'nasai': ('nasai', 'النسائي', 'سنن النسائي'),
        'ibnmajah': ('ibnmajah', 'ابن ماجه', 'سنن ابن ماجه'),
        'bukhari': ('bukhari', 'البخاري', 'صحيح البخاري'),
        'muslim': ('muslim', 'مسلم', 'صحيح مسلم'),
        'nawawi': ('nawawi', 'النووي', 'الأربعون النووية'),
        'riyad': ('riyad', 'رياض الصالحين', 'رياض الصالحين')}

_hadith = None
def hadiths():
    """dict[(book, n)] -> {text, grade, chapter, bookname}"""
    global _hadith
    if _hadith is not None:
        return _hadith
    out = {}
    for path, bkey in _BOOKS:
        with open(os.path.join(ROOT, path), encoding='utf-8') as f:
            d = json.load(f)
        default_book = os.path.basename(path).split('-')[0]
        default_book = {'sahih': 'bukhari', 'abu': 'abudawud'}.get(default_book, default_book)
        for it in d['items']:
            b = it.get(bkey) if bkey else None
            b = str(b or default_book).lower()
            b = {'abu': 'abudawud', 'ibnmajah': 'ibnmajah'}.get(b, b)
            out[(b, it['n'])] = {'text': it.get('t', ''), 'grade': it.get('g', ''), 'chapter': it.get('c', ''),
                                 'bookname': it.get('bn') or _KEY.get(b, (b, b, b))[2]}
    _hadith = out
    return out

TASHKEEL = re.compile('[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u06df\u06e0-\u06e8\u06ea-\u06ed]')
def norm(s):
    s = html.unescape(s)
    s = TASHKEEL.sub('', s)
    s = s.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ٱ', 'ا')
    s = s.replace('ى', 'ي').replace('ة', 'ه')
    s = re.sub(r'[^\w\u0621-\u064a0-9 ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()

def H(book, n, quote=None, extra=''):
    """ماركب حديث: نص حرفي من الريبو + المرجع والدرجة.
    quote: مقطع من المتن يُتحقق أنه موجود حرفيًا داخل الحديث؛ لو None يُعرض المتن كاملًا."""
    h = hadiths().get((book, n))
    if not h:
        raise KeyError('hadith not found: %s %s' % (book, n))
    body = quote if quote else h['text']
    if quote and norm(quote) not in norm(h['text']):
        raise ValueError('QUOTE NOT FOUND in %s %s: %s' % (book, n, quote[:80]))
    url = 'https://sunnah.com/%s:%d' % (_KEY[book][0], n)
    grade = h['grade']
    return ('<span class="hadith">«%s»<span class="ref">%s %s%s</span></span>%s'
            % (html.escape(body), _KEY[book][2], ARNUM(n), (' — ' + html.escape(grade)) if grade else '', extra))

def find(term, limit=12, books=None):
    """بحث في متون الأحاديث المخزّنة."""
    t = norm(term)
    out = []
    for (b, n), h in hadiths().items():
        if books and b not in books:
            continue
        if t in norm(h['text']):
            out.append((b, n, h['grade'], h['text'][:160]))
            if len(out) >= limit:
                break
    return out

def V(s, a, kw):
    """تحقق من أن الآية (s:a) تحتوي الكلمة المميزة kw — حماية من خطأ رقم الآية."""
    if norm(kw) not in norm(ayah(s, a)):
        raise ValueError('AYAH CHECK FAILED %d:%d for %s' % (s, a, kw))
    return True

if __name__ == '__main__':
    import sys
    if len(sys.argv) > 1:
        for r in find(' '.join(sys.argv[1:]), limit=15):
            print(r[0], r[1], '|', r[2], '|', r[3])
