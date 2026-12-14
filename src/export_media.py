"""离线导出设计器里的刊头、边饰、章节、分隔、文末和内嵌影像。仅打开自己可信的独立工作台 HTML。

python export_media.py "本期工作台.html" --preset garden --output "山茶花动图"

Windows 上也可以直接双击本文件，在弹窗中选择本期独立工作台。
依赖 Python 3.10+、playwright、系统 Chrome 或 Edge 和 PATH 中的 FFmpeg 5.1+。
有动画的组件生成 GIF，其余组件生成 PNG。内嵌影像按原文件名单独保存，文字在图片版 HTML 中。
默认读取 HTML 随附的初始内容。网页上另做过编辑时，先导出独立工作台。
"""
import argparse
import base64
from pathlib import Path
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory


WIDTH = 360
SCALE = 3
FPS = 20  # 每帧恰好 5 个 GIF 时间单位
WARN_BYTES = 5_000_000  # 体积提醒，不代表平台限制


# 从排版引擎取设计稿，连同文字和章节编号一起拍摄。兼容旧版渐变 ID
# 和新版无 ID 的 SVG。先在 template 中筛选，避免加载正文里的图片与视频。
PREPARE = r"""
async ({preset,width,fps}) => {
  if (typeof initial !== 'function' || typeof buildArticleHtml !== 'function')
    throw Error('请提供设计器生成的独立工作台 HTML，粘贴片段不能用于导出。');
  state = initial();
  if (preset) {
    if (!Object.hasOwn(collections,preset))
      throw Error('未知套装。可选 ' + Object.keys(collections).join(', '));
    const before = closing(state.preset), after = closing(preset);
    for (const k of ['ending','endline'])
      if (state[k] === before[k]) state[k] = after[k];
    Object.assign(state,bundle(preset));
  }
  // 与网页版直接共用编排结果，包括图文分离的 film-top / film-foot。
  // 旧版另存的工作台没有 packRows，仍按相同规则给每个独立组件保留位置。
  function compatibilityRows() {
    const frame = document.createElement('template'), rows = [];
    frame.innerHTML = window.getWechatCopyHtml();
    let chapter = 0;
    const titles = {'top-follow':'刊头','foot-follow':'文末','footer-follow':'文末',edge:'边饰',divider:'分隔'};
    for (const node of Array.from(frame.content.children)) {
      const key = node.dataset.wx || '';
      const label = key.startsWith('h2-') ? '章节'+String(++chapter).padStart(2,'0')
        : Object.hasOwn(titles,key) ? titles[key] : '';
      if (!label) continue;
      const name = String(rows.length+1).padStart(2,'0')+'-'+label;
      const marker = document.createElement('p');
      marker.dataset.wx='art-slot';
      node.replaceWith(marker);
      rows.push({name,node,marker});
    }
    if (frame.content.querySelector('svg')) throw Error('仍有未经编号的图形，请检查原稿标记。');
    return {frame,rows};
  }
  const pack = typeof packRows === 'function' ? packRows() : compatibilityRows();
  const strip = document.createElement('div');
  strip.style.cssText = 'position:absolute;left:0;top:0;z-index:2147483647;background:#fff;width:'+width+'px';
  const parts = [], media = [];
  for (const {name:stem,node,marker} of pack.rows) {
    const row = document.createElement('div');
    row.style.cssText='display:flow-root;box-sizing:border-box;overflow-wrap:anywhere;background-color:white;'+
      'padding:9px 4px;line-height:1.75;font-size:14px;color:#102c3a;'+
      'font-family:"PingFang SC","Microsoft YaHei",sans-serif;width:'+width+'px';
    node.style.margin = '0';
    row.appendChild(node);
    strip.appendChild(row);
    parts.push({stem,row,marker});
  }
  const fragment = document.createElement('template');
  fragment.innerHTML = buildArticleHtml(false);
  const clips = new Set();
  for (const node of fragment.content.querySelectorAll('[data-wx="film-top"],[data-wx="film-foot"]')) {
    const key = node.querySelector('img[data-film]')?.dataset.film;
    if (!key || !/^[a-z]+$/.test(key)) throw Error('影像缺失或名称异常，请核对独立工作台。');
    clips.add(key);
  }
  for (const key of clips) {
    const ext = state.motion === 'off' ? 'jpg' : 'gif';
    const asset = filmAsset(key,ext);
    if (!/^(blob:|data:image\/)/.test(asset)) throw Error('影像未内嵌，无法离线导出 '+key);
    const blob = await (await fetch(asset)).blob();
    const data = await new Promise((ok,fail)=>{
      const reader = new FileReader();
      reader.onload=()=>ok(reader.result.split(',')[1]);
      reader.onerror=()=>fail(Error('读取影像失败 '+key));
      reader.readAsDataURL(blob);
    });
    media.push({name:key+'.'+ext,data});
  }
  if (!parts.length && !media.length)
    throw Error('这份稿件没有启用可导出的刊头、边饰、章节、分隔、文末或内置影像。');
  for (const el of document.body.children) el.style.display='none';
  document.body.appendChild(strip);
  await document.fonts.ready;
  // 不同组件可独立循环，避免一处慢转盘让所有装饰都录上几十秒。
  const speed = {slow:1.7, fast:.64}[state.motion] || 1;
  const rows = parts.map(({stem,row,marker})=>{
    const height = Math.ceil(row.getBoundingClientRect().height);
    if (!height || row.scrollWidth > width+1) throw Error(stem+' 尺寸异常或内容越界，请检查组件。');
    row.style.height = height+'px';
    const roots = [...row.querySelectorAll('svg')].filter(s=>!s.ownerSVGElement);
    const tracks = [...row.querySelectorAll('animate,animateTransform,animateMotion')];
    const periods = tracks.map(a=>{
      const duration = a.getSimpleDuration();
      const values = a.getAttribute('values'), times = a.getAttribute('keyTimes');
      if (!(duration>0 && Number.isFinite(duration)) ||
          (values && times && values.split(';').length !== times.split(';').length))
        throw Error(stem+' 的动画时长或关键帧异常。');
      return duration;
    });
    let duration = periods.length ? Math.max(...periods) : 0;
    // 混合周期时在 8 秒内找相对误差最小的循环长度，减少速度变化。
    if (new Set(periods).size>1) {
      let best=Infinity;
      for (let f=Math.round(duration*fps);f<=Math.round(Math.max(duration,8*speed)*fps);f++){
        const candidate=f/fps;
        const error=Math.max(...periods.map(d=>Math.abs(candidate/d/Math.max(1,Math.round(candidate/d))-1)));
        if (error<best-1e-6) {best=error;duration=candidate;}
      }
    }
    if (duration && state.motion === 'off') throw Error(stem+' 在静止模式仍包含动画，请检查工作台版本。');
    // 让末帧接回起点。只有同一组件内的非整倍周期才需微调，保留每层动画相位。
    tracks.forEach((a,i)=>{
      const d=periods[i], cycle=duration/Math.max(1,Math.round(duration/d));
      if (Math.abs(cycle-d)<.00001) return;
      const begin = a.getAttribute('begin') || '';
      if (/^-?[\d.]+s$/.test(begin)) a.setAttribute('begin',(parseFloat(begin)*cycle/d)+'s');
      a.setAttribute('dur',cycle+'s');
    });
    marker.textContent='[插入组件图片] '+stem+(duration?'.gif':'.png');
    for (const s of roots) s.pauseAnimations();
    return {stem,height,duration,roots,frames:duration?Math.max(2,Math.round(duration*fps)):1};
  });
  window.seekExport = t => rows.forEach(r=>r.roots.forEach(s=>s.setCurrentTime((t%r.frames)*r.duration/r.frames)));
  window.seekExport(0);
  return {preset:state.preset, rows:rows.map(({stem,height,frames},i)=>({
      stem,height,frames,y:Math.round(parts[i].row.getBoundingClientRect().top)
    })), media, article:pack.frame.innerHTML, originals:[state.topBanner,state.footBanner].includes('gif')};
}
"""


