"""Build docs/CATALOG.md from the same component registry used by the editor."""

import argparse
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
OUTPUT = ROOT / "docs" / "CATALOG.md"


def inventory():
    """Use an empty manuscript and inspect only the built-in artwork."""
    query = r"""(() => {
      state = {...initial(), motion:'normal', edge:'off', location:'chapters'};
      const t = THEMES[state.theme];
      const components = (names, draw) => Object.entries(names).map(([key,name]) => {
        const html = draw(key);
        const attrs = [...html.matchAll(/<animate(?:Transform|Motion)?\b[^>]*>/g)].map(
          ([tag]) => (tag.match(/\btype="([^"]+)"/) || tag.match(/\battributeName="([^"]+)"/) || [])[1]
        );
        return {key,name,actions:[...new Set(attrs)]};
      });
      const sets = editionOrder.map(key => {
        const s = collections[key], cfg = bundle(key);
        return {key, name:s.name, group:editionGroup(key), cfg,
          front:topList[cfg.topBanner], back:footList[cfg.footBanner],
          film:s.film? [key, s.after] : null};
      });
      return {sets, keys:Object.keys(collections), groups:editionGroups, themes:THEMES,
        tops:topList, feet:footList, frames:frameNames,
        head:components(heads,k=>heading('01','章节',t,k)),
        edge:components(edges,k=>flourish(k,t)),
        divider:components(divs,k=>divider(k,t))};
    })()"""
    previous, previous_bytecode = Path.cwd(), sys.dont_write_bytecode
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(SRC))
    try:
        from render_wechat_pro import render_node

        os.chdir(SRC)
        return render_node({"raw": "# 组件目录", "project": "PaperEgret", "preset": "garden"}, query)
    finally:
        os.chdir(previous)
        sys.path.pop(0)
        sys.dont_write_bytecode = previous_bytecode


def notes(text):
    """Each row is an internal key, an illustration detail, and an editorial suggestion."""
    items = {}
    for row in text.strip().splitlines():
        key, detail, example = row.split("|")
        if key in items or not all((key, detail, example)):
            raise ValueError(f"目录条目重复或不完整 {key!r}")
        items[key] = (detail, example)
    return items


