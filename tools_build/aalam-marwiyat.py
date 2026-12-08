# -*- coding: utf-8 -*-
"""يضيف لكل صفحة علم ورد اسمه في إسناد أحاديث الموقع قسمًا بنصوص أحاديث حرفية من ملفات الريبو."""
import json, re, os, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = ['hadith/data/sahih-v2.json','hadith/data/sunan/ibnmajah-v1.json',
         'hadith/data/sunan/tirmidhi-v1.json','hadith/data/sunan/abudawud-v1.json',
         'hadith/data/sunan/nasai-v1.json']
BOOK = {'bukhari':'صحيح البخاري','muslim':'صحيح مسلم','ibnmajah':'سنن ابن ماجه',
        'tirmidhi':'سنن الترمذي','abudawud':'سنن أبي داود','nasai':'سنن النسائي','nawawi':'رياض الصالحين'}
AR = str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩')
def ar(n): return str(n).translate(AR)

def norm(s):
    s = re.sub(r'[\u064B-\u0652\u0670\u06D6-\u06ED]', '', s)
    s = s.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي').replace('ة','ه')
    return re.sub(r'\s+',' ', s).strip()

MARK = re.compile(r'(قَالَ رَسُولُ اللَّهِ|أَنَّ رَسُولَ اللَّهِ|عَنِ النَّبِيِّ|أَنَّ النَّبِيَّ|قَالَ النَّبِيُّ|عَنْ رَسُولِ اللَّهِ)')
CONN = 'عن|قال|قالت|حدثنا|حدثني|أخبرنا|أخبرني|أن|أنه|انه|سمع|سمعت|يقول|يحدث|رضي|وهو|ثم|قالا|قالوا|نا|انبأنا|نبأنا|ذكر|يذكر'

def split_isnad(t):
    t = t or ''
    m = MARK.search(t)
    return (t[:m.start()], t[m.start():]) if m else (t[:400], t[400:])

def load_items():
    out = []
    for f in FILES:
        d = json.load(open(os.path.join(ROOT, f), encoding='utf-8'))
        src = os.path.basename(f).split('-')[0]
        for x in d['items']:
            if not isinstance(x, dict): continue
            isn, _ = split_isnad(x.get('t',''))
            b = x.get('b') or src
            out.append(dict(book=b, bn=x.get('bn') or BOOK.get(b, b), n=x.get('n'), c=x.get('c',''),
                            t=x.get('t',''), g=x.get('g',''), isn=norm(isn)))
    return out

ITEMS = load_items()

def hadiths_for(name, limit=3):
    n = norm(name)
    if len(n.split()) < 2: return []
    pat = re.compile(r'(?:^|[\s،])عن\s+' + re.escape(n) + r'(?=\s(?:' + CONN + r')\b|[\s،]|$)')
    found = []
    for it in ITEMS:
        if n not in it['isn']: continue
        if not pat.search(it['isn']): continue
        if len(it['t']) > 800: continue
        if not it['n']: continue
        found.append(it)
    found.sort(key=lambda it: (0 if it['book'] in ('bukhari','muslim') else 1, len(it['t'])))
    seen, out = set(), []
    for it in found:
        k = (it['book'], it['n'])
        if k in seen: continue
        seen.add(k); out.append(it)
        if len(out) >= limit: break
    return out

STYLE = ('<style>#marwiyat .hd{margin:0 0 14px;padding:12px 14px;background:var(--card);border:1px solid var(--line);'
         'border-right:3px solid var(--gold);border-radius:10px}#marwiyat .hd q{display:block;quotes:none;'
         'font-size:1.02rem;line-height:2}#marwiyat .hd .cap{display:block;margin-top:8px;font-size:.85rem;color:var(--muted)}'
         '#marwiyat .note{font-size:.9rem;color:var(--muted)}</style>')

def section_html(items):
    parts = [STYLE, '<section id="marwiyat"><h2>من مروياته في كتب السنة</h2>',
             '<p>هذه نصوص أحاديث ورد اسمه في إسنادها، منقولة حرفيًا من نصوص الكتب في الموقع، بترقيمها ودرجتها:</p>']
    for it in items:
        cap = '%s — حديث رقم %s' % (it['bn'], ar(it['n']))
        if it['c']: cap += ' — %s' % it['c']
        if it['g']: cap += ' — %s' % it['g']
        parts.append('<figure class="hd"><q>%s</q><figcaption class="cap">%s</figcaption></figure>' % (it['t'], cap))
    parts.append('<p class="note">النص مأخوذ حرفيًا من النسخة الرقمية المعتمدة في الموقع، واسمه ظاهر في الإسناد داخل النص.</p></section>')
    return ''.join(parts)

def page_name(s):
    m = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
    return re.sub(r'\s+',' ', re.sub(r'<[^>]+>','', m.group(1))).strip() if m else ''

def patch(path, items):
    s = open(path, encoding='utf-8').read()
    if 'id="marwiyat"' in s: return 'skip-existing'
    sec = section_html(items)
    if '<section id="video">' in s:
        s = s.replace('<section id="video">', sec + '<section id="video">', 1)
    else:
        s = s.replace('</article>', sec + '</article>', 1)
    if 'href="#video"' in s:
        s = s.replace('<li><a href="#video">', '<li><a href="#marwiyat">من مروياته</a></li><li><a href="#video">', 1)
    else:
        s = s.replace('<li><a href="#sources">', '<li><a href="#marwiyat">من مروياته</a></li><li><a href="#sources">', 1)
    s = s.replace('<b>المصادر:</b>', '<b>المصادر:</b> نصوص الأحاديث حرفية من صحيح البخاري وصحيح مسلم والسنن (النسخ الرقمية في الموقع) —', 1)
    s = s.replace('ولم يُنقل نص حرفي من أي كتاب أو موقع.',
                  'ولم يُنقل نص حرفي من أي كتاب أو موقع إلا نصوص الأحاديث المذكورة بلفظها وترقيمها.', 1)
    open(path,'w',encoding='utf-8').write(s)
    return 'ok'

def main():
    only = set(sys.argv[1:])
    pages = sorted(glob.glob(os.path.join(ROOT,'aalam','*','index.html')))
    done = skipped = 0
    for p in pages:
        slug = os.path.basename(os.path.dirname(p))
        if only and slug not in only: continue
        s = open(p, encoding='utf-8').read()
        nm = page_name(s)
        if not nm: continue
        its = hadiths_for(nm)
        if not its: skipped += 1; continue
        if patch(p, its) == 'ok': done += 1
        print('ok', slug, len(its))
    print('DONE', done, 'SKIPPED', skipped)

if __name__ == '__main__':
    main()
