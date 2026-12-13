# -*- coding: utf-8 -*-
"""سحب صفحات hadits.net مع كاش على القرص وتهدئة (١.٥ طلب/ثانية كحد أقصى). قراءة فقط."""
import os, re, subprocess, time

CACHE = os.environ.get('HADITS_CACHE', '/tmp/hadits_cache')
os.makedirs(CACHE, exist_ok=True)
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
_last = [0.0]
MIN_GAP = 0.7  # ~1.4 طلب/ثانية


def url_for(book, num):
    return f'https://hadits.net/ar/{book}:{num}'


def raw(url):
    fn = os.path.join(CACHE, re.sub(r'[^a-zA-Z0-9]+', '_', url)[:150] + '.html')
    if os.path.exists(fn):
        return open(fn, encoding='utf-8', errors='ignore').read()
    gap = time.time() - _last[0]
    if gap < MIN_GAP:
        time.sleep(MIN_GAP - gap)
    _last[0] = time.time()
    t = subprocess.run(['curl', '-sL', '--max-time', '25', '-A', UA, url],
                       capture_output=True, text=True, errors='ignore').stdout or ''
    open(fn, 'w', encoding='utf-8').write(t)
    return t


def text(html):
    h = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', html, flags=re.S)
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h))


def matn(url):
    """نص الحديث (الإسناد + المتن) من صفحة hadits.net، أو '' لو الصفحة مش عربية/فاضية."""
    t = text(raw(url))
    i = t.find('الإسناد الإسناد')
    if i < 0:
        i = t.rfind('الإسناد')
        if i < 0:
            return ''
    body = t[i + len('الإسناد الإسناد'):] if i >= 0 else ''
    j = body.find('صحيح ')
    if j > 40:
        body = body[:j]
    return body.strip()