# Only editorial descriptions live here. Display names and all combinations come from JS.
SETS = notes("""
cinema5|放映机双盘转动，结尾场记板抬起再合上|剪辑教程、影评
garden|山茶枝轻摇，叶片下落，花丛里有细碎的亮光|生活随笔、人物访谈
chip|晶芯与底座拉开距离，微光沿竖向移动|处理器、推理部署
hills|日轮和远山缓移，一行飞鸟掠过山谷|地域故事、山川游记
record|唱片标签随盘旋转，唱臂小幅摆动，落款翻到 B 面|音乐推荐、播客
orbit|小光点沿星环绕行，远处的星球上下浮动|航天、科幻读物
air|纸飞机在云间滑行，结尾信纸从封套中探出|读者来信、旅行日记
keys|立体键帽错开按下，落款换成收稿按键|写作工具、编程
optics|光圈叶片绕轴收放，镜头刻度环随之转动|摄影技巧、相机评测
press|大号衬线字旁的圆点上下跳动，落款换成 Fin|书评、出版札记
lotus|荷花与花苞轻摇，结尾改为两尾锦鲤摆鳍游动|水生花卉、夏日散文
iris|金蝶扇翅飞过蓝紫花丛，落款把鸢尾插进瓷瓶|园艺、器物鉴赏
ginkgo|扇形叶片随枝摇摆，结尾双鹤振翅掠过秋阳|季节观察、秋游
plum|梅枝随风轻偏，几瓣花飘落，枝上小鸟微动|岁末寄语、诗词
wisteria|长短花穗各自摆动，落款露出月下石桥|庭园漫步、古镇游
citrus|橘子与绿叶随枝摆动，结尾露出旋转的橙子切面|果园、饮食笔记
prism|晶块与碎片分层悬浮，结尾拼成完整晶格|拼装教程、模块设计
capsule|星舱倾斜升起，喷焰伸缩，结尾停在月面|太空科普、任务回顾
arcade|摇杆来回摆，彩色按钮按下，竞速画面换成奖杯|游戏评测、赛事
tourbillon|多枚齿轮错向转动，结尾拆开表盘展示摆轮|钟表、机械原理
cassette|磁带卷盘转动，随身听按键起落，结尾展示另一面|怀旧音乐、音频设备
robot|机器人眨眼挥手，落款站上亮起的充电座|智能硬件、入门教程
beacon|海面帆船轻晃，白塔的灯光在暮色中明灭|海岸路线、航行
snow|山脊上云雾横移，雪夜木屋的窗灯忽明忽暗|冬日旅行、山居
lanterns|纸灯高低错落地上浮，灯芯亮度在变化|元宵活动、民俗
rail|电车沿高架桥往返，窗外从黄昏转入夜色|通勤故事、城市观察
jiangnan|垂柳轻拂，撑船人随小舟从石桥旁漂过|江南风物、慢旅行
dunes|沙丘上日轮微移，驼队在星夜里小步前行|地理、丝路纪行
poster|几何扇片与光圈反向旋转，播放三角换成停机方块|设计史、视频栏目
whale|鲸鱼改变朝向，气泡往上浮，鱼群从下方游过|海洋生态、潜水
helix|两色链条交错，周围小球浮动，亮点明灭|生命科学、分子结构
ribbon|缎带扭转成环，表面色块逐段变色|色彩研究、生成艺术
gyro|金属环在球体前后交错摆动，环旁的光点闪烁|空间几何、运动控制
crystal|晶面高光闪烁，落款改为倒悬的晶帘|材料、矿物观察
wave|彩色声柱错时伸缩，落款围成一圈频谱|音频工具、声音设计
folds|纸鹤上下振翅，收翼后水面泛起涟漪|手工、纸艺
painter|举笔的手腕轻转，收尾时画家捧起画纸|绘画教程、创作过程
skater|马尾随身形摆动，少女挥手再抱住滑板|街头运动、校园
courier|围巾飘起，信件在车把旁轻摆，结尾递出包裹|城市配送、读者来信
stargirl|星星悬在手掌上方，落款换成怀中的小月亮|睡前读物、星空想象
cellist|演奏者拉动琴弓，音符上浮，收尾时停弓致意|音乐会、练习笔记
florist|花束随手臂轻摆，落款低头闻一枝花|花艺、节日礼物
pilot|飞行员挥臂致意，红围巾飘动，纸飞机飞离手掌|航空、出发寄语
detective|放大镜绕手腕轻转，结尾低头查看笔记|推理、调查手记
fox|邮差摇着狐尾挥爪，拆信时身边飘起爱心|书信栏目、问答
redpanda|小熊猫提壶倒茶，捧起热茶，杯口冒出蒸汽|茶饮、午后阅读
shiba|柴犬举起相机，结尾拿着风景照挥爪|旅行摄影、相册
kitten|小猫挥动画笔，落款展示一幅猫咪自画像|儿童美术、作品集
owl|猫头鹰戴圆眼镜读书，戴上学位帽后展开双翼|读书分享、毕业纪念
otter|水獭拨动琴弦，结尾换礼帽，挥起指挥棒|乐器、合奏故事
penguin|企鹅拿着纸飞机挥翅，结尾坐进上下起伏的小飞机|亲子科学、飞行
rabbit|兔子搅拌奶油，结尾端出带草莓的蛋糕|甜点制作、生日
espresso|热气从拉花咖啡升起，结尾换成摩卡壶|咖啡店、晨间阅读
croissant|酥皮碎屑从羊角包上方飘下，落款配一罐果酱|面包、早午餐
teapot|青瓷壶与茶杯摆上木托，结尾茶汤从壶口流入杯里|茶席、待客
louvre|玻璃金字塔前掠过飞鸟，夜景的窗灯与水光闪动|观展手记、建筑
sailor|船身随浪摇晃，桅杆小旗摆动，灯塔亮起|帆船、海上旅行
zeppelin|螺旋桨转动，飞艇穿过缓移的云层，落款归港|交通史、复古设计
bonsai|盆景枝叶轻摇，飘落的叶片换上秋色|盆栽、四季养护
vinery|葡萄串和藤叶轻摆，落款换成橡木桶与果实|农庄、收获季
boreal|极光在雪岭上空流动，湖面映出摇曳的光带|极地旅行、自然摄影
summit|暖光贴着山脊，薄云漂移，水中倒影随波起伏|登山、日出摄影
silkway|流星斜掠星空，远山和星光倒映在水面|夜观星空、露营
afterglow|落日余晖穿过薄雾，橙色反光随潮水破碎|海滨、黄昏随笔
mistwood|薄雾分层穿过松林，水面倒影轻晃|森林徒步、静心阅读
bluehour|初月照着远山，星点闪烁，湖面泛起微波|夜间摄影、晚间专栏
saturn|明暗相间的行星环绕过球面，卫星在星空中移动|行星、观测指南
nebulae|星系的两条旋臂以不同速度转动，明暗星团交错|宇宙尺度、天文摄影
moonrise|地平线上亮起日光，远处星球表面缓慢转动|月球探索、深空任务
eventide|吸积盘的亮流绕过黑色中心，在上下两侧形成弧光|黑洞、引力科普
""")
SETS.update(notes("""
fossil|小刷子在岩面来回摆动，落款里菊石旁出现蕨叶|化石研究、考古笔记
butterfly|左右翅膀收拢再展开，结尾蝴蝶斜停在枝头|昆虫观察、生态摄影
tulip|郁金香绕茎脚轻摇，落款把花束收进蓝色花瓶|花期指南、插花
shell|海螺旁浮起水泡，结尾扇贝轻摆，珍珠闪光|海岸拾遗、贝类
peacockbird|孔雀开屏，尾羽分别轻摆，落款栖在枝上垂下长羽|鸟类观察、纹样设计
jellyfish|伞体收缩，触须错开摇曳，结尾两只水母相伴|海洋馆、深海生物
bonsaibird|翠鸟停枝转头，结尾振翅俯冲，水花飞起|观鸟、湿地生态
poppy|薄瓣随风转动，含苞的花枝换成果荚|植物生长、花田
quartz|紫晶切面间闪过亮光，落款展示底座上的晶柱|地质、矿石收藏
globe|陆地与经线一起小幅转动，结尾旧地图上的罗盘针偏转|航海史、地图
"""))

