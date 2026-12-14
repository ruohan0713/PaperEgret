// 公众号公开页实测会使 SVG 渐变 id 消失，但依旧保留 fill="url(#…)"。
// 所有输出（包括组件预览、单独复制和命令行）都在本地解析画笔，发布片段不依赖任何编号。
// 仅处理内置绘图函数生成的 SVG。正文、文本代码示例与用户素材 URL 不作全局替换。
function inkAttr(tag,key,other=''){
  return new RegExp('\\s'+key+'="([^"]*)"','i').exec(tag)?.[1]??other;
}
function inkStops(body){
  return Array.from(body.matchAll(/<stop\b[^>]*>/gi), ([tag])=>{
    let hex=inkAttr(tag,'stop-color').slice(1);
    if(hex.length===3)hex=hex.replace(/./g,'$&$&');
    if(!/^[a-f\d]{6}$/i.test(hex))throw Error('画笔颜色格式不支持 '+hex);
    const t=inkAttr(tag,'offset','0');
    return {x:parseFloat(t)/(t.endsWith('%')?100:1),a:+inkAttr(tag,'stop-opacity',1),
      rgb:[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16))};
  });
}
function inkAt(stops,x){
  let i=1;
  while(i<stops.length-1&&x>stops[i].x)i++;
  const p=stops[i-1],q=stops[i]||p,t=Math.min(1,Math.max(0,(x-p.x)/(q.x-p.x||1)));
  const blend=(a,b)=>a+(b-a)*t;
  return {color:'#'+p.rgb.map((a,j)=>Math.round(blend(a,q.rgb[j])).toString(16).padStart(2,'0')).join(''),alpha:blend(p.a,q.a)};
}
const inkAlpha=a=>Math.round(a*1000)/1000;
function directInk(tag,key,ink){
  const op=key+'-opacity',a=inkAlpha(ink.alpha*Number(inkAttr(tag,op,1)));
  tag=tag.replace(new RegExp('\\s'+op+'="[^"]*"','i'),'');
  return tag.replace(new RegExp('\\s'+key+'="url\\(#[^)]*\\)"','i'),
    ` ${key}="${ink.color}"${a===1?'':` ${op}="${a}"`}`);
}
// 层层收窄半径，焦点随半径移动。高光、行星和镜头用实体色面，柔光按累计透明度分配。
function concentric(tag,brush){
  const {stops,fx,fy}=brush,cx=+inkAttr(tag,'cx',0),cy=+inkAttr(tag,'cy',0);
  const r=inkAttr(tag,'r'),rx=+(r||inkAttr(tag,'rx')),ry=+(r||inkAttr(tag,'ry'));
  if(![cx,cy,rx,ry].every(Number.isFinite)||Math.max(rx,ry)<7||!tag.endsWith('/>')||/\sfill-opacity=|\sstroke="url/.test(tag))return '';
  const n=Math.max(rx,ry)>50?20:10,alpha=+inkAttr(tag,'opacity',1),tr=inkAttr(tag,'transform');
  let body='',previous=0;
  for(let i=n;i>0;i--){
    const f=i/n,{color,alpha:a}=inkAt(stops,f-.5/n);
    const layer=previous===1?1:Math.max(0,(a-previous)/(1-previous));
    if(layer>.002)body+=oval(fix(cx+(1-f)*rx*fx),fix(cy+(1-f)*ry*fy),fix(rx*f),fix(ry*f),color,layer<.999?`opacity="${inkAlpha(layer)}"`:'');
    previous=a;
  }
  if(inkAttr(tag,'stroke'))body+=tag.replace(/ fill="[^"]+"/,' fill="none"').replace(/ (transform|opacity)="[^"]+"/g,'');
  return `<g${tr?` transform="${tr}"`:''}${alpha!==1?` opacity="${alpha}"`:''}>${body}</g>`;
}
// 无圆角的满版背景、金属机身和横线。移动的反光条只保留淡光，不重复动画。
function lightBands(tag,brush){
  const w=+inkAttr(tag,'width'),h=+inkAttr(tag,'height'),x=+inkAttr(tag,'x',0),y=+inkAttr(tag,'y',0);
  if(![w,h,x,y].every(Number.isFinite)||+inkAttr(tag,'rx',0)>0||!tag.endsWith('/>')||
      /\s(?:stroke|fill-opacity|transform|opacity)=/.test(tag)||Math.max(w,h)<56)return '';
  const vertical=brush.vertical,span=vertical?h:w,n=Math.min(52,Math.floor(span/4));
  if(n<6)return '';
  // 先铺连续的底色。低分辨率预览中相邻矢量面抗锯齿后也不会透出白缝。
  const base=brush.stops.every(s=>s.a===1)?directInk(tag,'fill',inkAt(brush.stops,.38)):'';
  return base+repeat(n,i=>{
    const t=i/n,{color,alpha}=inkAt(brush.stops,brush.diagonal ? .12+.76*t : t);
    const step=fix(span/n+(i===n-1?0:Math.min(span/n,base?3:.9)));
    return `<path d="M${fix(x+(vertical?0:w*t))} ${fix(y+(vertical?h*t:0))}h${vertical?w:step}v${vertical?step:h}h-${vertical?w:step}Z" fill="${color}"${alpha===1?'':` opacity="${inkAlpha(alpha)}"`}/>`;
  });
}
function directSvg(svg){
  const brushes=new Map();
  svg=svg.replace(/<(linearGradient|radialGradient)\b([^>]*)>([\s\S]*?)<\/\1>/gi,(_,kind,head,body)=>{
    const id=inkAttr(head,'id'),stops=inkStops(body);
    if(!id||!stops.length||brushes.has(id))throw Error('装饰画笔缺少定义或重名，已停止导出');
    const fx=Number.parseFloat(inkAttr(head,'fx','50%'))/50-1,fy=Number.parseFloat(inkAttr(head,'fy','50%'))/50-1;
    const vertical=parseFloat(inkAttr(head,'x2','100%'))===0;
    brushes.set(id,{id,stops,fx,fy,vertical,diagonal:!vertical&&parseFloat(inkAttr(head,'y2','0%'))!==0,radial:/^radial/i.test(kind)});
    return '';
  });
  // 旧模板的裁切边界与画框重合，由 SVG 视窗本身裁切。小序号牌的高光单独处理。
  svg=svg.replace(/<defs\b[^>]*>[\s\S]*?<\/defs>/gi,'')
    .replace(/\s+clip-path="url\(#[^"]+\)"/gi,'')
    .replace(/<[a-z][^<>]*\s(?:fill|stroke)="url\(#[^<>]*>/gi,tag=>{
      for(const [,key,id] of tag.matchAll(/\s(fill|stroke)="url\(#([^)]+)\)"/gi)){
        const b=brushes.get(id);
        if(!b)throw Error('装饰存在无法解析的颜色引用，已停止导出');
        if(key==='fill'){
          const rich=b.radial&&/^<(circle|ellipse)\s/i.test(tag)?concentric(tag,b):
            /^<rect\s/i.test(tag)?lightBands(tag,b):'';
          if(rich)return rich;
        }
        const sample=inkAt(b.stops,/brass$/.test(id) ? .36 : /rim$/.test(id) ? .58 : .5);
        if(b.stops.some(s=>s.a<1))sample.alpha*=.48;
        tag=directInk(tag,key,sample);
      }
      return tag;
    });
  if(/<[^<>]*(?:\s(?:id|href|xlink:href|clip-path)\s*=|url\(\s*['"]?#)|<(?:defs|linearGradient|radialGradient|clipPath)\b/i.test(svg))
    throw Error('发现依赖编号的装饰，已停止导出。请更换组件');
  return svg;
}
function wechatMarkup(html){
  return html.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi,directSvg);
}
