// 用当前浏览器采样实际 SVG 动画。将动画和标题一起栅格化，微信端只需要图片。
function packRows(){
  const frame=document.createElement('template');
  frame.innerHTML=window.getWechatCopyHtml();
  const rows=[];
  let chapter=0;
  for(const node of [...frame.content.children]){
    const key=node.dataset.wx||'';
    let label={'top-follow':'刊头','foot-follow':'文末','footer-follow':'文末','edge':'边饰','divider':'分隔'}[key];
    if(key.startsWith('h2-'))label='章节'+String(++chapter).padStart(2,'0');
    if(!label)continue;
    const name=String(rows.length+1).padStart(2,'0')+'-'+label;
    const marker=document.createElement('p');
    marker.style.cssText='font-size:14px;line-height:1.7;margin:16px 0;color:'+THEMES[state.theme].primary;
    marker.dataset.wx='art-slot';
    marker.textContent='[插入组件图片] '+name;
    node.replaceWith(marker);
    rows.push({node,name,marker});
  }
  if(frame.content.querySelector('svg'))throw Error('有图形未进入导出列表，请检查原稿标记');
  return {frame,rows};
}
function pictureEdition(){
  const {frame,rows}=packRows();
  return {html:frame.innerHTML,names:rows.map(r=>r.name)};
}
function zipFiles(items){
  // STORE 模式，媒体已压缩。使用 UTF-8 文件名，避免系统解压乱码。
  const utf=new TextEncoder(),files=[],dirs=[];
  const table=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let n=0;n<8;n++)c=(c&1)?0xedb88320^(c>>>1):c>>>1;return c>>>0});
  const head=(...fields)=>{
    const buf=[];
    for(const f of fields){
      const n=Array.isArray(f)?f[0]:f;
      buf.push(n&255,(n>>>8)&255);
      if(Array.isArray(f))buf.push((n>>>16)&255,(n>>>24)&255);
    }
    return new Uint8Array(buf);
  };
  let off=0,dir=0;
  for(const item of items){
    const name=utf.encode(item.name),v=item.bytes;
    let crc=0xffffffff;
    for(let i=0;i<v.length;i++)crc=table[(crc^v[i])&255]^(crc>>>8);
    const common=[20,2048,0,0,33,[crc^0xffffffff],[v.length],[v.length],name.length,0];
    const local=head([0x04034b50],...common);
    files.push(local,name,v);
    const info=head([0x02014b50],20,...common,0,0,0,[0],[off]);
    dirs.push(info,name);off+=local.length+name.length+v.length;dir+=info.length+name.length;
  }
  const end=head([0x06054b50],0,0,items.length,items.length,[dir],[off],0);
  return new Blob([...files,...dirs,end],{type:'application/zip'});
}
function packDownload(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
async function snapshotRow(row,{width=360,scale=2,frames=48,signal}={}){
  const host=document.createElement('div');
  host.style.cssText='position:fixed;top:0;left:-10000px;pointer-events:none;visibility:visible;background:#fff;width:'+width+'px;';
  const sheet=document.createElement('div');
  sheet.style.cssText='display:flow-root;box-sizing:border-box;overflow-wrap:anywhere;background-color:white;padding:9px 4px;line-height:1.75;font-size:14px;color:#102c3a;font-family:"PingFang SC","Microsoft YaHei",sans-serif;width:'+width+'px;';
  const art=row.node.cloneNode(true);
  art.style.margin='0';sheet.append(art);host.append(sheet);document.body.append(host);
  try{
    await document.fonts.ready;
    const W=width*scale,H=Math.ceil(sheet.getBoundingClientRect().height)*scale;
    if(H<2||W*H>1500000||sheet.scrollWidth>width+1)throw Error(row.name+' 超出画布，请缩短标题或改用其他构图');
    const canvas=document.createElement('canvas');
    canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    const roots=[...sheet.querySelectorAll('svg')].filter(el=>!el.ownerSVGElement);
    const animations=[...sheet.querySelectorAll('animate,animateTransform,animateMotion')];
    const cycle=4.8*({slow:1.7,fast:.64}[state.motion]||1);
    for(const anim of animations){
      const d=anim.getSimpleDuration(),adj=cycle/Math.max(1,Math.round(cycle/d));
      const start=anim.getAttribute('begin')||'0s';
      if(/^-?[\d.]+s$/.test(start))anim.setAttribute('begin',(parseFloat(start)*adj/d)+'s');
      anim.setAttribute('dur',adj+'s');
    }
    for(const svg of roots)svg.pauseAnimations();
    const still=sheet.cloneNode(true);
    const copies=[...still.querySelectorAll('animate,animateTransform,animateMotion')];
    const tracks=animations.map((anim,i)=>{
      const a=anim.parentNode,b=copies[i].parentNode,key=anim.getAttribute('attributeName');
      if(key==='transform')return ()=>{
        let m=new DOMMatrix();
        const list=a.transform.animVal;
        for(let j=0;j<list.numberOfItems;j++)m=m.multiply(list.getItem(j).matrix);
        b.setAttribute('transform',`matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`);
      };
      if(!['opacity','fill','stroke-dashoffset','d'].includes(key))throw Error('当前动效无法导出，请用桌面导出器');
      return ()=>b.style.setProperty(key,getComputedStyle(a).getPropertyValue(key));
    });
    copies.forEach(el=>el.remove());
    const serializer=new XMLSerializer(),stack=[];
    let diff=0,ink=0;
    const steps=tracks.length?frames:1;
    for(let i=0;i<steps;i++){
      if(signal?.aborted)throw Error('已取消');
      for(const svg of roots)svg.setCurrentTime(i*cycle/steps);
      for(const draw of tracks)draw();
      const xml=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${width} ${H/scale}"><foreignObject width="100%" height="100%">${serializer.serializeToString(still)}</foreignObject></svg>`;
      const image=new Image();
      image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
      await image.decode();
      ctx.fillStyle='white';ctx.fillRect(0,0,W,H);ctx.drawImage(image,0,0);
      const rgba=ctx.getImageData(0,0,W,H).data;
      for(let j=0;j<rgba.length;j+=4){
        if(!i&&rgba[j]+rgba[j+1]+rgba[j+2]<740)ink++;
        if(i&&!diff&&Math.abs(rgba[j]-stack[0][j])+Math.abs(rgba[j+1]-stack[0][j+1])+Math.abs(rgba[j+2]-stack[0][j+2])>20)diff++;
      }
      stack.push(rgba);
      if(i%6===5)await new Promise(r=>setTimeout(r,0));
    }
    if(!ink)throw Error(row.name+' 渲染为空，请用桌面导出器');
    if(tracks.length&&!diff)throw Error(row.name+' 未检测到运动，请用桌面导出器');
    if(steps===1)return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('静帧编码失败')),'image/png'));
    const blob=await encodeLoop(stack,W,H,Math.round(1000*cycle/steps));
    if(!blob||blob.size<128)throw Error(row.name+' 编码失败');
    return blob;
  }finally{host.remove()}
}
async function buildPack(onStep=()=>{},signal){
  const {frame,rows}=packRows(),files=[],large=[];
  const add=async(name,data)=>{
    files.push({name,bytes:new Uint8Array(await data.arrayBuffer())});
    if(data.size>5000000)large.push(name);
  };
  const ext=state.motion==='off'?'jpg':'gif';
  for(const key of selectedFilms())await add(key+'.'+ext,await (await fetch(filmAsset(key,ext))).blob());
  for(const [i,row] of rows.entries()){
    onStep(`${i+1} / ${rows.length}　正在渲染 ${row.name}`);
    const blob=await snapshotRow(row,{signal});
    if(signal?.aborted)throw Error('已取消');
    const name=row.name+(blob.type==='image/png'?'.png':'.gif');
    row.marker.textContent='[插入组件图片] '+name;
    await add(name,blob);
  }
  const html=frame.innerHTML;
  const bytes=new TextEncoder().encode('<!doctype html><meta charset="utf-8"><title>纸鹭 · 正文</title><article>'+html+'</article>');
  const guide=['纸鹭 PaperEgret  /  微信配图包','打开 正文.html 全选并复制到正文编辑框，或直接使用设计器的复制图片版按钮。','将每个文件名标记整行替换为同名本地原图。原稿图片、视频、封面另选。','标题、摘要、作者请单独填写。保存草稿，重新打开，手机预览一整轮，核对颜色和动画并清除占位标记。','',...files.map(f=>f.name)].join('\r\n');
  const archive=zipFiles([...files,{name:'正文.html',bytes},{name:'使用说明.txt',bytes:new TextEncoder().encode(guide)}]);
  return {files,html,archive,large};
}
let packRun;
function packGuide(){
  const job=new AbortController();
  packRun?.abort();packRun=job;
  dialog.addEventListener('close',()=>job.abort(),{once:true});
  modal('发布图片版',`<p>把刊头、章节、边饰、分隔和文末渲染成 GIF 或 PNG，保留可编辑正文。独立影像也会装入 ZIP。</p><div id="pack-stage" role="status">正在准备…</div><div id="pack-list"></div><p class="hint">下载后解压。在公众号后台粘贴正文，按每个标记插入同名原图。保存后请用微信手机预览，确认播放、深色模式与版面。</p>`,'取消生成');
  const stage=$('#pack-stage'),list=$('#pack-list'),urls=[];
  dialog.addEventListener('close',()=>urls.forEach(url=>URL.revokeObjectURL(url)),{once:true});
  buildPack(s=>stage.textContent=s,job.signal).then(({files,html,archive,large})=>{
    if(job.signal.aborted||!stage.isConnected)return;
    stage.textContent=`已生成 ${files.length} 张原图 · ${(archive.size/1e6).toFixed(2)} MB`+(large.length?'　大文件请核对上传限制　'+large.join('、'):'');
    for(const f of files){
      const url=URL.createObjectURL(new Blob([f.bytes],{type:f.name.endsWith('.gif')?'image/gif':f.name.endsWith('.png')?'image/png':'image/jpeg'}));
      urls.push(url);
      const item=document.createElement('a');item.href=url;item.download=f.name;
      const img=document.createElement('img');img.src=url;img.alt=f.name;
      item.append(img,document.createTextNode(f.name));list.append(item);
    }
    const confirm=$('#confirm');
    if(files.length){
      const get=document.createElement('button');get.className='btn';get.textContent='1. 下载 ZIP';get.id='pack-zip';
      get.onclick=()=>packDownload(archive,'PaperEgret-发布图片.zip');confirm.before(get);
    }
    confirm.textContent=files.length?'2. 复制图片版正文':'复制正文';
    confirm.onclick=()=>clipboard(html,files.length?'已复制正文，请按标记插入原图':'已复制正文');
  }).catch(err=>{
    if(!job.signal.aborted&&stage.isConnected){
      stage.textContent='生成未完成　'+err.message+'。可用工具包的 export_media.py 导出。';
      $('#confirm').textContent='关闭';
    }
  });
}