def browser_context(playwright, folder):
    """端口 0 由系统分配空闲端口。一次一份临时配置，退出后释放。"""
    from playwright.sync_api import Error
    for channel in ('chrome', 'msedge'):
        try:
            return playwright.chromium.launch_persistent_context(
                folder / channel, channel=channel, headless=False,
                viewport={'width': 1000, 'height': 800}, device_scale_factor=SCALE,
                offline=True, service_workers='block', accept_downloads=False,
                args=['--remote-debugging-port=0', '--no-first-run', '--disable-sync',
                      '--disable-extensions', '--disable-background-networking'])
        except Error as exc:
            print(f'{channel} 启动失败，{str(exc).splitlines()[0]}', file=sys.stderr)
    raise RuntimeError('无法启动有界面的系统 Chrome 或 Edge。')


def capture(page, html, preset, folder):
    page.goto(html.as_uri(), wait_until='domcontentloaded')
    info = page.evaluate(PREPARE, {'preset': preset, 'width': WIDTH, 'fps': FPS})
    rows, clips = info['rows'], []
    article = '<!doctype html><meta charset="utf-8"><title>纸鹭 · 正文</title><article>' + info['article'] + '</article>'
    (folder / '正文.html').write_text(article, encoding='utf-8')
    print(f"套装 {info['preset']}，共 {len(rows)} 个编号组件。", flush=True)
    if info['originals']:
        print('稿件外部配图和 GIF 请使用原件，不占用组件编号。')
    for clip in info['media']:
        if not re.fullmatch(r'[a-z]+\.(gif|jpg)', clip['name']):
            raise ValueError('影像文件名异常。')
        file = folder / clip['name']
        file.write_bytes(base64.b64decode(clip['data'], validate=True))
        clips.append(file)
    if not rows:
        if not clips:
            raise RuntimeError('没有可导出的组件。')
        return rows, clips
    height = sum(r['height'] for r in rows)
    # 位置由浏览器测量，并逐行验证。未对齐的裁切会把上一章混入下一章。
    y = 0
    for i, row in enumerate(rows, 1):
        if (row['y'] != y or not re.fullmatch(
                rf'{i:02d}-(刊头|边饰|章节[0-9]{{2,}}|分隔|文末)', row['stem'])):
            raise RuntimeError(f"组件 {i} 编号或位置异常，已停止导出。")
        y += row['height']
    page.set_viewport_size({'width': 1000, 'height': max(800, min(height, 2400))})
    # 长稿超出视口时按整个文档裁剪，末尾章节和落款也要完整保留。
    full = height > 2400
    for row in rows:
        box = dict(x=0, y=row['y'], width=WIDTH, height=row['height'])
        page.screenshot(path=folder / (row['stem'] + '.png'), clip=box, full_page=full)
    count = max(r['frames'] for r in rows)
    if count > 1:
        for i in range(count):
            page.evaluate('n => window.seekExport(n)', i)
            page.screenshot(path=folder / f'frame-{i:04}.png', full_page=full,
                            clip=dict(x=0, y=0, width=WIDTH, height=height))
            if (i+1) % 40 == 0 or i+1 == count:
                print(f'采集进度 {i+1}/{count}', flush=True)
    return rows, clips


