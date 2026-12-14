# -*- coding: utf-8 -*-
"""تكميل مخزون صحيح البخاري من hadits.net للأحاديث الناقصة فقط.
- إضافة فقط: بيقرأ الملف الموجود ويضيف عليه، مفيش حذف.
- كل حديث بيتسجل بمصدره (رابط hadits.net) ورقمه وكتابه.
- النص بيتاخد زي ما هو من المصدر بدون أي تعديل (غير شيل وسم التصدير اللي في أول الصفحة).
- أي رقم مش موجود على المصدر أو نصه فاضي: ميتضافش، ويتسجل في التقرير.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hadits_fetch as H
import noor_src

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'hadith/data/sahih-extra-v1.json')
BN = 'صحيح البخاري'
JUNK = re.compile(r'^\s*(اعرض الإسناد\s*)?(الإسناد\s*)+')


def clean(t):
    t = JUNK.sub('', t or '').strip()
    return re.sub(r'\s+', ' ', t)


def load():
    if os.path.exists(OUT):
        d = json.load(open(OUT, encoding='utf-8'))
    else:
        d = {'meta': {'source': 'hadits.net', 'book': 'bukhari',
                      'note': 'متن صحيح البخاري كما ورد على hadits.net — إضافة فقط'}, 'items': []}
    return d


def main(nums):
    have = noor_src.hadiths()
    d = load()
    known = {it['n'] for it in d['items']}
    added = skipped = failed = 0
    for n in sorted(set(nums)):
        if ('bukhari', int(n)) in have and int(n) not in known:
            skipped += 1
            continue
        if int(n) in known:
            skipped += 1
            continue
        t = clean(H.matn(H.url_for('bukhari', n)))
        if len(t) < 40:
            failed += 1
            print('  FAIL', n)
            continue
        d['items'].append({'b': 'bukhari', 'bn': BN, 'n': int(n), 'c': '', 't': t,
                           'src': H.url_for('bukhari', n)})
        added += 1
    json.dump(d, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print('added', added, '| already-have', skipped, '| failed', failed, '| total in file', len(d['items']))


if __name__ == '__main__':
    if len(sys.argv) > 1:
        nums = [int(x) for x in sys.argv[1:]]
    else:
        nums = []
        for line in open('/tmp/audit2.txt', encoding='utf-8'):
            m = re.match(r'\s*✗ \S+: bukhari (\d+) ', line.strip())
            if m:
                nums.append(int(m.group(1)))
    main(nums)
