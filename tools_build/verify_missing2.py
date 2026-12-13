# -*- coding: utf-8 -*-
import json, os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from normar import nm

CACHE = '/tmp/hadith_cache2'; os.makedirs(CACHE, exist_ok=True)
BOOK = {'مسلم':'muslim','البخاري':'bukhari','الترمذي':'tirmidhi','أبو داود':'abudawud',
        'النسائي':'nasai','ابن ماجه':'ibnmajah','مالك':'malik'}
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'

def fetch(url):
    fn = os.path.join(CACHE, re.sub(r'[^a-zA-Z0-9]+','_',url)[:150]+'.html')
    if os.path.exists(fn):
        return open(fn,encoding='utf-8',errors='ignore').read()
    try:
        t = subprocess.run(['curl','-sL','--max-time','20','-A',UA,url],
                           capture_output=True, text=True, errors='ignore').stdout
    except Exception:
        t = ''
    open(fn,'w',encoding='utf-8').write(t or '')
    return t or ''

def plain(html):
    html = re.sub(r'<script.*?</script>|<style.*?</style>',' ',html,flags=re.S)
    return re.sub(r'<[^>]+>',' ',html).replace('&nbsp;',' ')

def score(qnm, pnm):
    w = qnm.split()
    if len(w) < 5: return 0.0
    wins = [' '.join(w[i:i+6]) for i in range(0, max(1,len(w)-5))]
    if not wins: return 0.0
    return sum(1 for x in wins if x in pnm)/len(wins)

def main():
    ents = json.load(open('tools_build/data/missing_from_matn.json',encoding='utf-8'))
    lo = int(sys.argv[1]) if len(sys.argv)>1 else 0
    hi = int(sys.argv[2]) if len(sys.argv)>2 else len(ents)
    out = json.load(open('/tmp/verify_pass2.json',encoding='utf-8')) if os.path.exists('/tmp/verify_pass2.json') else []
    for i,e in enumerate(ents):
        if i < lo or i >= hi: continue
        if any(r['i']==i for r in out): continue
        m = re.search(r'رواه\s+([^،]+)،\s*(\d+)', e['ref'])
        rec = {'i':i,'ref':e['ref'],'num':m.group(2) if m else '','book':m.group(1).strip() if m else '','best':0.0,'url':'','fetch_ok':False}
        if m:
            book = BOOK.get(rec['book'])
            if book:
                qnm = nm(re.sub(r'[.…]+',' ',e['quote']))
                urls = [f'https://hadits.net/ar/{book}:{rec["num"]}{s}' for s in ('','a','b','c','d','e')]
                urls += [f'https://ihadis.com/ar/{book}/hadith/{rec["num"]}{s}' for s in ('','a','b','c','d','e')]
                def one(u):
                    h = fetch(u)
                    if len(h) < 2000: return (0.0, u, False)
                    return (score(qnm, nm(plain(h))), u, True)
                with ThreadPoolExecutor(max_workers=8) as ex:
                    res = list(ex.map(one, urls))
                for sc, u, ok in res:
                    if ok: rec['fetch_ok'] = True
                    if sc > rec['best']:
                        rec['best'], rec['url'] = round(sc,2), u
        out.append(rec)
        print(f"{i:>2} {rec['book']}/{rec['num']:<6} best={rec['best']:.2f} ok={rec['fetch_ok']} {rec['url'][-45:]}", flush=True)
        json.dump(out, open('/tmp/verify_pass2.json','w',encoding='utf-8'), ensure_ascii=False, indent=1)
    print('DONE saved /tmp/verify_pass2.json')

main()
