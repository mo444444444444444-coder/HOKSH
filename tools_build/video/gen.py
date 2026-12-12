# -*- coding: utf-8 -*-
import json, os, html
T='/home/sandbox/hoksh/quran/data/text'
SU={3:'آل عمران',6:'الأنعام',9:'التوبة',10:'يونس',13:'الرعد',14:'إبراهيم',20:'طه',30:'الروم',33:'الأحزاب',40:'غافر',50:'ق',64:'التغابن',92:'الليل',108:'الكوثر',112:'الإخلاص'}
AR='٠١٢٣٤٥٦٧٨٩'
def ar(n): return ''.join(AR[int(c)] for c in str(n))
MARKS=set('\u0610\u0611\u0612\u0613\u0614\u0615\u0616\u0617\u0618\u0619\u061A\u064B\u064C\u064D\u064E\u064F\u0650\u0651\u0652\u0653\u0654\u0655\u0656\u0657\u0658\u0659\u065A\u065B\u065C\u065D\u065E\u065F\u0670\u06D6\u06D7\u06D8\u06D9\u06DA\u06DB\u06DC\u06DD\u06DE\u06DF\u06E0\u06E1\u06E2\u06E3\u06E4\u06E5\u06E6\u06E7\u06E8\u06E9\u06EA\u06EB\u06EC\u06ED')
NORM={'ٱ':'ا','أ':'ا','إ':'ا','آ':'ا','ء':'','ؤ':'و','ئ':'ي','ى':'ي','ة':'ه','ﻻ':'لا'}
def norm_map(s):
    out=[];idx=[]
    for i,ch in enumerate(s):
        if ch in MARKS: continue
        c=NORM.get(ch,ch)
        for k in c:
            out.append(k);idx.append(i)
    return ''.join(out),idx
def find(verse, phrase):
    st,idx=norm_map(verse); ps,_=norm_map(phrase)
    p=st.find(ps)
    assert p>=0, (phrase, st)
    i0=idx[p]; i1=idx[p+len(ps)-1]
    # extend to word boundary (start) and end
    while i0>0 and verse[i0-1]!=' ': i0-=1
    j=i1
    while j+1<len(verse) and verse[j+1]!=' ': j+=1
    return verse[i0:j+1]
