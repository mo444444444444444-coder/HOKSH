# -*- coding: utf-8 -*-
"""تصحيح أرقام المراجع: لو نص الاقتباس موجود في متن واحد بس غير المذكور، يصلّح المرجع (بدون تغيير النص)."""
import sys, os, re, html, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audit_quotes as A
from normar import nm

AR_D = '٠١٢٣٤٥٦٧٨٩'
BOOK_AR = {'bukhari': 'البخاري', 'muslim': 'مسلم', 'abudawud': 'أبو داود', 'tirmidhi': 'الترمذي',
           'nasai': 'النسائي', 'ibnmajah': 'ابن ماجه', 'riyad': 'رياض الصالحين', 'nawawi': 'النووية'}
BOOK_WORD = {'bukhari': ['البخاري'], 'muslim': ['مسلم'], 'abudawud': ['أبي داود', 'أبو داود', 'داود'],
             'tirmidhi': ['الترمذي'], 'nasai': ['النسائي'], 'ibnmajah': ['ابن ماجه'],
             'riyad': ['رياض الصالحين', 'رياض'], 'nawawi': ['النووية']}

def arnum(n, like):
    return ''.join(AR_D[int(d)] for d in str(n)) if like and all(c in AR_D for c in like) else str(n)

def main(apply_):
    d = json.load(open('/tmp/bad_hadith.json', encoding='utf-8'))
    H = A.hadiths()
    NC = {}
    def nc(k):
        if k not in NC:
            NC[k] = nm(H[k]['text']).replace(' ', '')
        return NC[k]
    plan = collections.defaultdict(list)
    for x in d:
        if x['reason'] != 'not_literal':
            continue
        nq = nm(x['quote']).replace(' ', '')
        if len(nq) < 12:
            continue
        hits = [k for k in H if nq in nc(k)]
        if len(hits) != 1:
            continue
        k = hits[0]
        if k == (x['book'], x['num']):
            continue
        plan[x['page']].append((x, k))
    n = 0
    for slug, items in plan.items():
        f = 'topic/%s/index.html' % slug
        s = open(f, encoding='utf-8').read()
        for x, k in items:
            for m in A.HADITH_RE.finditer(s):
                q = html.unescape(m.group(1)).strip()
                if nm(q).replace(' ', '') != nm(x['quote']).replace(' ', ''):
                    continue
                ref = A.ref_for(s, m)
                mz = re.search(r'([٠-٩]+|\d+)', ref)
                if not mz:
                    break
                newref = ref[:mz.start(1)] + arnum(k[1], mz.group(1)) + ref[mz.end(1):]
                if k[0] != x['book']:
                    for w in BOOK_WORD.get(x['book'], []):
                        if w in newref:
                            newref = newref.replace(w, BOOK_AR[k[0]]); break
                if m.group(2):
                    s = s[:m.start(2)] + newref + s[m.end(2):]
                else:
                    tail = s[m.end():m.end() + 400]
                    mm2 = A.REF_AFTER.search(tail)
                    if mm2:
                        a = m.end() + mm2.start(1); b = m.end() + mm2.end(1)
                        s = s[:a] + newref + s[b:]
                    else:
                        break
                n += 1
                break
        if apply_:
            open(f, 'w', encoding='utf-8').write(s)
    print('مراجع هتتصحح: %d في %d صفحة' % (n, len(plan)))
    for slug, items in list(plan.items())[:6]:
        x, k = items[0]
        print('• %s | %s %s → %s %s | %s' % (slug[:26], x['book'], x['num'], k[0], k[1], x['quote'][:45]))

main('--apply' in sys.argv)
