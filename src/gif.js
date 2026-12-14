// PaperEgret · 离线 GIF89a 编码器。输入按行排列的 RGBA 字节，不修改调用方的帧。
// 透明与半透明像素先合成到白纸上，索引 255 仅用于增量帧保留上一帧的像素。
// 所有帧共用一张色表。字形边缘使用同一映射，不做逐帧随机抖动。
async function encodeLoop(frames,width,height,delayMs){
  const area=width*height;
  if(![width,height].every(n=>Number.isInteger(n)&&n>0&&n<=65535)||
     !Number.isFinite(delayMs)||delayMs<=0||delayMs>655350)
    throw new RangeError('GIF 的画幅或帧间隔无效');
  if(!Array.isArray(frames)||!frames.length||frames.some(f=>
     !ArrayBuffer.isView(f)||f.BYTES_PER_ELEMENT!==1||f.length!==area*4))
    throw new TypeError('请提供尺寸一致的 RGBA 图像帧');
  const bytes=(...v)=>Uint8Array.from(v);
  const ascii=s=>Uint8Array.from(s,c=>c.charCodeAt(0));
  const pause=()=>new Promise(resolve=>setTimeout(resolve,0));
  let nextBreak=performance.now()+24;
  // 字体、线稿等少色场景直接保留原始 RGB；复杂插画按每通道 6 位建直方图。
  const bins=1<<18, counts=new Uint32Array(bins), lookup=new Uint8Array(bins);
  const totalR=new Float64Array(bins),totalG=new Float64Array(bins),totalB=new Float64Array(bins);
  const cells=[],exact=new Map();
  const index=(r,g,b)=>((r>>2)<<12)|((g>>2)<<6)|(b>>2);
  function composite(ch,alpha){
    return alpha===255?ch:255-Math.round((255-ch)*alpha/255);
  }
  for(const src of frames){
    let last=-1;
    for(let i=0;i<src.length;i+=4){
      const a=src[i+3],r=composite(src[i],a),g=composite(src[i+1],a),b=composite(src[i+2],a);
      const p=index(r,g,b);
      if(counts[p]++===0)cells.push(p);
      totalR[p]+=r;totalG[p]+=g;totalB[p]+=b;
      if(exact.size<=255){
        const rgb=(r<<16)|(g<<8)|b;
        if(rgb!==last&&!exact.has(rgb))exact.set(rgb,exact.size);
        last=rgb;
      }
    }
    if(performance.now()>nextBreak){await pause();nextBreak=performance.now()+24}
  }
  const palette=new Uint8Array(768),useExact=exact.size<=255;
  if(useExact){
    for(const [color,n] of exact){
      palette[3*n]=color>>16;palette[3*n+1]=color>>8;palette[3*n+2]=color;
    }
  }else{
    const weights=new Float64Array(bins);
    for(const k of cells){
      const n=counts[k];
      totalR[k]/=n;totalG[k]/=n;totalB[k]/=n;
      // 压低大面积底色的影响，给少量文字和高光保留色阶。
      weights[k]=n**.72;
    }
    // 按加权方差最大方向切分颜色空间，用质心而非格子中心表示色块。
    const axis=[totalR,totalG,totalB];
    function cluster(keys){
      let w=0,r=0,g=0,b=0,rr=0,gg=0,bb=0;
      for(const k of keys){
        const v=weights[k],x=totalR[k],y=totalG[k],z=totalB[k];
        w+=v;r+=x*v;g+=y*v;b+=z*v;rr+=x*x*v;gg+=y*y*v;bb+=z*z*v;
      }
      const spread=[(rr-r*r/w)*.9,(gg-g*g/w)*1.25,(bb-b*b/w)*.78];
      const score=keys.length>1?Math.max(...spread):0;
      return {keys,score,channel:spread.indexOf(score),mean:[r/w,g/w,b/w]};
    }
    const groups=[cluster(cells)];
    while(groups.length<255){
      let i=0;
      for(let j=1;j<groups.length;j++)if(groups[j].score>groups[i].score)i=j;
      const cell=groups[i];
      if(cell.score<=0)break;
      const values=axis[cell.channel],middle=cell.mean[cell.channel];
      const lo=[],hi=[];
      for(const k of cell.keys)(values[k]<middle?lo:hi).push(k);
      if(!lo.length||!hi.length){cell.score=0;continue}
      groups[i]=cluster(lo);groups.push(cluster(hi));
      if(performance.now()>nextBreak){await pause();nextBreak=performance.now()+24}
    }
    const colors=groups.length;
    for(let i=0;i<colors;i++)palette.set(groups[i].mean.map(Math.round),3*i);
    // 再做一次质心更新，减少分区边缘的色阶跳变。随后直接查表映射全部帧。
    for(let pass=0;pass<2;pass++){
      const sums=new Float64Array(colors*4);
      for(let j=0;j<cells.length;j++){
        const k=cells[j],r=totalR[k],g=totalG[k],b=totalB[k];
        let best=Infinity,choice=0;
        for(let n=0;n<colors;n++){
          const dr=palette[3*n]-r,dg=palette[3*n+1]-g,db=palette[3*n+2]-b;
          const dist=dr*dr*.9+dg*dg*1.25+db*db*.78;
          if(dist<best){choice=n;best=dist}
        }
        lookup[k]=choice;
        const v=weights[k],offset=choice*4;
        sums[offset]+=r*v;sums[offset+1]+=g*v;sums[offset+2]+=b*v;sums[offset+3]+=v;
        if((j&8191)===8191&&performance.now()>nextBreak){await pause();nextBreak=performance.now()+24}
      }
      if(pass===0)for(let i=0;i<colors;i++){
        const w=sums[4*i+3];
        if(w)for(let ch=0;ch<3;ch++)palette[3*i+ch]=Math.round(sums[4*i+ch]/w);
      }
    }
  }

  // GIF LZW 以低位在前写入 9 至 12 位变长码。词典按「前缀码、下一个像素」
  // 直接寻址，代号区分不同词典，满 4096 项后重新起表。
  const dictionary=new Uint32Array(4096*256);
  let epoch=0;
  function lzw(pixels){
    const buf=new Uint8Array(Math.ceil(pixels.length*1.6)+32);
    let pos=0,block=0,reservoir=0,used=0,bits=9,next=258;
    buf[pos++]=8;
    block=pos++;
    function put(byte){
      buf[pos++]=byte;
      if(pos-block===256){buf[block]=255;block=pos++}
    }
    function emit(code){
      reservoir|=code<<used;used+=bits;
      while(used>=8){put(reservoir&255);reservoir>>>=8;used-=8}
      // 解码器在读到下一个前缀时才会补入上一项。
      if(next===(1<<bits)&&bits<12)bits++;
    }
    function reset(){
      emit(256);bits=9;next=258;
      if(++epoch>0xfffff){dictionary.fill(0);epoch=1}
    }
    reset();
    let prefix=pixels[0];
    for(let i=1;i<pixels.length;i++){
      const value=pixels[i],slot=(prefix<<8)|value,entry=dictionary[slot];
      if((entry>>>12)===epoch){prefix=entry&4095;continue}
      emit(prefix);
      if(next<4096)dictionary[slot]=(epoch<<12)|next++;
      else reset();
      prefix=value;
    }
    emit(prefix);emit(257);
    if(used)put(reservoir&255);
    const n=pos-block-1;
    buf[block]=n;
    if(n)buf[pos++]=0;
    return buf.slice(0,pos);
  }

  const parts=[ascii('GIF89a'),bytes(width,width>>8,height,height>>8,0xf7,0,0),palette,
    bytes(33,255,11),ascii('NETSCAPE2.0'),bytes(3,1,0,0,0)];
  const previous=new Uint8Array(area),delta=new Uint8Array(area);
  const period=Math.max(2,delayMs/10);
  for(let frame=0;frame<frames.length;frame++){
    const src=frames[frame];
    let left=width,right=-1,top=height,bottom=-1;
    for(let y=0,j=0;y<height;y++){
      for(let x=0;x<width;x++,j++){
        const i=4*j,a=src[i+3],r=composite(src[i],a),g=composite(src[i+1],a),b=composite(src[i+2],a);
        const color=useExact?exact.get((r<<16)|(g<<8)|b):lookup[index(r,g,b)];
        if(frame&&color===previous[j]){delta[j]=255;continue}
        previous[j]=delta[j]=color;
        if(x<left)left=x;if(x>right)right=x;
        if(y<top)top=y;bottom=y;
      }
    }
    // 静帧保留自身时长。更新区域内未变像素透明，移动物体留下的位置会写回底色。
    if(right<0)left=right=top=bottom=0;
    const w=right-left+1,h=bottom-top+1;
    const pixels=w===width?delta.subarray(top*width,(bottom+1)*width):new Uint8Array(w*h);
    if(w!==width)for(let y=0;y<h;y++){
      const start=(top+y)*width+left;
      pixels.set(delta.subarray(start,start+w),y*w);
    }
    const delay=Math.round((frame+1)*period)-Math.round(frame*period);
    parts.push(bytes(33,249,4,frame?5:4,delay,delay>>8,255,0,
      44,left,left>>8,top,top>>8,w,w>>8,h,h>>8,0),lzw(pixels));
    if(performance.now()>nextBreak){await pause();nextBreak=performance.now()+24}
  }
  parts.push(bytes(59));
  return new Blob(parts,{type:'image/gif'});
}