SHORTS=[
 dict(id='sh01',s=3,a=139,b=139,hookp='وانتم الاعلون ان كنتم مؤمنين',
      title='لا تهن ولا تحزن… أنت الأعلى بإيمانك',
      desc='تلاوة من سورة آل عمران بصوت الشيخ محمد صديق المنشاوي: «وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ». تذكير قصير لكل من تعب.'),
 dict(id='sh02',s=33,a=41,b=42,hookp='اذكروا الله ذكرا كثيرا',
      title='ذكر كثير في نصف دقيقة',
      desc='آيتان من سورة الأحزاب بصوت الشيخ المنشاوي: «يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا * وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا».'),
 dict(id='sh03',s=14,a=7,b=7,hookp='لئن شكرتم لازيدنكم',
      title='وعد الله: الشكر يزيد',
      desc='من سورة إبراهيم بصوت الشيخ محمد صديق المنشاوي: «وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ».'),
 dict(id='sh04',s=112,a=1,b=4,hookp='قل هو الله أحد',
      title='سورة الإخلاص كاملة',
      desc='سورة الإخلاص كاملة بصوت الشيخ محمد صديق المنشاوي — أربع آيات تعدل ثلث القرآن في الأجر.'),
 dict(id='sh05',s=92,a=5,b=7,hookp='فسنيسره لليسرى',
      title='أعطى واتقى… فالتيسير',
      desc='من سورة الليل بصوت الشيخ المنشاوي: «فَأَمَّا مَنْ أَعْطَى وَاتَّقَى * وَصَدَّقَ بِالْحُسْنَى * فَسَنُيَسِّرُهُ لِلْيُسْرَى».'),
 dict(id='sh06',s=13,a=28,b=28,hookp='الا بذكر الله تطمئن القلوب',
      title='طمأنينة القلب في آية',
      desc='من سورة الرعد بصوت الشيخ محمد صديق المنشاوي: «الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ».'),
 dict(id='sh07',s=30,a=17,b=18,hookp='فسبحن الله حين تمسون',
      title='تسبيح المساء والصباح',
      desc='آيتان من سورة الروم بصوت الشيخ المنشاوي: «فَسُبْحَانَ اللَّهِ حِينَ تُمْسُونَ وَحِينَ تُصْبِحُونَ * وَلَهُ الْحَمْدُ فِي السَّمَاوَاتِ وَالْأَرْضِ وَعَشِيًّا وَحِينَ تُظْهِرُونَ».'),
 dict(id='sh08',s=40,a=60,b=60,hookp='ادعوني استجب لكم',
      title='ادعوني أستجب لكم',
      desc='من سورة غافر بصوت الشيخ محمد صديق المنشاوي: «وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ».'),
 dict(id='sh09',s=108,a=1,b=3,hookp='انا اعطينك الكوثر',
      title='سورة الكوثر',
      desc='سورة الكوثر كاملة بصوت الشيخ محمد صديق المنشاوي — ثلاث آيات قصيرة عن عطاء الله لنبيه.'),
 dict(id='sh10',s=64,a=11,b=11,hookp='ومن يؤمن بالله يهد قلبه',
      title='من يؤمن بالله يهد قلبه',
      desc='من سورة التغابن بصوت الشيخ المنشاوي: «مَا أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ ۗ وَمَن يُؤْمِن بِاللَّهِ يَهْدِ قَلْبَهُ».'),
 dict(id='sh11',s=9,a=51,b=51,hookp='قل لن يصيبنا الا ما كتب الله لنا',
      title='لن يصيبنا إلا ما كتب الله لنا',
      desc='من سورة التوبة بصوت الشيخ محمد صديق المنشاوي: «قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا».'),
 dict(id='sh12',s=6,a=17,b=17,hookp='فلا كاشف له الا هو',
      title='لا كاشف للضر إلا الله',
      desc='من سورة الأنعام بصوت الشيخ المنشاوي: «وَإِن يَمْسَسْكَ اللَّهُ بِضُرٍّ فَلَا كَاشِفَ لَهُ إِلَّا هُوَ».'),
 dict(id='sh13',s=20,a=114,b=114,hookp='وقل رب زدني علما',
      title='رب زدني علما',
      desc='من سورة طه بصوت الشيخ محمد صديق المنشاوي: «وَقُل رَّبِّ زِدْنِي عِلْمًا».'),
 dict(id='sh14',s=10,a=62,b=62,hookp='الا ان اولياء الله لا خوف عليهم',
      title='أولياء الله… لا خوف عليهم',
      desc='من سورة يونس بصوت الشيخ المنشاوي: «أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ».'),
 dict(id='sh15',s=50,a=16,b=16,hookp='ونحن اقرب اليه من حبل الوريد',
      title='أقرب إليك من حبل الوريد',
      desc='من سورة ق بصوت الشيخ محمد صديق المنشاوي: «وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ».'),
]
ACC=[('#C59B27','#04120c'),('#E0B44A','#07222b'),('#D9A03C','#1a1230'),('#B9C46A','#0d2a1e')]
def esc(t): return html.escape(t, quote=False)
def page(kind, sh, acc, verses, fsize, hook):
    g1,bg=acc
    if kind=='hook':
        body=f'<div class="hook">{esc(hook)}</div>'
    else:
        parts=[]
        for t,n in verses:
            badge=f'<span class="num">{ar(n)}</span>' if len(verses)>1 else ''
            parts.append(f'<p class="v">{esc(t)}{badge}</p>')
        body='<div class="verses">'+''.join(parts)+'</div>'
    return f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<style>
