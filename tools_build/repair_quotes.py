# -*- coding: utf-8 -*-
"""إصلاح آلي للاقتباسات المبتورة: يمدّ الاقتباس لحدود جملة طبيعية في المتن المخزّن.
لا يخترع نصًا: كل حرف بعد الإصلاح مأخوذ من المتن كما هو."""
import os, re, sys, html, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from noor_src import hadiths, norm

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DELIMS = '"”“«»\u200f.:،؛!?\n'
HADITH_RE = re.compile(r'<span class="hadith">«(.*?)»(\s*(?:<span class="ref">.*?</span>)?)</span>', re.S)
REF_AFTER = re.compile(r'<span class="ref">(.*?)</span>', re.S)
BOOK_KEYS = [('بخاري','bukhari'),('مسلم','muslim'),('أبي داود','abudawud'),('أبو داود','abudawud'),
             ('داود','abudawud'),('ترمذي','tirmidhi'),('نسائي','nasai'),('ابن ماجه','ibnmajah'),
             ('ماجه','ibnmajah'),('رياض','riyad'),('النووية','nawawi')]
AR='٠١٢٣٤٥٦٧٨٩'
def ar2int(s): return int(''.join(str(AR.index(c)) if c in AR else c for c in s if c in AR or c.isdigit()))
def strip_tags(s): return html.unescape(re.sub(r'<[^>]+>','',s)).strip()
def parse_book(ref):
    for k,c in BOOK_KEYS:
        if k in ref: return c
    return None

def find_raw(text, quote):
    ns='';mp=[]
    for i,ch in enumerate(text):
        for c in norm(ch): ns+=c;mp.append(i)
    i=ns.find(norm(quote).replace(' ',''))
    return mp[i] if i>=0 else None

def extend(text, idx, qlen_norm, maxlen=260):
    """يمدّ النطاق لبداية ونهاية جملة."""
    start=idx
    while start>0 and text[start-1] not in DELIMS:
        start-=1
        if idx-start>maxlen: start=idx; break
    # النهاية: نمشي لحد ما النص المطبّع يغطي طول الاقتباس، ثم نكمّل لحد فاصل
    end=idx; covered=0
    target=qlen_norm
    while end<len(text) and covered<target:
        if norm(text[end]): covered+=1
        end+=1
    while end<len(text) and text[end] not in DELIMS:
        end+=1
        if end-idx>maxlen: break
    seg=text[start:end].strip()
    seg=seg.strip('"”“«»\u200f ').strip()
    return seg

def main(dry=False):
    H=hadiths(); changed=0; pages=0; log=[]
    for f in sorted(glob.glob(os.path.join(ROOT,'topic','*','index.html'))):
        s=open(f,encoding='utf-8').read(); orig=s
        for m in reversed(list(HADITH_RE.finditer(s))):
            quote=html.unescape(m.group(1)).strip()
            ref=strip_tags(m.group(2)) or ''
            if not ref:
                mm=REF_AFTER.search(s[m.end():m.end()+400]); ref=strip_tags(mm.group(1)) if mm else ''
            book=parse_book(ref); num_m=re.search(r'([٠-٩]+|\d+)',ref)
            num=ar2int(num_m.group(1)) if num_m else None
            if not (book and num): continue
            entry=H.get((book,num))
            if not entry: continue
            idx=find_raw(entry['text'], quote)
            if idx is None: continue
            newq=extend(entry['text'], idx, len(norm(quote).replace(' ','')))
            if norm(newq)==norm(quote): continue
            if not newq or len(newq)<=len(quote): continue
            span='<span class="hadith">«%s»%s</span>' % (html.escape(newq, quote=False), m.group(2))
            s=s[:m.start()]+span+s[m.end():]
            changed+=1
            log.append((os.path.basename(os.path.dirname(f)), ref, quote[:40], newq[:40]))
        if s!=orig and not dry:
            open(f,'w',encoding='utf-8').write(s); pages+=1
    print('اقتباسات اتمدّت: %d في %d صفحة' % (changed, pages))
    for x in log[:12]: print('  •', x[0], '|', x[1], '|', x[2], '→', x[3])
    return changed

if __name__=='__main__':
    main('--dry' in sys.argv)
