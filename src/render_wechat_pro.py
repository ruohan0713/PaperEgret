"""纸鹭 PaperEgret · 公众号排版设计器。文章和单模块库共用同一渲染器。"""

import hashlib
import subprocess
import argparse
import json
import re
import sys
from pathlib import Path

SYS_DIR = Path(__file__).resolve().parent
if str(SYS_DIR) not in sys.path:
    sys.path.insert(0, str(SYS_DIR))

from urllib.parse import quote
from base64 import b64encode

THEMES = {}
for key, name, primary, light, ink in [
    ("porcelain", "天青瓷", "#17676d", "#8dcac1", "#123b41"),
    ("plume", "孔雀蓝", "#105885", "#66bfc9", "#072b46"),
    ("dahlia", "大丽红", "#a2313c", "#fe9883", "#43151d"),
    ("cacao", "可可褐", "#66412d", "#daba8b", "#35281f"),
    ("fog", "雾松", "#446553", "#b3d3ad", "#243d30"),
    ("violetink", "鸢尾墨", "#584684", "#b39fdb", "#292041"),
    ("cobalt", "群青釉", "#244eb5", "#789ff4", "#192b4d"),
    ("ice3d", "冰湖蓝", "#076984", "#7cdadf", "#133040"),
    ("graphite", "灰紫岩", "#5c5364", "#aba2bc", "#24212e"),
    ("teal", "溪石青", "#13645e", "#69c1ae", "#163834"),
    ("indigo", "靛蓝染", "#324279", "#97afd8", "#1b2344"),
    ("nebula", "星云紫", "#6642a9", "#b190f0", "#2e1949"),
    ("lagoon", "冰川碧", "#08736d", "#73ddba", "#123c42"),
    ("umber", "栗木棕", "#754536", "#d09d77", "#36221b"),
    ("matcha", "抹茶绿", "#56692a", "#bbc97f", "#24351d"),
    ("wine", "波尔多", "#832540", "#e3919d", "#3c1b27"),
    ("violet", "暮山紫", "#6452a0", "#a99cc7", "#38254a"),
    ("sun", "橘日", "#ab491c", "#ffac46", "#42221d"),
    ("noir", "墨与纸", "#292d32", "#999eaa", "#161a20"),
    ("pool", "水镜蓝", "#106591", "#5dd5fa", "#0a3153"),
    ("blush", "樱粉", "#a33567", "#ffabc7", "#462233"),
    ("sand", "亚麻金", "#83612a", "#dfc485", "#393023"),
    ("fir", "雨林墨绿", "#145e43", "#6ba27f", "#132d28"),
    ("irisnight", "午夜靛", "#424294", "#898de8", "#16183a"),
    ("rouge", "胭脂红", "#9e363c", "#e8a87e", "#441f28"),
    ("lilac", "紫藤", "#71438f", "#b799db", "#352642"),
    ("peacock", "孔雀青", "#09646c", "#58c3c1", "#10323a"),
    ("berry", "莓果", "#9b3864", "#e99fba", "#47263b"),
    ("slate", "雪松蓝", "#375b79", "#81b5d0", "#14293d"),
    ("amber", "琥珀金", "#975520", "#edaf56", "#352319"),
    ("pine", "松叶绿", "#29634c", "#88b894", "#1c352c"),
    ("iris", "晶体蓝", "#414bc5", "#75caec", "#171e49"),
    ("jade", "青山黛", "#30665f", "#90b5a6", "#203834"),
    ("rust", "陶土橙", "#b43f1f", "#f29f6a", "#392321"),
    ("sky", "晴空蓝", "#2064a5", "#86c4ee", "#142e49"),
    ("press", "朱砂红", "#aa3422", "#de937f", "#24201e"),
]:
    def tint(c,n):
        rgb = [int(c[i:i+2],16) for i in (1,3,5)]
        return "#" + "".join(f"{round(v+(255-v)*n):02x}" for v in rgb)
    THEMES[key] = dict(name=name,tag="专栏",primary=primary,primary_hover=primary,
        primary_2=tint(primary,.19),primary_light=light,primary_soft=tint(primary,.955),
        primary_tint=tint(primary,.91),primary_border=tint(primary,.76),
        primary_edge=tint(primary,.65),primary_line=tint(primary,.49),
        ink=ink,body="#292a2d",muted="#65666a",faint="#747578",rule=tint(primary,.82),
        code_bg=tint(primary,.94),code_color=primary)