@font-face{{font-family:'Noto Naskh Arabic','Amiri Quran';src:url('file:///home/sandbox/hoksh/assets/fonts/amiri-400-ar.woff2') format('woff2');font-display:block}}
@font-face{{font-family:'CairoQ';src:url('file:///home/sandbox/hoksh/assets/fonts/cairo-700-ar.woff2') format('woff2');font-weight:700;font-display:block}}
@font-face{{font-family:'CairoQ';src:url('file:///home/sandbox/hoksh/assets/fonts/cairo-400-ar.woff2') format('woff2');font-weight:400;font-display:block}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1080px;height:1920px;overflow:hidden}}
body{{background:{bg};font-family:'Noto Naskh Arabic','Amiri Quran',serif;position:relative}}
.bg{{position:absolute;inset:0;background:radial-gradient(circle at 50% 16%, {g1}26 0%, transparent 46%),radial-gradient(circle at 10% 90%, {g1}1f 0%, transparent 42%),linear-gradient(165deg,{bg} 0%,#03100a 58%,{bg} 100%)}}
.pat{{position:absolute;inset:0;opacity:.09;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='170' height='170' viewBox='0 0 170 170'><g fill='none' stroke='%23{g1[1:]}' stroke-width='2'><path d='M85 6 L164 85 L85 164 L6 85 Z'/><path d='M85 42 L128 85 L85 128 L42 85 Z'/></g></svg>")}}
.frame{{position:absolute;inset:40px;border:3px solid {g1}4d;border-radius:36px}}
.mark{{position:absolute;top:92px;left:0;right:0;text-align:center}}
.pill{{display:inline-block;font-family:'CairoQ',sans-serif;font-weight:700;font-size:36px;color:{g1};border:2px solid {g1}88;border-radius:999px;padding:12px 40px;background:{g1}14}}
.content{{position:absolute;left:84px;right:84px;top:180px;bottom:260px;display:flex;align-items:center;justify-content:center}}
.hook{{font-size:{fsize}px;line-height:1.6;color:#FBF6E9;text-align:center;text-shadow:0 8px 44px #000a}}
.verses{{text-align:center;color:#FBF6E9;text-shadow:0 6px 30px #0008;width:100%}}
.v{{font-size:{fsize}px;line-height:1.95;margin:16px 0}}
.num{{display:inline-block;font-family:'CairoQ',sans-serif;font-weight:700;font-size:{max(22,int(fsize*0.36))}px;color:{bg};background:{g1};border-radius:999px;padding:2px 18px;margin:0 16px;vertical-align:middle}}
.ref{{position:absolute;bottom:110px;left:0;right:0;text-align:center;font-family:'CairoQ',sans-serif;font-size:36px;color:{g1};font-weight:400}}
.ref b{{font-weight:700}}
.bar{{position:absolute;bottom:200px;left:50%;transform:translateX(-50%);width:140px;height:4px;background:{g1};border-radius:2px;opacity:.85}}
</style></head><body><div class="bg"></div><div class="pat"></div><div class="frame"></div>
<div class="mark"><span class="pill">نور الإسلام</span></div>
<div class="content">{body}</div><div class="bar"></div>
<div class="ref"><b>سورة {SU[sh['s']]}</b> · الآية {ar(sh['a'])}{'–'+ar(sh['b']) if sh['b']!=sh['a'] else ''}</div></body></html>'''
def size_for(text, hook=False):
    n=len(text)
    if hook: return 150 if n<=26 else 126 if n<=38 else 106 if n<=52 else 88
    return 104 if n<=95 else 86 if n<=150 else 70 if n<=215 else 58
man=[]
for i,sh in enumerate(SHORTS):
    acc=ACC[i%4]
    d=json.load(open(f'{T}/{sh["s"]:03d}.json'))
    verses=[(d[k-1],k) for k in range(sh['a'],sh['b']+1)]
    full=' '.join(t for t,_ in verses)
    hook=find(full, sh['hookp'])
    sh['hook']=hook; sh['verses']=verses; sh['full']=full
    for kind,fs,txt in (('hook',size_for(hook,True),hook),('verse',size_for(full),full)):
        f=f'/tmp/vwork/html/{sh["id"]}-{kind}.html'
        open(f,'w').write(page(kind,sh,acc,verses,fs,hook))
        man.append(dict(id=sh['id'],kind=kind,html=f,png=f'/tmp/vwork/img/{sh["id"]}-{kind}.png'))
json.dump(dict(shorts=SHORTS,acc=ACC,render=man),open('/tmp/vwork/manifest.json','w'),ensure_ascii=False,indent=1)
print('ok',len(man),'pages'); print(json.dumps([{ 'id':s['id'],'hook':s['hook']} for s in SHORTS],ensure_ascii=False,indent=0)[:1200])
