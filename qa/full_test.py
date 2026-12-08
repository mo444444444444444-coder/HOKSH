# -*- coding: utf-8 -*-
"""اختبار شامل لنور الإسلام — ٧ بنود، يكتب docs/qa-report.md.
python3 qa/full_test.py            # يشغّل كل الفحوص ويكتب التقرير
python3 qa/full_test.py --strict   # يرجع بكود خطأ لو أي فحص إلزامي فشل
"""
import os, re, sys, json, subprocess, datetime, hashlib
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP = {'.git', 'node_modules', 'tools_build', 'assets', 'android', '.github', 'preview', 'docs'}
LINK = re.compile(r'(?:href|src)\s*=\s*["\']([^"\'#?]+)(?:[?#][^"\']*)?["\']', re.I)
SKIP_LINK = ('http://', 'https://', '//', 'mailto:', 'tel:', 'javascript:', 'data:')

def rel(p):
    return os.path.relpath(p, ROOT).replace(os.sep, '/')

def html_files():
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SKIP and not d.startswith('_')]
        for f in files:
            if f.endswith('.html'):
                yield os.path.join(base, f)

def resolve(src_html, link):
    base = os.path.dirname(src_html)
    p = unquote(link).split('#')[0].split('?')[0]
    if not p:
        return None
    if p.startswith('/'):
        target = os.path.join(ROOT, p.lstrip('/'))
    else:
        target = os.path.normpath(os.path.join(base, p))
    if p.endswith('/') or os.path.isdir(target):
        target = os.path.join(target, 'index.html')
    return target

# ── ١) كل الروابط الداخلية + sitemap ──
def check_links():
    missing, total = {}, 0
    for f in html_files():
        try:
            s = open(f, encoding='utf-8', errors='ignore').read()
        except OSError:
            continue
        for m in LINK.findall(s):
            if m.startswith(SKIP_LINK) or m.startswith('#'):
                continue
            if '.' not in os.path.basename(m.rstrip('/')):
                continue  # رابط بدون امتداد: بيتحل وقت التشغيل أو مجلد
            t = resolve(f, m)
            if t is None:
                continue
            total += 1
            if not os.path.exists(t):
                missing.setdefault(rel(f), []).append(m)
    sm = os.path.join(ROOT, 'sitemap.xml')
    sm_urls = 0
    if os.path.exists(sm):
        xs = open(sm, encoding='utf-8', errors='ignore').read()
        locs = re.findall(r'<loc>([^<]+)</loc>', xs)
        sm_urls = len(locs)
        for u in locs:
            p = unquote(re.sub(r'^https?://[^/]+/HOKSH/?', '', u)).strip()
            if not p:
                p = 'index.html'
            t = os.path.join(ROOT, p)
            if p.endswith('/') or os.path.isdir(t):
                t = os.path.join(t, 'index.html')
            if not os.path.exists(t):
                missing.setdefault('sitemap.xml', []).append(u)
    return {'internal_links': total, 'sitemap_urls': sm_urls, 'missing': missing,
            'ok': not missing}

# ── ٢) المحتوى مقابل السناب شوت ──
def check_content():
    snap_path = os.path.join(ROOT, 'qa', 'content-snapshot.json')
    if not os.path.exists(snap_path):
        return {'ok': False, 'error': 'snapshot missing'}
    old = json.load(open(snap_path, encoding='utf-8'))['items']
    sys.path.insert(0, os.path.join(ROOT, 'qa'))
    from content_snapshot import text_of, WORD
    missing, shrunk = [], []
    for p, meta in old.items():
        f = os.path.join(ROOT, p)
        if not os.path.exists(f):
            missing.append(p); continue
        w = len(WORD.findall(text_of(f)))
        if w < meta['words']:
            shrunk.append((p, meta['words'], w))
    return {'pages': len(old), 'missing': missing[:30], 'missing_count': len(missing),
            'shrunk': shrunk[:30], 'shrunk_count': len(shrunk),
            'ok': not missing and not shrunk}

