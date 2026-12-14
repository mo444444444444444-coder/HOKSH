# -*- coding: utf-8 -*-
"""فحص آلي لكل صفحات صحيح مسلم الثابتة:
- لينك «الحديث السابق» لازم يكون الجار المباشر اللي قبله في الترتيب.
- لينك «الحديث التالي» لازم يكون الجار المباشر اللي بعده.
- الـcanonical لازم يشاور على الصفحة نفسها.
- نص الحديث لازم يكون موجود في الـHTML.
يطبع عدد الأخطاء (المطلوب صفر).
"""
import json, os, re, sys

DIR = 'hadith/muslim/n'
BASE = 'https://mo444444444444444-coder.github.io/HOKSH/hadith/muslim/n/'
idx = json.load(open('hadith/data/muslim/index-v1.json', encoding='utf-8'))
keys = [x[0] for x in idx['items']]
n = len(keys)
errs = {'next': [], 'prev': [], 'canon': [], 'body': [], 'missing': []}

ANCHOR = re.compile(r'<a href="([^"]+\.html)">([^<]*)</a>')

for i, k in enumerate(keys):
    p = os.path.join(DIR, k + '.html')
    if not os.path.exists(p):
        errs['missing'].append(k)
        continue
    s = open(p, encoding='utf-8').read()
    m = re.search(r'<div class="pager">(.*?)</div>', s, re.S)
    pager = m.group(1) if m else ''
    got_prev = got_next = None
    for href, txt in ANCHOR.findall(pager):
        if 'السابق' in txt:
            got_prev = href
        elif 'التالي' in txt:
            got_next = href
    want_prev = keys[i - 1] + '.html' if i > 0 else None
    want_next = keys[i + 1] + '.html' if i + 1 < n else None
    if got_prev != want_prev:
        errs['prev'].append((k, want_prev, got_prev))
    if got_next != want_next:
        errs['next'].append((k, want_next, got_next))
    c = re.search(r'<link rel="canonical" href="([^"]+)"', s)
    if not c or c.group(1) != BASE + k + '.html':
        errs['canon'].append((k, c.group(1) if c else None))
    b = re.search(r'<p class="t">(.*?)</p>', s, re.S)
    if not b or len(b.group(1)) < 5:
        errs['body'].append(k)

total = sum(len(v) for v in errs.values())
print('pages checked:', n)
for kk, v in errs.items():
    print(f'  {kk}: {len(v)}', v[:4])
print('TOTAL ERRORS:', total)
sys.exit(0 if total == 0 else 1)
