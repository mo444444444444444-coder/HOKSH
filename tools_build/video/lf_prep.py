import json,os,subprocess,urllib.request,concurrent.futures as cf,sys,html
S=int(sys.argv[1] if len(sys.argv)>1 else 36)
TXT='/home/sandbox/hoksh/quran/data/text'
offs={};g=0
for s in range(1,115):
    n=len(json.load(open(f'{TXT}/{s:03d}.json'))); offs[s]=g; g+=n
verses=json.load(open(f'{TXT}/{S:03d}.json'))
def dur(p):
    o=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True)
    return float(o.stdout.strip() or 0)
def get(a):
    n=offs[S]+a; p=f'/home/sandbox/vwork/a/{n}.mp3'
    if not os.path.exists(p) or os.path.getsize(p)<2000:
        try: urllib.request.urlretrieve(f'https://cdn.islamic.network/quran/audio/128/ar.minshawi/{n}.mp3',p)
        except Exception as e: return a,0.0
    return a,dur(p)
with cf.ThreadPoolExecutor(12) as ex: d=dict(ex.map(get,range(1,len(verses)+1)))
total=sum(d.values())
print('surah',S,'ayahs',len(verses),'total',round(total/60,1),'min')
json.dump({'s':S,'d':d,'total':total,'verses':verses},open(f'/home/sandbox/vwork/lf{S}.json','w'),ensure_ascii=False)
