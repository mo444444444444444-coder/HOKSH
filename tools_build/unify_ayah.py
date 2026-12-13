# -*- coding: utf-8 -*-
"""توحيد نص الآيات على الرسم العثماني في صفحات الموقع.

لكل اقتباس آية: يحدد الآية/المقطع اللي بيقابله في المصحف، ويستبدل النص بنص المصحف الحرفي
مع الحفاظ على المرجع. الاختلافات اللي مش فرق رسم (تحريف/نص تاني) بتتسجل للمراجعة ومابتتلمسش.

  python3 tools_build/unify_ayah.py --dry
  python3 tools_build/unify_ayah.py --apply
"""
import collections, difflib, glob, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from noor_src import norm, ayah, SURA
from audit_quotes import AYAH_RE, ref_for, ar2int

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_D = None


from normar import nm  # noqa


def data():
    global _D
    if _D is not None:
        return _D
    vers, inv4, inv6 = [], collections.defaultdict(set), collections.defaultdict(set)
    for f in sorted(glob.glob(os.path.join(ROOT, 'quran', 'data', 'text', '*.json'))):
        sn = int(os.path.basename(f)[:3])
        for i, t in enumerate(json.load(open(f, encoding='utf-8')), 1):
            n = nm(t).replace(' ', '')
            k = len(vers)
            vers.append((sn, i, t, n))
            for j in range(max(len(n) - 3, 1)):
                inv4[n[j:j + 4]].add(k)
    _D = (vers, inv4, inv6)
    return _D

def ns_map(text):
    ns, mp = '', []
    for i, ch in enumerate(text):
        for c in nm(ch):
            if c == ' ':
                continue
            ns += c; mp.append(i)
    mp.append(len(text))
    return ns, mp

def best_window(quote, src):
    q = nm(quote).replace(' ', '')
    s, mp = ns_map(src)
    if not q or not s:
        return None
    if q in s:
        i = s.find(q)
        return (mp[i], mp[i + len(q)], 1.0)
    sm = difflib.SequenceMatcher(None, q, s, autojunk=False)
    blocks = [b for b in sm.get_matching_blocks() if b.size]
    if not blocks:
        return None
    first, last = blocks[0], blocks[-1]
    covered = sum(b.size for b in blocks)
    return (mp[first.b], mp[min(last.b + last.size, len(s))], covered / float(max(len(q), 1)))

def vtext(sn, ayn, extra=0):
    t = ayah(sn, ayn)
    for k in range(extra):
        t += ' ' + ayah(sn, ayn + 1 + k)
    return t

def candidates(text, ref):
    """يرجّع قائمة نصوص مصدر محتملة، الأقرب أولًا."""
    vers, inv4, inv6 = data()
    q = nm(text).replace(' ', '')
    out = []
    mm = re.match(r'(.+?)\s+([٠-٩]+)$', ref or '')
    if mm:
        sn = next((k for k, v in SURA.items() if norm(v) == norm(mm.group(1))), None)
        if sn:
            ayn = ar2int(mm.group(2))
            for extra in (0, 1, 2):
                try:
                    out.append(vtext(sn, ayn, extra))
                except Exception:
                    break
    if len(q) >= 5:
        seen = set()
        for k in inv4.get(q[:4], ()):
            if k in seen:
                continue
            seen.add(k)
            sn, ayn, t, n = vers[k]
            if q in n:
                out.append(t); break
            if k + 1 < len(vers) and vers[k + 1][0] == sn and q in n + vers[k + 1][3]:
                out.append(t + ' ' + vers[k + 1][2]); break
        if not out:
            cnt = collections.Counter()
            for j in range(0, max(len(q) - 3, 1), 2):
                for k in inv4.get(q[j:j + 4], ()):
                    cnt[k] += 1
            for k, c in cnt.most_common(12):
                n = vers[k][3]
                if abs(len(n) - len(q)) > max(12, len(q) * 0.3):
                    continue
                r = difflib.SequenceMatcher(None, q, n, autojunk=False).ratio()
                if r >= 0.86:
                    out.append(vers[k][2]); break
    return out

def snap(src, start, end):
    while start > 0 and src[start - 1] not in ' \u00a0\n':
        start -= 1
    while end < len(src) and src[end] not in ' \u00a0\n':
        end += 1
    return start, end

def main(apply_):
    files = sorted(glob.glob(os.path.join(ROOT, 'topic', '*', 'index.html')))
    fixed = pages = 0
    review, samples = [], []
    for f in files:
        s = open(f, encoding='utf-8').read()
        out, pos, touched = [], 0, False
        for m in AYAH_RE.finditer(s):
            text = html.unescape(m.group(1)).strip()
            ref = ref_for(s, m)
            if '…' in text or '...' in text or '﴿' in text:
                review.append((f.split(os.sep)[-2], text[:60], 'فيه علامة اختصار'))
                continue
            bw = None
            for c in candidates(text, ref):
                r = best_window(text, c)
                if r and (bw is None or r[2] > bw[2]):
                    bw = (r[0], r[1], r[2], c)
                if bw and bw[2] >= 0.995:
                    break
            if not bw or bw[2] < 0.86:
                review.append((f.split(os.sep)[-2], text[:60], '%.2f' % (bw[2] if bw else 0)))
                continue
            st, en = snap(bw[3], bw[0], bw[1])
            new = re.sub(r'\s+', ' ', bw[3][st:en]).strip()
            if new == text:
                continue
            out.append(s[pos:m.start(1)]); out.append(new); pos = m.end(1)
            touched = True; fixed += 1
            if len(samples) < 10:
                samples.append((f.split(os.sep)[-2], text, new, bw[2]))
        if touched:
            out.append(s[pos:]); pages += 1
            if apply_:
                open(f, 'w', encoding='utf-8').write(''.join(out))
    print('آيات اتوحّدت: %d في %d صفحة | محتاجة مراجعة: %d' % (fixed, pages, len(review)))
    for t in samples:
        print('--- %s (%.2f)\n  قبل: %s\n  بعد: %s' % (t[0], t[3], t[1][:95], t[2][:95]))
    json.dump([list(r) for r in review], open('/tmp/ayah_review.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for r in review[:8]:
        print('  ✗ %s | %s | %s' % r)

if __name__ == '__main__':
    main('--apply' in sys.argv)
