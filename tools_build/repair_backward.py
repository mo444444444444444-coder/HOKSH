# -*- coding: utf-8 -*-
"""تكميل الاقتباسات اللي بتبدأ في وسط جملة: يمتد لبداية الجملة داخل المتن."""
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

def extend(quote, matn):
    nq = nm(quote).replace(' ', '')
    ns, idx = nmap(matn)
    p = ns.find(nq)
    if p < 0:
        return None
    st = idx[p]
    head = matn[:st]
    cut = max(head.rfind('.'), head.rfind('؟'), head.rfind('!'), head.rfind('"'), head.rfind('”'))
    start = cut + 1 if cut >= 0 else 0
    tail = matn[st:]
    ends = [x for x in (tail.find('.'), tail.find('؟'), tail.find('!')) if x >= 0]
    seg = matn[start:st + (min(ends) if ends else len(tail))]
    seg = re.sub(r'\s+', ' ', seg).replace('\u200f', '').strip(' .،؛:"”“')
    if seg and nq in nm(seg).replace(' ', ''):
        return seg
    return None

def main(apply_):
    bad = json.load(open('/tmp/bad_hadith.json', encoding='utf-8'))
    H = A.hadiths()
    todo = [x for x in bad if x['reason'] in ('mid_sentence', 'short', 'not_literal')]
    by_page = collections.defaultdict(list)
    for x in todo:
        e = H.get((x['book'], x['num']))
        if not e:
            continue
        new = extend(x['quote'], e['text'])
        if not new or new == x['quote']:
            continue
        idx = A.find_raw(e['text'], new)
        if idx is None or not A.clean_start(e['text'], idx)[0]:
            continue
        by_page[x['page']].append((x, new))
    n = 0
    for slug, items in by_page.items():
        f = 'topic/%s/index.html' % slug
        s = open(f, encoding='utf-8').read()
        for x, new in items:
            needle = '«' + x['quote'] + '»'
            if needle in s:
                s = s.replace(needle, '«' + new + '»', 1); n += 1
        if apply_:
            open(f, 'w', encoding='utf-8').write(s)
    print('قابل للتكميل: %d في %d صفحة' % (n, len(by_page)))
    for slug, items in list(by_page.items())[:8]:
        x, new = items[0]
        print('• %s | %s\n   قبل: %s\n   بعد: %s' % (slug[:28], x['ref'][:22], x['quote'][:60], new[:110]))

main('--apply' in sys.argv)
