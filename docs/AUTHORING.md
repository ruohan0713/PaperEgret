# 从原稿到可编辑工作台

[首页](../README.md) · [操作指南](GUIDE.md) · [图册](GALLERY.md) · [组件键名](CATALOG.md) · [复测](VERIFICATION.md)

手工排版时，直接把 [示例](../examples/first.md) 拖到纸鹭即可。以下命令适合要批量出稿的编辑、开发者和有本机文件权限的 AI 助手。命令都在项目根目录执行。

## 可交给 AI 的排版要求

> 先阅读纸鹭的操作指南和组件目录，用我的原稿、已核实的资料与授权素材制作一篇可编辑推文。保留标题、署名、摘要和图注，不虚构数据。根据文章主旨比较三套不同的刊头、章节和落款，正文用自然段。选定后运行项目的渲染器，交付原稿、工作台、正文片段、原始媒体及图片版文件。核对手机宽度、字数、标记、媒体对应关系和动画首帧。列明缺失素材及尚未验证的部分。未经允许不要登录、创建草稿或发表。

也可以点「保存与导出 → 复制给 AI 的排版要求」。如助手只能给文字，让它返回符合下列格式的 Markdown，再自行导入。机器可读的 [catalog.json](catalog.json) 提供每套配置、影像配对、颜色和合法选项。文章内容与设计参数可以独立保存。

## 原稿格式

这是纸鹭支持的 Markdown 子集。每个自然段、字段或标记独占一行，空行仅方便读稿。使用 UTF-8。表格、任意 HTML 和标准 Markdown 图片语法不会自动变成组件。

```text
# 一封写给夏天的信
作者：纸鹭编辑部
摘要：把一池荷香，夹进今年的书页。
栏目名：随笔 / 07
刊头：荷风来信
顶部引导：夏日短笺
文末标题：下期再会
文末引导：谢谢你读到这里

早晨经过池塘时，**第一朵荷花**刚刚张开。
[图片：lotus.jpg｜池边的第一朵花]

## 风从水面吹来
[视频：water.mp4｜雨后的水面]
> 这一刻，适合把脚步放慢。

[组件：head｜exhibit｜午后的观察]
花瓣边的那颗水珠还在。
[组件：edge｜oribird]
[组件：divider｜sewn]

参考资料：
演示来源 https://example.org/
素材说明：请替换为真实来源和授权说明。
```

- 首个 `# ` 或「标题」字段是文章标题。`## ` 和 `### ` 生成同层章节，自动编号。用双星号强调，反引号标注行内代码。`> ` 开头或独立一行较短的粗体会进入摘录逻辑。
- 五个设计文案字段可选。栏目名最多 22 字，刊头 14 字，顶部引导 16 字，文末标题 10 字，文末引导 16 字。不同构图有不同留白，请看实际断行。
- 可写 `数据卡：12｜观察日；3｜地点`，最多三组。到「正文排版」开启数据条才会在导语后显示。也可手动插入原稿数据模块。`顶部导语：系列名｜一句话` 可作为刊头小字与引导的备选，优先使用五个独立文案字段。
- 「项目与官方资料」「参考与官方链接」「官方资料」「参考资料」「项目链接」另起一行并在后面加全角冒号。后续行进入资料区，遇到「素材说明」时结束。网址按文字排版，能否设置可点击链接取决于目标平台。
- 预览字数用于写作估算。计入段落、章节、摘录等，连续英文或数字按词统计，不含分享标题、作者、摘要、媒体说明和末尾资料。需要按特定平台口径交稿时请另核。

### 插入一块局部设计

标记的形式为 `[组件：类别｜键名｜可选文字]`。可直接用「组件库 → 插入」生成。写入原稿的局部组件与整套自动生成的装饰会同时出现。

| 类别 | 示例 | 效果 |
| --- | --- | --- |
| top、foot | `[组件：top｜butterfly]`、`[组件：foot｜butterflyEnd]` | 插入一块指定的刊头或文末，取当前文案 |
| head | `[组件：head｜binding｜第二天]` | 该节使用独立标题样式，仍参与编号 |
| edge、divider | `[组件：edge｜oribird]`、`[组件：divider｜sewn]` | 在指定行插入边饰或分隔 |
| quote、tips | `[组件：quote｜quote｜写在书页边的话]`、`[组件：tips｜tips｜记得留白]` | 局部金句与要点 |
| list、metrics | `[组件：list｜list]`、`[组件：metrics｜metrics]` | 从原稿读取章节清单或数据，需有相关内容 |