HEAD = notes("""
manga|双格分镜里的云横移，斜切处留白|漫画、人物对白
pixie|像素角色跳起，心形状态图标闪动|游戏、闯关教程
speed|斜向速度线在序号旁短距离移动|运动、速读
rocket|小火箭斜升，尾焰亮暗交替|航天、项目启动
spectra|一片色票从并排的色条中升起|配色、设计工具
ridge|群山上方的飞鸟掠过卷号|山行、地方志
tealeaf|嫩叶在「第几则」旁轻摇|茶事、短札
washi|斜贴格纹胶带，边缘星点闪烁|手账、出行清单
porcelain|蓝花左右对称，金黄花心发亮|瓷器、传统工艺
brook|三枚溪石叠放，顶石轻浮|随笔、感悟
moka|编号旁咖啡冒热气，标题靠右|晨间栏目、咖啡
coda|红帷幕左右展开，章号旁闪出金星|戏剧、演出
folio|大页码配斜杠和移动的小圆点|长篇连载
lantern|编号写进垂穗宫灯，灯身摇晃|年节、民俗
coast|章号旁小浪花微动，波纹从题下划过|海滨、户外
ledger|FILE 标签下排刻度，角上的小灯闪动|档案、调查
botanical|花枝轻摇，花心透出小亮点|自然、生活
dial|表盘上的指针左右摆动|性能测试、仪器
torn|便笺折角上闪过亮边|备忘、实用技巧
terminal|行首提示符旁的光标闪烁|开发日志、命令行
eclipse|月影旁两颗星明灭交替|夜读、天文
sonata|音符在谱线上移动，题目靠右|古典音乐、乐评
duotone|深色号牌配白字，底部色条滑动|平面设计、摄影
north|红蓝双色指针在罗盘里偏转|旅行、导航
montage|场记板上沿绕铰点开合|拍摄、分镜
typecase|红色印块配小方印，方印由浅入深|印刷、书评
take|胶片数字旁标出 SCENE，亮线横扫|电影分析、剪辑
bloom|叶片和花朵配居中的章节名|花艺、散文
facet|序号落在上下浮动的切面上|三维、材料
seal|略微倾斜的朱印中刻着白色章号|书画、诗词
track|唱片标签上的光点旋转，旁列 TRACK|歌单、播客
moon|章号写在行星上，星环旁亮点闪烁|宇宙、科幻
fold|折角与燕尾组成书签，序号印在其中|阅读清单
index|大衬线数字加一点主色|杂志、专题报道
keycap|印有章号的键帽按下再回弹|操作教程
shutter|四角取景框在序号旁渐亮渐暗|相机、影像
plain|只保留文字，另选边角仍可加装饰|长标题、政策解读
proof|红铅笔在校对符号旁轻摆|改稿、编辑手记
imprint|立体字模带着章号向下压印|字体、排印
swatchbook|多张纸样绕铆钉扇形摆开|材质对比
letterpress|左右卷草围着序号，金色叶片轻转|古籍、版画
palette|编号叠在笔触上，画笔沿色迹移动|绘画步骤
binding|题旁竖排线孔，收尾的金线轻摆|装订、手作
marbling|浮墨纹的金色夹层起伏，标题靠右|纸艺、染色
exhibit|展签画里的红日移动，配 Fig. 编号|展览、图版索引
""")

