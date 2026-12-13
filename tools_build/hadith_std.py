# -*- coding: utf-8 -*-
"""المتون الكاملة بالترقيم المعتمد (زي sunnah.com) — مصدر التحقق الرسمي."""
import gzip, json, os

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data', 'hadith')
BOOKS = ('bukhari', 'muslim', 'abudawud', 'tirmidhi', 'nasai', 'ibnmajah', 'malik')
# ملاحظة: muslim.json.gz مبني من hadits.net (الترقيم المعتمد) — مش من hadith-api اللي ترقيمه مختلف.
_CACHE = {}


def book(name):
    if name not in _CACHE:
        p = os.path.join(DIR, name + '.json.gz')
        if not os.path.exists(p):
            _CACHE[name] = {}
        else:
            with gzip.open(p, 'rt', encoding='utf-8') as f:
                _CACHE[name] = {n: t for n, t in json.load(f)}
    return _CACHE[name]


def get(b, n):
    t = book(b).get(n)
    return {'text': t} if t else None


def all_hadiths():
    out = {}
    for b in BOOKS:
        for n, t in book(b).items():
            out[(b, n)] = {'text': t}
    return out