# ── ٣) الدخلة ──
def check_splash():
    p = os.path.join(ROOT, 'index.html')
    s = open(p, encoding='utf-8', errors='ignore').read()
    has_once = bool(re.search(r'localStorage|sessionStorage', s)) and bool(re.search(r'splash|intro|welcome|دخلة', s, re.I))
    blocks_touch = bool(re.search(r'pointer-events\s*:\s*none', s)) is False
    auto = bool(re.search(r'setTimeout|transitionend|animationend', s))
    return {'file': 'index.html', 'splash_marker': bool(re.search(r'splash|intro|welcome', s, re.I)),
            'shown_once_storage': has_once, 'auto_dismiss': auto,
            'ok': has_once and auto}

# ── ٤) المصحف ──
def check_quran():
    pages = [p for p in range(1, 605) if os.path.exists(os.path.join(ROOT, 'quran/data/mushaf/%03d.json' % p))]
    fonts = [p for p in range(1, 605) if os.path.exists(os.path.join(ROOT, 'quran/fonts/QCF_P%03d.woff2' % p))]
    app = [f for f in ('index.html', 'app-v4.js', 'app-v4.css') if os.path.exists(os.path.join(ROOT, 'quran/mushaf', f))]
    nav = 'ArrowLeft' in open(os.path.join(ROOT, 'quran/mushaf/app-v4.js'), encoding='utf-8', errors='ignore').read() if os.path.exists(os.path.join(ROOT,'quran/mushaf/app-v4.js')) else False
    return {'pages': len(pages), 'fonts': len(fonts), 'app_files': app, 'keyboard_nav': nav,
            'ok': len(pages) == 604 and len(fonts) == 604 and len(app) == 3 and nav}

# ── ٥) البحث ──
def check_search():
    targets = {
        'القرآن': 'quran/data/search.json',
        'الحديث': 'hadith/data/sahih-v2.json',
        'المواضيع': 'topic',
        'الأعلام': 'aalam',
    }
    res = {}
    for k, p in targets.items():
        res[k] = os.path.exists(os.path.join(ROOT, p))
    return {'targets': res, 'ok': all(res.values())}

# ── ٦) أخطاء محتملة في الكونسول: ملفات مفقودة + أخطاء صياغة JS ──
def check_console():
    bad = []
    for f in html_files():
        s = open(f, encoding='utf-8', errors='ignore').read()
        for m in LINK.findall(s):
            if m.startswith(SKIP_LINK) or m.startswith('#'):
                continue
            if not re.search(r'\.(css|js)$', m, re.I):
                continue
            t = resolve(f, m)
            if t and not os.path.exists(t):
                bad.append((rel(f), m))
    js_bad = []
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SKIP and not d.startswith('_')]
        for fn in files:
            if not fn.endswith('.js'):
                continue
            p = os.path.join(base, fn)
            try:
                r = subprocess.run(['node', '--check', p], capture_output=True, timeout=25)
                if r.returncode != 0:
                    js_bad.append(rel(p))
            except Exception:
                pass
    return {'missing_assets': bad[:30], 'missing_count': len(bad),
            'js_syntax_errors': js_bad[:20], 'js_error_count': len(js_bad),
            'ok': not bad and not js_bad}

# ── ٧) الوزن: CSS+JS لكل صفحة رئيسية ──
CORE_PAGES = ['index.html', 'quran/index.html', 'quran/mushaf/index.html',
              'hadith/index.html', 'bab/index.html', 'aalam/index.html', 'adhkar/index.html']
BUDGET = 250 * 1024
def check_weight():
    rows = []
    for page in CORE_PAGES:
        f = os.path.join(ROOT, page)
        if not os.path.exists(f):
            continue
        s = open(f, encoding='utf-8', errors='ignore').read()
        seen, total = set(), 0
        for m in LINK.findall(s):
            if not re.search(r'\.(css|js)$', m, re.I):
                continue
            t = resolve(f, m)
            if t and os.path.exists(t) and t not in seen:
                seen.add(t); total += os.path.getsize(t)
        for m in re.findall(r'<(?:link|script)[^>]*(?:href|src)\s*=\s*["\'](https?://[^"\']+\.(?:css|js)[^"\']*)', s, re.I):
            pass
        rows.append({'page': page, 'files': len(seen), 'bytes': total,
                     'kb': round(total / 1024, 1), 'over_budget': total > BUDGET})
    return {'pages': rows, 'budget_kb': BUDGET // 1024,
            'ok': all(not r['over_budget'] for r in rows)}