PRESETS = ("cinema5","garden","chip","hills","record","orbit","air","keys","optics","press","lotus","iris","ginkgo","plum","wisteria","citrus","prism","capsule","arcade","tourbillon","cassette","robot","beacon","snow","lanterns","rail","jiangnan","dunes","poster","whale","helix","ribbon","gyro","crystal","wave","folds","painter","skater","courier","stargirl","cellist","florist","pilot","detective","fox","redpanda","shiba","kitten","owl","otter","penguin","rabbit","espresso","croissant","teapot","louvre","sailor","zeppelin","bonsai","vinery","boreal","summit","silkway","afterglow","mistwood","bluehour","saturn","nebulae","moonrise","eventide","fossil","butterfly","tulip","shell","peacockbird","jellyfish","bonsaibird","poppy","quartz","globe")
FILMS = ['boreal', 'summit', 'silkway', 'afterglow', 'mistwood', 'bluehour', 'saturn', 'nebulae', 'moonrise', 'eventide']
EXAMPLE = """# 一封来自北方的信

作者：纸鹭编辑部

摘要：把旅途中的一刻，写成一篇有呼吸的图文。

栏目名：FIELD NOTES    /    01
刊头：极光来信
顶部引导：北纬 68° 的冬夜
文末标题：下个冬天见
文末引导：愿你也遇见这片天空

山那边最后一点天光熄灭时，湖面先亮了起来。墨绿的光从雪山背后慢慢升起，风一吹，水里又多了一片星空。

## 在湖边等一场光

我们关掉手电，在结冰的小路上站了一会儿。先是很淡的一笔，接着整片天空都舒展开。**最打动我的，是那几秒钟的安静。**

## 给远方的你

那天带回来的照片里，有一张什么也没拍清。翻到它时，我却总能想起雪被踩实的声音。

> 愿你也有一个夜晚，可以慢下来，抬头看天。"""

def read(name):
    return (SYS_DIR/name).read_text(encoding="utf-8")

def js_json(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',',':')).replace("<",r"\u003c").replace("\u2028",r"\u2028").replace("\u2029",r"\u2029")

def core():
    data = dict(THEMES=THEMES)
    return "const DATA="+js_json(data)+";\n"+"\n".join(read(n+".js") for n in ["parse","art","flora","objects","panoramas","sculpture","characters","storybook","travel","museum","films","folios","editions","prose","ornaments","accents","atelier","detail","publish","article"])

def render_node(info, action):
    # JSON 字符串与程序分离。Node 通过 stdin 读脚本，规避 Windows 命令长度限制。
    payload = js_json(js_json(info))
    program = "'use strict';\nconst INPUT=JSON.parse("+payload+");\n"+core()
    program += "\nprocess.stdout.write(JSON.stringify("+action+"));"
    r = subprocess.run(["node","--input-type=commonjs","-"],input=program,
                       text=True,encoding="utf-8",capture_output=True)
    if r.returncode:
        raise RuntimeError(r.stderr[-2000:])
    return json.loads(r.stdout)

def project_root(md):
    return md.parent.parent if md.parent.name=="04-正文" else md.parent

