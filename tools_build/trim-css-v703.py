"""v703: drop CSS rules that match nothing on the homepage and are not referenced by any script.
The dead list is produced in the live page (see css-trim-build.js) and passed as a file of selectors."""
import re, sys, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

src = 'noor-home-css-v697.css'
out = 'noor-home-css-v703.css'
dead_file = sys.argv[1] if len(sys.argv) > 1 else '/tmp/dead_selectors.txt'

def norm(sel):
    return re.sub(r'\s+', '', sel)

dead = set()
for line in open(dead_file, encoding='utf8'):
    s = line.strip()
    if s:
        dead.add(norm(s))
print('dead selectors:', len(dead))

css = open(src, encoding='utf8').read()

def split_blocks(text):
    """yield (prelude, body) for each top-level block"""
    i = 0; n = len(text)
    while i < n:
        b = text.find('{', i)
        if b < 0:
            yield (text[i:], None); return
        prelude = text[i:b]
        depth = 1; j = b + 1
        while j < n and depth:
            if text[j] == '{': depth += 1
            elif text[j] == '}': depth -= 1
            j += 1
        yield (prelude, text[b + 1:j - 1])
        i = j

kept = []
dropped = 0
for prelude, body in split_blocks(css):
    if body is None:
        if prelude.strip(): kept.append(prelude)
        continue
    p = prelude.strip()
    if p.startswith('@media') or p.startswith('@supports'):
        inner = []
        for ip, ib in split_blocks(body):
            if ib is None:
                if ip.strip(): inner.append(ip)
                continue
            if norm(ip) in dead:
                dropped += 1
                continue
            inner.append(ip.strip() + '{' + ib + '}')
        if inner:
            kept.append(p + '{' + '\n'.join(inner) + '}')
        continue
    if p.startswith('@font-face') or p.startswith('@keyframes') or p.startswith('@-webkit-keyframes'):
        kept.append(p + '{' + body + '}')
        continue
    if norm(p) in dead:
        dropped += 1
        continue
    kept.append(p + '{' + body + '}')

new = '\n'.join(kept) + '\n'
open(out, 'w', encoding='utf8').write(new)
print('dropped rules:', dropped, 'bytes', len(css), '->', len(new))
