# -*- coding: utf-8 -*-
"""توسيع مخزن صحيح مسلم من قائمة sitemap، بهدوء (≈١.٤ طلب/ثانية) وكاش على القرص.
اللاحقات سجلات منفصلة (٢٥٦٤c مفتاح مستقل)، والرقم الأساسي ٢٥٦٤ يخزّن أول رواية."""
import gzip, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hadits_fetch as H

P = 'tools_build/data/hadith/muslim.json.gz'
URLS = 'tools_build/data/hadith/muslim.urls.txt'
TARGET = 7542


def key_of(u):
    m = re.search(r'muslim[:/](\d+)([a-e]?)$', u)
    if not m:
        return None
    n, s = m.group(1), m.group(2)
    return (n + s) if s else int(n)


def main():
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else 150
    store = dict(json.load(gzip.open(P, 'rt', encoding='utf-8')))
    urls = [l.strip() for l in open(URLS, encoding='utf-8') if l.strip()]
    done = 0
    empty = 0
    for u in urls:
        if done >= limit:
            break
        k = key_of(u)
        if k is None or k in store:
            continue
        t = H.matn('https://hadits.net/ar/muslim:' + re.search(r'muslim[:/](.+)$', u).group(1))
        done += 1
        if not t:
            empty += 1
            continue
        store[k] = t
        if done % 25 == 0:
            save(store)
    save(store)
    print(f'مسلم: {len(store)}/{TARGET} — سحب {done} صفحة، فاضي {empty}')


def save(store):
    """كتابة آمنة: ملف مؤقت + rename، عشان لو الرن اتقطع ما يخرّبش المخزن."""
    out = sorted(store.items(), key=lambda kv: (str(type(kv[0])), kv[0] if isinstance(kv[0], int) else int(re.match(r"\d+", kv[0]).group())))
    tmp = P + '.tmp'
    with gzip.open(tmp, 'wt', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False)
    os.replace(tmp, P)


main()
