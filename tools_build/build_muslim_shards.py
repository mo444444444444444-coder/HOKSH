# -*- coding: utf-8 -*-
"""يبني ملفات نشر صحيح مسلم: فهرس + شرائح + فهرس بحث مقسم على الحروف.
مصدر النصوص: tools_build/data/hadith/muslim.json.gz (٧٨٥٤ حديث)."""
import gzip, json, os, re, sys
from collections import defaultdict

SRC = 'tools_build/data/hadith/muslim.json.gz'
OUT = 'hadith/data/muslim'
SHARD = 196  # 40 شريحة
os.makedirs(OUT + '/s', exist_ok=True)

def norm(s):
    s = re.sub(r'[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u08d3-\u08e1\u08e3-\u08ff]', '', s)
    s = re.sub(r'[^\u0621-\u063a\u0641-\u064a\u0671-\u06d3 ]', ' ', s)
    s = s.replace('\u0623','\u0627').replace('\u0625','\u0627').replace('\u0622','\u0627').replace('\u0649','\u064a').replace('\u0629','\u0647')
    return re.sub(r'\s+', ' ', s).strip()

def clean(t):
    t = re.sub(r'^\s*اعرض الإسناد\s*الإسناد\s*', '', t)
    t = re.sub(r'^\s*الإسناد\s+', '', t)
    i = t.find('من المتكلم')
    if i > 0:
        t = t[:i]
    t = re.sub(r'صحيح مسلم\s*\d+[a-z]?\s*$', '', t.strip())
    t = re.sub(r'حدّدته الآلة[^\u0600-\u06FF]*', '', t)
    return re.sub(r'\s+', ' ', t).strip()

def sort_key(key):
    m = re.match(r'^(\d+)([a-z]*)$', str(key))
    if m:
        return (0, int(m.group(1)), len(m.group(2)), m.group(2))
    m2 = re.match(r'^x(\d+)$', str(key))
    if m2:
        return (1, int(m2.group(1)), '')
    return (2, 0, str(key))

data = [[n, clean(t)] for n, t in json.load(gzip.open(SRC, 'rt', encoding='utf-8'))]
data.sort(key=lambda kv: sort_key(kv[0]))
n = len(data)
index = []
for i, (num, text) in enumerate(data):
    w = norm(text).split()
    body = w[25:] if len(w) > 32 else w[8:]
    snip = ' '.join(body[:7]) if body else ' '.join(w[:7])
    index.append([str(num), snip])
json.dump({'count': n, 'shard': SHARD, 'items': index}, open(OUT + '/index-v1.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

ns = (n + SHARD - 1) // SHARD
for s in range(ns):
    part = [[str(a), b] for a, b in data[s*SHARD:(s+1)*SHARD]]
    json.dump({'s': s, 'items': part}, open(f'{OUT}/shard-{s:02d}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

inv = defaultdict(lambda: defaultdict(list))
for i, (num, text) in enumerate(data):
    _w = norm(text).split()
    for w in set(_w[25:] if len(_w) > 32 else _w[8:]):
        if len(w) > 2:
            inv[w[0]][w].append(i)
for L, m in inv.items():
    fn = OUT + '/s/' + ('%04x' % ord(L)) + '.json'
    json.dump(m, open(fn, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
tot = sum(os.path.getsize(OUT + '/' + f) for f in os.listdir(OUT) if f.endswith('.json'))
print('index +', ns, 'shards +', len(inv), 'letter files; total bytes', tot)
print('index bytes', os.path.getsize(OUT + '/index-v1.json'), 'shard avg', tot // max(1, ns))
