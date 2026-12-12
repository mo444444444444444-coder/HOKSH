import json,html,os,sys
import sys
S=int(sys.argv[1] if len(sys.argv)>1 else 36)
NAMES={36:'يس',55:'الرحمن',56:'الواقعة',67:'الملك'}
NAME=NAMES.get(S,'يس')
d=json.load(open(f'/home/sandbox/vwork/lf{S}.json',encoding='utf-8'))
AR='٠١٢٣٤٥٦٧٨٩'
def ar(n): return ''.join(AR[int(c)] for c in str(n))
os.makedirs('/tmp/lf/html',exist_ok=True); os.makedirs('/tmp/lf/img',exist_ok=True)
def page(body,small=False):
    return f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:'Noto Naskh Arabic','Amiri Quran';src:url('file:///home/sandbox/hoksh/assets/fonts/amiri-400-ar.woff2') format('woff2');font-display:block}}
@font-face{{font-family:'CairoQ';src:url('file:///home/sandbox/hoksh/assets/fonts/cairo-700-ar.woff2') format('woff2');font-weight:700;font-display:block}}
@font-face{{font-family:'CairoQ';src:url('file:///home/sandbox/hoksh/assets/fonts/cairo-400-ar.woff2') format('woff2');font-weight:400;font-display:block}}
*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1920px;height:1080px;overflow:hidden}}
body{{background:#04120c;font-family:'Noto Naskh Arabic','Amiri Quran',serif;position:relative}}
.bg{{position:absolute;inset:0;background:radial-gradient(circle at 50% 22%,#C59B2726 0%,transparent 46%),radial-gradient(circle at 8% 92%,#C59B271a 0%,transparent 42%),linear-gradient(160deg,#043927 0%,#03100a 58%,#062a1e 100%)}}
.pat{{position:absolute;inset:0;opacity:.08;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'><g fill='none' stroke='%23C59B27' stroke-width='2'><path d='M90 6 L174 90 L90 174 L6 90 Z'/><path d='M90 44 L136 90 L90 136 L44 90 Z'/></g></svg>")}}
.frame{{position:absolute;inset:34px;border:3px solid #C59B2744;border-radius:30px}}
.mark{{position:absolute;top:58px;right:74px;font-family:'CairoQ';font-weight:700;font-size:30px;color:#C59B27;border:2px solid #C59B2777;border-radius:999px;padding:8px 30px}}
.surah{{position:absolute;top:58px;left:74px;font-family:'CairoQ';font-weight:700;font-size:30px;color:#C59B27}}
.body{{position:absolute;inset:170px 120px 170px 120px;display:flex;align-items:center;justify-content:center;text-align:center;color:#FBF6E9;text-shadow:0 8px 40px #0009}}
.v{{font-size:66px;line-height:1.95}}
.num{{display:inline-block;font-family:'CairoQ';font-weight:700;font-size:26px;color:#04120c;background:#C59B27;border-radius:999px;padding:2px 18px;margin:0 16px;vertical-align:middle}}
.bar{{position:absolute;bottom:104px;left:74px;right:74px;height:3px;background:#C59B2722;border-radius:2px}}
.bar i{{display:block;height:3px;background:#C59B27;border-radius:2px}}
.foot{{position:absolute;bottom:44px;left:74px;right:74px;display:flex;justify-content:space-between;font-family:'CairoQ';font-size:22px;color:#C59B27aa}}
.t1{{font-family:'CairoQ';font-weight:700;font-size:96px;color:#FBF6E9}}
.t2{{font-family:'CairoQ';font-size:34px;color:#C59B27;margin-top:18px}}
.t3{{font-family:'Noto Naskh Arabic','Amiri Quran';font-size:44px;color:#FBF6E9cc;margin-top:26px}}
</style></head><body><div class="bg"></div><div class="pat"></div><div class="frame"></div>{body}</body></html>'''
def ayah_page(i,txt,n,total):
    n_txt=len(txt)
    fs=66 if n_txt<=120 else 56 if n_txt<=200 else 48 if n_txt<=280 else 42
    pct=round(100*i/total,1)
    body=f'''<div class="mark">نور الإسلام</div><div class="surah">سورة {NAME}</div>
<div class="body"><div class="v" style="font-size:{fs}px">{html.escape(txt)}<span class="num">{ar(n)}</span></div></div>
<div class="bar"><i style="width:{pct}%"></i></div>
<div class="foot"><span>تلاوة: الشيخ محمد صديق المنشاوي</span><span>الآية {ar(n)} من {ar(total)}</span></div>'''
    return page(body)
man=[]
vs=d['verses']; total=len(vs)
for i,txt in enumerate(vs,1):
    f=f'/tmp/lf/html/a{i:03d}.html'; open(f,'w',encoding='utf-8').write(ayah_page(i,txt,i,total))
    man.append({'html':f,'png':f'/tmp/lf/img/a{i:03d}.png','d':d['d'][str(i)]})
intro=page(f'<div class="mark">نور الإسلام</div><div class="body"><div><div class="t1">سورة {NAME}</div><div class="t2">تلاوة الشيخ محمد صديق المنشاوي</div><div class="t3">﴿ {html.escape(d["verses"][0])} ﴾</div></div></div>')
outro=page('<div class="mark">نور الإسلام</div><div class="body"><div><div class="t1">تابعنا</div><div class="t2">الموسوعة الكاملة: القرآن والتفسير والحديث والسيرة</div><div class="t3">mo444444444444444-coder.github.io/HOKSH</div></div></div>')
open('/tmp/lf/html/intro.html','w',encoding='utf-8').write(intro)
open('/tmp/lf/html/outro.html','w',encoding='utf-8').write(outro)
json.dump(man,open('/tmp/lf/manifest.json','w'),ensure_ascii=False)
print('pages',len(man),'total audio',round(d['total']/60,2),'min')