def ffmpeg(folder, *args):
    run = subprocess.run(['ffmpeg', '-nostdin', '-y', '-v', 'error', '-xerror', *args],
                         cwd=folder, capture_output=True, encoding='utf-8', errors='replace')
    if run.returncode:
        raise RuntimeError('FFmpeg 解码或编码失败，' + (run.stderr.strip() or str(run.returncode)))
    return run.stdout


def encode(folder, row):
    crop = f"crop={WIDTH*SCALE}:{row['height']*SCALE}:0:{row['y']*SCALE}"
    # 白底矢量组件保留纯色，避免有序抖动把静止的白边变成灰点。
    graph = (f"[0:v]{crop},split[p][v];"
             '[p]palettegen=stats_mode=full:max_colors=256:reserve_transparent=1[pal];'
             '[v][pal]paletteuse=dither=none:diff_mode=rectangle')
    gif = folder / (row['stem'] + '.gif')
    # 输入按该组件自己的周期截断，调色板与画面共用同一段序列。
    # 从第 0 帧开始，输出沿用采样时间戳，禁止自动补帧或丢帧。
    ffmpeg(folder, '-filter_complex_threads', '1', '-framerate', str(FPS),
           '-start_number', '0', '-start_number_range', '1',
           '-t', str(row['frames'] / FPS), '-i', 'frame-%04d.png',
           '-filter_complex', graph, '-fps_mode', 'passthrough',
           '-frames:v', str(row['frames']), '-loop', '0', gif.name)
    return gif


