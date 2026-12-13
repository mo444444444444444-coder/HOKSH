# -*- coding: utf-8 -*-
"""سحب صفحات hadits.net مع كاش على القرص وتهدئة (١.٥ طلب/ثانية كحد أقصى). قراءة فقط."""
import os, re, subprocess, time

CACHE = os.environ.get('HADITS_CACHE', '/tmp/hadits_cache')
os.makedirs(CACHE, exist_ok=True)
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
_last = [0.0]
MIN_GAP = 0.55  # ~1.3-1.8 طلب/ثانية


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
    if len(t) > 2000:  # متخزّنش رد فاشل/فاضي في الكاش
        open(fn, 'w', encoding='utf-8').write(t)
    return t


def text(html):
    h = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', html, flags=re.S)
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h))


def matn(url):
    """نص الحديث (الإسناد + المتن) من صفحة hadits.net، أو '' لو الصفحة مش عربية/فاضية."""
    t = text(raw(url))
    starts = [t.find('اسأل عنه'), t.find('الإسناد الإسناد')]
    starts = [i for i in starts if i > 0]
    if not starts:
        return ''
    i = min(starts)
    body = t[i:]
    for lead in ('اعرض الإسناد', 'اسأل عنه', 'الإسناد الإسناد', 'الإسناد'):
        if body.startswith(lead):
            body = body[len(lead):]
            break
    j = body.find(' · رقم ')
    if j > 0:
        body = body[:j]
    return body.strip()
