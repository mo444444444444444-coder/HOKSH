# -*- coding: utf-8 -*-
"""يسحب نص الحديث من مصادر خارجية للرقم المذكور ويقارنه بالاقتباس. قراءة فقط، مفيش أي تعديل."""
import json, os, re, sys, time, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(__file__))
from normar import nm

CACHE = '/tmp/hadith_cache'
os.makedirs(CACHE, exist_ok=True)
BOOK = {'مسلم':'muslim','البخاري':'bukhari','الترمذي':'tirmidhi','أبو داود':'abudawud',
        'النسائي':'nasai','ابن ماجه':'ibnmajah','مالك':'malik','أحمد':'ahmad'}
UA = {'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'}

def get(url):
    fn = os.path.join(CACHE, re.sub(r'[^a-zA-Z0-9]+','_',url)[:150]+'.html')
    if os.path.exists(fn):
        return open(fn, encoding='utf-8', errors='ignore').read()
    req = urllib.request.Request(url, headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            t = r.read().decode('utf-8', 'ignore')
    except Exception as e:
        t = ''
    open(fn,'w',encoding='utf-8').write(t)
    time.sleep(0.4)
    return t

def text_of(html):
    html = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', html, flags=re.S)
    t = re.sub(r'<[^>]+>', ' ', html)
    t = t.replace('&nbsp;',' ').replace('&amp;','&').replace('&quot;','"').replace('&#39;',"'")
    return t

def segments(q):
    q = re.sub(r'[.…]+', '|', q)
    out = []
    for s in q.split('|'):
        s = nm(s).strip()
        if len(s) >= 18:
            out.append(s)
    return out

def cover(segs, page):
    if not segs: return 0.0, 0
    hit = 0
    for s in segs:
        # أطول جزء من التطبيع موجود في الصفحة
        for n in range(len(s), 17, -4):
            if s[:n] in page:
                hit += 1; break
    return hit/len(segs), len(segs)

def main():
    ents = json.load(open('tools_build/data/missing_from_matn.json', encoding='utf-8'))
    rows = []
    for i, e in enumerate(ents):
        m = re.search(r'رواه\s+([^،]+)،\s*(\d+)', e['ref'])
        if not m:
            rows.append((i, e['ref'], '-', 'REF?', 0)); continue
        book_ar, num = m.group(1).strip(), m.group(2)
        book = BOOK.get(book_ar)
        segs = segments(e['quote'])
        best = (0.0, 0, '-')
        if book:
            for name, url in (('hadits', f'https://hadits.net/ar/{book}:{num}'),
                              ('ihadis', f'https://ihadis.com/ar/{book}/hadith/{num}')):
                h = get(url)
                if not h: continue
                c, n = cover(segs, nm(text_of(h)))
                if c > best[0]: best = (c, n, name)
        rows.append((i, e['ref'], num, best[2], round(best[0],2)))
        print(f'{i:>2} {book_ar}/{num}  cover={best[0]:.2f} via {best[2]}  segs={best[1]}', flush=True)
    json.dump([{'i':r[0],'ref':r[1],'num':r[2],'src':r[3],'cover':r[4]} for r in rows],
              open('/tmp/verify_pass1.json','w',encoding='utf-8'), ensure_ascii=False, indent=1)
    print('--- saved /tmp/verify_pass1.json')

main()