def sources_for(md):
    root=project_root(md)
    raw=md.read_text(encoding="utf-8-sig")
    requested=set(re.findall(r"^\s*\[(?:图片|视频)[：:]\s*([^|｜\]\r\n]+)",raw,re.M))
    requested={f.strip().replace("\\","/").split("/")[-1] for f in requested}
    sources={}
    for directory in ("01-封面","02-官方图片","03-官方演示视频/公众号上传版","03-官方演示音频/公众号上传版",
                      "03-官方演示视频","03-官方演示音频","02-图片","03-视频","images","videos","media"):
        folder = root/directory
        if not folder.resolve().is_relative_to(root.resolve()):
            continue
        for p in sorted(folder.rglob("*")):
            if p.name in requested and p.is_file() and p.resolve().is_relative_to(root.resolve()) and p.suffix.lower() in {".png",".jpg",".jpeg",".webp",".gif",".mp4",".mov",".webm",".m4v"}:
                sources.setdefault(p.name,directory+"/"+quote(p.relative_to(root/directory).as_posix(),safe="/ -._~()"))
    return sources

def load_markdown(md, sources):
    return md.read_text(encoding="utf-8-sig")

def parse_article_md(md_path):
    return render_node(dict(raw=Path(md_path).read_text(encoding="utf-8-sig")),"ARTICLE")

def resolve_media_paths(article,md_path):
    md=Path(md_path)
    sources=sources_for(md)
    info=dict(raw=load_markdown(md,sources),sources=sources)
    data=render_node(info,"ARTICLE")
    return {**article,**{k:data[k] for k in ("blocks","topGif","footGif","cover","assets")}}

def preferences(theme,heading,top,foot,divider):
    return {k:v for k,v in dict(theme=theme,hstyle=heading,topBanner=top,footBanner=foot,dividerStyle=divider).items() if v}

def workbench(info):
    icon=b64encode((SYS_DIR.parent/"brand/icon.png").read_bytes()).decode()
    view=read("studio.html").replace("{{ICON}}","data:image/png;base64,"+icon).replace("/* STYLE */",read("studio.css")).replace("/* ENGINE */",core()).replace("/* EDITOR */",read("gif.js")+"\n"+read("pack.js")+"\n"+read("studio.js"))
    # 每组媒体独立惰性解码，不将二进制塞进工程数据、命令行或浏览器存档。
    assets = []
    for key in FILMS:
        for ext in ("jpg","gif"):
            raw = (SYS_DIR/"动态实景"/(key+"."+ext)).read_bytes()
            if len(raw)<1024: raise ValueError("动态素材不完整 "+key+"."+ext)
            assets.append(f'<script id="film-{key}-{ext}" type="application/octet-stream">{b64encode(raw).decode()}</script>')
    return view.replace("<!-- FILMS -->","\n".join(assets)).replace("<!-- ARTICLE -->",js_json(info))

def build_workbench_html(article,default_theme=None,default_hstyle=None,default_top=None,default_foot=None,default_divider=None):
    return workbench(dict(article=article,preferences=preferences(default_theme,default_hstyle,default_top,default_foot,default_divider)))

def render_wechat_body_py(article,theme_key=None,heading_style=None,top_scene=None,foot_scene=None,divider_style=None):
    info=dict(article=article,preferences=preferences(theme_key,heading_style,top_scene,foot_scene,divider_style))
    return render_node(info,"buildArticleHtml(true)")

def generic(mode="studio"):
    return workbench(dict(raw=EXAMPLE,project="极光来信",sources={},preset="boreal",mode=mode))

