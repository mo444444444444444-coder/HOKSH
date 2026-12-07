import json, re, subprocess, sys
from pathlib import Path
from urllib.parse import urlparse, unquote

ORIGIN = 'https://mo444444444444444-coder.github.io/HOKSH/'
CORE_PAGES = ['index.html', 'quran/index.html', 'quran/read/index.html', 'adhan/index.html',
              'library/index.html', 'shorts/index.html', 'developer/index.html', 'learn/index.html',
              'offline.html', '404.html']
errors = []

def fail(msg):
    errors.append(msg)

# 1) core pages exist and are complete HTML
for p in CORE_PAGES:
    f = Path(p)
    if not f.is_file():
        fail('missing page: ' + p); continue
    t = f.read_text(encoding='utf-8')
    if '<html' not in t or '</html>' not in t:
        fail('page not complete html: ' + p)

# 2) homepage essentials
home = Path('index.html').read_text(encoding='utf-8')
for needle, label in [('<html lang="ar" dir="rtl">', 'lang/dir'), ('<title>', 'title'),
                      ('alternateName', 'schema alternateName'), ('rel="manifest"', 'manifest link')]:
    if needle not in home:
        fail('index.html missing ' + label)

# 3) scripts and styles used by the homepage exist, and key modules still load (in html or in packs)
packs = sorted(Path('.').glob('noor-pack-*.js'))
loaded = home + ''.join(p.read_text(encoding='utf-8') for p in packs)
for name in ['app.js', 'quran-module.js', 'hadith-module.js', 'knowledge-data.js', 'noor-content.js',
             'noor-expansion.js', 'noor-prophets.js', 'noor-prophet-videos.js', 'noor-global-expansion.js',
             'noor-welcome.js', 'noor-media-portal.js']:
    if not Path(name).is_file():
        fail('missing module file: ' + name)
    elif name not in loaded:
        fail('module not loaded by homepage: ' + name)
if loaded.find('noor-expansion.js') > loaded.find('noor-prophet-videos.js'):
    fail('prophet videos must load after expansion data')

# 4) PWA
try:
    m = json.loads(Path('manifest.webmanifest').read_text(encoding='utf-8'))
    if m.get('start_url') != './' or m.get('display') != 'standalone':
        fail('manifest start_url/display')
except Exception as e:
    fail('manifest invalid: %s' % e)
sw = Path('sw.js').read_text(encoding='utf-8')
if "serviceWorker.register('./sw.js')" not in Path('app.js').read_text(encoding='utf-8'):
    fail('app.js does not register sw.js')
# packs are loaded on demand (v637) and warmed into the runtime cache after load,
# so they must be in the homepage loader list and reachable by the SW fetch handler.
if 'cache.put' not in sw:
    fail('sw.js does not runtime-cache same-origin GETs (packs would never be offline)')
# the homepage scripts are bundled into one file (v697), so look in both places
_hb = Path('noor-home-js-v697.js')
homejs = home + (_hb.read_text(encoding='utf-8') if _hb.is_file() else '')
if 'noor-offline-warm-v659.js' not in homejs:
    fail('homepage does not load the pack warm-up script (index.html nor the bundle)')
if 'window.NOOR_PACKS=P' not in home:
    fail('index.html does not expose the pack list for warm-up')
for pk in packs:
    if pk.name not in home:
        fail('homepage loader missing pack: ' + pk.name)
    if pk.name not in Path('noor-offline-warm-v659.js').read_text(encoding='utf-8') and 'window.NOOR_PACKS' not in Path('noor-offline-warm-v659.js').read_text(encoding='utf-8'):
        fail('warm-up script does not use the shared pack list')

# 5) internal links/assets of core pages resolve to real files
attr = re.compile(r'''(?:src|href)=["']([^"'#]+)''')
for p in CORE_PAGES:
    f = Path(p)
    if not f.is_file():
        continue
    html = f.read_text(encoding='utf-8')
    for ref in set(attr.findall(html)):
        if ref.startswith(('mailto:', 'tel:', 'data:', 'javascript:', 'blob:', 'sms:', '//')):
            continue
        if ref.startswith(('http://', 'https://')):
            if not ref.startswith(ORIGIN):
                continue
            rel = ref[len(ORIGIN):]
            base = Path('.')
        else:
            rel = ref
            base = f.parent
        rel = unquote(urlparse(rel).path)
        if rel.startswith('/'):
            continue
        target = (base / rel) if not ref.startswith(('http://', 'https://')) else Path(rel)
        target = Path(str(target).rstrip('/')) if rel.endswith('/') or rel == '' else target
        ok = target.exists() or (target / 'index.html').exists()
        if not ok:
            fail('broken internal link in %s: %s' % (p, ref))

# 6) JS syntax for every root-level script and each page's inline module-free scripts
for js in sorted(list(Path('.').glob('*.js'))):
    r = subprocess.run(['node', '--check', str(js)], capture_output=True, text=True)
    if r.returncode != 0:
        fail('js syntax: %s: %s' % (js, r.stderr.strip().splitlines()[-1] if r.stderr.strip() else ''))

if errors:
    print('QUALITY CHECK FAILED (%d):' % len(errors))
    for e in errors[:60]:
        print(' -', e)
    sys.exit(1)
print('quality check passed: %d core pages, %d packs, internal links, js syntax' % (len(CORE_PAGES), len(packs)))