### 媒体放在哪里

```text
article/
  first.md
  images/lotus.jpg
  videos/water.mp4
```

命令行按标记里的文件名匹配 `images/`、`videos/`、`media/`，也兼容 `01-封面/`、`02-图片/`、`02-官方图片/`、`03-视频/` 等目录。避免同名文件。若稿件在 `04-正文/`，使用上一级作为项目根。命令行只收集原稿显式引用到的文件。封面和自选动图可在打开后用「素材」添加，文件名分别包含「封面」「顶部」「文末」。动图使用 GIF。重开工程时，请重新关联浏览器中手选的原件。

## 从源码生成

使用 Python 3.10 或更高版本，处理文章和目录还需 Node.js，建议 18 或更新版本。无须 npm install。环境中若使用 `python3` 命令，请替换下文的 `python`。

```sh
python -X utf8 src/render_wechat_pro.py
python -X utf8 src/render_wechat_pro.py examples/first.md --preset bonsaibird --top-layout story --foot-layout spread --hstyle binding --edge threadspool --divider sewn --theme fog --motion normal --title-type song
```

第一条生成 `dist/PaperEgret.html` 和 `dist/Gallery.html`。第二条生成 `examples/first公众号-微信高定动效排版工作台.html` 及 `examples/first公众号-微信粘贴片段-body.html`。工作台放在项目根，正文片段与稿件同目录。命令会覆盖同名前缀的生成文件。试三套时用不同的 `--prefix`。正文片段走直接复制路径，图片版需在工作台内生成或运行桌面导出器。

| 参数 | 用法 |
| --- | --- |
| `--preset`、`--avoid` | 指定套装或使用默认 `auto`。自动选择时可显式给出上次套装键以避开同款 |
| `--style` | 载入「只保存样式」导出的 JSON。保留本期设计文案，显式指定的单项参数优先。跨风格试排建议分别生成 |
| `--top`、`--foot`、`--hstyle`、`--edge`、`--divider` | 分别覆盖刊头、落款、章节、边饰与分隔。请查对应分类，落款有自己的键名 |
| `--top-layout`、`--foot-layout` | 独立指定首尾构图，例如 `story` 和 `spread` |
| `--title-type`、`--theme` | 标题字体取 `auto / song / sans / mono`，配色取色板键 |
| `--motion` | `off / slow / normal / fast`，对应静止、慢速、常速、快速 |
| `--prefix`、`--catalog` | 前者指定输出文件名前缀，后者只打印 JSON 目录 |

```sh
python -X utf8 src/render_wechat_pro.py examples/first.md --preset auto --avoid bonsaibird --prefix trial
python -X utf8 src/render_wechat_pro.py examples/first.md --style my-style.json --prefix column
python -X utf8 src/render_wechat_pro.py --catalog
python -X utf8 tools/catalog.py --check
```

## 桌面导出器

仅打开自己生成或来源可信的 HTML。需要系统 Chrome 或 Edge、有界面的桌面、可从 PATH 调用的 FFmpeg 5.1+ 以及 Python 的 Playwright 包。在网页中先保存独立工作台。下面沿用上面的示例路径，输出目录应为空或未创建。

```sh
python -m pip install playwright
ffmpeg -version
python -X utf8 src/export_media.py "examples/first公众号-微信高定动效排版工作台.html" --output rendered
```

脚本在独立浏览器中渲染，生成带标记的正文和原图。可加 `--preset garden` 临时换套装。请在微信里插入对应文件并复核，详见[图片版步骤](GUIDE.md#发布图片版)。

## 重新渲染内置风景

只在修改山体或星空渲染代码时需要这一步。已随包提供成品，不影响日常使用。安装 NumPy、OpenCV、Numba，并准备 FFmpeg。

```sh
python -m pip install numpy opencv-python numba
python -X utf8 src/影像渲染源码/render.py boreal
```

输出位于 `src/影像渲染源码/rendered/`。将 `boreal` 换成 `all` 可重新计算全部十幅。核对效果后，按同名 GIF 和 JPG 成对更新 `src/动态实景/`，再构建设计器。
