import json, os, subprocess, sys
man=json.load(open('/home/sandbox/vwork/manifest.json',encoding='utf-8'))
TXT='/home/sandbox/hoksh/quran/data/text'
offs={};g=0
for s in range(1,115):
    n=len(json.load(open(f'{TXT}/{s:03d}.json'))); offs[s]=g; g+=n
def gi(s,a): return offs[s]+a
def run(cmd):
    p=subprocess.run(cmd,capture_output=True,text=True)
    if p.returncode: print('FAIL',cmd[-1],p.stderr[-500:]); return False
    return True
outdir='/home/sandbox/vwork/out'; os.makedirs(outdir,exist_ok=True)
only=sys.argv[1:] or None
for sh in man['shorts']:
    sid=sh['id']
    if only and sid not in only: continue
    nums=[gi(sh['s'],k) for k in range(sh['a'],sh['b']+1)]
    lst=f'/tmp/{sid}.txt'
    with open(lst,'w') as f:
        for n in nums: f.write(f"file '/home/sandbox/vwork/a/{n}.mp3'\n")
    au=f'/tmp/{sid}.m4a'
    if not run(['ffmpeg','-y','-f','concat','-safe','0','-i',lst,'-c:a','aac','-b:a','128k',au]): continue
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',au],capture_output=True,text=True).stdout.strip())
    total=round(d+1.7,2); frames=int(total*30)
    v=f'{outdir}/{sid}.mp4'
    cmd=['ffmpeg','-y','-i',f'/home/sandbox/vwork/img/{sid}-verse.png','-i',f'/home/sandbox/vwork/img/{sid}-hook.png','-i',au,
     '-filter_complex',
     f"[0:v]zoompan=z='min(1+0.0006*on,1.05)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s=1080x1920:fps=30[base];"
     f"[1:v]scale=1080:1920,format=rgba,fade=t=out:st=2.3:d=0.8:alpha=1[hk];"
     f"[base][hk]overlay=0:0:enable='lt(t,3.1)',format=yuv420p[v];"
     f"[2:a]adelay=700|700,apad,afade=t=out:st={total-0.9}:d=0.9[a]",
     '-map','[v]','-map','[a]','-t',str(total),'-c:v','libx264','-preset','veryfast','-crf','22','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',v]
    if run(cmd):
        sz=os.path.getsize(v)/1e6
        print(f'{sid} ok  {total}s  {sz:.1f}MB')