def main():
    parser=argparse.ArgumentParser(description="生成离线 3D 排版设计器与微信正文片段")
    parser.add_argument("markdown",nargs="?")
    parser.add_argument("--preset",choices=["auto",*PRESETS],default="auto")
    parser.add_argument("--theme",choices=THEMES.keys())
    parser.add_argument("--hstyle")
    parser.add_argument("--top")
    parser.add_argument("--foot")
    parser.add_argument("--divider")
    parser.add_argument("--edge",help="边角点缀的键名，off 表示不使用")
    parser.add_argument("--top-layout",help="刊头构图")
    parser.add_argument("--foot-layout",help="落款构图")
    parser.add_argument("--title-type",choices=["auto","song","sans","mono"])
    parser.add_argument("--motion",choices=["off","slow","normal","fast"])
    parser.add_argument("--catalog",action="store_true",help="只打印当前套装与组件目录 JSON，不写入文件")
    parser.add_argument("--style",type=Path,help="设计器导出的样式 JSON")
    parser.add_argument("--avoid",choices=PRESETS,default="",help="自动搭配时避开指定的上一套")
    parser.add_argument("--prefix",default="")
    args=parser.parse_args()
    if args.catalog:
        inventory=render_node({"raw":EXAMPLE},"""({
          presets:Object.fromEntries(editionOrder.map(key=>[key,{name:collections[key].name,category:editionGroups[editionGroup(key)],...bundle(key)}])),
          filmFiles:Object.fromEntries(Object.entries(filmEditions).map(([k,v])=>[k,{top:k+".gif",foot:v.after+".gif"}])),layouts:frameNames,fonts:titleFonts,top:topList,foot:footList,head:heads,
          edge:edges,divider:divs,themes:getTitles(THEMES),colors:THEMES,options:configOptions
        })""")
        print(json.dumps(inventory,ensure_ascii=False,indent=2))
        return
    if not args.markdown:
        for fname,mode in [("PaperEgret.html","studio"),("Gallery.html","gallery")]:
            out=SYS_DIR.parent/"dist"/fname
            out.parent.mkdir(exist_ok=True)
            out.write_text(generic(mode),encoding="utf-8")
            print(out)
        return
    md=Path(args.markdown).resolve()
    root=project_root(md)
    prefix=args.prefix or re.split("公众号|推文正文",md.stem)[0] or md.stem
    if re.search(r'[\\/:*?"<>|]',prefix):parser.error("文件名前缀中不能有路径或特殊字符")
    out=root/f"{prefix}公众号-微信高定动效排版工作台.html"
    body=md.parent/f"{prefix}公众号-微信粘贴片段-body.html"
    style={}
    if args.style:
        data=json.loads(args.style.read_text(encoding='utf-8-sig'))
        if not isinstance(data,dict) or not isinstance(data.get('style',data),dict):
            parser.error("请选择设计器导出的样式 JSON")
        style=data.get('style',data)
        for field,old,new in [('preset','aurora','boreal'),('topBanner','aurora','boreal'),('footBanner','auroraEnd','borealEnd')]:
            if style.get(field)==old:style[field]=new
        style={k:v for k,v in style.items() if k not in ('mast','ending','follow','kicker','endline')}
    style.update(preferences(args.theme,args.hstyle,args.top,args.foot,args.divider))
    style.update({k:v for k,v in dict(topLayout=args.top_layout,footLayout=args.foot_layout,
                                     titleType=args.title_type,edge=args.edge,motion=args.motion).items() if v is not None})
    style_preset=style.pop("preset","auto")
    if style_preset not in (*PRESETS,"auto"):parser.error("无法识别的套装名称")
    preset=args.preset if args.preset!="auto" else style_preset
    sources=sources_for(md)
    info=dict(raw=load_markdown(md,sources),sources=sources,project=prefix,
              preferences=style,preset=preset,lastPreset=args.avoid,mode="article")
    result=render_node(info,"({html:buildArticleHtml(true),preset:state.preset,count:ARTICLE.wordCountWx,unknown:Object.keys(INPUT.preferences).filter(k=>state[k]!==INPUT.preferences[k]),missing:ARTICLE.assets.filter(a=>!a.src).map(a=>a.file)})")
    if result['unknown']:parser.error("不支持的样式选项或本期无对应数据/动图 "+", ".join(result['unknown']))
    info['preset']=result['preset']
    info['revision']=hashlib.sha256(js_json(info).encode('utf-8')).hexdigest()[:16]
    view=workbench(info)
    out.write_text(view,encoding="utf-8")
    body.write_text(result['html'],encoding="utf-8")
    print(f"工作台  {out}\n粘贴片段  {body}\n套装  {result['preset']}   正文 {result['count']} 字")
    if result['missing']:print("缺少本地预览素材  "+" / ".join(result["missing"]))

if __name__=="__main__":
    main()
