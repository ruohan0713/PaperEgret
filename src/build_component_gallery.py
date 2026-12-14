"""生成与通用设计器共用组件和渲染器的独立组件页。"""
from render_wechat_pro import generic, SYS_DIR

def build_gallery_html():
    return generic("gallery")

if __name__ == "__main__":
    output=SYS_DIR.parent/"dist/Gallery.html"
    output.parent.mkdir(exist_ok=True)
    output.write_text(build_gallery_html(),encoding="utf-8")
    print(output)
