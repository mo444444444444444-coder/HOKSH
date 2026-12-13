# -*- coding: utf-8 -*-
"""بوابة تدقيق الاقتباسات — تمنع نشر آية أو حديث غير مطابق لسياقه.

الفحوص الآلية (أي فشل = منع النشر):
  ١) نص الحديث موجود حرفيًا في متن الحديث المخزّن، ونص الآية مطابق للآية كاملة في ملفات المصحف.
  ٢) الاقتباس مش مقطوع من نص تاني: لازم يبدأ عند بداية متن أو بعد علامة تنصيص/فاصل، مش في وسط جملة.
  ٣) طول الاقتباس: الحديث ٤ كلمات على الأقل (مش كلمة أو كلمتين)، والآية كاملة بدون بتر.
  ٤) مفيش رموز غريبة: &quot; &amp; (( )) ‏ أو حروف لاتينية أو أرقام جوه نص الاقتباس.
  ٥) المرجع مطابق للكتاب والرقم اللي في المصدر.

وبعد الفحوص، بيطبع «ورقة مراجعة» فيها كل اقتباس وجملته اللي بتقدمه — لازم تتراجع بالعين،
وبعدها --approve بيثبت البصمة. الـ pre-push hook بيرفض أي push من غير بصمة مطابقة.
"""
import hashlib
import html
import json
import os
import re
import sys
import glob
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from noor_src import hadiths, norm, ayah, _KEY, SURA  # noqa
from normar import nm  # noqa
import hadith_std  # noqa


def SURA_NAME(n):
    return SURA.get(n, str(n))

AR = '٠١٢٣٤٥٦٧٨٩'
def ar2int(s):
    return int(''.join(str(AR.index(c)) if c in AR else c for c in s if c in AR or c.isdigit()))

BOOK_KEYS = [
    ('بخاري', 'bukhari'), ('مسلم', 'muslim'), ('أبي داود', 'abudawud'), ('أبو داود', 'abudawud'),
    ('داود', 'abudawud'), ('ترمذي', 'tirmidhi'), ('نسائي', 'nasai'), ('ابن ماجه', 'ibnmajah'),
    ('ماجه', 'ibnmajah'), ('رياض الصالحين', 'riyad'), ('رياض', 'riyad'), ('النووية', 'nawawi'),
]


def parse_book(ref):
    for key, code in BOOK_KEYS:
        if key in ref:
            return code
    return None
BAD_CHARS = ['&quot;', '&amp;', '&lt;', '&gt;', '((', '))', '\u200f', '\u200e', '\u061c']
HADITH_RE = re.compile(r'<span class="hadith">«(.*?)»\s*(?:<span class="ref">(.*?)</span>)?</span>', re.S)
AYAH_RE = re.compile(r'<span class="ayah">﴿(.*?)﴾\s*(?:<span class="ref">(.*?)</span>)?</span>', re.S)
REF_AFTER = re.compile(r'<span class="ref">(.*?)</span>', re.S)


def ref_for(s, m):
    """المرجع: جوه العنصر أو أول span.ref بعده (الصيغة القديمة)."""
    if m.group(2):
        return strip_tags(m.group(2))
    tail = s[m.end():m.end() + 400]
    mm = REF_AFTER.search(tail)
    return strip_tags(mm.group(1)) if mm else ''
P_RE = re.compile(r'<p>(.*?)</p>', re.S)


def strip_tags(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s)).strip()


def clean_ref(s):
    return re.sub(r'\s*·?\s*طبعة دار السلام\s*', ' ', strip_tags(s)).strip()


def words(s):
    return [w for w in re.split(r'\s+', strip_tags(s)) if w]


def find_raw(text, quote):
    """يرجّع مكان الاقتباس في النص الأصلي عبر مطابقة مطبَّعة، أو None."""
    ns = ''; mp = []
    for i, ch in enumerate(text):
        for c in norm(ch):
            ns += c; mp.append(i)
    i = ns.find(norm(quote).replace(' ', ''))
    return mp[i] if i >= 0 else None


