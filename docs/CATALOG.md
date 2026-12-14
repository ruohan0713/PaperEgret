<!-- 由 tools/catalog.py 生成。请在生成器中编辑画面说明。 -->
# 纸鹭 PaperEgret 组件目录

[首页](../README.md) · [操作指南](GUIDE.md) · [看图选款](GALLERY.md) · [机器可读目录](catalog.json)

**80 套设计 · 16 种构图 · 45 种章节标题 · 45 种边角点缀 · 39 种分隔图案 · 36 套色板**

先选一套，再单独更换刊头、落款或章节。适用题材是选用建议，图案与文字可以自由搭配。上面的数量不含边角和分隔的关闭选项。

[快速取用](#快速取用) · [套装](#套装) · [章节标题](#章节标题) · [边角点缀](#边角点缀) · [分隔图案](#分隔图案) · [色板](#色板) · [构图](#构图) · [影像文件](#影像文件)

## 快速取用

在仓库根目录运行下面的命令。第一条套用整套设计，第二条保留同一套刊头与落款，改用展签章节，关闭边角，再换上翻书分隔。

```sh
python src/render_wechat_pro.py article.md --preset butterfly
python src/render_wechat_pro.py article.md --preset butterfly --hstyle exhibit --edge off --divider pageflip --prefix sample
```

将 `article.md` 换成你的稿件路径。只想在某处插入一个组件时，在 Markdown 中让标记独占一行。

```text
[组件：head｜exhibit｜蝴蝶如何辨认颜色]
[组件：edge｜dryflower]
[组件：divider｜pageflip]
```

| 要更换的内容 | 命令行参数 | 工程样式字段 | 示例值 |
| --- | --- | --- | --- |
| 套装 | `--preset` | `preset` | `butterfly` |
| 刊头 top | `--top` | `topBanner` | `butterfly` |
| 落款 foot | `--foot` | `footBanner` | `butterflyEnd` |
| 章节 head | `--hstyle` | `hstyle` | `exhibit` |
| 边角 edge | `--edge` | `edge` | `dryflower` |
| 分隔 divider | `--divider` | `dividerStyle` | `pageflip` |
| 色板 | `--theme` | `theme` | `violetink` |

键名区分大小写。刊头和落款均可设 `off` 隐藏，或用 `gif` 选择本期已关联的对应动图。只保留章节文字时，搭配 `--hstyle plain --edge off`。

## 套装

[博物](#博物) · [山水](#山水) · [宇宙](#宇宙) · [人物](#人物) · [萌宠](#萌宠) · [生活](#生活) · [花木](#花木) · [绘景](#绘景) · [器物](#器物) · [构成](#构成) · [科技](#科技)

每行按顺序列出套装键、刊头键、落款键。末列依次是默认的章节、边角、分隔和色板键。请选择表里的落款键，部分套装的落款有独立命名。

### 博物

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 溪畔翠鸟<br>`bonsaibird` | 翠鸟栖木<br>`bonsaibird` | 俯冲入水<br>`bonsaibirdEnd` | 翠鸟停枝转头，结尾振翅俯冲，水花飞起 | 观鸟、湿地生态 | `binding` · `threadspool` · `sewn` · `fog` |
| 郁金春信<br>`tulip` | 春日郁金香<br>`tulip` | 蓝釉瓶花<br>`tulipEnd` | 郁金香绕茎脚轻摇，落款把花束收进蓝色花瓶 | 花期指南、插花 | `letterpress` · `books` · `bookmark` · `dahlia` |
| 蝶翼图鉴<br>`butterfly` | 橙蝶振翅<br>`butterfly` | 蓝蝶栖枝<br>`butterflyEnd` | 左右翅膀收拢再展开，结尾蝴蝶斜停在枝头 | 昆虫观察、生态摄影 | `palette` · `dryflower` · `pigments` · `violetink` |
| 古舆图志<br>`globe` | 古典地球仪<br>`globe` | 航海图与罗盘<br>`globeEnd` | 陆地与经线一起小幅转动，结尾旧地图上的罗盘针偏转 | 航海史、地图 | `exhibit` · `books` · `typeset` · `cacao` |
| 孔雀翎光<br>`peacockbird` | 孔雀开屏<br>`peacockbird` | 枝头垂羽<br>`peacockbirdEnd` | 孔雀开屏，尾羽分别轻摆，落款栖在枝上垂下长羽 | 鸟类观察、纹样设计 | `marbling` · `brushes` · `tilework` · `plume` |
| 海螺拾遗<br>`shell` | 珊瑚色海螺<br>`shell` | 贝中珍珠<br>`shellEnd` | 海螺旁浮起水泡，结尾扇贝轻摆，珍珠闪光 | 海岸拾遗、贝类 | `exhibit` · `oribird` · `ruffle` · `porcelain` |
| 化石纪事<br>`fossil` | 菊石与岩层<br>`fossil` | 古蕨印痕<br>`fossilEnd` | 小刷子在岩面来回摆动，落款里菊石旁出现蕨叶 | 化石研究、考古笔记 | `imprint` · `nib` · `typeset` · `cacao` |
| 晶洞秘藏<br>`quartz` | 紫晶切片<br>`quartz` | 晶柱标本<br>`quartzEnd` | 紫晶切面间闪过亮光，落款展示底座上的晶柱 | 地质、矿石收藏 | `swatchbook` · `brushes` · `pigments` · `violetink` |
| 虞美人笺<br>`poppy` | 绯红虞美人<br>`poppy` | 花与蒴果<br>`poppyEnd` | 薄瓣随风转动，含苞的花枝换成果荚 | 植物生长、花田 | `proof` · `easel` · `petites` · `dahlia` |
| 深海水母<br>`jellyfish` | 紫伞浮游<br>`jellyfish` | 水母双舞<br>`jellyfishEnd` | 伞体收缩，触须错开摇曳，结尾两只水母相伴 | 海洋馆、深海生物 | `swatchbook` · `lamp` · `flourishink` · `irisnight` |

[返回套装分类](#套装)

### 山水

这组使用内置循环影像。复制后按标记插入原图，详见[影像文件](#影像文件)。

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 极光雪湖<br>`boreal` | 极光雪湖 · 影像<br>`boreal` | 日照金山 · 影像<br>`borealEnd` | 极光在雪岭上空流动，湖面映出摇曳的光带 | 极地旅行、自然摄影 | `ridge` · `comet` · `gemdust` · `lagoon` |
| 日照金山<br>`summit` | 日照金山 · 影像<br>`summit` | 暮色初月 · 影像<br>`summitEnd` | 暖光贴着山脊，薄云漂移，水中倒影随波起伏 | 登山、日出摄影 | `ridge` · `wind` · `fir` · `slate` |
| 星河流萤<br>`silkway` | 星河流萤 · 影像<br>`silkway` | 极光雪湖 · 影像<br>`silkwayEnd` | 流星斜掠星空，远山和星光倒映在水面 | 夜观星空、露营 | `eclipse` · `comet` · `gemdust` · `irisnight` |
| 雾隐松林<br>`mistwood` | 雾隐松林 · 影像<br>`mistwood` | 落日潮汐 · 影像<br>`mistwoodEnd` | 薄雾分层穿过松林，水面倒影轻晃 | 森林徒步、静心阅读 | `tealeaf` · `pinecone` · `fir` · `fir` |
| 落日潮汐<br>`afterglow` | 落日潮汐 · 影像<br>`afterglow` | 星河流萤 · 影像<br>`afterglowEnd` | 落日余晖穿过薄雾，橙色反光随潮水破碎 | 海滨、黄昏随笔 | `brook` · `wind` · `seashell` · `sun` |
| 暮色初月<br>`bluehour` | 暮色初月 · 影像<br>`bluehour` | 雾隐松林 · 影像<br>`bluehourEnd` | 初月照着远山，星点闪烁，湖面泛起微波 | 夜间摄影、晚间专栏 | `typecase` · `crane` · `seed` · `violet` |

[返回套装分类](#套装)

### 宇宙

这组使用内置循环影像。复制后按标记插入原图，详见[影像文件](#影像文件)。

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 行星与卫星<br>`saturn` | 行星与卫星 · 影像<br>`saturn` | 月面日出 · 影像<br>`saturnEnd` | 明暗相间的行星环绕过球面，卫星在星空中移动 | 行星、观测指南 | `rocket` · `comet` · `gemdust` · `irisnight` |
| 旋臂星系<br>`nebulae` | 旋臂星系 · 影像<br>`nebulae` | 行星与卫星 · 影像<br>`nebulaeEnd` | 星系的两条旋臂以不同速度转动，明暗星团交错 | 宇宙尺度、天文摄影 | `spectra` · `stars` · `equinox` · `violet` |
| 月面日出<br>`moonrise` | 月面日出 · 影像<br>`moonrise` | 黑洞视界 · 影像<br>`moonriseEnd` | 地平线上亮起日光，远处星球表面缓慢转动 | 月球探索、深空任务 | `folio` · `aero` · `dash` · `slate` |
| 黑洞视界<br>`eventide` | 黑洞视界 · 影像<br>`eventide` | 旋臂星系 · 影像<br>`eventideEnd` | 吸积盘的亮流绕过黑色中心，在上下两侧形成弧光 | 黑洞、引力科普 | `terminal` · `comet` · `binary` · `noir` |

[返回套装分类](#套装)

### 人物

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 画室晨光<br>`painter` | 提笔起稿<br>`painter` | 画作完成<br>`painterEnd` | 举笔的手腕轻转，收尾时画家捧起画纸 | 绘画教程、创作过程 | `spectra` · `quill` · `confetti` · `pool` |
| 摘星少女<br>`stargirl` | 掌心摘星<br>`stargirl` | 怀抱小月亮<br>`stargirlEnd` | 星星悬在手掌上方，落款换成怀中的小月亮 | 睡前读物、星空想象 | `manga` · `comet` · `gemdust` · `violet` |
| 滑板少女<br>`skater` | 街头招呼<br>`skater` | 抱板眨眼<br>`skaterEnd` | 马尾随身形摆动，少女挥手再抱住滑板 | 街头运动、校园 | `speed` · `corgi` · `pixelrun` · `blush` |
| 大提琴手<br>`cellist` | 提弓演奏<br>`cellist` | 收弓谢幕<br>`cellistEnd` | 演奏者拉动琴弓，音符上浮，收尾时停弓致意 | 音乐会、练习笔记 | `coda` · `note` · `crescendo` · `wine` |
| 云上航员<br>`pilot` | 飞行员致意<br>`pilot` | 纸飞机启程<br>`pilotEnd` | 飞行员挥臂致意，红围巾飘动，纸飞机飞离手掌 | 航空、出发寄语 | `rocket` · `aero` · `dash` · `sky` |
| 花房手记<br>`florist` | 送你一束花<br>`florist` | 低头闻花<br>`floristEnd` | 花束随手臂轻摆，落款低头闻一枝花 | 花艺、节日礼物 | `tealeaf` · `freesia` · `seed` · `fir` |
| 雾都侦探<br>`detective` | 放大镜下<br>`detective` | 翻阅笔记<br>`detectiveEnd` | 放大镜绕手腕轻转，结尾低头查看笔记 | 推理、调查手记 | `folio` · `quill` · `pageflip` · `umber` |
| 单车邮差<br>`courier` | 单车来信<br>`courier` | 包裹送达<br>`courierEnd` | 围巾飘起，信件在车把旁轻摆，结尾递出包裹 | 城市配送、读者来信 | `washi` · `aero` · `pageflip` · `amber` |

[返回套装分类](#套装)

### 萌宠

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 霞光邮差<br>`fox` | 小狐来信<br>`fox` | 拆开信封<br>`foxEnd` | 邮差摇着狐尾挥爪，拆信时身边飘起爱心 | 书信栏目、问答 | `ridge` · `pinecone` · `fir` · `sun` |
| 溪畔乐团<br>`otter` | 水獭弹琴<br>`otter` | 乐团指挥<br>`otterEnd` | 水獭拨动琴弦，结尾换礼帽，挥起指挥棒 | 乐器、合奏故事 | `brook` · `humming` · `seashell` · `lagoon` |
| 柴犬出游<br>`shiba` | 柴犬摄影师<br>`shiba` | 旅途留影<br>`shibaEnd` | 柴犬举起相机，结尾拿着风景照挥爪 | 旅行摄影、相册 | `manga` · `corgi` · `confetti` · `amber` |
| 画室奶猫<br>`kitten` | 调色盘与画笔<br>`kitten` | 猫咪自画像<br>`kittenEnd` | 小猫挥动画笔，落款展示一幅猫咪自画像 | 儿童美术、作品集 | `moka` · `sleepy` · `steam` · `umber` |
| 书林夜读<br>`owl` | 翻开故事书<br>`owl` | 毕业卷轴<br>`owlEnd` | 猫头鹰戴圆眼镜读书，戴上学位帽后展开双翼 | 读书分享、毕业纪念 | `typecase` · `quill` · `pageflip` · `violet` |
| 茶山小熊<br>`redpanda` | 春茶初沏<br>`redpanda` | 捧杯小憩<br>`redpandaEnd` | 小熊猫提壶倒茶，捧起热茶，杯口冒出蒸汽 | 茶饮、午后阅读 | `washi` · `cottage` · `wheat` · `rust` |
| 极地飞行<br>`penguin` | 纸飞机试航<br>`penguin` | 飞越极地<br>`penguinEnd` | 企鹅拿着纸飞机挥翅，结尾坐进上下起伏的小飞机 | 亲子科学、飞行 | `pixie` · `kite` · `pixelrun` · `pool` |
| 兔子烘焙<br>`rabbit` | 奶油搅拌中<br>`rabbit` | 草莓蛋糕出炉<br>`rabbitEnd` | 兔子搅拌奶油，结尾端出带草莓的蛋糕 | 甜点制作、生日 | `tealeaf` · `umbrella` · `silk` · `blush` |

[返回套装分类](#套装)

### 生活

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 咖啡晨光<br>`espresso` | 拿铁拉花<br>`espresso` | 摩卡壶<br>`espressoEnd` | 热气从拉花咖啡升起，结尾换成摩卡壶 | 咖啡店、晨间阅读 | `moka` · `quill` · `steam` · `umber` |
| 松风茶席<br>`teapot` | 青瓷茶席<br>`teapot` | 斟茶待客<br>`teapotEnd` | 青瓷壶与茶杯摆上木托，结尾茶汤从壶口流入杯里 | 茶席、待客 | `porcelain` · `crane` · `seed` · `matcha` |
| 烘焙日记<br>`croissant` | 酥皮羊角包<br>`croissant` | 面包与果酱<br>`croissantEnd` | 酥皮碎屑从羊角包上方飘下，落款配一罐果酱 | 面包、早午餐 | `washi` · `sundae` · `wheat` · `amber` |
| 远洋帆影<br>`sailor` | 扬帆远行<br>`sailor` | 灯塔引航<br>`sailorEnd` | 船身随浪摇晃，桅杆小旗摆动，灯塔亮起 | 帆船、海上旅行 | `north` · `wind` · `seashell` · `pool` |
| 玻璃艺廊<br>`louvre` | 玻璃金字塔<br>`louvre` | 美术馆夜景<br>`louvreEnd` | 玻璃金字塔前掠过飞鸟，夜景的窗灯与水光闪动 | 观展手记、建筑 | `folio` · `kite` · `thread` · `noir` |
| 云端邮轮<br>`zeppelin` | 复古飞艇<br>`zeppelin` | 飞艇归港<br>`zeppelinEnd` | 螺旋桨转动，飞艇穿过缓移的云层，落款归港 | 交通史、复古设计 | `ridge` · `aero` · `waypoint` · `sand` |
| 山石四季<br>`bonsai` | 常青松柏<br>`bonsai` | 山间秋叶<br>`bonsaiEnd` | 盆景枝叶轻摇，飘落的叶片换上秋色 | 盆栽、四季养护 | `tealeaf` · `crane` · `fir` · `fir` |
| 葡园拾光<br>`vinery` | 紫葡萄藤<br>`vinery` | 橡木桶与果实<br>`vineryEnd` | 葡萄串和藤叶轻摆，落款换成橡木桶与果实 | 农庄、收获季 | `coda` · `humming` · `silk` · `wine` |

[返回套装分类](#套装)

### 花木

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 莲池听雨<br>`lotus` | 荷风清露<br>`lotus` | 双鲤戏水<br>`lotusEnd` | 荷花与花苞轻摇，结尾改为两尾锦鲤摆鳍游动 | 水生花卉、夏日散文 | `botanical` · `koi` · `tide` · `jade` |
| 青瓷鸢尾<br>`iris` | 蓝鸢金蝶<br>`iris` | 瓷瓶清供<br>`irisEnd` | 金蝶扇翅飞过蓝紫花丛，落款把鸢尾插进瓷瓶 | 园艺、器物鉴赏 | `ledger` · `morpho` · `thread` · `iris` |
| 银杏流金<br>`ginkgo` | 金扇秋风<br>`ginkgo` | 秋鹤归山<br>`ginkgoEnd` | 扇形叶片随枝摇摆，结尾双鹤振翅掠过秋阳 | 季节观察、秋游 | `folio` · `ginkgo` · `crown` · `amber` |
| 暗香疏影<br>`plum` | 金线红梅<br>`plum` | 花间问雀<br>`plumEnd` | 梅枝随风轻偏，几瓣花飘落，枝上小鸟微动 | 岁末寄语、诗词 | `lantern` · `swallow` · `scroll` · `rouge` |
| 橘颂花信<br>`citrus` | 花果同枝<br>`citrus` | 鲜橙初切<br>`citrusEnd` | 橘子与绿叶随枝摆动，结尾露出旋转的橙子切面 | 果园、饮食笔记 | `torn` · `ivy` · `thread` · `rust` |
| 藤萝春晚<br>`wisteria` | 紫藤垂穗<br>`wisteria` | 月照石桥<br>`wisteriaEnd` | 长短花穗各自摆动，落款露出月下石桥 | 庭园漫步、古镇游 | `botanical` · `orchid` · `bloomline` · `lilac` |
| 山茶花信<br>`garden` | 白山茶与晨露<br>`garden` | 山茶落款<br>`petals` | 山茶枝轻摇，叶片下落，花丛里有细碎的亮光 | 生活随笔、人物访谈 | `bloom` · `camellia` · `twig` · `pine` |

[返回套装分类](#套装)

### 绘景

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 向海而行<br>`beacon` | 白塔与风帆<br>`beacon` | 暮色灯塔<br>`beaconEnd` | 海面帆船轻晃，白塔的灯光在暮色中明灭 | 海岸路线、航行 | `north` · `breaker` · `waypoint` · `sky` |
| 黄昏电车<br>`rail` | 晚霞电车<br>`rail` | 末班列车<br>`railEnd` | 电车沿高架桥往返，窗外从黄昏转入夜色 | 通勤故事、城市观察 | `montage` · `bokeh` · `morse` · `rust` |
| 江南小满<br>`jiangnan` | 柳岸石桥<br>`jiangnan` | 水乡灯火<br>`jiangnanEnd` | 垂柳轻拂，撑船人随小舟从石桥旁漂过 | 江南风物、慢旅行 | `typecase` · `swallow` · `scroll` · `jade` |
| 鲸落深蓝<br>`whale` | 蓝鲸洄游<br>`whale` | 暮海潜行<br>`whaleEnd` | 鲸鱼改变朝向，气泡往上浮，鱼群从下方游过 | 海洋生态、潜水 | `coast` · `breaker` · `tide` · `sky` |
| 雪岭木屋<br>`snow` | 金色山脊<br>`snow` | 雪夜木屋<br>`snowEnd` | 山脊上云雾横移，雪夜木屋的窗灯忽明忽暗 | 冬日旅行、山居 | `folio` · `wind` · `glacier` · `slate` |
| 长街灯会<br>`lanterns` | 江城放灯<br>`lanterns` | 灯火阑珊<br>`lanternsEnd` | 纸灯高低错落地上浮，灯芯亮度在变化 | 元宵活动、民俗 | `lantern` · `umbrella` · `scroll` · `wine` |
| 沙海驼铃<br>`dunes` | 大漠向阳<br>`dunes` | 星夜驼队<br>`dunesEnd` | 沙丘上日轮微移，驼队在星夜里小步前行 | 地理、丝路纪行 | `ledger` · `wind` · `waypoint` · `amber` |
| 青山远黛<br>`hills` | 云山日出<br>`hills` | 暮色归帆<br>`sail` | 日轮和远山缓移，一行飞鸟掠过山谷 | 地域故事、山川游记 | `seal` · `bamboo` · `mist` · `jade` |

[返回套装分类](#套装)

### 器物

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 鎏金陀轮<br>`tourbillon` | 镂空机械表<br>`tourbillon` | 摆轮与机芯<br>`tourbillonEnd` | 多枚齿轮错向转动，结尾拆开表盘展示摆轮 | 钟表、机械原理 | `dial` · `golden` · `thread` · `amber` |
| 橘调磁带<br>`cassette` | 随身听<br>`cassette` | 磁带换面<br>`cassetteEnd` | 磁带卷盘转动，随身听按键起落，结尾展示另一面 | 怀旧音乐、音频设备 | `sonata` · `note` · `crescendo` · `rust` |
| 霓虹街机<br>`arcade` | 日落竞速<br>`arcade` | 像素奖杯<br>`arcadeEnd` | 摇杆来回摆，彩色按钮按下，竞速画面换成奖杯 | 游戏评测、赛事 | `montage` · `bokeh` · `morse` · `berry` |
| 鎏金影厅<br>`cinema5` | 双盘放映机<br>`cinema5` | 杀青场记板<br>`wrap` | 放映机双盘转动，结尾场记板抬起再合上 | 剪辑教程、影评 | `take` · `golden` · `splice` · `amber` |
| 落日黑胶<br>`record` | 黑胶唱机<br>`record` | 唱片 B 面<br>`sideb` | 唱片标签随盘旋转，唱臂小幅摆动，落款翻到 B 面 | 音乐推荐、播客 | `track` · `note` · `beats` · `rust` |
| 机械键盘<br>`keys` | 机械键盘<br>`keys` | 回车收稿<br>`savekey` | 立体键帽错开按下，落款换成收稿按键 | 写作工具、编程 | `keycap` · `off` · `dash` · `teal` |
| 光圈对焦<br>`optics` | 镜头光圈<br>`optics` | 暗房定格<br>`expose` | 光圈叶片绕轴收放，镜头刻度环随之转动 | 摄影技巧、相机评测 | `shutter` · `stars` · `beam` · `ice3d` |

[返回套装分类](#套装)

### 构成

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 镜面陀仪<br>`gyro` | 交错金属环<br>`gyro` | 同心轨道<br>`gyroEnd` | 金属环在球体前后交错摆动，环旁的光点闪烁 | 空间几何、运动控制 | `dial` · `stars` · `equinox` · `pine` |
| 绚彩曲面<br>`ribbon` | 扭转缎带<br>`ribbon` | 无穷纽线<br>`ribbonEnd` | 缎带扭转成环，表面色块逐段变色 | 色彩研究、生成艺术 | `folio` · `bokeh` · `thread` · `berry` |
| 弦彩声场<br>`wave` | 立体声波<br>`wave` | 环形频谱<br>`waveEnd` | 彩色声柱错时伸缩，落款围成一圈频谱 | 音频工具、声音设计 | `sonata` · `note` · `crescendo` · `lilac` |
| 原色放映<br>`poster` | 构成与播放<br>`poster` | 停机几何<br>`posterEnd` | 几何扇片与光圈反向旋转，播放三角换成停机方块 | 设计史、视频栏目 | `duotone` · `off` · `splice` · `press` |
| 冰川晶簇<br>`crystal` | 冰蓝晶簇<br>`crystal` | 倒悬晶帘<br>`crystalEnd` | 晶面高光闪烁，落款改为倒悬的晶帘 | 材料、矿物观察 | `ledger` · `prism` · `glacier` · `iris` |
| 双链流光<br>`helix` | 双螺旋<br>`helix` | 交错分子链<br>`helixEnd` | 两色链条交错，周围小球浮动，亮点明灭 | 生命科学、分子结构 | `terminal` · `facet` · `binary` · `peacock` |
| 朱砂纸鹤<br>`folds` | 纸鹤振翅<br>`folds` | 收翼饮水<br>`foldsEnd` | 纸鹤上下振翅，收翼后水面泛起涟漪 | 手工、纸艺 | `torn` · `paperboat` · `waypoint` · `rouge` |
| 晴空航线<br>`air` | 折纸滑翔<br>`air` | 打开信封<br>`mail` | 纸飞机在云间滑行，结尾信纸从封套中探出 | 读者来信、旅行日记 | `fold` · `wind` · `dash` · `sky` |
| 素纸铅印<br>`press` | 书刊题签<br>`press` | 书末落款<br>`colophon` | 大号衬线字旁的圆点上下跳动，落款换成 Fin | 书评、出版札记 | `index` · `off` · `rule` · `press` |

[返回套装分类](#套装)

### 科技

| 套装 | 刊头 top | 落款 foot | 画面与动作 | 适合 | 章节 / 边角 / 分隔 / 色板 |
| --- | --- | --- | --- | --- | --- |
| 釉白机灵<br>`robot` | 挥手机器人<br>`robot` | 充电小憩<br>`robotEnd` | 机器人眨眼挥手，落款站上亮起的充电座 | 智能硬件、入门教程 | `terminal` · `clover` · `binary` · `teal` |
| 极光魔方<br>`prism` | 极光晶块<br>`prism` | 晶格归位<br>`prismEnd` | 晶块与碎片分层悬浮，结尾拼成完整晶格 | 拼装教程、模块设计 | `terminal` · `prism` · `binary` · `iris` |
| 月白星舱<br>`capsule` | 星舱启航<br>`capsule` | 月面着陆<br>`capsuleEnd` | 星舱倾斜升起，喷焰伸缩，结尾停在月面 | 太空科普、任务回顾 | `eclipse` · `planetary` · `equinox` · `sky` |
| 冰晶芯片<br>`chip` | 悬浮晶芯<br>`chip` | 芯片归位<br>`stack` | 晶芯与底座拉开距离，微光沿竖向移动 | 处理器、推理部署 | `facet` · `facet` · `beam` · `iris` |
| 星际来信<br>`orbit` | 星环与卫星<br>`orbit` | 行星背面<br>`lunar` | 小光点沿星环绕行，远处的星球上下浮动 | 航天、科幻读物 | `moon` · `stars` · `beam` · `nebula` |

[返回套装分类](#套装)

## 章节标题

命令行用 `--hstyle`，工程样式字段为 `hstyle`。

表中的动作来自组件自身，不计另配的边角。关闭动画后仍可使用静态图形。

| 样式 | head | 画面 | 动作 | 适合 |
| --- | --- | --- | --- | --- |
| 校样批注 | `proof` | 红铅笔在校对符号旁轻摆 | 转动 | 改稿、编辑手记 |
| 铅字压印 | `imprint` | 立体字模带着章号向下压印 | 移动 | 字体、排印 |
| 纸样册 | `swatchbook` | 多张纸样绕铆钉扇形摆开 | 转动 | 材质对比 |
| 凸版花字 | `letterpress` | 左右卷草围着序号，金色叶片轻转 | 转动 | 古籍、版画 |
| 调色笔触 | `palette` | 编号叠在笔触上，画笔沿色迹移动 | 移动 | 绘画步骤 |
| 手缝书脊 | `binding` | 题旁竖排线孔，收尾的金线轻摆 | 转动 | 装订、手作 |
| 浮墨纸纹 | `marbling` | 浮墨纹的金色夹层起伏，标题靠右 | 移动 | 纸艺、染色 |
| 展签小题 | `exhibit` | 展签画里的红日移动，配 Fig. 编号 | 移动 | 展览、图版索引 |
| 漫画分镜 | `manga` | 双格分镜里的云横移，斜切处留白 | 移动 | 漫画、人物对白 |
| 像素冒险 | `pixie` | 像素角色跳起，心形状态图标闪动 | 移动、明暗 | 游戏、闯关教程 |
| 疾风手书 | `speed` | 斜向速度线在序号旁短距离移动 | 移动 | 运动、速读 |
| 火箭发射 | `rocket` | 小火箭斜升，尾焰亮暗交替 | 移动、明暗 | 航天、项目启动 |
| 光谱色票 | `spectra` | 一片色票从并排的色条中升起 | 移动 | 配色、设计工具 |
| 云山题记 | `ridge` | 群山上方的飞鸟掠过卷号 | 移动 | 山行、地方志 |
| 茶笺小字 | `tealeaf` | 嫩叶在「第几则」旁轻摇 | 转动 | 茶事、短札 |
| 纸胶带 | `washi` | 斜贴格纹胶带，边缘星点闪烁 | 明暗 | 手账、出行清单 |
| 青花瓷片 | `porcelain` | 蓝花左右对称，金黄花心发亮 | 明暗 | 瓷器、传统工艺 |
| 溪石拾句 | `brook` | 三枚溪石叠放，顶石轻浮 | 移动 | 随笔、感悟 |
| 咖啡手账 | `moka` | 编号旁咖啡冒热气，标题靠右 | 移动 | 晨间栏目、咖啡 |
| 剧场帷幕 | `coda` | 红帷幕左右展开，章号旁闪出金星 | 明暗 | 戏剧、演出 |
| 大字页码 | `folio` | 大页码配斜杠和移动的小圆点 | 移动 | 长篇连载 |
| 宫灯竖签 | `lantern` | 编号写进垂穗宫灯，灯身摇晃 | 转动、明暗 | 年节、民俗 |
| 潮汐下划 | `coast` | 章号旁小浪花微动，波纹从题下划过 | 移动 | 海滨、户外 |
| 档案眉题 | `ledger` | FILE 标签下排刻度，角上的小灯闪动 | 明暗 | 档案、调查 |
| 花园花冠 | `botanical` | 花枝轻摇，花心透出小亮点 | 移动、明暗 | 自然、生活 |
| 仪表刻度 | `dial` | 表盘上的指针左右摆动 | 转动、移动 | 性能测试、仪器 |
| 折角便笺 | `torn` | 便笺折角上闪过亮边 | 明暗 | 备忘、实用技巧 |
| 代码行首 | `terminal` | 行首提示符旁的光标闪烁 | 明暗 | 开发日志、命令行 |
| 弦月夜读 | `eclipse` | 月影旁两颗星明灭交替 | 明暗 | 夜读、天文 |
| 乐谱小节 | `sonata` | 音符在谱线上移动，题目靠右 | 移动 | 古典音乐、乐评 |
| 黑白对页 | `duotone` | 深色号牌配白字，底部色条滑动 | 移动 | 平面设计、摄影 |
| 航海罗盘 | `north` | 红蓝双色指针在罗盘里偏转 | 转动 | 旅行、导航 |
| 导演场记 | `montage` | 场记板上沿绕铰点开合 | 转动 | 拍摄、分镜 |
| 活字印章 | `typecase` | 红色印块配小方印，方印由浅入深 | 明暗 | 印刷、书评 |
| 胶片场次 | `take` | 胶片数字旁标出 SCENE，亮线横扫 | 移动 | 电影分析、剪辑 |
| 花间小题 | `bloom` | 叶片和花朵配居中的章节名 | 静态 | 花艺、散文 |
| 叠晶序号 | `facet` | 序号落在上下浮动的切面上 | 移动 | 三维、材料 |
| 朱印题签 | `seal` | 略微倾斜的朱印中刻着白色章号 | 静态 | 书画、诗词 |
| 黑胶音轨 | `track` | 唱片标签上的光点旋转，旁列 TRACK | 转动 | 歌单、播客 |
| 星环章节 | `moon` | 章号写在行星上，星环旁亮点闪烁 | 明暗 | 宇宙、科幻 |
| 折纸书签 | `fold` | 折角与燕尾组成书签，序号印在其中 | 静态 | 阅读清单 |
| 铅印大字 | `index` | 大衬线数字加一点主色 | 静态 | 杂志、专题报道 |
| 机械键帽 | `keycap` | 印有章号的键帽按下再回弹 | 移动 | 操作教程 |
| 对焦框 | `shutter` | 四角取景框在序号旁渐亮渐暗 | 明暗 | 相机、影像 |
| 纯文字 | `plain` | 只保留文字，另选边角仍可加装饰 | 静态 | 长标题、政策解读 |

[返回目录](#快速取用)

## 边角点缀

命令行用 `--edge`，工程样式字段为 `edge`。

可放在章节旁或文章首尾。小图会按使用位置调整大小和方向。

| 样式 | edge | 画面 | 动作 | 适合 |
| --- | --- | --- | --- | --- |
| 水彩笔 | `brushes` | 彩色画笔沿纸面挪动，笔杆微转 | 移动、转动 | 速写、涂鸦 |
| 蘸水笔 | `nib` | 蘸水笔旁一滴墨水落下 | 转动、移动、明暗 | 书写、练字 |
| 精装书 | `books` | 一摞精装书上的单页轻翻 | 转动 | 书单、阅读 |
| 缠线木轴 | `threadspool` | 红线从木轴绕出，针尖轻摆 | 转动 | 刺绣、缝纫 |
| 压花标本 | `dryflower` | 三朵压花用纸条贴住，花枝微动 | 转动 | 植物手账 |
| 木画架 | `easel` | 木架小画里的云横移 | 移动、转动 | 写生、画展 |
| 折纸鹭 | `oribird` | 纸鹭在影子上方轻浮 | 移动、转动 | 折纸、来信 |
| 阅读灯 | `lamp` | 阅读灯灯头转动，灯光明暗变化 | 转动、明暗 | 夜读、自习 |
| 丹顶鹤 | `crane` | 丹顶鹤轻抬翅膀，羽边有微光 | 转动、明暗 | 湿地、吉庆 |
| 小柯基 | `corgi` | 耳尖摆动，舌尖与小爱心轻跳 | 明暗、转动、移动 | 宠物、问候 |
| 瞌睡猫 | `sleepy` | 蜷卧小猫轻轻起伏，睡意符号上浮 | 移动、转动 | 晚安、休息 |
| 彗星 | `comet` | 带尾迹的星体斜移，星屑闪动 | 移动、明暗 | 星空、许愿 |
| 双翼机 | `aero` | 双翼机微微爬升，螺旋桨闪动 | 移动、明暗 | 航空、模型 |
| 小苍兰 | `freesia` | 花枝绕枝脚轻摇，花旁亮点明灭 | 转动、明暗 | 花店、节气 |
| 松果 | `pinecone` | 松果从针叶下垂落，轻轻摇晃 | 转动、明暗 | 森林、冬季 |
| 蜂鸟 | `humming` | 蜂鸟在花前悬停，双翼交替拍动 | 移动、转动 | 鸟类、生态 |
| 纸伞 | `umbrella` | 斜撑纸伞，旁边花瓣下落 | 明暗、移动 | 雨季、江南 |
| 冰淇淋 | `sundae` | 威化旁的樱桃来回轻移 | 移动、明暗 | 甜点、夏日 |
| 风筝 | `kite` | 风筝绕系线点摆动 | 转动 | 春游、童年 |
| 林间小屋 | `cottage` | 小屋窗户亮起，炊烟飘动 | 明暗、移动 | 山居、归家 |
| 羽毛笔 | `quill` | 羽毛笔绕笔尖转动，纸面有墨点 | 转动、明暗 | 书信、随笔 |
| 水母 | `jelly` | 触手前后错开摆动，水泡闪光 | 移动、明暗 | 水族馆、科普 |
| 蓝闪蝶 | `morpho` | 蓝蝶扇翅，身体微微浮动 | 移动、缩放、明暗 | 花园、昆虫 |
| 常春藤 | `ivy` | 藤梢两片绿叶随风轻摆 | 移动 | 室内绿植 |
| 浪花 | `breaker` | 浪头起伏，飞沫闪动 | 移动、明暗 | 冲浪、海岛 |
| 锦鲤 | `koi` | 红白小鱼在气泡旁斜游 | 移动 | 池塘、祝福 |
| 银杏 | `ginkgo` | 扇叶轻晃，叶脉旁闪出金光 | 移动、明暗 | 秋天、校园 |
| 海蓝宝石 | `prism` | 切面宝石上下浮动，棱角一闪 | 移动、明暗 | 珠宝、矿物 |
| 斑斓光晕 | `bokeh` | 大小光斑漂移，亮点闪动 | 移动、明暗 | 镜头、夜景 |
| 蝴蝶兰 | `orchid` | 紫色大花在小花旁轻移 | 移动 | 花卉、礼仪 |
| 双燕 | `swallow` | 两只燕子错开掠过暖日 | 移动 | 春天、乡居 |
| 小行星 | `planetary` | 星环旁的小天体上下移动 | 明暗、移动 | 天文、探索 |
| 冬青果 | `cranberry` | 红果簇小幅摆动，枝下亮点闪烁 | 移动、明暗 | 冬日、节庆 |
| 四叶草 | `clover` | 大叶片在小叶片旁轻移 | 移动、明暗 | 祈愿、鼓励 |
| 纸船 | `paperboat` | 纸船随水纹轻浮 | 移动 | 童年、远行 |
| 睡莲 | `lotus` | 粉色花瓣随整朵睡莲微动 | 移动、明暗 | 荷塘、夏日 |
| 白山茶 | `camellia` | 一大一小两朵白山茶随枝起伏 | 移动 | 散文、花事 |
| 樱花 | `floret` | 粉色双花沿枝小幅移动 | 移动 | 春游、花期 |
| 桉叶 | `sprig` | 深浅绿叶沿细枝舒展，整枝轻浮 | 移动 | 简约日记 |
| 竹叶 | `bamboo` | 细长竹叶随弯枝轻移 | 移动 | 国风、诗词 |
| 金桂 | `golden` | 金叶旁三点亮光交错闪动 | 移动、明暗 | 中秋、秋收 |
| 星芒 | `stars` | 大小星芒呼吸般明灭 | 移动、明暗 | 夜空、灵感 |
| 晶体 | `facet` | 三块小晶体按不同节拍起伏 | 移动 | 三维、计算 |
| 音符 | `note` | 高低不同的音量柱整体轻移 | 移动 | 声音、播客 |
| 飞鸟 | `wind` | 一大一小两只剪影鸟轻浮 | 移动 | 旅行、山野 |
| 无 | `off` | 不显示边角装饰 | 关闭 | 密集正文 |

[返回目录](#快速取用)

## 分隔图案

命令行用 `--divider`，工程样式字段为 `dividerStyle`。

分隔可放在参考资料之前，也可以用组件标记插在两段之间。

| 样式 | divider | 画面 | 动作 | 适合 |
| --- | --- | --- | --- | --- |
| 活字行 | `typeset` | 一行活字中间有字块上浮 | 移动 | 编辑、字体 |
| 锁线装 | `sewn` | 穿过线孔的缝线旁，金针转动 | 转动 | 装帧、针线 |
| 墨花 | `flourishink` | 双色菱形两旁对称的墨叶轻摆 | 转动 | 古典、手稿 |
| 颜料点 | `pigments` | 六枚颜料点交替升降 | 移动 | 调色、绘画 |
| 风琴褶 | `ruffle` | 折纸从中心横向收拢再展开 | 缩放 | 手工、折页 |
| 丝带书签 | `bookmark` | 双色丝带从中间垂下轻摆 | 转动 | 阅读、摘录 |
| 拼花砖 | `tilework` | 拼花中间的一朵缓缓旋转 | 转动 | 建筑、装饰 |
| 小书页 | `petites` | 三本小书各以不同节奏翻页 | 转动 | 书单、连载 |
| 彩纸礼赞 | `confetti` | 碎彩纸分散着轻飘 | 移动 | 庆祝、周年 |
| 千鸟格 | `ripstop` | 重复格纹里，中央一枚忽明忽暗 | 明暗 | 服饰、织物 |
| 蒲公英 | `seed` | 成排蒲公英种子上下错动 | 移动 | 发芽、成长 |
| 松林 | `fir` | 林梢上一只飞鸟轻移 | 移动 | 林间游记 |
| 碎星 | `gemdust` | 棱形碎晶上浮，两旁星光闪烁 | 明暗、移动 | 珠宝、星空 |
| 翻书 | `pageflip` | 书脊两侧展开，单页轻翻 | 转动 | 章节过渡 |
| 咖啡香 | `steam` | 咖啡豆分列两边，杯口热气上浮 | 移动 | 休息、小结 |
| 贝壳 | `seashell` | 扇形贝壳两侧星点明灭 | 明暗 | 海滨拾遗 |
| 麦穗 | `wheat` | 成对麦穗在中央相向轻摆 | 转动 | 丰收、面包 |
| 像素跑道 | `pixelrun` | 像素小人跳过跑道，方块闪亮 | 移动、明暗 | 闯关、游戏 |
| 丝绸结 | `silk` | 丝带两端垂下，结心闪光 | 明暗 | 赠礼、纪念 |
| 小火车 | `train` | 三节车厢随车头横移 | 移动 | 铁路、行程 |
| 回形纹 | `meander` | 回纹在中央收成发亮的菱形 | 明暗 | 传统纹样 |
| 金线结 | `thread` | 细线在中央交汇，星光闪动 | 明暗 | 首饰、手工 |
| 涟漪 | `tide` | 波纹错位起伏，暖色圆点明灭 | 移动、明暗 | 水景、海岸 |
| 日月相位 | `equinox` | 相位图形围着中央日轮，外缘发亮 | 明暗 | 时令、日月 |
| 月桂枝 | `crown` | 月桂枝夹着一颗闪星 | 明暗 | 获奖、致谢 |
| 如意云 | `scroll` | 卷云状纹样轻移 | 移动 | 神话、节气 |
| 电路走线 | `binary` | 圆点沿走线移动，芯片中心闪光 | 明暗、移动 | 电子、代码 |
| 渐强音阶 | `crescendo` | 长短音柱间隔亮起 | 明暗 | 音响、乐理 |
| 航路 | `waypoint` | 小箭头沿航路前移 | 移动 | 地图、攻略 |
| 冰川群峰 | `glacier` | 群峰后方的暖色日轮微升 | 移动 | 雪山、探险 |
| 花瓣雨 | `bloomline` | 花瓣向两侧散开，花心闪光 | 移动、明暗 | 花园、春日 |
| 点划线 | `morse` | 点和划相间，中央长划闪动 | 明暗 | 通信、解谜 |
| 片尾齿孔 | `splice` | 两侧细线之间排列七个胶片齿孔 | 静态 | 电影、剪辑 |
| 叶脉 | `twig` | 五片叶交错排列在细线之间 | 静态 | 园艺、自然 |
| 星光 | `beam` | 三枚星光同时明灭 | 明暗 | 宇宙、夜读 |
| 远山 | `mist` | 深浅两重山形相叠 | 静态 | 山水、地方志 |
| 音轨 | `beats` | 高低不齐的圆角音柱排列成波形 | 静态 | 播客、唱片 |
| 航迹 | `dash` | 虚线路径旁纸飞机来回滑动 | 移动 | 航行、书信 |
| 细线 | `rule` | 一根浅色细线贯穿版心 | 静态 | 附录、参考资料 |
| 无 | `off` | 省略分隔图案 | 关闭 | 连续叙事 |

[返回目录](#快速取用)

## 色板

用 `--theme` 更换正文、章节及装饰采用的主题色。插画中独立绘制的物体会保留原有配色。 下表依次取 `primary`、`primary_light`、`ink`、`primary_soft` 的 HEX 值。

| 名称 | theme | 主色 | 浅主色 | 标题墨色 | 淡底 |
| --- | --- | --- | --- | --- | --- |
| 天青瓷 | `porcelain` | `#17676D` | `#8DCAC1` | `#123B41` | `#F5F8F8` |
| 孔雀蓝 | `plume` | `#105885` | `#66BFC9` | `#072B46` | `#F4F7FA` |
| 大丽红 | `dahlia` | `#A2313C` | `#FE9883` | `#43151D` | `#FBF6F6` |
| 可可褐 | `cacao` | `#66412D` | `#DABA8B` | `#35281F` | `#F8F6F6` |
| 雾松 | `fog` | `#446553` | `#B3D3AD` | `#243D30` | `#F7F8F7` |
| 鸢尾墨 | `violetink` | `#584684` | `#B39FDB` | `#292041` | `#F7F7F9` |
| 群青釉 | `cobalt` | `#244EB5` | `#789FF4` | `#192B4D` | `#F5F7FC` |
| 冰湖蓝 | `ice3d` | `#076984` | `#7CDADF` | `#133040` | `#F4F8F9` |
| 灰紫岩 | `graphite` | `#5C5364` | `#ABA2BC` | `#24212E` | `#F8F7F8` |
| 溪石青 | `teal` | `#13645E` | `#69C1AE` | `#163834` | `#F4F8F8` |
| 靛蓝染 | `indigo` | `#324279` | `#97AFD8` | `#1B2344` | `#F6F6F9` |
| 星云紫 | `nebula` | `#6642A9` | `#B190F0` | `#2E1949` | `#F8F6FB` |
| 冰川碧 | `lagoon` | `#08736D` | `#73DDBA` | `#123C42` | `#F4F9F8` |
| 栗木棕 | `umber` | `#754536` | `#D09D77` | `#36221B` | `#F9F7F6` |
| 抹茶绿 | `matcha` | `#56692A` | `#BBC97F` | `#24351D` | `#F7F8F5` |
| 波尔多 | `wine` | `#832540` | `#E3919D` | `#3C1B27` | `#F9F5F6` |
| 暮山紫 | `violet` | `#6452A0` | `#A99CC7` | `#38254A` | `#F8F7FB` |
| 橘日 | `sun` | `#AB491C` | `#FFAC46` | `#42221D` | `#FBF7F5` |
| 墨与纸 | `noir` | `#292D32` | `#999EAA` | `#161A20` | `#F5F6F6` |
| 水镜蓝 | `pool` | `#106591` | `#5DD5FA` | `#0A3153` | `#F4F8FA` |
| 樱粉 | `blush` | `#A33567` | `#FFABC7` | `#462233` | `#FBF6F8` |
| 亚麻金 | `sand` | `#83612A` | `#DFC485` | `#393023` | `#F9F8F5` |
| 雨林墨绿 | `fir` | `#145E43` | `#6BA27F` | `#132D28` | `#F4F8F7` |
| 午夜靛 | `irisnight` | `#424294` | `#898DE8` | `#16183A` | `#F6F6FA` |
| 胭脂红 | `rouge` | `#9E363C` | `#E8A87E` | `#441F28` | `#FBF6F6` |
| 紫藤 | `lilac` | `#71438F` | `#B799DB` | `#352642` | `#F9F7FA` |
| 孔雀青 | `peacock` | `#09646C` | `#58C3C1` | `#10323A` | `#F4F8F8` |
| 莓果 | `berry` | `#9B3864` | `#E99FBA` | `#47263B` | `#FAF6F8` |
| 雪松蓝 | `slate` | `#375B79` | `#81B5D0` | `#14293D` | `#F6F8F9` |
| 琥珀金 | `amber` | `#975520` | `#EDAF56` | `#352319` | `#FAF7F5` |
| 松叶绿 | `pine` | `#29634C` | `#88B894` | `#1C352C` | `#F5F8F7` |
| 晶体蓝 | `iris` | `#414BC5` | `#75CAEC` | `#171E49` | `#F6F7FC` |
| 青山黛 | `jade` | `#30665F` | `#90B5A6` | `#203834` | `#F6F8F8` |
| 陶土橙 | `rust` | `#B43F1F` | `#F29F6A` | `#392321` | `#FCF6F5` |
| 晴空蓝 | `sky` | `#2064A5` | `#86C4EE` | `#142E49` | `#F5F8FB` |
| 朱砂红 | `press` | `#AA3422` | `#DE937F` | `#24201E` | `#FBF6F5` |

## 构图

刊头和落款分别用 `--top-layout` 与 `--foot-layout`，具体构图见[操作指南](GUIDE.md)。

| 构图 | 键名 | 构图 | 键名 |
| --- | --- | --- | --- |
| 满幅 | `panel` | 右图 | `open` |
| 左图 | `left` | 居中 | `centered` |
| 画刊 | `magazine` | 票根 | `ticket` |
| 图鉴 | `specimen` | 扉页 | `letter` |
| 对页 | `spread` | 夜映 | `nocturne` |
| 书标 | `exlibris` | 画报 | `dispatch` |
| 馆藏 | `archive` | 诗笺 | `story` |
| 色签 | `imprintpage` | 双栏 | `duet` |

## 影像文件

下表列出内置影像套装的默认文件。落款会换一幅影像。在工作台中另存对应原图，粘贴后按文件名插入并移除标记。停播模式使用同名 JPG。微信端的颜色和播放效果请在保存草稿后用手机预览确认。

| 套装 | 刊头 GIF | 落款 GIF |
| --- | --- | --- |
| 极光雪湖 | `boreal.gif` | `summit.gif` |
| 行星与卫星 | `saturn.gif` | `moonrise.gif` |
| 日照金山 | `summit.gif` | `bluehour.gif` |
| 星河流萤 | `silkway.gif` | `boreal.gif` |
| 雾隐松林 | `mistwood.gif` | `afterglow.gif` |
| 旋臂星系 | `nebulae.gif` | `saturn.gif` |
| 落日潮汐 | `afterglow.gif` | `silkway.gif` |
| 月面日出 | `moonrise.gif` | `eventide.gif` |
| 暮色初月 | `bluehour.gif` | `mistwood.gif` |
| 黑洞视界 | `eventide.gif` | `nebulae.gif` |

[回到首页](../README.md) · [操作指南](GUIDE.md) · [图册](GALLERY.md)
