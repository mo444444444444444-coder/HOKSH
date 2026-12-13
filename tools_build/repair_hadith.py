# -*- coding: utf-8 -*-
"""إصلاح اقتباسات الحديث المبتورة/غير المطابقة من المتون المخزّنة.

لكل اقتباس فاشل: يحدد المقطع المنطوق (بين " ") اللي فيه الاقتباس، ويقترح المقطع كامل
(أو الجملة اللي فيها الاقتباس لو المقطع فيه أكتر من جملة). لو الاقتباس مش في المتن المذكور،
يدوّر عليه في كل المتون ويقترح تصحيح المرجع. لو مش موجود: قايمة «يتشال».

  --dry    عرض المقترحات (افتراضي)
  --apply  الكتابة في الصفحات للمقترحات اللي عدّت الفحص
"""
import sys, os, re, html, json, glob, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audit_quotes as A
from normar import nm

SPACE = re.compile(r'\s+')
_NCACHE = {}


def nmatn(k, v):
    if k not in _NCACHE:
        _NCACHE[k] = nm(v['text']).replace(' ', '')
    return _NCACHE[k]


def clean(s):
    s = s.replace('\u200f', '').replace('\u200e', '').replace('\u061c', '')
    return SPACE.sub(' ', s).strip(' .،؛:"”“')


def segs(text):
    return [(m.start(1), m.end(1), m.group(1)) for m in re.finditer(r'[”"]([^"”]{12,})[”"]', text)]


def norm_index_map(matn):
    idx, ns = [], ''
    for i, ch in enumerate(matn):
        for c in nm(ch):
            if c == ' ':
                continue
            ns += c; idx.append(i)
    idx.append(len(matn))
    return ns, idx


def find_quote_pos(matn, quote):
    nq = nm(quote).replace(' ', '')
    if not nq:
        return None
    ns, _ = norm_index_map(matn)
    i = ns.find(nq)
    return (i, i + len(nq)) if i >= 0 else None


def propose(quote, entry):
    matn = entry['text']
    pos = find_quote_pos(matn, quote)
    if pos is None:
        return None
    ns, idx = norm_index_map(matn)
    st = idx[pos[0]]
    for s0, s1, body in segs(matn):
        if s0 <= st < s1:
            before = body[:st - s0]
            cut = max(before.rfind('.'), before.rfind('؟'), before.rfind('!'))
            start_off = cut + 1 if cut >= 0 else 0
            after = body[start_off:]
            ends = [x for x in (after.find('.'), after.find('؟'), after.find('!')) if x >= 0]
            new = clean(after[:min(ends) if ends else len(after)])
            if new and nm(quote).replace(' ', '') in nm(new).replace(' ', ''):
                return new
            return None
    return None


def validate(entry, new):
    idx = A.find_raw(entry['text'], new)
    if idx is None:
        return False
    ok, _ = A.clean_start(entry['text'], idx)
    return ok