def verify_media(file, *, expected_frames=None, expected_size=None, reference=None,
                 internal=False):
    """逐帧解码。保留原尺寸帧摘要，同时按文章阅读宽度比较实际可见的像素。"""
    if not file.is_file() or not file.stat().st_size:
        raise RuntimeError(f'{file.name} 缺失或为空。')
    animated = file.suffix.lower() == '.gif'
    # 一个解码器同时提供两组证据。passthrough 防止可变帧率原件被增删帧。
    sample = file.parent / 'decoded.rgb'
    ffmpeg(file.parent, '-i', file.name,
                    '-map', '0:v:0', '-pix_fmt', 'rgb24', '-fps_mode', 'passthrough',
                    '-f', 'framemd5', 'frames.md5',
                    '-map', '0:v:0', '-vf', f'scale={WIDTH}:-1:flags=area,format=rgb24',
                    '-fps_mode', 'passthrough', '-f', 'rawvideo', sample.name)
    digest = (file.parent / 'frames.md5').read_text(encoding='ascii')
    dims = re.search(r'#dimensions\s+\d+:\s*(\d+)x(\d+)', digest)
    hashes = [s.rsplit(',', 1)[-1].strip() for s in digest.splitlines()
              if s and not s.startswith('#')]
    count = len(hashes)
    if not count or not dims:
        raise RuntimeError(f'{file.name} 未解码出有效首帧或尺寸。')
    size = tuple(map(int, dims.groups()))
    if expected_size and expected_size != size:
        raise RuntimeError(f'{file.name} 画幅错误，应为 {expected_size}，读到 {size}。')
    if expected_frames is not None and count != expected_frames:
        raise RuntimeError(f'{file.name} 帧数错误，应有 {expected_frames} 帧，实际 {count} 帧。')
    if animated and (count < 2 or len(set(hashes)) < 2):
        raise RuntimeError(f'{file.name} 标记为动图，实际解码未发现画面变化。')
    if animated:
        # 内置影像和 FFmpeg 生成的 GIF 都应无限循环。逐帧解码默认只读一遍。
        with file.open('rb') as stream:
            header = stream.read(65536)
        if not re.search(rb'\x21\xff\x0b(?:NETSCAPE2\.0|ANIMEXTS1\.0)\x03\x01\x00\x00\x00', header):
            raise RuntimeError(f'{file.name} 未检测到无限循环标记，播放可能中止。')
    frame_bytes, extra = divmod(sample.stat().st_size, count)
    if not frame_bytes or extra or frame_bytes % (3 * WIDTH):
        raise RuntimeError(f'{file.name} 解码结果不完整。')
    changed = False
    with sample.open('rb') as stream:
        for number in range(1, count + 1):
            pixels = stream.read(frame_bytes)
            if len(pixels) != frame_bytes:
                raise RuntimeError(f'{file.name} 第 {number} 帧读取不完整。')
            if not any(max(channel) - min(channel) >= 6
                       for channel in (pixels[i::3] for i in range(3))):
                raise RuntimeError(f'{file.name} 第 {number} 帧空白或近乎纯色。')
            if expected_size and min(pixels[:3] + pixels[-3:]) < 253:
                raise RuntimeError(f'{file.name} 第 {number} 帧白底边界异常，请检查裁切。')
            if number == 1:
                first = pixels
            elif not changed and pixels != first:
                # 略去微小解码误差，至少一个色彩通道要有可辨识变化。
                changed = any(abs(a-b) >= 7 for a, b in zip(first, pixels))
    if animated and not changed:
        raise RuntimeError(f'{file.name} 按文章宽度解码后为静止画面。')
    if reference is not None:
        if len(reference) != len(first):
            raise RuntimeError(f'{file.name} 的首帧尺寸与浏览器源图不同。')
        error = sum(abs(x-y) for x, y in zip(first, reference)) / len(first)
        if error > 10:
            raise RuntimeError(f'{file.name} 首帧与浏览器源图差异过大，平均通道误差 {error:.2f}。')
    label = '浏览器参考帧  ' if internal else ''
    print(f"{label}{file.name}  {size[0]}×{size[1]}  首帧正常  {count} 帧"
          + (f'，{len(set(hashes))} 帧不同，无限循环' if animated else ''), flush=True)
    return first


