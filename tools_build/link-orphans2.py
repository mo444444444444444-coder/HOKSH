# -*- coding: utf-8 -*-
"""يربط المواضيع غير المربوطة بصفحات أبوابها (إضافة فقط)، ويضع المكرر كمواضيع ذات صلة."""
import io, os, re, html, urllib.parse, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AR = '٠١٢٣٤٥٦٧٨٩'
def arnum(n): return ''.join(AR[int(c)] for c in str(n))

titles = {}
for line in io.open('/tmp/orph_titles.txt', encoding='utf-8'):
    line = line.rstrip('\n')
    if '\t' in line:
        s, t = line.split('\t', 1); titles[s] = t

rows = []
for line in io.open('/tmp/orphans-map.tsv', encoding='utf-8'):
    line = line.rstrip('\n')
    if '\t' in line:
        s, sec = line.split('\t', 1); rows.append((s, sec))

DUP = {
 'أشهر-متون-العقيدة','أشهر-متون-العقيدة-الطحاوية-والواسطية',
 'الحساب-والميزان-العرض-والمناقشة-والوزن','الحساب-والميزان-والصراط-في-يوم-القيامة',
 'الكبر-حقيقته-وعلاجه','الكبر-والغرور-واحتقار-الناس',
 'حديث-كلكم-راع-وكلكم-مسؤول-عن-رعيته-شرحه','حديث-كلكم-راع-وكلكم-مسئول-عن-رعيته-شرحه',
 'حديث-إن-الله-يغار-وغيرة-الله-أن-يأتي-المؤمن-ما-حرم-الله-شرحه','حديث-غيرة-الله-شرحه',
}
PAIRS = [
 ('أشهر-متون-العقيدة','أشهر-متون-العقيدة-الطحاوية-والواسطية'),
 ('الحساب-والميزان-العرض-والمناقشة-والوزن','الحساب-والميزان-والصراط-في-يوم-القيامة'),
 ('الكبر-حقيقته-وعلاجه','الكبر-والغرور-واحتقار-الناس'),
 ('حديث-كلكم-راع-وكلكم-مسؤول-عن-رعيته-شرحه','حديث-كلكم-راع-وكلكم-مسئول-عن-رعيته-شرحه'),
 ('حديث-إن-الله-يغار-وغيرة-الله-أن-يأتي-المؤمن-ما-حرم-الله-شرحه','حديث-غيرة-الله-شرحه'),
 ('الإيمان-بالكتب-السماوية-السابقة','الإيمان-بالكتب-السماوية'),
 ('الإيمان-باليوم-الآخر-معناه-وأدلته-ومراحله','الإيمان-باليوم-الآخر-من-الموت-إلى-الحساب'),
 ('الشفاعة','الشفاعة-يوم-القيامة-أنواعها-وشروطها'),
 ('أشراط-الساعة-الكبرى-وترتيب-أحداثها','أشراط-الساعة-العلامات-الكبرى'),
]

def href(slug): return '../../topic/' + urllib.parse.quote(slug) + '/'

# 1) كروت الأبواب
added = {}
by_sec = {}
for s, sec in rows:
    if s in DUP: continue
    by_sec.setdefault(sec, []).append(s)
for sec, slugs in by_sec.items():
    p = os.path.join(ROOT, 'bab', sec.replace(' ', '-'), 'index.html')
    s = io.open(p, encoding='utf-8').read()
    k = s.index('<h2>كل مواضيع الباب</h2>')
    end = s.index('</div></div>', k)
    cards = ''
    n = 0
    for slug in slugs:
        h = href(slug)
        if h in s: continue
        cards += '<a href="%s">◈ %s</a>' % (h, html.escape(titles.get(slug, slug)))
        n += 1
    s = s[:end] + cards + s[end:]
    m = re.search(r'— (\d+) موضوعًا منشورًا', s)
    if m and n:
        dm = dict({c: str(i) for i, c in enumerate(AR)})
        dm.update({str(i): str(i) for i in range(10)})
        cur = int(''.join(dm[c] for c in m.group(1)))
        s = s[:m.start()] + '— %s موضوعًا منشورًا' % arnum(cur + n) + s[m.end():]
    io.open(p, 'w', encoding='utf-8').write(s)
    added[sec] = n

# 2) مواضيع ذات صلة للمكرر
for a, b in PAIRS:
    for x, y in ((a, b), (b, a)):
        p = os.path.join(ROOT, 'topic', x, 'index.html')
        if not os.path.exists(p): print('MISSING PAGE', x); continue
        s = io.open(p, encoding='utf-8').read()
        h = href(y)
        if h in s: continue
        k = s.index('<div class="related">')
        g = s.find('<div class="grid">', k, k + 300)
        if g != -1:
            pos = g + len('<div class="grid">')
        else:
            h2 = s.index('<h2>مواضيع ذات صلة</h2>', k)
            pos = h2 + len('<h2>مواضيع ذات صلة</h2>')
        s = s[:pos] + '<a href="%s">◈ %s</a>' % (h, html.escape(titles.get(y, y))) + s[pos:]
        io.open(p, 'w', encoding='utf-8').write(s)

print('hub cards added:', added, 'total', sum(added.values()))
