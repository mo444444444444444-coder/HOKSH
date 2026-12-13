# -*- coding: utf-8 -*-
"""يفصل سبان الحديث اللي جواه اقتباسين + سرد: الأول يفضل في السبان بمرجعه،
والتاني يتلف لف سبان بمرجعه لو موجود في المتون، وإلا يفضل نص عادي."""
import sys, os, re, html, glob, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audit_quotes as A
from normar import nm

BOOK_AR = {'bukhari': 'البخاري', 'muslim': 'مسلم', 'abudawud': 'أبو داود', 'tirmidhi': 'الترمذي',
           'nasai': 'النسائي', 'ibnmajah': 'ابن ماجه', 'riyad': 'رياض الصالحين', 'nawawi': 'النووية'}

def main(apply_):
    H = A.hadiths()
    NC = {}
    def nc(k):
        if k not in NC:
            NC[k] = nm(H[k]['text']).replace(' ', '')
        return NC[k]
    total = 0
    for f in sorted(glob.glob('topic/*/index.html')):
        s = open(f, encoding='utf-8').read()
        out, pos, touched = [], 0, False
        for m in A.HADITH_RE.finditer(s):
            q = html.unescape(m.group(1))
            if '»' not in q and '«' not in q:
                continue
            ref = A.ref_for(s, m)
            first, sep, rest = q.partition('»')
            first = first.lstrip('«').strip()
            if not sep:
                continue
            rest = rest.strip()
            inner = re.search(r'«(.*?)»', rest)
            second = inner.group(1).strip() if inner else None
            before = rest[:inner.start()] if inner else rest
            after = rest[inner.end():] if inner else ''
            refhtml = ('<span class="ref">%s</span>' % ref) if ref else ''
            new = '<span class="hadith">«%s»%s</span>%s' % (first, refhtml, before)
            if second:
                hit = None
                nq = nm(second).replace(' ', '')
                if len(nq) >= 10:
                    hits = [k for k in H if nq in nc(k)]
                    if len(hits) == 1:
                        hit = hits[0]
                if hit:
                    new += '<span class="hadith">«%s»<span class="ref">رواه %s، %s</span></span>' % (
                        second, BOOK_AR.get(hit[0], hit[0]), hit[1])
                else:
                    new += '«%s»' % second
            if new.count('«') > new.count('»'):
                new += '»'
            new += after
            out.append(s[pos:m.start()]); out.append(new); pos = m.end()
            touched = True; total += 1
        if touched:
            out.append(s[pos:])
            if apply_:
                open(f, 'w', encoding='utf-8').write(''.join(out))
    print('سبانات اتقسمت: %d' % total)

main('--apply' in sys.argv)
