import re
# 1) reader.js null guard
p='/code/hoksh/quran/reader.js'; s=open(p,encoding='utf-8').read()
old="function showTafsir(){\n"
assert old in s
new=old+" if(!tafKey){ try{$('#tBody').innerHTML='<div style=\"color:var(--muted)\">اختر آية أولًا لعرض تفسيرها.</div>'}catch(e){} return; }\n"
s=s.replace(old,new,1)
open(p,'w',encoding='utf-8').write(s)
print('reader guard added:', 'اختر آية أولًا لعرض تفسيرها' in s)

# 2) hadith run counter
p='/code/hoksh/hadith-module.js'; s=open(p,encoding='utf-8').read()
if '__nhRuns' not in s:
    s='window.__nhRuns=(window.__nhRuns||0)+1;\n'+s
    s=s.replace('return {all:all.length,','return {runs:window.__nhRuns, all:all.length,',1)
    open(p,'w',encoding='utf-8').write(s)
print('runs counter:', '__nhRuns' in s)
