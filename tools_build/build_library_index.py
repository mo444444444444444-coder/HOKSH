# -*- coding: utf-8 -*-
"""بناء فهرس المكتبة: عناصر video-library الرسمية + نصوص الحلقات من manifests المصانع.
- بيقرأ فهرس video-library/library/idx/*.json (المصدر الرسمي للعناصر).
- بيقرأ manifests بتاعة video-media releases (maalouma-shorts + nasiha-shorts) بحقل text.
- الكاش مكسور على الروابط (?cb=) عشان أي تحديث للمانيفست يظهر فورًا.
- مخرجات: library/videos.json + تحديث مدخلات المكتبة في فهرسي البحث.
"""
import glob
import json
import os
import re
import subprocess
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = 'https://mo444444444444444-coder.github.io/video-library/library/idx/'
MANIFESTS = [
    'https://github.com/mo444444444444444-coder/video-media/releases/download/maalouma-shorts/manifest.json',
    'https://github.com/mo444444444444444-coder/video-media/releases/download/nasiha-shorts/manifest.json',
]
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'


def get(url, binary=False):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Cache-Control': 'no-cache'})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read() if binary else r.read().decode('utf-8', 'ignore')


def norm(s):
    return re.sub(r'\s+', ' ', (s or '').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا')
                  .replace('ى', 'ي').replace('ة', 'ه')).strip()


def main():
    # 1) العناصر الرسمية
    items = []
    for n in range(1, 40):
        try:
            d = json.loads(get(IDX + 'p%03d.json?cb=%d' % (n, int(time.time()))))
        except Exception:
            break
        its = d.get('items') if isinstance(d, dict) else d
        if not its:
            break
        items.extend(its)
    # 2) نصوص الحلقات
    texts = {}
    for u in MANIFESTS:
        try:
            for m in json.loads(get(u + '?cb=%d' % int(time.time()))):
                if m.get('id') and m.get('text'):
                    texts[m['id']] = m['text']
        except Exception as e:
            print('  manifest fail:', u, e)
    print('items', len(items), '| transcripts', len(texts))
    seen, out, hits = set(), [], 0
    for it in items:
        t = (it.get('title') or '').strip()
        if not t:
            continue
        k = (it.get('section'), t)
        if k in seen:
            continue
        seen.add(k)
        v = {'t': t, 's': it.get('section') or '', 'sn': it.get('section') or '', 'n': 0,
             'mp4': it.get('url') or '', 'img': it.get('poster') or '', 'd': it.get('kind') or ''}
        iid = it.get('id') or ''
        tail = iid.split('/')[-1]
        txt = texts.get(tail) or texts.get(iid) or ''
        if not txt:
            m = re.search(r'(\d+)$', tail)
            if m:
                num = m.group(1)
                for cand in ('n' + num, 'm' + num, 'ep' + num):
                    if cand in texts:
                        txt = texts[cand]
                        break
        if txt:
            v['x'] = txt[:1500]
            hits += 1
        out.append(v)
    json.dump(out, open(os.path.join(ROOT, 'library/videos.json'), 'w', encoding='utf-8'),
              ensure_ascii=False)
    print('videos', len(out), 'with transcript', hits)
    # 3) مدخلات البحث
    for f, key in [('search-mini-v968.json', 'd'), ('search-index-v418.json', 'i')]:
        p = os.path.join(ROOT, f)
        d = json.load(open(p, encoding='utf-8'))
        d = [x for x in d if not str(x.get('u', '')).startswith('library/')]
        for v in out:
            dd = (v['sn'] + ' — ' + (v['d'] or '') + (' ' + v.get('x', '')[:160] if v.get('x') else ''))[:300]
            it = {'t': 'فيديو: ' + v['t'], 'u': 'library/?v=' + str(abs(hash(v['t'])) % 100000), 'd': dd}
            if key == 'i':
                it['i'] = dd
            d.append(it)
        json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        print(f, '->', len(d))
    # 4) قياس
    words = ['رمضان', 'الصبر', 'الصلاة', 'الحج', 'الصدقة', 'بر الوالدين']
    print({w: sum(1 for v in out if norm(w) in norm(v['t']) + norm(v.get('d', '')) + norm(v.get('x', ''))) for w in words})


if __name__ == '__main__':
    main()
