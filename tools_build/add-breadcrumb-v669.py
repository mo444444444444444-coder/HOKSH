import os,re,json,glob
ROOT='.'
B='https://mo444444444444444-coder.github.io/HOKSH/'
added=[];skipped=0
for p in glob.glob('*/index.html')+glob.glob('*/*/index.html'):
    if p.startswith('preview/') or p.startswith('topic/'):  # topic pages already have it
        continue
    s=open(p,encoding='utf8').read()
    if 'BreadcrumbList' in s or '"@type": "BreadcrumbList"' in s:
        skipped+=1;continue
    m=re.search(r'<title>(.*?)</title>',s,re.S)
    if not m: skipped+=1;continue
    title=re.sub(r'\s*\|\s*نور الإسلام\s*$','',m.group(1)).strip()
    rel=p[:-len('index.html')]
    can=B+rel
    ld={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"الرئيسية","item":B},
        {"@type":"ListItem","position":2,"name":title,"item":can}]}
    tag='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>'
    s=s.replace('</head>',tag+'\n</head>',1)
    open(p,'w',encoding='utf8').write(s)
    added.append(p)
print('added',len(added),'skipped',skipped)
