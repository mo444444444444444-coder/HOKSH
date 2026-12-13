# -*- coding: utf-8 -*-
"""يجمع كل اقتباسات الحديث اللي فشلت، بتفاصيلها، في JSON."""
import sys, os, re, html, json, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audit_quotes as A

def main():
    out = []
    for f in sorted(glob.glob('topic/*/index.html')):
        slug = f.split('/')[-2]
        s = open(f, encoding='utf-8').read()
        for m in A.HADITH_RE.finditer(s):
            q = html.unescape(m.group(1)).strip()
            ref = A.ref_for(s, m)
            book = A.parse_book(ref)
            nm_ = re.search(r'([٠-٩]+|\d+)', ref)
            num = A.ar2int(nm_.group(1)) if nm_ else None
            reason = None
            if not book or not num:
                continue
            e = A.std_hadiths().get((book, num))
            if not e:
                reason = 'no_source'
            elif len(A.words(q)) < 4:
                reason = 'short'
            else:
                idx = A.find_raw(e['text'], q)
                if idx is None:
                    reason = 'not_literal'
                else:
                    ok, prev = A.clean_start(e['text'], idx)
                    if not ok:
                        reason = 'mid_sentence'
            if reason:
                out.append({'page': slug, 'book': book, 'num': num, 'ref': ref,
                            'quote': q, 'reason': reason})
    json.dump(out, open('/tmp/bad_hadith.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    import collections
    print(collections.Counter(x['reason'] for x in out), len(out))

main()
