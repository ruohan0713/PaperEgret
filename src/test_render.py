"""离线回归测试。运行 python -X utf8 test_render.py，不操作浏览器或剪贴板。"""
from pathlib import Path
import json
import re
import tempfile
import unittest
import render_wechat_pro as pro

TEXT="""# 测试文章
作者：作者
摘要：一句简短的摘要
刊头：今日手记
顶部引导：欢迎关注
文末标题：下次见
文末引导：读完欢迎来信
第一段文字。
[图片：01.png｜说明]
## 第一节
第二段。
[视频：02.mp4｜演示]
项目与官方资料：
示例：https://example.org
素材说明：测试数据。
"""

def render(raw=TEXT,**kwargs):
    return pro.render_node(dict(raw=raw,**kwargs),
        "({body:buildArticleHtml(true),a:ARTICLE,style:state})")

class RenderTest(unittest.TestCase):
    def test_presets(self):
        outputs=pro.render_node(dict(raw=TEXT),
            "Object.keys(collections).map(k=>{state={...state,...bundle(k)};return [k,buildArticleHtml(true)]})")
        self.assertEqual(set(k for k,_ in outputs),set(pro.PRESETS))
        for name,html in outputs:
            with self.subTest(preset=name):
                self.assertFalse(re.search(r'<(?:script|style|img|video)\b|contenteditable=|file:|blob:',html))
                self.assertNotIn('data-wx="metrics"',html)
                self.assertNotIn('data-wx="lead"',html)
                self.assertEqual(html.count('data-wx="slot"'),2)
                self.assertIn("今日手记",html)
                self.assertIn("下次见",html)
                self.assertLess(html.index("第一段文字"),html.index("01.png"))
                self.assertLess(html.index("01.png"),html.index("第一节"))
                self.assertNotRegex(html,r'(?i)<(?:defs|clipPath|linearGradient|radialGradient)\b|\s(?:id|clip-path|href)=|url\(\s*#')
    def test_publish_components(self):
        rows=pro.render_node(dict(raw=TEXT,preset='garden'),r"""(()=>{
          const list=[];
          for(const [group,all] of Object.entries({top:topList,foot:footList,head:heads,edge:edges,divider:divs})){
            for(const key of Object.keys(all).filter(k=>!['gif','off'].includes(k))){
              const h=animated(modulePiece({group,key,text:'测试'},THEMES[state.theme],true));
              list.push([group,key,!!h,/url\(\s*#|\s(?:id|href|clip-path)=|<(?:defs|clipPath|linearGradient|radialGradient)\b/i.test(h),
                wechatMarkup(h)===h,!/<animate/i.test(animated(h,'off'))]);
            }
          }
          return list;
        })()""")
        self.assertGreaterEqual(len(rows),289)
        for group,key,*checks in rows:
            with self.subTest(group=group,key=key):
                self.assertEqual(checks,[True,False,True,True])
    def test_preserve_paint_without_animation(self):
        a=render(preset='garden')['body']
        b=render(preset='garden',preferences={'motion':'off'})['body']
        self.assertIn('<animateTransform',a)
        self.assertNotIn('<animate',b)
        for color in ('#286354','#fffef2','#f9a296'):
            self.assertIn(color,a)
            self.assertEqual(a.count(color),b.count(color))
        self.assertEqual(re.sub(r'<animate(?:Transform)?\b[^>]*/>','',a),b)
    def test_publish_guard(self):
        self.assertIn('url(#sample)',render('正文代码示例 url(#sample)')['body'])
        rejected=pro.render_node(dict(raw=TEXT),"""(()=>{
          try{wechatMarkup('<svg><path fill="url(#missing)"/></svg>')}catch(e){return true}
          return false;
        })()""")
        self.assertTrue(rejected)
    def test_text_and_cards(self):
        self.assertEqual(render()['a']['wordCountWx'],len('第一段文字。第一节第二段。'))
        self.assertNotIn('data-wx="metrics"',render(preferences={'metricStrip':'on'})['body'])
        r=render('数据卡：1｜样本\n'+TEXT,preferences={'metricStrip':'on','slots':'omit','motion':'off'})
        self.assertIn('data-wx="metrics"',r['body'])
        self.assertNotIn('一手实测',r['body'])
        self.assertNotIn('<animate',r['body'])
        self.assertNotIn('data-wx="slot"',r['body'])
    def test_embedded_film_protocol(self):
        for speed,suffix in [('normal','gif'), ('off','jpg')]:
            result=render(preset='boreal',preferences={'motion':speed,'slots':'omit'})
            h=result['body']
            self.assertEqual(h.count('data-wx="film-slot"'),2)
            self.assertIn("boreal."+suffix,h)
            self.assertIn("summit."+suffix,h)
            self.assertNotIn('blob:',h)
            self.assertNotIn('<img',h)
            self.assertNotIn("01.png",h)
        b=render(TEXT.replace('## 第一节','[组件：foot｜eventideEnd]\n[组件：head｜cube3d｜第一节]'),preset='painter')['body']
        self.assertIn('nebulae.gif',b)
        self.assertIn('第一节',b)

    def test_old_decorations_retired(self):
        keys=pro.render_node(dict(raw=TEXT),'({top:topList,foot:footList,head:heads,divider:divs})')
        for k in ("cinema","phone_follow","workstation","ai_chip"): self.assertNotIn(k,keys['top'])
        for k in ("mech_keys","clap_wrap","star_phone","paper_plane"): self.assertNotIn(k,keys['foot'])
        for k in ("ribbon3d","cube3d","filmstrip","capsule3d","center"): self.assertNotIn(k,keys['head'])
        for k in ("wave","timeline","film"): self.assertNotIn(k,keys['divider'])
        for layout in ("letter","magazine"):
            h=render(preset="lotus",preferences={"topLayout":layout})['body']
            self.assertNotIn('cx="528" cy="132"',h)
            self.assertNotIn('border-top:2px',h)
        self.assertEqual(render(preset="aurora")['style']['topBanner'],'boreal')

    def test_escape(self):
        raw=TEXT+'\n</script><img src="x" onerror="alert(1)">'
        self.assertNotIn('<img',render(raw)['body'])
        html=pro.workbench(dict(raw=raw))
        data=json.loads(re.search(r'<script id="article-data"[^>]*>(.*?)</script>',html,re.S)[1])
        self.assertEqual(raw,data['raw'])
    def test_media(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)/"项目推文素材"
            for p in (root/'04-正文',root/'02-官方图片',root/'03-官方演示视频/公众号上传版'):
                p.mkdir(parents=True)
            md=root/'04-正文/测试.md'
            md.write_text(TEXT,encoding="utf-8")
            (root/'02-官方图片/01.png').write_bytes(b"image")
            (root/'03-官方演示视频/公众号上传版/02.mp4').write_bytes(b"video")
            (root/'02-官方图片/private.png').write_bytes(b"unrelated")
            self.assertNotIn('private.png',pro.sources_for(md))
            self.assertTrue(all(a["src"] for a in render(sources=pro.sources_for(md))["a"]["assets"]))
    def test_change_topic(self):
        first=render(project='电影剪辑')
        second=render(project='剪辑',lastPreset=first['style']['preset'])
        self.assertNotEqual(first['style']['preset'],second['style']['preset'])
    def test_catalog_and_layouts(self):
        rows=pro.render_node(dict(raw=TEXT),"""editionOrder.map(k=>{
          const combo=bundle(k);
          state={...state,...combo,...closing(k)};
          const fits=Object.keys(frameNames).every(frame=>{
            state.topLayout=state.footLayout=frame;
            return ['top','foot'].every(kind=>{
              const h=animated(masthead(k,kind));
              return (collections[k].film?h.includes('data-film='):h.includes('<animate'))&&!h.includes('url(#')&&!h.includes('undefined')&&
                    !h.includes('NaN')&&!animated(h,'off').includes('<animate');
            })
          });
          return [k,fits,Object.keys(combo).every(key=>cleanConfig(combo)[key]===combo[key])];
        })""")
        self.assertEqual(len(rows),len(pro.PRESETS))
        self.assertEqual(set(name for name,*_ in rows),set(pro.PRESETS))
        self.assertGreaterEqual(len(rows),80)
        for name,animation,config in rows:
            with self.subTest(name=name):
                self.assertTrue(animation)
                self.assertTrue(config)

if __name__=="__main__":
    unittest.main()
