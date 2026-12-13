# -*- coding: utf-8 -*-
"""ضبط التوسيع: لو الاقتباس الأصلي هو المقصود، يكمّل بعده بس (من بدايته لنهاية الجملة).
لو التكميل يطلع أقل من 3 كلمات، يبقى المقطع كامل (الاقتباس أصغر من إنه يقف لوحده)."""
import sys, os, re, html, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audit_quotes as A
from normar import nm

def nmap(matn):
    idx, ns = [], ''
    for i, ch in enumerate(matn):
        for c in nm(ch):
            if c == ' ':
                continue
            ns += c; idx.append(i)
    idx.append(len(matn))
    return ns, idx

def seg_of(matn, quote):
    nq = nm(quote).replace(' ', '')
    ns, idx = nmap(matn)
    p = ns.find(nq)
    if p < 0:
        return None
    st = idx[p]
    for m in re.finditer(r'[”"]([^"”]{12,})[”"]', matn):
        s0, s1 = m.start(1), m.end(1)
        if s0 <= st < s1:
            return matn[s0:s1], st - s0
    return None

def clean(x):
    return re.sub(r'\s+', ' ', x).replace('\u200f', '').strip(' .،؛:"”“')

def refine(quote, matn):
    got = seg_of(matn, quote)
    if not got:
        return None
    body, rel = got
    if rel == 0:
        return clean(body)
    prefix = body[:rel]
    np_ = nm(prefix)
    narration = any(w in np_.split() for w in ('قال', 'قالت', 'قالوا', 'فقال', 'فقالت', 'قلت', 'فقلت', 'يقول', 'قالا'))
    if not narration:
        return clean(body)          # البادئة جزء من نفس الكلام المنطوق → المقطع كامل
    rest = body[rel:]
    ends = [x for x in (rest.find('.'), rest.find('؟'), rest.find('!')) if x >= 0]
    fwd = clean(rest[:min(ends) if ends else len(rest)])
    if len(fwd.split()) >= 3 and nm(quote).replace(' ', '') in nm(fwd).replace(' ', ''):
        return fwd
    return clean(body)

def main(apply_):
    rows = [r for r in json.load(open('/tmp/quote_changes.json', encoding='utf-8')) if r['kind'] == 'h']
    H = A.hadiths()
    by_page = collections.defaultdict(list)
    for r in rows:
        m = re.search(r'([٠-٩]+|\d+)', r['ref'])
        b = A.parse_book(r['ref'])
        if not b or not m:
            continue
        e = H.get((b, A.ar2int(m.group(1))))
        if not e:
            continue
        new = refine(r['before'], e['text'])
        if not new or new == r['after']:
            continue
        idx = A.find_raw(e['text'], new)
        if idx is None or not A.clean_start(e['text'], idx)[0]:
            continue
        by_page[r['page']].append((r, new))
    n = 0
    for slug, items in by_page.items():
        f = 'topic/%s/index.html' % slug
        s = open(f, encoding='utf-8').read()
        for r, new in items:
            needle = '«' + r['after'] + '»'
            if needle in s:
                s = s.replace(needle, '«' + new + '»', 1); n += 1
        if apply_:
            open(f, 'w', encoding='utf-8').write(s)
    print('اتضبط: %d في %d صفحة' % (n, len(by_page)))
    for slug, items in list(by_page.items())[:6]:
        r, new = items[0]
        print('• %s\n   كان: %s\n   بقى: %s' % (slug[:26], r['after'][:70], new[:90]))

main('--apply' in sys.argv)
