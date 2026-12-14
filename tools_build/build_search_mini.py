# -*- coding: utf-8 -*-
"""بناء فهرس البحث الفوري من صفحات المواضيع كلها (1853) — عنوان + وصف + مقتطف من المتن."""
import glob, html, json, os, re, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text_of(h):
    h = re.sub(r'<(script|style|nav|header|footer)[^>]*>.*?</\1>', ' ', h, flags=re.S | re.I)
    h = re.sub(r'<[^>]+>', ' ', h)
    return re.sub(r'\s+', ' ', html.unescape(h)).strip()


def main():
    out = []
    for d in sorted(glob.glob(os.path.join(ROOT, 'topic', '*'))):
        f = os.path.join(d, 'index.html')
        if not os.path.isfile(f):
            continue
        s = open(f, encoding='utf-8').read()
        slug = os.path.basename(d)
        m = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
        title = text_of(m.group(1)) if m else slug.replace('-', ' ')
        body = text_of(re.sub(r'<h1[^>]*>.*?</h1>', ' ', s, flags=re.S))
        desc = ''
        pm = re.search(r'<p[^>]*>(.*?)</p>', s, re.S)
        if pm:
            desc = text_of(pm.group(1))
        snip = body[:600]
        d2 = (desc[:120] + " — " + snip)[:600] if desc else snip
        out.append({'t': title, 'u': 'topic/%s/' % urllib.parse.quote(slug), 'd': d2})
    json.dump(out, open(os.path.join(ROOT, 'search-mini-v968.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    print('indexed', len(out), 'entries')
    # فهرس المحرك الكامل: نفس المداخل، والمقتطف في الحقل i لأنه هو اللي بيتفحص
    v418 = [{'t': x['t'], 'u': x['u'], 'd': x['d'][:120], 'i': x['d']} for x in out]
    json.dump(v418, open(os.path.join(ROOT, 'search-index-v418.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    print('v418 index rebuilt', len(v418))


if __name__ == '__main__':
    main()