EDGE = notes("""
crane|丹顶鹤轻抬翅膀，羽边有微光|湿地、吉庆
corgi|耳尖摆动，舌尖与小爱心轻跳|宠物、问候
sleepy|蜷卧小猫轻轻起伏，睡意符号上浮|晚安、休息
comet|带尾迹的星体斜移，星屑闪动|星空、许愿
aero|双翼机微微爬升，螺旋桨闪动|航空、模型
freesia|花枝绕枝脚轻摇，花旁亮点明灭|花店、节气
pinecone|松果从针叶下垂落，轻轻摇晃|森林、冬季
humming|蜂鸟在花前悬停，双翼交替拍动|鸟类、生态
umbrella|斜撑纸伞，旁边花瓣下落|雨季、江南
sundae|威化旁的樱桃来回轻移|甜点、夏日
kite|风筝绕系线点摆动|春游、童年
cottage|小屋窗户亮起，炊烟飘动|山居、归家
quill|羽毛笔绕笔尖转动，纸面有墨点|书信、随笔
jelly|触手前后错开摆动，水泡闪光|水族馆、科普
morpho|蓝蝶扇翅，身体微微浮动|花园、昆虫
ivy|藤梢两片绿叶随风轻摆|室内绿植
breaker|浪头起伏，飞沫闪动|冲浪、海岛
koi|红白小鱼在气泡旁斜游|池塘、祝福
ginkgo|扇叶轻晃，叶脉旁闪出金光|秋天、校园
prism|切面宝石上下浮动，棱角一闪|珠宝、矿物
bokeh|大小光斑漂移，亮点闪动|镜头、夜景
orchid|紫色大花在小花旁轻移|花卉、礼仪
swallow|两只燕子错开掠过暖日|春天、乡居
planetary|星环旁的小天体上下移动|天文、探索
cranberry|红果簇小幅摆动，枝下亮点闪烁|冬日、节庆
clover|大叶片在小叶片旁轻移|祈愿、鼓励
paperboat|纸船随水纹轻浮|童年、远行
lotus|粉色花瓣随整朵睡莲微动|荷塘、夏日
camellia|一大一小两朵白山茶随枝起伏|散文、花事
floret|粉色双花沿枝小幅移动|春游、花期
sprig|深浅绿叶沿细枝舒展，整枝轻浮|简约日记
bamboo|细长竹叶随弯枝轻移|国风、诗词
golden|金叶旁三点亮光交错闪动|中秋、秋收
stars|大小星芒呼吸般明灭|夜空、灵感
facet|三块小晶体按不同节拍起伏|三维、计算
note|高低不同的音量柱整体轻移|声音、播客
wind|一大一小两只剪影鸟轻浮|旅行、山野
brushes|彩色画笔沿纸面挪动，笔杆微转|速写、涂鸦
nib|蘸水笔旁一滴墨水落下|书写、练字
books|一摞精装书上的单页轻翻|书单、阅读
threadspool|红线从木轴绕出，针尖轻摆|刺绣、缝纫
dryflower|三朵压花用纸条贴住，花枝微动|植物手账
easel|木架小画里的云横移|写生、画展
oribird|纸鹭在影子上方轻浮|折纸、来信
lamp|阅读灯灯头转动，灯光明暗变化|夜读、自习
off|不显示边角装饰|密集正文
""")

