"""PaperEgret offline QA. Run python -B tests/run.py. Optional selectors: audit, copies, actions."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import hashlib,json,sys,tempfile,time,traceback
from PIL import Image
here=Path(__file__).resolve().parent
root=here.parent
target=root/'dist'/'PaperEgret.html'
steps=sys.argv[1:] or ['audit','copies','actions']
data=dict(sha256=hashlib.sha256(target.read_bytes()).hexdigest(),target=target.name,steps=steps,issues=[],console=[],blocked=[],start=time.time())
def emit():
    data['seconds']=round(time.time()-data['start'],2)
    filename='report.json' if len(steps)==3 else '-'.join(steps)+'.json'
    (here/filename).write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
def problem(msg,*rest):
    data['issues'].append([msg,*rest])
    print('FAIL',msg,*rest,flush=True)
def run(page):
    page.set_default_timeout(6500)
    page.on('pageerror',lambda e:data['console'].append(str(e)[:500]))
    page.on('console',lambda m:data['console'].append(m.text[:350]) if m.type=='error' else None)
    page.add_init_script(script=(here/'clipboard.js').read_text('utf8'))
    page.goto(target.as_uri(),wait_until='domcontentloaded')
    page.evaluate('document.fonts.ready')
    verify=page.evaluate("""()=>({sets:setList.length,order:editionOrder.length,unique:new Set(editionOrder).size,layouts:Object.keys(frameNames),size:ARTICLE.wordCountWx,blocks:ARTICLE.blocks.map(b=>b.type),films:Object.keys(filmEditions),mock:document.execCommand.isMock&&navigator.clipboard.isMock})""")
    print('Bundle',verify,flush=True)
    data['bundle']=verify
    if not verify['mock']:raise RuntimeError('clipboard mock failed; no copy tests allowed')
    if [verify['sets'],verify['order'],verify['unique'],len(verify['layouts'])]!=[80,80,80,16]:problem('unexpected bundle counts')
    page.screenshot(path=here/'start.png')
    emit()
    if 'audit' in steps:
        page.evaluate((here/'audit.js').read_text('utf8'))
        records=[]
        for sample in ['normal','stress']:
            for layout in verify['layouts']:
                r=page.evaluate('args=>window.runAudit(...args)',[layout,sample])
                records.extend(r['cases']);data['issues'].extend(r['issues'])
                print(layout,sample,len(r['cases']),len(r['issues']),r['issues'][:3],flush=True)
            data['audit_count']=len(records)
            (here/'matrix.json').write_text(json.dumps(records,ensure_ascii=False),encoding='utf8')
            emit()
        if len(records)!=80*16*2*2*2:problem('audit incomplete',len(records))
        page.evaluate("()=>{state=initial();sync()}")
    if 'copies' in steps:
        tested=page.evaluate((here/'copies.js').read_text('utf8'))
        data['copies']=tested
        data['issues'].extend(tested['issues'])
        print('copies',len(tested['sets']),tested['components'],len(tested['issues']),tested['issues'][:3],flush=True)
        if len(tested['sets'])!=80:problem('edition copy count',len(tested['sets']))
        if sum(tested['components'][k] for k in ['top','foot','head','edge','divider'])!=289:problem('component count',tested['components'])
        emit()
    if 'actions' in steps:
        from actions import actions
        data['actions']=actions(page,here,problem)
        print('actions',data['actions'],flush=True)
    data['mock']=page.evaluate('window.mockState')
    if data['mock']['fallbacks']:problem('clipboard fallback attempted')
    if data['console']:problem('console',len(data['console']),data['console'][:2])
    if data['blocked']:problem('network requested',data['blocked'][:3])
    if data['sha256']!=hashlib.sha256(target.read_bytes()).hexdigest():problem('bundle changed during verification')
if __name__=='__main__':
    with tempfile.TemporaryDirectory(dir=here) as temp,sync_playwright() as pg:
        ctx=pg.chromium.launch_persistent_context(Path(temp)/'edge',headless=False,channel='msedge',offline=True,accept_downloads=True,downloads_path=Path(temp)/'downloads',service_workers='block',args=['--remote-debugging-port=0','--disable-background-networking','--disable-extensions','--disable-sync','--disable-default-apps','--no-first-run'],viewport=dict(width=1520,height=918))
        def route(r):
            if r.request.url.startswith(('file:','blob:','data:')):r.continue_()
            else:
                data['blocked'].append(r.request.url[:90]);r.abort()
        ctx.route('**/*',route)
        try:run(ctx.pages[0])
        except Exception as error:problem('Exception',str(error)[:600]);traceback.print_exc()
        finally:ctx.close();emit()
    print('done',len(data['issues']),'issues',data['seconds'],'seconds',flush=True)
    sys.exit(int(bool(data['issues'])))