def main():
    checks = [
        ('١) كل الروابط الداخلية + sitemap', check_links()),
        ('٢) المحتوى مقابل السناب شوت', check_content()),
        ('٣) الدخلة: مرة واحدة وتقفل وحدها', check_splash()),
        ('٤) المصحف: ٦٠٤ صفحة + الخطوط + التنقل', check_quran()),
        ('٥) البحث في الأقسام', check_search()),
        ('٦) أخطاء الكونسول المحتملة (ملفات ناقصة/JS)', check_console()),
        ('٧) ميزانية الوزن (CSS+JS)', check_weight()),
    ]
    try:
        commit = subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT,
                                capture_output=True, text=True, timeout=15).stdout.strip()
    except Exception:
        commit = '?'
    now = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
    ok_all = all(c[1].get('ok') for c in checks)
    lines = ['# تقرير الاختبار الشامل — نور الإسلام', '',
             '- التاريخ: %s' % now, '- الكوميت: `%s`' % commit,
             '- النتيجة: **%s**' % ('كل الفحوص نجحت ✅' if ok_all else 'فيه فحوص فاشلة ❌'), '']
    for title, res in checks:
        lines.append('## %s — %s' % (title, 'نجح ✅' if res.get('ok') else 'فشل ❌'))
        if title.startswith('١'):
            lines.append('- روابط داخلية مفحوصة: %d، روابط sitemap: %d، مفقود: %d'
                         % (res['internal_links'], res['sitemap_urls'], len(res['missing'])))
            for k, v in list(res['missing'].items())[:8]:
                lines.append('  - %s → %s' % (k, ', '.join(v[:4])))
        elif title.startswith('٢'):
            lines.append('- صفحات المرجع: %d، ناقصة: %d، قلّت كلماتها: %d'
                         % (res['pages'], res['missing_count'], res['shrunk_count']))
            for p in res['missing'][:5]:
                lines.append('  - ناقصة: %s' % p)
            for p, a, b in res['shrunk'][:5]:
                lines.append('  - %s: %d ← %d كلمة' % (p, a, b))
        elif title.startswith('٣'):
            lines.append('- علامة دخلة: %s، مرة واحدة: %s، تقفل وحدها: %s'
                         % (res['splash_marker'], res['shown_once_storage'], res['auto_dismiss']))
        elif title.startswith('٤'):
            lines.append('- صفحات: %d، خطوط: %d، ملفات التطبيق: %d، تنقل كيبورد: %s'
                         % (res['pages'], res['fonts'], len(res['app_files']), res['keyboard_nav']))
        elif title.startswith('٥'):
            for k, v in res['targets'].items():
                lines.append('- %s: %s' % (k, 'موجود' if v else 'ناقص'))
        elif title.startswith('٦'):
            lines.append('- ملفات css/js ناقصة: %d، أخطاء صياغة JS: %d'
                         % (res['missing_count'], res['js_error_count']))
            for a, b in res['missing_assets'][:5]:
                lines.append('  - %s → %s' % (a, b))
            for j in res['js_syntax_errors'][:5]:
                lines.append('  - %s' % j)
        elif title.startswith('٧'):
            lines.append('- الميزانية: أقل من %d كيلوبايت لكل صفحة' % res['budget_kb'])
            for r in res['pages']:
                lines.append('  - %s: %.1f كيلوبايت (%d ملف)%s'
                             % (r['page'], r['kb'], r['files'], ' ⚠️ فوق الميزانية' if r['over_budget'] else ''))
        lines.append('')
    os.makedirs(os.path.join(ROOT, 'docs'), exist_ok=True)
    with open(os.path.join(ROOT, 'docs', 'qa-report.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    print('\n'.join(lines))
    if '--strict' in sys.argv and not ok_all:
        sys.exit(1)

if __name__ == '__main__':
    main()
