# -*- coding: utf-8 -*-
"""v683 — نسخ صفحات المصحف بعدد سطور مختلف (11/13/17/19) من نفس النص الكامل.
يعيد توزيع نفس الكلمات فقط، ويقلّل أقصى عرض سطر (بحث ثنائي) لتبقى السطور متوازنة.
"""
import json, glob, os

SRC = 'quran/data/mushaf'
TARGETS = [11, 13, 17, 19]
SKIP = {'index.json'}

def wlen(it):
    return max(1, len(it.get('t', '')))

def split(words, k):
    w = [wlen(x) for x in words]
    n = len(w)
    if k >= n:
        return [[x] for x in words] + [[] for _ in range(k - n)]
    def need(T):
        cnt, acc = 1, 0
        for x in w:
            if acc + x > T and acc > 0:
                cnt += 1; acc = x
            else:
                acc += x
        return cnt
    lo, hi = max(w), sum(w)
    while lo < hi:
        mid = (lo + hi) // 2
        if need(mid) <= k: hi = mid
        else: lo = mid + 1
    T = lo
    lines, cur, acc = [], [], 0
    for x, it in zip(w, words):
        if acc + x > T and cur:
            lines.append(cur); cur = []; acc = 0
        cur.append(it); acc += x
    if cur: lines.append(cur)
    # لو طلعت سطور أقل من المطلوب، نقسم أطول سطر
    while len(lines) < k:
        idx = max(range(len(lines)), key=lambda i: sum(wlen(x) for x in lines[i]))
        L = lines[idx]
        if len(L) < 2: break
        half = len(L) // 2
        lines[idx:idx + 1] = [L[:half], L[half:]]
    return lines

def reflow(page, n):
    lines = page['lines']
    struct = [l for l in lines if l and l[0].get('type') in ('head', 'basmala')]
    words = [it for l in lines for it in l if 't' in it]
    if not words: return None
    k = max(1, n - len(struct))
    body = split(words, k)
    while len(body) < k: body.append([])
    return {'p': page['p'], 'lines': struct + body, 'starts': page.get('starts', [])}

def flat(page):
    return [(it.get('t'), it.get('k')) for l in page['lines'] for it in l if 't' in it]

def main():
    files = [f for f in sorted(glob.glob(os.path.join(SRC, '*.json'))) if os.path.basename(f) not in SKIP]
    for n in TARGETS: os.makedirs(os.path.join(SRC + str(n)), exist_ok=True)
    errs = 0
    for f in files:
        page = json.load(open(f, encoding='utf8')); base = flat(page)
        for n in TARGETS:
            new = reflow(page, n)
            if new is None: continue
            if flat(new) != base:
                print('TEXT MISMATCH', f, n); errs += 1; continue
            json.dump(new, open(os.path.join(SRC + str(n), os.path.basename(f)), 'w', encoding='utf8'),
                      ensure_ascii=False, separators=(',', ':'))
    print('pages', len(files), 'variants', TARGETS, 'mismatches', errs)

main()
