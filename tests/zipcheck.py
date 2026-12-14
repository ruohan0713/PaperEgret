"""Check real image-package buttons with an offline Edge profile and mocked clipboard."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import json,sys,io,time,zipfile,tempfile,hashlib
import numpy as np
here=Path(__file__).resolve().parent
target=here.parent/'dist'/'PaperEgret.html'
digest=lambda:hashlib.sha256(target.read_bytes()).hexdigest()
report=dict(sha256=digest(),issues=[],files={})
start=time.time()
def bad(*what):
    print('FAIL',*what,flush=True)
    report['issues'].append(what)
def pack(p,key,motion):
    label=key+'-'+motion
    p.evaluate("""([key,motion])=>{
        if(dialog.open)dialog.close();
        ARTICLE.footnote='图片打包检查。';
        state={...initial(),...bundle(key),...closing(key),location:'both',motion,dividerStyle:'twig',edge:'facet'};
        sync();
    }""",[key,motion])
    p.locator('#btn-pack').first.click()
    p.wait_for_function("document.querySelector('#pack-zip') || document.querySelector('#pack-stage')?.textContent.includes('未完成')",timeout=100000)
    stage=p.locator('#pack-stage').inner_text()
    if not p.locator('#pack-zip').count():bad('export',label,stage);return
    with p.expect_download() as dl:p.locator('#pack-zip').click()
    dest=here/(label+'-zipcheck.zip')
    dl.value.save_as(dest)
    before=p.evaluate('mockState.counter')
    p.locator('#confirm').click()
    p.wait_for_function('n=>mockState.counter>n',arg=before)
    h=p.evaluate('window.clipPayload')
    files={}
    with zipfile.ZipFile(dest) as z:
        if z.testzip():bad('CRC',label)
        if len(z.namelist())!=len(set(z.namelist())):bad('duplicates',label)
        html=z.read('正文.html').decode('utf8')
        if not h or h not in html or '<svg' in h or 'NaN' in h:bad('html',label)
        if key=='garden' and not all(test in h for test in ['01-刊头','02-边饰','03-章节01','04-章节02','05-分隔','06-边饰','07-文末']):bad('order',label)
        guide=z.read('使用说明.txt').decode('utf8')
        for name in z.namelist():
            if name in ('正文.html','使用说明.txt'):continue
            if name not in h or name not in guide:bad('marker',label,name)
            data=z.read(name)
            with Image.open(io.BytesIO(data)) as im:
                first=im.convert('RGB').tobytes()
                frames=getattr(im,'n_frames',1);duration=0;changes=0
                for step in range(frames):
                    im.seek(step);im.load()
                    duration+=im.info.get('duration',0)
                    changes+=int(im.convert('RGB').tobytes()!=first)
                if im.width!=720:bad('width',label,name,im.width)
                if im.format=='GIF':
                    if frames!=48 or not changes or im.info.get('loop')!=0:bad('motion',label,name,frames,changes)
                elif frames!=1 or im.format not in ['JPEG','PNG']:bad('still',label,name)
                if motion=='off' and frames!=1:bad('disabled motion',label,name)
                files[name]=dict(size=im.size,bytes=len(data),frames=frames,duration=duration,changes=changes)
    if len(files)!=7:bad('file count',label,len(files))
    report['files'][label]=files
    print(label,stage,list(files),flush=True)
with tempfile.TemporaryDirectory(dir=here) as tmp,sync_playwright() as pg:
    ctx=pg.chromium.launch_persistent_context(Path(tmp)/'edge',headless=False,channel='msedge',offline=True,accept_downloads=True,downloads_path=Path(tmp)/'downloads',service_workers='block',args=['--remote-debugging-port=0','--disable-background-networking','--disable-extensions','--disable-sync','--disable-default-apps','--no-first-run'],viewport=dict(width=1520,height=918))
    def route(r):
        if r.request.url.startswith(('file:','blob:','data:')):r.continue_()
        else:bad('network',r.request.url[:70]);r.abort()
    ctx.route('**/*',route)
    try:
        p=ctx.pages[0]
        p.add_init_script(script=(here/'clipboard.js').read_text('utf8'))
        p.on('pageerror',lambda e:bad('pageerror',str(e)[:300]))
        p.goto(target.as_uri(),wait_until='domcontentloaded')
        if not p.evaluate('document.execCommand.isMock && navigator.clipboard.isMock'):raise RuntimeError('no clipboard mock')
        for key,motion in [('garden','normal'),('garden','off'),('saturn','normal'),('saturn','off')]:pack(p,key,motion)
        if p.evaluate('mockState.fallbacks'):bad('OS clipboard fallback')
        if digest()!=report['sha256']:bad('bundle changed')
    finally:
        ctx.close()
        report['seconds']=round(time.time()-start,2)
        (here/'zipcheck.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
print('DONE',len(report['issues']),'issues',report['seconds'],'seconds')
sys.exit(int(bool(report['issues'])))