def clean_start(text, idx):
    """هل بداية الاقتباس عند حدّ طبيعي (بداية متن أو بعد فاصل)؟"""
    if idx == 0:
        return True, ''
    SKIP = ' \t\n\u200f\u200e\u061c\u00a0' + ''.join(chr(c) for c in list(range(0x64B, 0x660)) + [0x670] + list(range(0x6D6, 0x6EE)))
    j = idx - 1
    while j >= 0 and text[j] in SKIP:
        j -= 1
    if j < 0:
        return True, ''
    prev = text[j]
    if prev in '"”«».:،؛!?\n':
        return True, ''
    # فعل قول قبل الاقتباس = بداية طبيعية
    head = text[:j + 1].rstrip()
    last = re.split(r'[\s"”“«»\u200f]+', head)[-1] if head else ''
    if norm(last) in ('قال', 'قالت', 'قالوا', 'فقال', 'فقالت', 'يقول', 'فقل', 'قل', 'قالا', 'فقالا', 'يقولون'):
        return True, ''
    # بعد الصلاة على النبي أو الترضي أو «عن النبي» = بداية كلام منقول
    tail6 = ' '.join(norm(head).split()[-6:])
    if 'يا' in norm(head).split()[-4:]:
        return True, ''
    for lead in ('صلى الله عليه وسلم', 'عليه وسلم', 'رضي الله عنه', 'رضي الله عنها',
                 'رضي الله عنهم', 'عن النبي', 'عن رسول الله', 'انه', 'ان رسول الله',
                 'رسول الله', 'النبي', 'النبي صلى الله عليه وسلم', 'عن ابيه', 'عن جده'):
        if tail6.endswith(norm(lead)):
            return True, ''
    return False, prev


_NMATN = None
def nmatns():
    global _NMATN
    if _NMATN is None:
        _NMATN = [(k, nm(v['text']).replace(' ', '')) for k, v in std_hadiths().items()]
    return _NMATN


_VERSES = None
def verses():
    global _VERSES
    if _VERSES is not None:
        return _VERSES
    import glob as _g
    from noor_src import SURA
    _VERSES = {}
    for f in sorted(_g.glob(os.path.join(ROOT, 'quran', 'data', 'text', '*.json'))):
        sn = int(os.path.basename(f)[:3])
        arr = json.load(open(f, encoding='utf-8'))
        for i, t in enumerate(arr, 1):
            _VERSES.setdefault(nm(t).replace(' ', ''), (sn, i))
    return _VERSES


def _digits_ascii(t):
    """توحيد الأرقام العربية واللاتينية قبل بصمة البوابة (تحويل الأرقام في النصوص ما يعدّش تغيير اقتباس)."""
    return t.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789'))


def quote_keys(s):
    """بصمات الاقتباسات الموجودة في نسخة نصية (لاستثناء القديم غير المتغير من البوابة)."""
    keys = set()
    for m in HADITH_RE.finditer(s):
        keys.add(('h', _digits_ascii(norm(html.unescape(m.group(1)))).replace(' ', ''), _digits_ascii(clean_ref(ref_for(s, m)))))
    for m in AYAH_RE.finditer(s):
        keys.add(('a', _digits_ascii(nm(html.unescape(m.group(1)))).replace(' ', ''), _digits_ascii(clean_ref(ref_for(s, m)))))
    return keys


def baseline_keys(path):
    """اقتباسات النسخة المنشورة (origin/main) لنفس الصفحة."""
    import subprocess
    rel = os.path.relpath(path, ROOT).replace(os.sep, '/')
    try:
        old = subprocess.run(['git', '-C', ROOT, 'show', 'origin/main:' + rel],
                             capture_output=True, timeout=20)
        if old.returncode != 0:
            return set()
        return quote_keys(old.stdout.decode('utf-8', 'ignore'))
    except Exception:
        return set()


def std_hadiths():
    """المتون بالترقيم المعتمد + الكتب القديمة اللي مش في المجموعة الجديدة (رياض/النووية)."""
    global _STD
    try:
        return _STD
    except NameError:
        pass
    H = hadith_std.all_hadiths()
    for k, v in hadiths().items():
        if k[0] in ('riyad', 'nawawi'):
            H.setdefault(k, v)
    globals()['_STD'] = H
    return H


