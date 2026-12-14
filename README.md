<p align="center"><img src="brand/icon.png" width="94" alt="折纸白鹭"></p>

<h1 align="center">纸鹭 PaperEgret</h1>
<p align="center"><b>为微信公众号和自媒体创作者做的免费开源排版设计器</b></p>
<p align="center">让刊头讲故事，让正文留点白。</p>
<p align="center"><a href="https://github.com/ruohan0713/PaperEgret/releases/tag/v1.0.0-rc.1">v1.0.0-rc.1 候选版</a>　·　<a href="LICENSE">MIT</a>　·　离线编辑　·　无需注册</p>

[![纸鹭产品宣传片精彩片段，折纸白鹭、三栏试排、手机阅读模拟和动图导出](docs/trailer.webp)](https://github.com/ruohan0713/PaperEgret/releases/download/v1.0.0-rc.1/PaperEgret-4K.mp4)

<p align="center"><b>48 秒产品宣传片</b>　·　<a href="https://github.com/ruohan0713/PaperEgret/releases/download/v1.0.0-rc.1/PaperEgret-4K.mp4">下载 4K 原片（128 MB）</a>　·　<a href="https://github.com/ruohan0713/PaperEgret/releases/download/v1.0.0-rc.1/PaperEgret-1080p.mp4">下载 1080p（36 MB）</a>　·　<a href="#实机演示">看实机操作</a></p>

**[下载单文件设计器](https://github.com/ruohan0713/PaperEgret/releases/download/v1.0.0-rc.1/PaperEgret.html)**　·　[下载组件库](https://github.com/ruohan0713/PaperEgret/releases/download/v1.0.0-rc.1/Gallery.html)　·　[完整工具包 ZIP](https://github.com/ruohan0713/PaperEgret/releases/download/v1.0.0-rc.1/PaperEgret-v1.0.0-rc.1.zip)　·　[校验值](https://github.com/ruohan0713/PaperEgret/releases/download/v1.0.0-rc.1/SHA256SUMS.txt)

下载 `PaperEgret.html`，用电脑上的 Chrome 或 Edge 打开。示例、组件和动图都在文件里。想先看看风格，可以翻 [15 张设计图册](docs/GALLERY.md)，或查 [每款效果、色值和配置键](docs/CATALOG.md)。

## 实机演示

给同一篇《沿途来信》试排 15 套设计，选中「溪畔翠鸟」，再切换构图、查看文末、导出动图。下面是 16 秒实机片段，剪去了等待时间。

[![纸鹭 16 秒实机演示，同稿对比 15 套设计、切换刊头构图、预览文末并导出动图](docs/preview.gif)](docs/preview.gif)

<details>
<summary>查看高清静态界面</summary>

![纸鹭实际界面，左侧挑套装，中间读文章，右侧调整样式](docs/studio.png)

</details>

> **微信兼容性**　手机预览中，8 张上传的 GIF 均显示正常且有动画，直接复制的 SVG 样例也收到正常反馈。保存后微信将这批 GIF 从 720 像素宽转为 640，其中 2 张从 48 帧变成 47 帧。本次未正式发表测试文章，未覆盖所有客户端。重视动效时优先用「发布图片版」，在微信里逐张插入原图，保存后再用手机看一遍。[验证记录与已知限制](docs/VERIFICATION.md)

## 先看两幅会动的刊头影像

| 极光雪湖 · 山水 | 行星与卫星 · 宇宙 |
| :---: | :---: |
| ![极光在雪山与湖面上流动](src/动态实景/boreal.gif) | ![环行星与卫星](src/动态实景/saturn.gif) |

这两幅是随包提供的原始动图。山体、天空、星球与水面由程序绘制，属于模拟风景。插画套装使用 SVG 分层和动画表现折纸、金属、花瓣等材质与立体感。静态设计、插画和渲染影像在[图册](docs/GALLERY.md)里分组展示。

## 给谁用

- **个人作者和公众号运营者**可以把同一篇稿子放进三套设计并排看。日常随笔用素净的章节，旅行手记用动景开场，技术长文可以只留一个带编号的标题。
- **编辑和品牌小团队**可以固定栏目配色、字号、落款和边饰，发给同事一份样式 JSON。下一期打开样式文件，文章内容各自保留。
- **使用 AI 写稿的自媒体人**可以让 Codex、Claude、Antigravity 等读组件目录，按主题挑选构图，直接生成可编辑工作台。纸鹭本身无需模型账号或 API 密钥。

在平台后台逐段调整字号和颜色很方便。遇到动图刊头、整套章节编号、细小的花木边饰，或想把整套设计换给下一篇稿子，纸鹭可以把这些工作放在粘贴前一次处理好。

同类工具中，部分高级样式需要会员或单独购买，具体可看 [135 编辑器的会员权益](https://static.135editor.com/charge-service.html?source=mubanyulan) 和 [秀米的模板使用说明](https://xiumi.us/auth/register)。纸鹭随包提供的套装、组件、动图和导出功能全部免费，无会员分级、付费解锁或导出水印。使用第三方 AI、托管服务或另购素材产生的费用由相应服务决定。

## 设计库里有什么

| 内容 | 数量 | 可以怎么用 |
| --- | ---: | --- |
| [风格套装](docs/CATALOG.md#套装) | 80 套，11 类 | 博物、山水、宇宙、人物、萌宠、生活、花木、绘景、器物、构成、科技。每套配好刊头、文末、标题、边饰、分隔和色板 |
| 刊头与落款 | 各 80 款 | 首尾可以分别选图、选构图，改栏目名、短标题、引导语和告别语 |
| [章节标题](docs/CATALOG.md#章节标题) | 45 款 | 从纯文字到手缝书脊、博物展签。支持统一设置和单节替换 |
| [边角点缀](docs/CATALOG.md#边角点缀) | 45 款 | 用折纸鹭、干花或线轴收住留白，可调位置和浓淡，也可关闭 |
| [分隔图案](docs/CATALOG.md#分隔图案) | 39 款 | 翻页、锁线、潮汐等，按段落节奏手动插入或关闭 |
| [刊头与文末构图](docs/GUIDE.md#构图) | 16 种 | 满幅、左右分栏、票根、图鉴、诗笺等，插画和影像的适用方式见指南 |
| [色板](docs/CATALOG.md#色板)与标题字体 | 36 套、4 档 | 配套色值可查。字体随套装，或指定宋体、黑体、等宽 |
| [独立影像](docs/CATALOG.md#影像文件) | 10 幅 | 各有循环 GIF 和停播用 JPG，包含极光、雾林、雪山与太空等场景 |

**289 个可选装饰组件**按刊头 80、文末 80、章节 45、边饰 45、分隔 39 相加。套装复用这些组件，10 幅影像也已计入对应位置。同一幅影像的静态版、关闭选项、用户自己的 GIF 和正文功能块均未重复计数。

默认正文使用自然段。导语缩进、数据条、金句和资料索引需要时再开。字号、字重、行距、字距、段距、左右留白、强调方式均可调。[查看每个选项的范围和效果](docs/GUIDE.md)

## 从第一篇文章开始

1. **写稿**　打开纸鹭，点「文稿 → 新建」，粘贴纯文本或导入 [Markdown 示例](examples/first.md)。用 `## ` 开头标明章节。
2. **试排**　点「同稿对比」，选中一套，再单独调整首尾和章节。切到 375 像素宽，检查长标题、图片说明和换行。
3. **存档**　按 Ctrl / ⌘ + S 下载工程。跨稿复用时选「保存与导出 → 只保存样式」。临时选取的本地素材请另存原件，重开时按文件名重新关联。
4. **转入微信**　点「发布检查」，再选下面一种方式。标题、作者、摘要和封面在后台相应位置单独填写，原稿配图和视频自行上传。
5. **复核**　保存微信草稿，退出再打开。用手机检查一整轮动画、深色模式和最窄处，确认没有漏替换的占位文字。

| 用途 | 操作 | 需要注意 |
| --- | --- | --- |
| 优先保留外观与动画 | **发布图片版 → 下载 ZIP → 复制图片版正文** | 解压后按文件名插入 GIF、PNG 或 JPG。组件里的文字已经入图，普通段落仍可编辑 |
| 快速搬运文字和矢量插画 | **复制全文** | 微信可能改变颜色、过滤 SVG 或停止动画。独立影像仍需上传 |
| 更高分辨率或批量制作 | **保存与导出 → 桌面导出器** | 适合会使用命令行的编辑，另装依赖。导出 1080 像素宽的编号组件图，独立影像沿用原件 |

<details>
<summary>查看发布图片版的实际窗口</summary>

![五张组件图片、下载 ZIP 和复制正文按钮](docs/pack.png)

</details>

纸鹭不会登录公众号、保存线上草稿或代发文章。草稿和「我的搭配」可自动保存在当前浏览器，内容未加密。共享电脑上请保存工程后，在「使用指南与本地存储」中清除此页存档。

## 给开发者和 AI 排版助手

浏览器单文件版无需安装依赖。GitHub 自动生成的 Source code 压缩包只含源码，下载上方完整工具包可直接打开 `dist`。从源码生成设计器、组件库及示例文章可运行以下命令，建议使用 Python 3.10+ 和 Node.js 18+。

```sh
python -X utf8 src/render_wechat_pro.py
python -X utf8 src/render_wechat_pro.py examples/first.md --preset bonsaibird
python -X utf8 src/test_render.py
python -X utf8 tools/catalog.py --check
```

[写稿语法、自动化与命令行](docs/AUTHORING.md) · [机器可读组件目录](docs/catalog.json) · [操作指南](docs/GUIDE.md) · [完整测试步骤](docs/VERIFICATION.md)

## 开源许可与反馈

本项目采用 [MIT 许可](LICENSE)，允许免费使用、修改、商用及再分发。分发软件副本或其重要部分时，请保留版权与许可声明，具体条款以许可原文为准。你导入的文章、图片、字体、视频和其他第三方内容需自行确认授权。

在 [Issues](https://github.com/ruohan0713/PaperEgret/issues) 报告问题时，请写明套装名称、导出方式、浏览器版本和发生变化的步骤。可附脱敏后的最短示例，请勿提交登录信息、预览二维码或未公开文章。

**PaperEgret** is a free, offline layout editor for WeChat Official Accounts. Open the standalone HTML in desktop Chrome or Edge, compose with 80 design sets and export editable text with GIF or PNG artwork. The release candidate was tested in a saved draft and mobile preview. Final publication and cross-client rendering remain unverified.
