# -*- coding: utf-8 -*-
"""سجل تغييرات الاقتباسات: كل اقتباس اتغيّر من نسخة الأساس (v1059) للحالة الحالية."""
import sys, os, re, html, json, glob, subprocess, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audit_quotes as A
from normar import nm

BASE = '01cc0381e'  # v1059 قبل أي إصلاح

def quotes(s):
    out = []
    for m in A.HADITH_RE.finditer(s):
        out.append(('h', html.unescape(m.group(1)).strip(), A.strip_tags(A.ref_for(s, m))))
    for m in A.AYAH_RE.finditer(s):
        out.append(('a', html.unescape(m.group(1)).strip(), A.strip_tags(A.ref_for(s, m))))
    return out

def main():
    H = A.hadiths()
    rows = []
    pages = 0
    for f in sorted(glob.glob('topic/*/index.html')):
        rel = f.replace(os.sep, '/')
        try:
            old = subprocess.run(['git', 'show', BASE + ':' + rel], capture_output=True, timeout=20)
            if old.returncode != 0:
                continue
            olds = quotes(old.stdout.decode('utf-8', 'ignore'))
        except Exception:
            continue
        news = quotes(open(f, encoding='utf-8').read())
        if len(olds) != len(news):
            continue
        slug = f.split('/')[-2]
        changed = False
        for (k1, t1, r1), (k2, t2, r2) in zip(olds, news):
            if t1 != t2:
                changed = True
                src = ''
                if k2 == 'h':
                    b = A.parse_book(r2)
                    m = re.search(r'([٠-٩]+|\d+)', r2)
                    if b and m:
                        src = '%s %s' % (b, A.ar2int(m.group(1)))
                rows.append({'page': slug, 'kind': k2, 'ref': r2, 'before': t1, 'after': t2, 'source': src})
        if changed:
            pages += 1
    json.dump(rows, open('/tmp/quote_changes.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    had = [r for r in rows if r['kind'] == 'h']
    aya = [r for r in rows if r['kind'] == 'a']
    print('صفحات متغيرة: %d | اقتباسات متغيرة: %d (حديث %d، آية %d)' % (pages, len(rows), len(had), len(aya)))
    lines = ['# سجل تغييرات الاقتباسات — من v1059 إلى الآن', '',
             'حديث: %d | آية: %d | صفحات: %d' % (len(had), len(aya), pages), '',
             '## اقتباسات الحديث (قبل ← بعد + المتن)', '']
    for r in had:
        lines.append('### %s — %s' % (r['page'], r['ref']))
        lines.append('- قبل: %s' % r['before'])
        lines.append('- بعد: %s' % r['after'])
        lines.append('- المصدر: %s' % (r['source'] or '—'))
        lines.append('')
    lines += ['## الآيات (توحيد على الرسم العثماني)', '',
              'كل آية اتغيّر نصها اتحاددت على نص المصحف الحرفي من quran/data/text، والمرجع زي ما هو.', '']
    bypage = collections.Counter(r['page'] for r in aya)
    for p, c in sorted(bypage.items(), key=lambda x: -x[1]):
        lines.append('- %s: %d آية' % (p, c))
    open('/downloads/quote-changes.md', 'w', encoding='utf-8').write('\n'.join(lines))
    print('اتكتب: /downloads/quote-changes.md')

main()