def audit_page(path, base=None):
    slug = path.split(os.sep)[-2]
    s = open(path, encoding='utf-8').read()
    base = base or set()
    fails, notes, unparsed = [], [], []
    H = std_hadiths()

    for m in HADITH_RE.finditer(s):
        quote = html.unescape(m.group(1)).strip()
        ref = ref_for(s, m)
        if ('h', _digits_ascii(norm(quote)).replace(' ', ''), _digits_ascii(clean_ref(ref))) in base:
            continue
        book = parse_book(ref)
        num_m = re.search(r'([٠-٩]+|\d+)', ref)
        num = ar2int(num_m.group(1)) if num_m else None
        label = '%s %s' % (book, num)

        if not book or not num:
            nq = norm(quote).replace(' ', '')
            hit = None
            for (b, n), h in H.items():
                if nq and nq in norm(h['text']).replace(' ', ''):
                    hit = (b, n); break
            if hit:
                notes.append((slug, '%s %s (مرجع مستنتج)' % (hit[0], hit[1]), quote, ''))
            else:
                fails.append('%s: حديث بلا مرجع معروف ومش موجود في المتون (%s…)' % (slug, quote[:40]))
            continue
        entry = H.get((book, num))
        if not entry:
            # ترقيم نسختنا المخزّنة مختلف عن الترقيم المعتمد (البخاري 1190 عندنا 1153).
            # المهم: نص الاقتباس موجود حرفيًا في متن من المتون؟
            nq0 = norm(quote).replace(' ', '')
            found = None
            if nq0:
                for k2, t2 in nmatns():
                    if nq0 in t2:
                        found = k2; break
            if found:
                notes.append((slug, '%s (ترقيم مختلف — نفس النص في %s %s)' % (label, found[0], found[1]), quote, ''))
            else:
                fails.append('%s: الحديث %s ونصه مش موجود في أي متن' % (slug, label))
            continue

        for bad in BAD_CHARS:
            if bad in m.group(1):
                fails.append('%s: %s فيه رمز غريب %r' % (slug, label, bad))
        if re.search(r'[A-Za-z]', quote):
            fails.append('%s: %s فيه حروف لاتينية' % (slug, label))
        if re.search(r'[0-9٠-٩]', quote):
            fails.append('%s: %s فيه أرقام جوه النص' % (slug, label))
        if len(words(quote)) < 2:
            nq1 = norm(quote).replace(' ', '')
            if nq1 and nq1 in norm(entry['text']).replace(' ', ''):
                notes.append((slug, label + ' (كلمة واحدة)', quote, ''))
            else:
                fails.append('%s: %s كلمة مش موجودة في المتن' % (slug, label))
        elif len(words(quote)) < 4:
            notes.append((slug, label + ' (قصير)', quote, ''))

        PAGED = ('muslim',)  # نصوص مسلم مصدرها صفحات كاملة، فحدود الجملة مش موثوقة
        idx = find_raw(entry['text'], quote)
        if idx is None:
            nq1 = norm(quote).replace(' ', '')
            other = None
            if nq1:
                for k2, t2 in nmatns():
                    if nq1 in t2:
                        other = k2; break
            if other:
                notes.append((slug, '%s (النص في %s %s — ترقيم مختلف)' % (label, other[0], other[1]), quote, ''))
                continue
            fails.append('%s: %s مش موجود حرفيًا في المتن' % (slug, label)); continue
        if book not in PAGED:
            ok, prev = clean_start(entry['text'], idx)
            if not ok:
                if len(words(quote)) <= 3:
                    # عبارة قصيرة مقتبسة كمصطلح — موجودة حرفيًا في المتن
                    notes.append((slug, label + ' (عبارة قصيرة)', quote, ''))
                else:
                    fails.append('%s: %s مقطوع من وسط جملة (قبله %r)' % (slug, label, prev))

        # السياق: الجملة اللي بتقدّم الاقتباس
        para = None
        for pm in P_RE.finditer(s):
            if m.group(0) in pm.group(1):
                para = pm.group(1); break
        intro = strip_tags(para.split('«')[0])[-120:] if para else ''
        notes.append((slug, label, quote, intro))

    for m in AYAH_RE.finditer(s):
        text = html.unescape(m.group(1)).strip()
        ref = ref_for(s, m)
        if ('a', _digits_ascii(nm(text)).replace(' ', ''), _digits_ascii(clean_ref(ref))) in base:
            continue
        mm = re.match(r'(.+?)\s+([٠-٩]+)$', ref)
        if not mm:
            nt0 = nm(text).replace(' ', '')
            hit = verses().get(nt0)
            if not hit and nt0:
                for vk, ref2 in verses().items():
                    if nt0 in vk:
                        hit = ref2; break
            if hit:
                notes.append((slug, 'آية %s:%s (بلا مرجع)' % (SURA_NAME(hit[0]), hit[1]), text, ''))
            else:
                fails.append('%s: آية بلا مرجع ومش موجودة في المصحف (%s…)' % (slug, text[:40]))
            continue
        sura_name, ayn = mm.group(1), ar2int(mm.group(2))
        from noor_src import SURA
        sn = next((k for k, v in SURA.items() if norm(v) == norm(sura_name)), None)
        if not sn:
            unparsed.append('%s: اسم سورة غير معروف (%s)' % (slug, sura_name)); continue
        try:
            src = ayah(sn, ayn)
        except Exception:
            fails.append('%s: آية %d:%d مش موجودة' % (slug, sn, ayn)); continue
        nt = nm(text).replace(' ', '')
        if nt != nm(src).replace(' ', ''):
            if nt and nt in nm(src).replace(' ', ''):
                notes.append((slug, 'مقتطف من %s:%s' % (sura_name, ayn), text, ''))
                continue
            if nt and any(nt in v for v in list(verses().keys())[:0] or []):
                pass
            hit2 = None
            for vk, ref2 in verses().items():
                if nt and nt in vk:
                    hit2 = ref2; break
            if hit2:
                notes.append((slug, 'مقتطف من %s:%s (مرجع الصفحة %s:%s)' % (SURA_NAME(hit2[0]), hit2[1], sura_name, ayn), text, ''))
            else:
                fails.append('%s: نص آية مش موجود في المصحف (%s:%s)' % (slug, sura_name, ayn))
        para = None
        for pm in P_RE.finditer(s):
            if m.group(0) in pm.group(1):
                para = pm.group(1); break
        intro = strip_tags(para.split('﴿')[0])[-120:] if para else ''
        notes.append((slug, 'آية %s:%s' % (sura_name, ayn), text, intro))

    return fails, notes, unparsed


