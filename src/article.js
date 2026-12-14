function recommend(a){
  const topic=a.project+' '+a.title+' '+a.digest;
  const seed=Array.from(topic).reduce((total,ch)=>(total*31+ch.codePointAt(0))>>>0,17);
  const pools=[
    [/博物|自然志|展览|标本|美术|花卉|地理/,['fossil','butterfly','tulip','shell','peacockbird','jellyfish','bonsaibird','poppy','quartz','globe']],
    [/宠物|小猫|小狗|动物|萌宠/,['fox','penguin','kitten','otter','shiba','rabbit','redpanda','owl']],
    [/动漫|卡通|漫画|二次元|角色/,['painter','stargirl','pilot','skater','detective','courier','florist']],
    [/太空|黑洞|银河|天文|行星|星球|宇宙/,['nebulae','saturn','moonrise','eventide','silkway']],
    [/旅游|旅行|户外|山水|自然|摄影|极光/,['boreal','summit','afterglow','mistwood','bluehour','sailor','zeppelin']],
    [/美食|生活|烘焙|咖啡|茶艺|建筑/,['espresso','croissant','teapot','louvre','bonsai','vinery']],
    [/剪辑|片场|电影|切片/i,['cinema5','poster','optics','rail','cassette']],
    [/芯片|显存|[CG]PU|推理|算力|量化|硬件|算子/i,['chip','prism','helix','gyro','crystal']],
    [/语音|声音|音色|播客|音乐|听书|唱歌|音频/,['cellist','record','wave','cassette','ribbon']],
    [/伴侣|数字人|艺术|绘画|设计|生图|图像|画图/,['painter','iris','garden','poster','citrus','ribbon','wisteria','plum','folds']],
    [/编程|代码|程序|Agent|智能体|员工|团队|自动化/i,['keys','robot','arcade','tourbillon','prism']],
    [/生成视频|模型|视频|全球|宇宙|大模型/i,['orbit','capsule','whale','boreal','snow','cinema5']],
    [/自然|旅游|山水|游记/,['jiangnan','hills','beacon','dunes','rail','lotus','snow']],
    [/手记|观点|阅读|文档|文字|OCR/i,['owl','courier','press','ginkgo','wisteria','air','iris','plum']]
  ];
  const match=pools.find(([re])=>re.test(topic));
  const pool=(match?match[1]:Object.keys(collections)).filter(k=>k!==INPUT.lastPreset);
  return pool[seed%pool.length];
}
const captions={
  fossil:['下一页见','感谢一起探索'],butterfly:['蝴蝶飞远了','欢迎把喜欢的段落分享给朋友'],
  tulip:['等花再开','下次见'],shell:['潮声还在','感谢读到最后'],peacockbird:['收起羽扇','留言聊聊你的发现'],
  jellyfish:['深蓝再会','我们下期见'],bonsaibird:['溪畔再见','下回想读什么？'],poppy:['花期未尽','感谢阅读'],
  quartz:['留一道光','收藏起来，慢慢读'],globe:['抵达下一站','谢谢同行'],
  painter:['画到这里','留一笔给你'],skater:['下个街角见','你想试试哪一招？'],courier:['来信已送到','期待你的回信'],
  stargirl:['摘一颗星','把喜欢的内容收藏起来'],cellist:['余音未尽','谢谢你听到最后'],florist:['送你一束花','感谢读到这里'],
  pilot:['平稳落地','下一站，想去哪里？'],detective:['线索收齐了','还有哪些细节？欢迎补充'],
  fox:['林间再会','谢谢你读到最后'],redpanda:['树梢上见','喜欢就分享给朋友'],shiba:['等你回来','评论区聊聊吧'],
  kitten:['小憩一会儿','下次继续聊'],owl:['合上这一页','欢迎收藏，慢慢读'],otter:['捡到一枚贝壳','把有用的部分带走吧'],
  penguin:['冰原再见','欢迎留言'],rabbit:['晚安，好梦','我们下期再会'],
  espresso:['刚好一杯','下次继续聊'],croissant:['趁热分享','送给爱尝鲜的朋友'],teapot:['茶还温着','说说你的感受'],
  louvre:['走出展厅','最喜欢哪一个细节？'],sailor:['靠岸了','下次一起出发'],zeppelin:['下一站见','感谢同行'],
  bonsai:['山水有约','欢迎在评论区留言'],vinery:['慢慢回味','感谢你读到最后'],
  boreal:['天光将至','我们下次见'],summit:['翻过这座山','欢迎留下你的看法'],silkway:['夜色渐深','收藏起来，留待明天'],
  afterglow:['潮声未尽','喜欢就分享给朋友'],mistwood:['雾散时见','下次想看什么？'],bluehour:['月光初上','下期见'],
  saturn:['下一站见','谢谢你一起探索'],nebulae:['星海再会','还有哪些好奇？欢迎留言'],moonrise:['晨光已至','我们下次见'],eventide:['回到地球','欢迎在评论区接着聊'],
  cinema5:['这期，收工','喜欢这篇，欢迎分享或收藏'],
  garden:['下次见','喜欢的话，留一朵小花吧'],
  chip:['本期拆解完毕','收藏起来，下次动手试试'],
  orbit:['下次再见','还有哪些问题想一起聊聊？'],
  record:['听到这里','欢迎留言，聊聊你的想法'],
  optics:['本期定格','喜欢这篇，欢迎分享'],
  keys:['本期已写完','你会怎么用？评论区聊聊'],
  hills:['山水有相逢','感谢阅读，下期再见'],
  air:['来信已送达','欢迎在评论区回信'],
  press:['谢谢你读到这里','欢迎留言交流']
};
Object.assign(captions,{
  lotus:['荷风未尽','想听你的看法'],iris:['下次再会','喜欢就留下这朵花'],ginkgo:['写到这里','收藏起来，慢慢读'],
  plum:['留一点余香','感谢读到这里'],wisteria:['下期见','欢迎把感想留在评论里'],citrus:['今天就聊到这','喜欢的话，分享给朋友'],
  prism:['拆解完毕','你还想看哪个项目？'],capsule:['顺利着陆','我们下一站见'],arcade:['本关完成','下一个项目，你来点题'],
  tourbillon:['留一点时间','感谢耐心读到最后'],cassette:['翻到另一面','下期继续聊'],robot:['暂时休息','还有什么想让我试试？'],
  beacon:['靠岸再见','欢迎把这篇分享给朋友'],snow:['山那边见','想看的项目，评论里聊'],lanterns:['夜色正好','下次再见'],rail:['到站了','下一站，想看什么？'],
  jiangnan:['后会有期','读完这篇，聊聊你的想法'],dunes:['下一程再见','把有用的内容收藏起来'],poster:['本期完','欢迎留下你的看法'],whale:['浮出水面','下次一起潜得更深'],
  helix:['拆解到这里','欢迎留言补充'],gyro:['本期收尾','下一期想看什么？'],ribbon:['谢谢你读到这里','我们下次见'],
  crystal:['留个记号','收藏起来，随时回来翻看'],wave:['收听完毕','谢谢你的陪伴'],folds:['寄给下一位','喜欢就分享给朋友']
});
function closing(key){
  const [ending,endline]=captions[key];return {ending,endline};
}
function bundle(key){
  const s=collections[key];
  const topLayout=s.front||({keys:'left',garden:'open',air:'centered',press:'open',record:'left'})[key]||'panel';
  const footLayout=s.back||({optics:'open',garden:'centered',air:'left',press:'centered',chip:'left',orbit:'centered'})[key]||'panel';
  return {preset:key,titleType:"auto",topLayout,footLayout,theme:s.theme,topBanner:key,footBanner:s.foot,hstyle:s.head,dividerStyle:s.divider,edge:s.edge,
    location:'chapters',density:.78,leadCard:'off',metricStrip:'off',resCard:'off',quoteCard:'off',emphasis:'weight'};
}
const copyFields={mast:14,kicker:22,follow:16,ending:10,endline:16};
function defaultState(){
  const a=ARTICLE,choice=INPUT.preset==='aurora'?'boreal':INPUT.preset&&Object.hasOwn(collections,INPUT.preset)?INPUT.preset:recommend(a);
  const smallTag=a.isOpenSource?'OPEN SOURCE':'FIELD NOTES';
  const short=a.project.length<=12?a.project:chars(a.project,11)+'…';
  return {...bundle(choice),size:16,weight:300,lh:'1.75',ls:'0.8px',pad:8,gap:16,headSize:19,
    align:'justify',motion:'normal',slots:'keep',mast:short,follow:'点击上方蓝字关注',kicker:smallTag,
    ...closing(choice),
    ...(a.topHeadline&&a.topHeadline.length<=14?{follow:a.topHeadline}:{}),
    ...(a.topTag&&a.topTag.length<=20?{kicker:a.topTag}:{}),...cleanConfig(a.letter)};
}
const configOptions={preset:Object.keys(collections),theme:Object.keys(THEMES),hstyle:Object.keys(heads),topBanner:Object.keys(topList),footBanner:Object.keys(footList),dividerStyle:Object.keys(divs),edge:Object.keys(edges),
  topLayout:Object.keys(frameNames),footLayout:Object.keys(frameNames),titleType:Object.keys(titleFonts),location:['chapters','ends','both'],density:[.42,.78,1],size:[15,16,17,18],weight:[300,400,500],lh:['1.65','1.75','1.88','2.0'],ls:['0px','0.5px','0.8px','1.2px'],pad:[0,4,8,12,16],gap:[12,16,20,24],headSize:[17,18,19,20,21],align:['justify','left'],motion:['off','slow','normal','fast'],slots:['keep','omit'],emphasis:['weight','color','underline'],leadCard:['off','on'],metricStrip:['off','on'],resCard:['off','on'],quoteCard:['off','on']};
