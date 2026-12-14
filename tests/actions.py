from PIL import Image
import hashlib
def actions(p,here,problem):
    def check(value,message):
        if not value:problem(message)
    # Exercise the real buttons and immutable local downloads on the throwaway profile.
    def click(selector):
        p.locator(selector).first.click()
    def ready(query):
        p.wait_for_function(query,timeout=5000)
    click('[data-tab=styles]')
    if p.locator('#dialog').evaluate('el=>el.open'):click('#dialog [data-do=close]')
    click('[data-preset=saturn]')
    click('.audit-btn')
    rows=p.locator('#dialog .audit-row').all_text_contents()
    check(len(rows)==5 and any('独立影像' in row and '!' in row for row in rows),'expected film warning')
    p.screenshot(path=here/'publish-check.png')
    click('#confirm')
    ready('ui.paste === true')
    check(p.locator('#paper-body').get_by_text('saturn.gif',exact=False).count()>0,'paste preview lacks marker')
    click('[data-do=paste]')
    ready('!ui.paste')
    files={}
    for motion,ext in [('normal','gif'),('off','jpg'),('slow','gif'),('fast','gif')]:
        click(f'button[data-cfg="motion"][data-val="{motion}"]')
        selector='#film-links a[download="saturn.'+ext+'"]'
        with p.expect_download() as download:click(selector)
        f=download.value
        path=here/(motion+'-'+f.suggested_filename)
        f.save_as(path)
        with Image.open(path) as img:
            duration=0
            for i in range(getattr(img,'n_frames',1)):
                img.seek(i);img.load();duration+=img.info.get('duration',0)
            files[motion]=dict(name=f.suggested_filename,format=img.format,size=img.size,frames=getattr(img,'n_frames',1),duration_ms=duration,bytes=path.stat().st_size)
            check(img.size==(720,300) and getattr(img,'n_frames',1)==(48 if ext=='gif' else 1),'invalid file '+motion)
    check(files['slow']['duration_ms']>files['normal']['duration_ms']>files['fast']['duration_ms'],'film speed unchanged')
    click('[data-tab=draft]')
    click('#draft [data-do=new]')
    p.locator('#newProject').fill('纸样校验')
    click('#confirm')
    ready("project==='纸样校验' && source.value===''")
    click('.audit-btn')
    empty=p.locator('#dialog .audit-row').all_text_contents()
    check(bool(empty) and '!' in empty[0],'no missing-title warning')
    click('#dialog [data-do=close]')
    p.locator('#source').fill('# 纸样校验\n\n摘要：将一束光放在纸页之间。\n\n这里是第一段测试文字。\n\n## 一枝画笔\n\n第二段在这里。')
    ready("ARTICLE.title==='纸样校验' && window.getWechatCopyHtml().includes('第二段在这里')")
    click('#btn-copy-all')
    check(p.evaluate("clipPayload.includes('这里是第一段测试文字') && clipPayload.includes('一枝画笔')"),'new article copy')
    # File object URLs expire across sessions. Reopen the saved project with names only.
    film=here.parent/'src'/'动态实景'
    media=[dict(name=f'{role}.{ext}',mimeType=mime,buffer=(film/f'boreal.{ext}').read_bytes())
           for role,ext,mime in [('顶部','gif','image/gif'),('文末','gif','image/gif'),('封面','jpg','image/jpeg')]]
    p.locator('#files').set_input_files(media)
    ready("!!(ARTICLE.topGif && ARTICLE.footGif && ARTICLE.cover)")
    for field in ('topBanner','footBanner'):
        p.locator(f'select[data-select="{field}"]').select_option('gif')
    saved=p.evaluate('JSON.stringify(stored())')
    check('blob:' not in saved,'project saved transient media URLs')
    p.locator('#file').set_input_files(dict(name='sample.json',mimeType='application/json',buffer=saved.encode()))
    ready("ARTICLE.assets.length===3 && ARTICLE.assets.every(a=>!a.src)")
    check(p.evaluate("state.topBanner==='gif' && state.footBanner==='gif' && window.getWechatCopyHtml().includes('顶部.gif') && window.getWechatCopyHtml().includes('文末.gif')"),'lost custom GIF settings')
    p.locator('#files').set_input_files(media)
    ready("ARTICLE.assets.every(a=>a.src) && document.querySelectorAll('#paper-body img[src^=blob]').length===2")
    return dict(files=files,audit=rows,empty=empty,newProject=True,relinked=True)