def export(html, output, preset=None):
    if not html.is_file() or html.suffix.lower() not in ('.html', '.htm'):
        raise ValueError('找不到工作台 HTML 文件。')
    if not shutil.which('ffmpeg'):
        raise ValueError('请将 ffmpeg 添加到 PATH。')
    try:
        from playwright.sync_api import sync_playwright, Error
    except ImportError:
        raise ValueError('缺少 Playwright，请运行 python -m pip install playwright。') from None
    if output.exists() and (not output.is_dir() or any(output.iterdir())):
        raise ValueError('输出目录必须为空，避免覆盖或混入旧稿件。请用 --output 指定新目录。')
    output.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=output, prefix='render-') as temp:
        folder = Path(temp)
        with sync_playwright() as pw:
            ctx = browser_context(pw, folder)
            try:
                rows, clips = capture(ctx.pages[0], html, preset, folder)
            except Error as exc:
                raise RuntimeError(str(exc).splitlines()[0]) from exc
            finally:
                ctx.close()
        files = []
        for row in rows:
            png = folder / (row['stem'] + '.png')
            size = (WIDTH * SCALE, row['height'] * SCALE)
            reference = verify_media(png, expected_frames=1, expected_size=size,
                                     internal=row['frames'] > 1)
            if row['frames'] > 1:
                gif = encode(folder, row)
                verify_media(gif, expected_frames=row['frames'], expected_size=size,
                             reference=reference)
                files.append(gif)
            else:
                files.append(png)
        for clip in clips:
            verify_media(clip, expected_frames=1 if clip.suffix == '.jpg' else None)
            files.append(clip)
        # 逐个确认完成再转交，避免前几个组件已出现而后续导出失败。
        large = []
        for file in files:
            size = file.stat().st_size
            note = ''
            if size > WARN_BYTES:
                large.append(file.name)
                note = '  超过本地 5 MB 提醒值，请核对上传限制并在手机预览'
            print(f'{file.name}  {size/1e6:.2f} MB{note}')
            file.rename(output / file.name)
        (folder / '正文.html').rename(output / '正文.html')
    print(f'已导出至 {output}。仅验证了本地文件，微信上传和播放请另行预览。')
    summary = '已导出 ' + '、'.join(f'{sum(p.suffix==ext for p in files)} 张 {ext[1:].upper()}' for ext in ('.png','.gif','.jpg')) + f' 及正文.html。\n{output}'
    if large:
        summary += '\n\n以下文件体积较大，请核对上传限制。\n' + '\n'.join(large)
    return summary + '\n\n请在微信手机端预览，确认图片和动效。'


def choose_workbench():
    from tkinter import Tk, filedialog, messagebox
    root = Tk()
    root.withdraw()
    try:
        selection = filedialog.askopenfilename(
            parent=root, title='选择本期独立工作台 HTML',
            filetypes=[('独立工作台', '*.html *.htm')])
        if not selection:
            return
        html = Path(selection).resolve()
        base = html.with_name(html.stem + '-组件')
        output = base
        index = 1
        while output.exists():
            index += 1
            output = base.with_name(f'{base.name}-{index}')
        summary = export(html, output)
        messagebox.showinfo('公众号组件导出完成', summary, parent=root)
    except Exception as exc:
        messagebox.showerror('公众号组件导出失败', str(exc), parent=root)
    finally:
        root.destroy()


def main():
    if len(sys.argv) == 1 and sys.platform == 'win32':
        return choose_workbench()
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html', type=Path, help='本期独立工作台 HTML')
    parser.add_argument('--preset', help='可选的套装名称，如 garden。省略时使用稿件配置')
    parser.add_argument('--output', type=Path, help='输出目录，默认在工作台旁创建同名组件目录')
    args = parser.parse_args()
    html = args.html.resolve()
    output = (args.output or html.with_name(html.stem + '-组件')).resolve()
    try:
        export(html, output, args.preset)
    except ValueError as exc:
        parser.error(str(exc))


if __name__ == '__main__':
    try:
        main()
    except (OSError, RuntimeError, subprocess.CalledProcessError) as error:
        sys.exit(f'导出失败，{error}')