function cleanConfig(candidate,includeText=true){
  if(candidate)candidate={...candidate,...(candidate.preset==='aurora'?{preset:'boreal'}:{}),
    ...(candidate.topBanner==='aurora'?{topBanner:'boreal'}:{}),...(candidate.footBanner==='auroraEnd'?{footBanner:'borealEnd'}:{})};
  const cfg={};
  for(const [k,options] of Object.entries(configOptions))if(options.includes(candidate?.[k]))cfg[k]=candidate[k];
  if(includeText)for(const [k,max] of Object.entries(copyFields))if(typeof candidate?.[k]==='string')cfg[k]=chars(candidate[k],max);
  if(!ARTICLE.metrics.length&&Object.hasOwn(cfg,'metricStrip'))cfg.metricStrip='off';
  if(!ARTICLE.topGif&&cfg.topBanner==='gif')delete cfg.topBanner;
  if(!ARTICLE.footGif&&cfg.footBanner==='gif')delete cfg.footBanner;
  return cfg;
}
const initial=()=>({...defaultState(),...cleanConfig(INPUT.preferences)});
let state=initial();
function animated(s,mode=state.motion) {
  s=wechatMarkup(s);
  if(mode==='off')return stillFilms(s).replace(/<animate(?:Transform|Motion)?\b[^>]*(?:\/>|>[\s\S]*?<\/animate(?:Transform|Motion)?>)/gi,'');
  const rate=mode==='slow'?1.7:mode==='fast'?.64:1;
  return rate===1?s:s.replace(/dur="([\d.]+)s"/g,(_,n)=>`dur="${fix(+n*rate)}s"`);
}
function slot(tag,b,t){
  return `<p data-wx="slot" style="margin:14px ${state.pad}px;font-size:13px;font-weight:400;line-height:1.65;color:${t.muted};text-align:left;overflow-wrap:anywhere;">[插入${tag}] ${escHtml(b.file)}${b.caption?'｜'+escHtml(b.caption):''}</p>`;
}
function illustration(b,t,forCopy,label){
  if(forCopy)return state.slots==='keep'?slot(label,b,t):'';
  if(!b?.previewSrc)return `<section data-wx="missing" style="margin:14px 8px;"><button class="relink" data-attach="${escHtml(b?.file)}">选择${label} · ${escHtml(b?.file)}</button></section>`;
  let src=escHtml(b.previewSrc);
  const media=b.type==='video'?`<video src="${src}" controls playsinline preload="metadata"></video>`:`<img src="${src}" alt="${escHtml(b.file)}">`;
  return `<figure>${media}${b.caption?`<figcaption>${escHtml(b.caption)}</figcaption>`:''}</figure>`;
}
function banner(kind,key,t,forCopy){
  if(!key||key==='off')return '';
  const isTop=kind==='top',ck=isTop?key:setList.find(([,s])=>s.foot===key)?.[0];
  const gif=isTop?ARTICLE.topGif:ARTICLE.footGif;
  if(key==='gif')return gif?illustration(gif,t,forCopy,isTop?'顶部动图':'文末动图'):'';
  if(!ck||!Object.hasOwn(collections,ck))return '';
  if(collections[ck].film)return `<section data-wx="film-${kind}" style="margin:${isTop?'0 0 21px':'24px 0 10px'};">${filmBanner(ck,kind,state,forCopy)}</section>`;
  return `<section data-wx="${kind}-follow" style="margin:${isTop?'0 0 21px':'24px 0 10px'};">${masthead(ck,kind)}</section>`;
}
function ornament(key,t,side='end'){
  return key==='off'?'':`<section data-wx="edge" style="margin:8px 0;">${flourish(key,t,side)}</section>`;
}
function modulePiece(b,t,forCopy,editable=false){
  const {group:k,text}=b;
  // 保留旧稿的小标题文字。已撤下的装饰统一转成现在的插画。
  const old={head:{cube3d:'facet',ribbon3d:'fold',capsule3d:'folio',filmstrip:'montage',center:'plain'},
    top:{aurora:'boreal',cinema:'cinema5',workstation:'keys',phone_follow:'air',ai_chip:'chip'},
    foot:{auroraEnd:'borealEnd',mech_keys:'savekey',clap_wrap:'wrap',star_phone:'mail',paper_plane:'mail'},
    divider:{timeline:'morse',film:'splice',wave:'tide'}};
  const key=Object.hasOwn(old[k]||{},b.key)?old[k][b.key]:b.key;
  if((k==='top'&&Object.hasOwn(topList,key))||(k==='foot'&&Object.hasOwn(footList,key)))return banner(k,key,t,forCopy);
  if(k==='head'&&Object.hasOwn(heads,key))return heading(b.num||'01',text,t,key,editable);
  if(k==='edge'&&Object.hasOwn(edges,key))return ornament(key,t);
  if(k==='divider'&&Object.hasOwn(divs,key))return divider(key,t);
  if(k==='quote')return buildQuote(text,t,editable);
  if(k==='tips')return buildTipsCard('要点',text,t,editable);
  if(k==='list')return buildNumberedList(t,editable);
  if(k==='metrics')return buildMetrics(ARTICLE.metrics,t,editable);
  return '';
}
function padPiece(s){
  return s.replace(/style="([^"]*)"/,(_,v)=>`style="${v.replace(/;$/,'')};margin-left:${state.pad}px;margin-right:${state.pad}px;"`);
}
function buildArticleHtml(forCopy=true){
  const t=THEMES[state.theme],a=ARTICLE,c=state,parts=[];
  const pStyle=`margin:0 ${c.pad}px ${c.gap}px;font-size:${c.size}px;font-weight:${c.weight};line-height:${c.lh};letter-spacing:${c.ls};color:${t.body};text-align:${c.align};word-break:break-word;`;
  const push=(s,pad=true,b=null)=>{
    if(!s)return;
    if(pad)s=padPiece(s);
    if(!forCopy&&b?.line!=null)s=s.replace(/^<(\w+)/,`<$1 data-line="${b.line}"`);
    parts.push(s);
  };
  const para=b=>push(`<p style="${pStyle}">${fmtInline(b.text,t)}</p>`,false,b);
  const ends=c.location!=='chapters'||!a.blocks.some(b=>b.type==='h2'||b.group==='head');
  push(banner('top',c.topBanner,t,forCopy));
  if(ends)push(ornament(c.edge,t,'start'));
  let i=0,n=0;
  const lead=[];
  while(a.blocks[i]?.type==='p')lead.push(a.blocks[i++]);
  if(lead.length&&c.leadCard==='on')push(buildLead(lead.map(b=>b.text),t,false),true,lead[0]);
  else lead.forEach(para);
  if(c.metricStrip==='on'&&a.metrics.length)push(buildMetrics(a.metrics,t,false));
  for(const b of a.blocks.slice(i)){
    if(b.type==='h2')push(heading(String(++n).padStart(2,'0'),b.text,t,c.hstyle),true,b);
    if(b.type==='p')para(b);
    if(b.type==='quote'){
      if(c.quoteCard==='on')push(buildQuote(b.text,t,false),true,b);
      else push(`<p style="${pStyle}font-weight:600;color:${t.ink};">${fmtInline(b.text,t)}</p>`,false,b);
    }
    if(b.type==='module')push(modulePiece({...b,num:b.group==='head'?String(++n).padStart(2,'0'):''},t,forCopy),true,b);
    if(['image','video'].includes(b.type))push(illustration(b,t,forCopy,b.type==='image'?'图片':'视频'),false,b);
  }
  if(a.resources.length||a.footnote)push(divider(c.dividerStyle,t));
  if(a.resources.length){
    if(c.resCard==='on')push(buildResources(a.resources,t,false));
    else{
      push(`<p data-wx="resources" style="margin:0 ${c.pad}px 12px;color:${t.ink};line-height:1.7;font-weight:600;font-size:15px;">项目与官方资料</p>`,false);
      a.resources.forEach(r=>push(`<p style="margin:0 ${c.pad}px 10px;line-height:1.7;font-size:13px;color:${t.muted};overflow-wrap:anywhere;">${escHtml(r).replace(/(https?:\/\/[^\s]+)/g,`<span style="color:${t.primary};">$1</span>`)}</p>`,false));
    }
  }
  if(a.footnote)push(`<p style="margin:16px ${c.pad}px 6px;font-size:12.5px;line-height:1.75;letter-spacing:.3px;color:${t.muted};text-align:justify;overflow-wrap:anywhere;">素材说明：${escHtml(a.footnote)}</p>`,false);
  if(ends)push(ornament(c.edge,t));
  push(banner('foot',c.footBanner,t,forCopy));
  return animated(parts.join('\n'));
}