DIVIDER = notes("""
confetti|碎彩纸分散着轻飘|庆祝、周年
ripstop|重复格纹里，中央一枚忽明忽暗|服饰、织物
seed|成排蒲公英种子上下错动|发芽、成长
fir|林梢上一只飞鸟轻移|林间游记
gemdust|棱形碎晶上浮，两旁星光闪烁|珠宝、星空
pageflip|书脊两侧展开，单页轻翻|章节过渡
steam|咖啡豆分列两边，杯口热气上浮|休息、小结
seashell|扇形贝壳两侧星点明灭|海滨拾遗
wheat|成对麦穗在中央相向轻摆|丰收、面包
pixelrun|像素小人跳过跑道，方块闪亮|闯关、游戏
silk|丝带两端垂下，结心闪光|赠礼、纪念
train|三节车厢随车头横移|铁路、行程
meander|回纹在中央收成发亮的菱形|传统纹样
thread|细线在中央交汇，星光闪动|首饰、手工
tide|波纹错位起伏，暖色圆点明灭|水景、海岸
equinox|相位图形围着中央日轮，外缘发亮|时令、日月
crown|月桂枝夹着一颗闪星|获奖、致谢
scroll|卷云状纹样轻移|神话、节气
binary|圆点沿走线移动，芯片中心闪光|电子、代码
crescendo|长短音柱间隔亮起|音响、乐理
waypoint|小箭头沿航路前移|地图、攻略
glacier|群峰后方的暖色日轮微升|雪山、探险
bloomline|花瓣向两侧散开，花心闪光|花园、春日
morse|点和划相间，中央长划闪动|通信、解谜
splice|两侧细线之间排列七个胶片齿孔|电影、剪辑
twig|五片叶交错排列在细线之间|园艺、自然
beam|三枚星光同时明灭|宇宙、夜读
mist|深浅两重山形相叠|山水、地方志
beats|高低不齐的圆角音柱排列成波形|播客、唱片
dash|虚线路径旁纸飞机来回滑动|航行、书信
rule|一根浅色细线贯穿版心|附录、参考资料
typeset|一行活字中间有字块上浮|编辑、字体
sewn|穿过线孔的缝线旁，金针转动|装帧、针线
flourishink|双色菱形两旁对称的墨叶轻摆|古典、手稿
pigments|六枚颜料点交替升降|调色、绘画
ruffle|折纸从中心横向收拢再展开|手工、折页
bookmark|双色丝带从中间垂下轻摆|阅读、摘录
tilework|拼花中间的一朵缓缓旋转|建筑、装饰
petites|三本小书各以不同节奏翻页|书单、连载
off|省略分隔图案|连续叙事
""")


COMPONENTS = [
    ("head", "章节标题", HEAD, "--hstyle", "hstyle"),
    ("edge", "边角点缀", EDGE, "--edge", "edge"),
    ("divider", "分隔图案", DIVIDER, "--divider", "dividerStyle"),
]
MOTION = {"opacity": "明暗", "rotate": "转动", "translate": "移动", "scale": "缩放"}


def verify(data):
    """Fail loudly if a new key is missing copy or a preset points at a stale key."""
    def same_keys(label, actual, expected):
        if len(actual) != len(set(actual)):
            raise ValueError(f"{label} 存在重复键名")
        mismatch = set(actual) ^ set(expected)
        if mismatch:
            raise ValueError(f"{label} 键名不一致 {sorted(mismatch)}")

    same_keys("套装说明", data["keys"], SETS)
    same_keys("套装排序", [s["key"] for s in data["sets"]], SETS)
    for role, title, mapping, _, _ in COMPONENTS:
        same_keys(title, [r["key"] for r in data[role]], mapping)
    for field, source in [("topBanner", "tops"), ("footBanner", "feet")]:
        names = [s["cfg"][field] for s in data["sets"]]
        same_keys(field, names + ["off", "gif"], data[source])
    for s in data["sets"]:
        cfg = s["cfg"]
        for field, source in [("theme", "themes"), ("topLayout", "frames"), ("footLayout", "frames")]:
            if cfg[field] not in data[source]:
                raise ValueError(f"{s['key']} 对应的 {field} 不在目录中")
        if cfg["preset"] != s["key"] or s["group"] not in data["groups"] or s["group"] == "all":
            raise ValueError(f"套装分类或键名无效 {s['key']}")
        for _, _, mapping, _, field in COMPONENTS:
            if cfg[field] not in mapping:
                raise ValueError(f"{s['key']} 对应的 {field} 需要更新")
    for theme in data["themes"].values():
        for channel in ["primary", "primary_light", "ink", "primary_soft"]:
            if not re.fullmatch(r"#[\da-fA-F]{6}", theme[channel]):
                raise ValueError(f"色值格式有误 {theme['name']} {channel}")


