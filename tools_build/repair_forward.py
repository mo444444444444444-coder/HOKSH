# -*- coding: utf-8 -*-
"""تصحيح الإصلاح السابق: التوسيع يكون من بداية الاقتباس الأصلي لنهاية الجملة المنطوقة فقط
(مش من بداية المقطع)، عشان ما يجرّش كلام الراوي اللي قبل الاقتباس."""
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

def forward(quote, matn):
    nq = nm(quote).replace(' ', '')
    ns, idx = nmap(matn)
    p = ns.find(nq)
    if p < 0:
        return None
    st = idx[p]
    for m in re.finditer(r'[”"]([^"”]{12,})[”"]', matn):
        s0, s1 = m.start(1), m.end(1)
        if s0 <= st < s1:
            body = matn[s0:s1]
            rel = st - s0
            rest = body[rel:]
            ends = [x for x in (rest.find('.'), rest.find('؟'), rest.find('!')) if x >= 0]
            seg = rest[:min(ends) if ends else len(rest)]
            seg = re.sub(r'\s+', ' ', seg).replace('\u200f', '').strip(' .،؛:"”“')
            if seg and nq in nm(seg).replace(' ', ''):
                return seg
    return None

def main(apply_):
    rows = [r for r in json.load(open('/tmp/quote_changes.json', encoding='utf-8')) if r['kind'] == 'h']
    H = A.hadiths()
    by_page = collections.defaultdict(list)
    fixed = skipped = 0
    for r in rows:
        m = re.search(r'([٠-٩]+|\d+)', r['ref'])
        b = A.parse_book(r['ref'])
        if not b or not m:
            skipped += 1; continue
        e = H.get((b, A.ar2int(m.group(1))))
        if not e:
            skipped += 1; continue
        new2 = forward(r['before'], e['text'])
        if not new2 or new2 == r['after']:
            continue
        by_page[r['page']].append((r, new2))
    for slug, items in by_page.items():
        f = 'topic/%s/index.html' % slug
        s = open(f, encoding='utf-8').read()
        for r, new2 in items:
            cur = r['after']
            needle = '«' + cur + '»'
            if needle in s:
                s = s.replace(needle, '«' + new2 + '»', 1); fixed += 1
        open(f, 'w', encoding='utf-8').write(s)
    print('اتصحح: %d | صفحات: %d | اتخطى: %d' % (fixed, len(by_page), skipped))
    for slug, items in list(by_page.items())[:6]:
        r, n2 = items[0]
        print('• %s\n   قبل التصحيح: %s\n   بعده: %s' % (slug[:30], r['after'][:80], n2[:100]))

main('--apply' in sys.argv)
