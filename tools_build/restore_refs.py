# -*- coding: utf-8 -*-
"""يرجّع أرقام المراجع لأصلها من نسخة الأساس (v1059) — لأن ترقيم نسختنا المخزّنة
مختلف عن الترقيم المعتمد (البخاري 1190 عندنا 1153، 1968 عندنا 1897)."""
import sys, os, re, html, glob, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audit_quotes as A
from normar import nm

BASE = '01cc0381e'

def refs_of(s):
    return [A.strip_tags(A.ref_for(s, m)) for m in A.HADITH_RE.finditer(s)]

def main(apply_):
    n = pages = 0
    skipped = []
    for f in sorted(glob.glob('topic/*/index.html')):
        rel = f.replace(os.sep, '/')
        try:
            old = subprocess.run(['git', 'show', BASE + ':' + rel], capture_output=True, timeout=20)
            if old.returncode != 0:
                continue
            olds = refs_of(old.stdout.decode('utf-8', 'ignore'))
        except Exception:
            continue
        s = open(f, encoding='utf-8').read()
        news = refs_of(s)
        if len(olds) != len(news):
            skipped.append((f.split('/')[1], len(olds), len(news)))
            continue
        if olds == news:
            continue
        out, pos, touched = [], 0, False
        for i, m in enumerate(A.HADITH_RE.finditer(s)):
            cur = news[i]; old = olds[i]
            if not old or old == cur:
                continue
            if m.group(2):
                out.append(s[pos:m.start(2)]); out.append(old); pos = m.end(2)
            else:
                tail = s[m.end():m.end() + 400]
                mm2 = A.REF_AFTER.search(tail)
                if not mm2:
                    continue
                out.append(s[pos:m.end() + mm2.start(1)]); out.append(old); pos = m.end() + mm2.end(1)
            touched = True; n += 1
        if touched:
            out.append(s[pos:]); pages += 1
            if apply_:
                open(f, 'w', encoding='utf-8').write(''.join(out))
    print('مراجع رجعت لأصلها: %d في %d صفحة | صفحات مختلفة العدد: %d' % (n, pages, len(skipped)))
    for x in skipped[:6]:
        print('  ', x)

main('--apply' in sys.argv)
