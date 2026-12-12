import json,subprocess,os
d=json.load(open('/home/sandbox/vwork/lf36.json',encoding='utf-8'))
man=json.load(open('/tmp/lf/manifest.json',encoding='utf-8'))
offs=0;g=0
for s in range(1,115):
    n=len(json.load(open(f'/home/sandbox/hoksh/quran/data/text/{s:03d}.json'))); 
    if s==36: offs=g
    g+=n
# audio: 1s silence + all ayahs + 2s silence
lst='/tmp/lf/audio.txt'
with open(lst,'w') as f:
    for i in range(1,84): f.write(f"file '/home/sandbox/vwork/a/{offs+i}.mp3'\n")
sil='/tmp/lf/sil.mp3'
subprocess.run(['ffmpeg','-y','-f','lavfi','-i','anullsrc=r=44100:cl=mono','-t','1','-q:a','9',sil],capture_output=True)
sil2='/tmp/lf/sil2.mp3'
subprocess.run(['ffmpeg','-y','-f','lavfi','-i','anullsrc=r=44100:cl=mono','-t','2','-q:a','9',sil2],capture_output=True)
with open('/tmp/lf/audio_all.txt','w') as f:
    f.write(f"file '{sil}'\n")
    for i in range(1,84): f.write(f"file '/home/sandbox/vwork/a/{offs+i}.mp3'\n")
    f.write(f"file '{sil2}'\n")
subprocess.run(['ffmpeg','-y','-f','concat','-safe','0','-i','/tmp/lf/audio_all.txt','-c:a','aac','-b:a','128k','/tmp/lf/audio.m4a'],capture_output=True)
# image list with durations
with open('/tmp/lf/imgs.txt','w') as f:
    f.write("file '/tmp/lf/img/intro.png'\nduration 5\n")
    for it in man: f.write(f"file '{it['png']}'\nduration {max(0.4,it['d']):.3f}\n")
    f.write("file '/tmp/lf/img/outro.png'\nduration 8\n")
    f.write("file '/tmp/lf/img/outro.png'\n")
cmd=['ffmpeg','-y','-f','concat','-safe','0','-i','/tmp/lf/imgs.txt','-i','/tmp/lf/audio.m4a',
 '-vf','fps=4,format=yuv420p','-c:v','libx264','-preset','ultrafast','-crf','30','-c:a','aac','-b:a','128k',
 '-shortest','-movflags','+faststart','/home/sandbox/vwork/out/long-yasin.mp4']
p=subprocess.run(cmd,capture_output=True,text=True)
print('rc',p.returncode,p.stderr[-400:] if p.returncode else '')