def code(s):
    return f"`{s}`"


def row(*cells):
    return "| " + " | ".join(str(cell).replace("|", "&#124;") for cell in cells) + " |"


def table(*columns):
    return [row(*columns), row(*(["---"] * len(columns)))]


def toc(headers):
    return " · ".join(f"[{name}](#{name})" for name in headers)


def generate(data):
    verify(data)
    sets, themes, frames = data["sets"], data["themes"], data["frames"]
    groups = [(name, [s for s in sets if s["group"] == key])
              for key, name in data["groups"].items() if key != "all"]
    groups = [(name, members) for name, members in groups if members]
    count = " · ".join(
        f"{sum(item['key'] != 'off' for item in data[key])} 种{label}"
        for key, label, *_ in COMPONENTS
    )
    title = [label for _, label, *_ in COMPONENTS]
    lines = [
        "<!-- 由 tools/catalog.py 生成。请在生成器中编辑画面说明。 -->",
        "# 纸鹭 PaperEgret 组件目录", "",
        "[首页](../README.md) · [操作指南](GUIDE.md) · [看图选款](GALLERY.md) · [机器可读目录](catalog.json)", "",
        f"**{len(sets)} 套设计 · {len(frames)} 种构图 · {count} · {len(themes)} 套色板**", "",
        "先选一套，再单独更换刊头、落款或章节。适用题材是选用建议，图案与文字可以自由搭配。"
        "上面的数量不含边角和分隔的关闭选项。", "",
        toc(["快速取用", "套装", *title, "色板", "构图", "影像文件"]), "",
        "## 快速取用", "",
        "在仓库根目录运行下面的命令。第一条套用整套设计，第二条保留同一套刊头与落款，改用展签章节，关闭边角，再换上翻书分隔。", "",
        "```sh",
        "python src/render_wechat_pro.py article.md --preset butterfly",
        "python src/render_wechat_pro.py article.md --preset butterfly --hstyle exhibit --edge off --divider pageflip --prefix sample",
        "```", "",
        "将 " + code("article.md") + " 换成你的稿件路径。只想在某处插入一个组件时，在 Markdown 中让标记独占一行。", "",
        "```text",
        "[组件：head｜exhibit｜蝴蝶如何辨认颜色]",
        "[组件：edge｜dryflower]",
        "[组件：divider｜pageflip]",
        "```", "",
        *table("要更换的内容", "命令行参数", "工程样式字段", "示例值"),
        *(row(name, code(flag), code(field), code(ex)) for name, flag, field, ex in [
            ("套装", "--preset", "preset", "butterfly"),
            ("刊头 top", "--top", "topBanner", "butterfly"),
            ("落款 foot", "--foot", "footBanner", "butterflyEnd"),
            ("章节 head", "--hstyle", "hstyle", "exhibit"),
            ("边角 edge", "--edge", "edge", "dryflower"),
            ("分隔 divider", "--divider", "dividerStyle", "pageflip"),
            ("色板", "--theme", "theme", "violetink"),
        ]), "",
        "键名区分大小写。刊头和落款均可设 " + code("off") + " 隐藏，或用 " + code("gif") +
        " 选择本期已关联的对应动图。只保留章节文字时，搭配 " + code("--hstyle plain --edge off") + "。", "",
        "## 套装", "",
        toc([name for name, _ in groups]), "",
        "每行按顺序列出套装键、刊头键、落款键。末列依次是默认的章节、边角、分隔和色板键。"
        "请选择表里的落款键，部分套装的落款有独立命名。", "",
    ]
    for name, members in groups:
        lines.extend([f"### {name}", ""])
        if members[0]["film"]:
            lines.extend(["这组使用内置循环影像。复制后按标记插入原图，详见[影像文件](#影像文件)。", ""])
        lines.extend(table("套装", "刊头 top", "落款 foot", "画面与动作", "适合", "章节 / 边角 / 分隔 / 色板"))
        for s in members:
            k, cfg = s["key"], s["cfg"]
            detail, example = SETS[k]
            keys = " · ".join(code(cfg[f]) for f in ("hstyle", "edge", "dividerStyle", "theme"))
            lines.append(row(s["name"] + "<br>" + code(k),
                             s["front"] + "<br>" + code(cfg["topBanner"]),
                             s["back"] + "<br>" + code(cfg["footBanner"]), detail, example, keys))
        lines.extend(["", "[返回套装分类](#套装)", ""])
    for role, name, mapping, flag, field in COMPONENTS:
        lines.extend([f"## {name}", "",
                      f"命令行用 {code(flag)}，工程样式字段为 {code(field)}。", ""])
        if role == "head":
            lines.extend(["表中的动作来自组件自身，不计另配的边角。关闭动画后仍可使用静态图形。", ""])
        if role == "edge":
            lines.extend(["可放在章节旁或文章首尾。小图会按使用位置调整大小和方向。", ""])
        if role == "divider":
            lines.extend(["分隔可放在参考资料之前，也可以用组件标记插在两段之间。", ""])
        lines.extend(table("样式", role, "画面", "动作", "适合"))
        for item in data[role]:
            k = item["key"]
            detail, example = mapping[k]
            motion = "、".join(MOTION[v] for v in item["actions"]) or ("关闭" if k == "off" else "静态")
            lines.append(row(item["name"], code(k), detail, motion, example))
        lines.extend(["", "[返回目录](#快速取用)", ""])
    lines.extend(["## 色板", "",
                  "用 " + code("--theme") + " 更换正文、章节及装饰采用的主题色。插画中独立绘制的物体会保留原有配色。"
                  " 下表依次取 " + "、".join(map(code, ("primary", "primary_light", "ink", "primary_soft"))) + " 的 HEX 值。", "",
                  *table("名称", "theme", "主色", "浅主色", "标题墨色", "淡底")])
    for k, theme in themes.items():
        lines.append(row(theme["name"], code(k), *(code(theme[col].upper()) for col in
                                                ("primary", "primary_light", "ink", "primary_soft"))))
    lines.extend(["", "## 构图", "",
                  "刊头和落款分别用 " + code("--top-layout") + " 与 " + code("--foot-layout") +
                  "，具体构图见[操作指南](GUIDE.md)。", "",
                  *table("构图", "键名", "构图", "键名")])
    pairs = list(frames.items())
    for i in range(0, len(pairs), 2):
        cells = [v for key, name in pairs[i:i+2] for v in (name, code(key))]
        lines.append(row(*(cells + [""] * (4 - len(cells)))))
    lines.extend(["", "## 影像文件", "",
                  "下表列出内置影像套装的默认文件。落款会换一幅影像。"
                  "在工作台中另存对应原图，粘贴后按文件名插入并移除标记。"
                  "停播模式使用同名 JPG。微信端的颜色和播放效果请在保存草稿后用手机预览确认。", "",
                  *table("套装", "刊头 GIF", "落款 GIF")])
    for s in sets:
        if s["film"]:
            lines.append(row(s["name"], *(code(key + ".gif") for key in s["film"])))
    lines.extend(["", "[回到首页](../README.md) · [操作指南](GUIDE.md) · [图册](GALLERY.md)", ""])
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description="生成纸鹭组件目录")
    parser.add_argument("--check", action="store_true", help="仅检查已生成的目录是否与渲染器一致")
    args = parser.parse_args()
    text = generate(inventory())
    if args.check:
        if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != text:
            parser.error("目录尚未更新，请运行 python tools/catalog.py")
        print("docs/CATALOG.md 与渲染器一致")
    else:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(text, encoding="utf-8", newline="\n")
        print("已生成 docs/CATALOG.md")


if __name__ == "__main__":
    main()