VERIFIED = ('bukhari', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah', 'malik', 'riyad', 'nawawi')


def build():
    bad = json.load(open('/tmp/bad_hadith.json', encoding='utf-8'))
    bad = [x for x in bad if x['book'] in VERIFIED]
    H = A.std_hadiths()
    for k, v in H.items():
        nmatn(k, v)
    res = {'ok': [], 'ref_fix': [], 'drop': []}
    for x in bad:
        if x['reason'] == 'no_source':
            continue
        e = H.get((x['book'], x['num']))
        p = propose(x['quote'], e) if e else None
        if p and validate(e, p):
            res['ok'].append(dict(x, new=p)); continue
        nq = nm(x['quote']).replace(' ', '')
        hits = []
        if len(nq) >= 10:
            for k, v in H.items():
                if nq in nmatn(k, v):
                    hits.append((k, v))
        same = [h for h in hits if h[0][0] == x['book']]
        if len(same) == 1:
            hits = same
        elif len(same) > 1:
            # الأقرب رقمًا للرقم المذكور
            hits = [min(same, key=lambda h: abs(h[0][1] - (x['num'] or 0)))]
        if len(hits) == 1:
            p2 = propose(x['quote'], hits[0][1])
            if p2 and validate(hits[0][1], p2):
                res['ref_fix'].append(dict(x, new_book=hits[0][0][0], new_num=hits[0][0][1], new=p2)); continue
        res['drop'].append(x)
    json.dump(res, open('/tmp/repair_plan.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('قابل للإصلاح: %d | تصحيح مرجع: %d | يتشال: %d' % (len(res['ok']), len(res['ref_fix']), len(res['drop'])))
    return res


def apply_plan():
    plan = json.load(open('/tmp/repair_plan.json', encoding='utf-8'))
    pages = collections.defaultdict(list)
    for x in plan['ok']:
        pages[x['page']].append(x)
    done = skipped = 0
    for slug, items in pages.items():
        f = 'topic/%s/index.html' % slug
        s = open(f, encoding='utf-8').read()
        for x in items:
            hit = False
            for m in A.HADITH_RE.finditer(s):
                q = html.unescape(m.group(1)).strip()
                if nm(q).replace(' ', '') == nm(x['quote']).replace(' ', ''):
                    s = s[:m.start(1)] + x['new'] + s[m.end(1):]
                    done += 1; hit = True
                    break
            if not hit:
                skipped += 1
        open(f, 'w', encoding='utf-8').write(s)
    print('اتصلح: %d | اتخطى: %d | صفحات: %d' % (done, skipped, len(pages)))


AR_D = '٠١٢٣٤٥٦٧٨٩'
BOOK_AR = {'bukhari': 'البخاري', 'muslim': 'مسلم', 'abudawud': 'أبو داود', 'tirmidhi': 'الترمذي',
           'nasai': 'النسائي', 'ibnmajah': 'ابن ماجه', 'riyad': 'رياض الصالحين', 'nawawi': 'النووية'}


def arnum(n, like):
    if like and all(c in AR_D for c in like):
        return ''.join(AR_D[int(d)] for d in str(n))
    return str(n)


def apply_ref_fix():
    plan = json.load(open('/tmp/repair_plan.json', encoding='utf-8'))
    plan['ref_fix'] = [x for x in plan['ref_fix'] if x['book'] in VERIFIED and x['new_book'] in VERIFIED]
    seen = collections.Counter()
    for x in plan['ref_fix']:
        seen[(x['page'], x['new_book'], x['new_num'])] += 1
    dup = [k for k, v in seen.items() if v > 1]
    done = skipped = 0
    by_page = collections.defaultdict(list)
    for x in plan['ref_fix']:
        if seen[(x['page'], x['new_book'], x['new_num'])] == 1:
            by_page[x['page']].append(x)
    for slug, items in by_page.items():
        f = 'topic/%s/index.html' % slug
        s = open(f, encoding='utf-8').read()
        for x in items:
            for m in A.HADITH_RE.finditer(s):
                q = html.unescape(m.group(1)).strip()
                if nm(q).replace(' ', '') != nm(x['quote']).replace(' ', ''):
                    continue
                ref = A.ref_for(s, m)
                nmz = re.search(r'([٠-٩]+|\d+)', ref)
                if not nmz:
                    skipped += 1
                    break
                newnum = arnum(x['new_num'], nmz.group(1))
                newref = ref[:nmz.start(1)] + newnum + ref[nmz.end(1):]
                if x['new_book'] != x['book'] and BOOK_AR.get(x['new_book']):
                    for k, ar in BOOK_AR.items():
                        if ar in newref and k != x['new_book']:
                            newref = newref.replace(ar, BOOK_AR[x['new_book']])
                            break
                head, tail = s[:m.start(1)], s[m.end(1):]
                tail = tail.replace(ref, newref, 1)
                s = head + x['new'] + tail
                done += 1
                break
        open(f, 'w', encoding='utf-8').write(s)
    print('مراجع اتصلحت: %d | مكرر (مراجعة يدوية): %d | اتخطى: %d' % (done, len(dup), skipped))


if __name__ == '__main__':
    build()
    if '--apply' in sys.argv:
        apply_plan()
        apply_ref_fix()