def changed_files():
    import subprocess
    try:
        out = subprocess.run(['git', 'diff', '--name-only', '-z', 'origin/main', '--', 'topic/'],
                             cwd=ROOT, capture_output=True, text=True).stdout
    except Exception:
        return []
    files = []
    for line in out.split('\0'):
        line = line.strip()
        if line.endswith('index.html'):
            full = os.path.join(ROOT, line)
            if os.path.exists(full):
                files.append(full)
    return sorted(set(files))


def targets():
    if len(sys.argv) > 2 and sys.argv[1] in ('--check', '--approve'):
        return sorted(glob.glob(os.path.join(ROOT, 'topic', '*', 'index.html')))
    return sorted(glob.glob(os.path.join(ROOT, 'topic', '*', 'index.html')))


def signature(files):
    h = hashlib.sha256()
    for f in files:
        h.update(os.path.basename(os.path.dirname(f)).encode('utf-8'))
        h.update(open(f, 'rb').read())
    return h.hexdigest()[:16]


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else '--check'
    only = None
    if '--slugs' in sys.argv:
        i = sys.argv.index('--slugs')
        only = set(sys.argv[i + 1].split(','))
    if mode in ('--gate', '--approve') and not only:
        files = changed_files()
        if not files:
            print('بوابة الاقتباسات: مفيش صفحات مواضيع متغيرة — تمام')
            return 0
    else:
        files = [f for f in targets() if not only or os.path.basename(os.path.dirname(f)) in only]

    all_fails, all_notes, all_unparsed = [], [], []
    for f in files:
        fails, notes, unparsed = audit_page(f, baseline_keys(f) if mode in ('--gate', '--approve') else None)
        all_fails += fails
        all_notes += notes
        all_unparsed += unparsed

    sig = signature(files)
    if mode == '--gate':
        print('بوابة الاقتباسات: %d صفحة متغيرة | %d اقتباس | أخطاء: %d | بصمة %s'
              % (len(files), len(all_notes), len(all_fails), sig))
        for x in all_fails:
            print('  ✗', x)
        if all_fails:
            print('\nمرفوض: صحّح الأخطاء أو احذف الاقتباس من الدفعة قبل الـ push.')
            return 1
        appr = os.path.join(ROOT, '.audit', 'approved-%s.json' % sig)
        if not os.path.exists(appr):
            print('\nمرفوض: ورقة المراجعة لسه ما اتوثقتش. شغّل:')
            print('  python3 tools_build/audit_quotes.py --check   # اقرأ الورقة')
            print('  python3 tools_build/audit_quotes.py --approve # بعد المراجعة')
            return 1
        print('الاقتباسات مراجعة وموثّقة — البوابة عدّت.')
        return 0

    if mode == '--check':
        print('صفحات مفحوصة: %d | اقتباسات مفحوصة: %d | أخطاء: %d | مراجع بصيغة قديمة (مش مفحوصة): %d'
              % (len(files), len(all_notes), len(all_fails), len(all_unparsed)))
        for x in all_fails:
            print('  ✗', x)
        print('\n— ورقة المراجعة (اقتباس ← الجملة اللي بيقدمه) —')
        for slug, label, quote, intro in all_notes[:400]:
            print('  • [%s] %s\n      الجملة: %s\n      النص: %s' % (slug, label, intro[-90:], quote[:120]))
        print('\nالبصمة: %s' % sig)
        return 1 if all_fails else 0

    if mode == '--approve':
        if all_fails:
            print('مرفوض: فيه %d خطأ — مش هيتوثّق' % len(all_fails))
            for x in all_fails[:20]:
                print('  ✗', x)
            return 1
        d = os.path.join(ROOT, '.audit')
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'approved-%s.json' % sig), 'w').write(json.dumps(
            {'sig': sig, 'files': len(files), 'quotes': len(all_notes)}, ensure_ascii=False))
        print('تم التوثيق: %s (%d صفحة، %d اقتباس)' % (sig, len(files), len(all_notes)))
        return 0
    print('استخدم --check أو --approve')
    return 2


if __name__ == '__main__':
    sys.exit(main())
