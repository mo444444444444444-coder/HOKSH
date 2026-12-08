#!/usr/bin/env python3
"""يبني shorts-manifest.json من صفحة السلسلة الدينية + البيانات المدمجة في shorts/index.html"""
import json, re, sys, pathlib, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC_URL = 'https://mo444444444444444-coder.github.io/video-library/religious/'

def embedded(name):
    s = (ROOT/'shorts/index.html').read_text(encoding='utf-8')
    i = s.find('var %s=' % name)
    if i < 0: return []
    j = s.find('[', i); depth = 0
    for k in range(j, len(s)):
        if s[k] == '[': depth += 1
        elif s[k] == ']':
            depth -= 1
            if depth == 0:
                return json.loads(s[j:k+1])
    return []

def parse_live(html):
    out = []
    for m in re.finditer(r'<section class="ep"(.*?)</section>', html, re.S):
        block = m.group(1)
        srcs = re.findall(r'data-src="([^"]+\.mp4)"', block)
        if not srcs: continue
        vert = [u for u in srcs if 'vertical' in u]
        src = (vert or srcs)[0]
        posters = re.findall(r'data-poster="([^"]+)"', block)
        num_m = re.search(r'class="num"[^>]*>[^<]*?(\d+)', block) or re.search(r'id="ep(\d+)"', block)
        num = int(num_m.group(1)) if num_m else 0
        h2 = re.search(r'<h2>(.*?)</h2>', block, re.S)
        title = ''
        if h2:
            title = re.sub(r'<[^>]+>', '', h2.group(1))
            title = re.sub(r'الحلقة\s*\d+', '', title).strip()
        out.append({'num': num, 'title': title, 'poster': posters[0] if posters else '',
                    'src': src, 'sec': 'السلسلة الدينية', 'cls': 'religious'})
    return out

def main():
    live = []
    try:
        html = urllib.request.urlopen(SRC_URL, timeout=30).read().decode('utf-8', 'ignore')
        live = parse_live(html)
        print('live episodes parsed:', len(live))
    except Exception as e:
        print('live fetch failed:', e, file=sys.stderr)
    merged, seen = [], set()
    for it in embedded('PINNED') + embedded('APPENDED') + live:
        key = it.get('src') or it.get('num')
        if not it.get('src') or key in seen: continue
        seen.add(key); merged.append(it)
    merged.sort(key=lambda x: x.get('num') or 0, reverse=True)
    out = ROOT/'shorts-manifest.json'
    out.write_text(json.dumps({'updated': __import__('datetime').date.today().isoformat(),
                               'count': len(merged), 'items': merged}, ensure_ascii=False, separators=(',', ':')),
                   encoding='utf-8')
    print('embedded pinned/append:', len(embedded('PINNED')), len(embedded('APPENDED')))
    print('manifest items:', len(merged), '->', out)

if __name__ == '__main__':
    main()
