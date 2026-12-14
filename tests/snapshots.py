"""Snapshot all five component categories and independently decode actual bytes."""
import io,json,time,tempfile,hashlib,base64,sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
import numpy as np
here=Path(__file__).resolve().parent
target=here.parent/'dist'/'PaperEgret.html'
sha=lambda:hashlib.sha256(target.read_bytes()).hexdigest()
start=time.time()
report=dict(sha256=sha(),issues=[],console=[],records=[])
title_only='--title-only' in sys.argv
prefix='titles-alone' if title_only else 'snapshots'
def emit():
    report['seconds']=round(time.time()-start,2)
    (here/(prefix+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
def fail(*args):
    report['issues'].append(args)
    print('FAIL',*args,flush=True)
def test(p):
    p.on('pageerror',lambda err:fail('pageerror',str(err)[:300]))
    p.on('console',lambda msg:report['console'].append(msg.text[:300]) if msg.type=='error' else None)
    p.add_init_script(script=(here/'clipboard.js').read_text('utf8'))
    p.goto(target.as_uri(),wait_until='domcontentloaded')
    p.evaluate("document.fonts.ready")
    cases=p.evaluate("""()=>{
        state={...initial(),...bundle('garden'),...closing('garden'),motion:'normal'};
        const cases=[];
        for(const [group,items] of Object.entries(kinds))for(const key of Object.keys(items)){
            if(['off','gif'].includes(key))continue;
            const set=group==='top'?key:group==='foot'?setList.find(([,s])=>s.foot===key)?.[0]:null;
            cases.push({group,key,film:!!collections[set]?.film});
        }
        return cases;
    }""")
    report['films']=[c for c in cases if c['film']]
    todo=[c for c in cases if not c['film']]
    if len(cases)!=289 or len(todo)!=269:fail('count',len(cases),len(todo))
    if title_only:
        p.evaluate("()=>{state.edge='off'}")
        todo=[c for c in todo if c['group']=='head']
    print('Bundle',report['sha256'],len(cases),len(todo),flush=True)
    thumbnails=[]
    for start in range(0,len(todo),12):
        entries=p.evaluate("""async batch=>{
            const records=[];
            for(const {group,key} of batch){
                const name=group+'-'+key;
                try{
                    ui.cat=group;
                    const template=document.createElement('template');
                    template.innerHTML=animated(modulePiece(pieceFor(key),THEMES[state.theme],false,true));
                    const node=template.content.firstElementChild;
                    const tracks=node.querySelectorAll('animate,animateMotion,animateTransform').length;
                    const blob=await snapshotRow({name,node},{frames:4,scale:1});
                    const bytes=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result.split(',')[1]);r.onerror=rej;r.readAsDataURL(blob)});
                    records.push({name,group,key,tracks,bytes});
                }catch(e){records.push({name,group,key,error:String(e.message)})}
            }return records
        }""",todo[start:start+12])
        for entry in entries:
            raw=entry.pop('bytes',None)
            report['records'].append(entry)
            name=entry['name']
            if not raw:fail(name,entry.get('error','missing'));continue
            data=base64.b64decode(raw)
            try:
                with Image.open(io.BytesIO(data)) as im:
                    frames=[];dur=0
                    for idx in range(im.n_frames):
                        im.seek(idx);im.load()
                        a=np.asarray(im.convert('RGB'),dtype=np.int16)
                        frames.append(a)
                        dur+=im.info.get('duration',0)
                    ink=int((frames[0].sum(axis=2)<740).sum())
                    diff=[int((np.abs(a-frames[0]).sum(axis=2)>20).sum()) for a in frames[1:]]
                    unique=len(set(hashlib.sha256(a.tobytes()).digest() for a in frames))
                    entry.update(size=im.size,bytes=len(data),format=im.format,frames=im.n_frames,loop=im.info.get('loop'),duration=dur,ink=ink,diff=diff,unique=unique)
                    if not ink:fail(name,'no ink')
                    if entry['tracks']:
                        if im.format!='GIF' or im.n_frames!=4 or im.info.get('loop')!=0 or dur!=4800:fail(name,'gif timing',entry)
                        if unique<2 or max(diff,default=0)<1:fail(name,'no motion',entry)
                    elif im.format!='PNG':fail(name,'static format mismatch')
                    if im.width!=360:fail(name,'unexpected width')
                    thumb=Image.fromarray(frames[0].astype(np.uint8))
                    thumb.thumbnail((180,105))
                    thumbnails.append((name,thumb))
            except Exception as err:fail(name,'decode',str(err)[:200])
        print(len(report['records']),entries[-1]['name'],len(report['issues']),'issues',flush=True)
        emit()
    from PIL import ImageDraw
    for sheet in range(0,len(thumbnails),60):
        page=Image.new('RGB',(6*190,10*132),'#ecedf1')
        d=ImageDraw.Draw(page)
        for ix,(name,thumb) in enumerate(thumbnails[sheet:sheet+60]):
            x=ix%6*190+5;y=ix//6*132
            d.text((x,y+2),name,fill='black')
            page.paste(thumb,(x,y+20))
        page.save(here/f'{prefix}-{sheet}.png')
    if report['sha256']!=sha():fail('dist changed during test')
    if report['console']:fail('console',len(report['console']),report['console'][:2])
    print('static',[r['name'] for r in report['records'] if r.get('tracks')==0],flush=True)
if __name__=='__main__':
    with tempfile.TemporaryDirectory(dir=here) as tmp,sync_playwright() as pg:
        ctx=pg.chromium.launch_persistent_context(Path(tmp)/'edge',headless=False,channel='msedge',offline=True,accept_downloads=False,service_workers='block',args=['--remote-debugging-port=0','--disable-background-networking','--disable-extensions','--disable-sync','--disable-default-apps','--no-first-run'],viewport=dict(width=1520,height=918))
        def route(r):
            if r.request.url.startswith(('file:','blob:','data:')):r.continue_()
            else:fail('network',r.request.url[:70]);r.abort()
        ctx.route('**/*',route)
        try:test(ctx.pages[0])
        finally:ctx.close();emit()
    print('DONE',len(report['issues']),'issues',report['seconds'],'seconds')
    sys.exit(int(bool(report['issues'])))
