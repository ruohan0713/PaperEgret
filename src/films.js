// 原创循环影像。预览和下载用同一份 GIF，静止模式用高质量首帧。
// 影像只做媒体层，题签、短标题和引导在 HTML 层，便于读者长按复制。
const filmEditions=(()=>{
  const clips={
    boreal:['极光雪湖','BOREAL','summit','#194453','#84e1bc'],
    summit:['日照金山','ALPINE','bluehour','#364d69','#f6cda7'],
    silkway:['星河流萤','MILKY WAY','boreal','#302f58','#f7c9ea'],
    afterglow:['落日潮汐','GOLDEN HOUR','silkway','#733e32','#ffb375'],
    mistwood:['雾隐松林','WOODLAND','afterglow','#315650','#f4d298'],
    bluehour:['暮色初月','BLUE HOUR','mistwood','#504567','#d2aecb'],
    saturn:['行星与卫星','PLANET','moonrise','#222547','#efbd87'],
    nebulae:['旋臂星系','GALAXY','saturn','#34215b','#bc9aff'],
    moonrise:['月面日出','HORIZON','eventide','#142449','#df976b'],
    eventide:['黑洞视界','EVENT HORIZON','nebulae','#291e25','#ff8f44']
  };
  return Object.fromEntries(Object.entries(clips).map(([k,[name,en,after,dark,warm]])=>[k,{
    name,en,film:true,space:['saturn','nebulae','moonrise','eventide'].includes(k),after,
    title:name+' · 影像',tail:clips[after][0]+' · 影像',ink:'#f2f1f0',accent:warm,colors:[dark,dark,warm]
  }]));
})();
const filmCache=new Map();
// 只改 GIF 图形控制扩展里的帧间隔。按块长跳过所有 LZW 数据和颜色表，不重新量化像素。
function filmTiming(buf,rate){
  const table=flag=>flag&128?3*(2<<(flag&7)):0;
  let i=13+table(buf[10]),carry=0;
  while(i<buf.length){
    const kind=buf[i++];
    if(kind===0x3b)break;
    if(kind===0x2c){
      i+=10+table(buf[i+8]);
    }else if(kind===0x21){
      if(buf[i++]===0xf9&&buf[i]===4){
        const val=(buf[i+2]+256*buf[i+3])*rate+carry;
        const delay=Math.max(2,Math.round(val));
        buf[i+2]=delay&255;buf[i+3]=delay>>8;carry=val-delay;
      }
    }else throw Error('影像流损坏');
    while(i<buf.length&&buf[i])i+=buf[i]+1;
    i++;
  }
}
function filmAsset(key,ext){
  const id='film-'+key+'-'+ext;
  if(typeof document==='undefined')return '';
  const rate=ext==='gif'?({slow:1.7,fast:.64}[state.motion]||1):1;
  const ref=id+'-'+rate;
  if(!filmCache.has(ref)){
    const node=document.getElementById(id);
    if(!node)throw new Error('缺少内置影像 '+key);
    const raw=atob(node.textContent),buf=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)buf[i]=raw.charCodeAt(i);
    if(rate!==1)filmTiming(buf,rate);
    filmCache.set(ref,URL.createObjectURL(new Blob([buf],{type:ext==='gif'?'image/gif':'image/jpeg'})));
  }
  return filmCache.get(ref);
}
function stillFilms(s){
  return s.replace(/data-film="([a-z]+)" src="[^"]*"/g,(_,key)=>`data-film="${key}" src="${filmAsset(key,'jpg')}"`);
}
function filmBanner(key,kind,cfg,forCopy){
  const foot=kind==='foot',thumb=kind==='thumb',s=filmEditions[key],id=foot?s.after:key;
  const shot=filmEditions[id],ext=cfg.motion==='off'||thumb?'jpg':'gif',file=id+'.'+ext,t=THEMES[cfg.theme];
  const picture=forCopy?
    `<p data-wx="film-slot" style="color:${t.primary};font-size:13px;line-height:1.7;margin:9px 0;overflow-wrap:anywhere;">[插入${ext==='gif'?'动图':'静图'}] ${file} · ${shot.name}</p>`:
    `<img data-film="${id}" src="${filmAsset(id,ext)}" alt="${shot.name}" style="display:block;width:100%;height:auto;aspect-ratio:12/5;">`;
  if(thumb)return picture;
  const layout=foot?cfg.footLayout:cfg.topLayout;
  const sec=(css,body)=>`<section style="${css}">${body}</section>`;
  const p=(str,size,weight,color,font,spacing=0)=>str?`<p style="font-size:${size}px;line-height:1.45;margin:0;letter-spacing:${spacing}px;word-break:break-word;overflow-wrap:anywhere;color:${color};font-family:${font};font-weight:${weight};">${escHtml(str)}</p>`:'';
  const tag=p(foot?'FIN  /  '+shot.en:cfg.kicker,10,600,t.primary,titleFamilies.mono,1.7);
  const row=(a,b,space=12)=>sec('display:flex;align-items:center;gap:'+space+'px;',a+b);
  const headline=n=>p(foot?cfg.ending:cfg.mast,n,700,t.ink,chooseType(cfg.titleType,s),.25);
  const text=p(foot?cfg.endline:cfg.follow,13,400,t.muted,titleFamilies.sans,.2);
  const info=(size=27)=>tag+headline(size)+text;
  const caption=row(sec('flex:1;min-width:0;',headline(26)),sec('max-width:47%;text-align:right;',text));
  const strip=sec('margin:7px 0 9px;',picture);
  if(Object.hasOwn(folios,layout))return setFolio(layout,foot,cfg,{...s,en:shot.en},picture,true);
  switch(layout){
    case 'magazine':return sec('margin:0;',tag+strip+caption);
    case 'panel':return picture+sec('margin-top:11px;',row(sec('flex:1;min-width:0;',tag+headline(28)),sec('max-width:43%;text-align:right;',text)));
    case 'letter':return tag+caption+strip;
    case 'specimen':return sec('text-align:center;',tag+headline(27)+sec('margin:8px auto;width:88%;',picture)+text);
    case 'centered':return sec('text-align:center;',strip+info(25));
    case 'ticket':return sec('padding:10px;background-color:'+t.primary_soft+';',row(tag,text)+strip+headline(24));
    default:{
      const art=sec('width:53%;flex-shrink:0;',picture),words=sec('flex:1;min-width:0;',info(21));
      return layout==='left'?row(art,words):row(words,art);
    }
  }
}
