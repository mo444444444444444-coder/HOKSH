# -*- coding: utf-8 -*-
"""سناب شوت لمحتوى الموقع: كل صفحة HTML + عدد كلماتها + بصمة نصها.
الاستخدام: python3 qa/content_snapshot.py > qa/content-snapshot.json
قارن بعد أي تغيير: python3 qa/content_snapshot.py --compare qa/content-snapshot.json
"""
import os, re, sys, json, hashlib, html as _h

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {'.git', 'node_modules', 'tools_build', 'assets', 'android', '.github'}
SKIP_PATH_PARTS = ('quran/data/', 'quran/fonts/', 'hadith/data/', 'books/data/')

TAG = re.compile(r'<(script|style|noscript)[^>]*>.*?</\1>', re.S | re.I)
TAG2 = re.compile(r'<[^>]+>')
WORD = re.compile(r'[\u0621-\u064A\u0660-\u0669A-Za-z0-9]+')

def text_of(p):
    with open(p, encoding='utf-8', errors='ignore') as f:
        s = f.read()
    s = TAG.sub(' ', s)
    s = TAG2.sub(' ', s)
    s = _h.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()

def pages():
    for base, dirs, files in os.walk(ROOT):
        rel_base = os.path.relpath(base, ROOT).replace(os.sep, '/')
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS and not d.startswith('_')]
        for fn in files:
            if not fn.endswith('.html'):
                continue
            p = os.path.join(base, fn)
            rel = os.path.relpath(p, ROOT).replace(os.sep, '/')
            if any(k in rel for k in SKIP_PATH_PARTS):
                continue
            yield rel, p

def snapshot():
    out = {}
    for rel, p in pages():
        t = text_of(p)
        words = WORD.findall(t)
        out[rel] = {
            'bytes': os.path.getsize(p),
            'words': len(words),
            'hash': hashlib.sha1(t.encode('utf-8')).hexdigest()[:16],
        }
    return out

def main():
    snap = snapshot()
    total_words = sum(v['words'] for v in snap.values())
    doc = {
        'generated_by': 'qa/content_snapshot.py',
        'pages': len(snap),
        'total_words': total_words,
        'note': 'مرجع مقارنة: أي صفحة موجودة هنا لازم تفضل موجودة وبنفس عدد الكلمات أو أكثر بعد أي تغيير.',
        'items': snap,
    }
    if len(sys.argv) > 2 and sys.argv[1] == '--compare':
        old = json.load(open(sys.argv[2], encoding='utf-8'))['items']
        missing = [k for k in old if k not in snap]
        shrunk = [(k, old[k]['words'], snap[k]['words']) for k in old
                  if k in snap and snap[k]['words'] < old[k]['words']]
        print(json.dumps({
            'old_pages': len(old), 'new_pages': len(snap),
            'missing': missing[:50], 'missing_count': len(missing),
            'shrunk': shrunk[:50], 'shrunk_count': len(shrunk),
        }, ensure_ascii=False, indent=1))
        sys.exit(1 if (missing or shrunk) else 0)
    print(json.dumps(doc, ensure_ascii=False, indent=1))

if __name__ == '__main__':
    main()
