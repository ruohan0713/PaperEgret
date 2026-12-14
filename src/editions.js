// 同一主图可更换刊头、收尾的构图。套装只决定初始搭配。
const frameNames={panel:'满幅',open:'右图',left:'左图',centered:'居中',magazine:'画刊',ticket:'票根',specimen:'图鉴',letter:'扉页',...folios};
const titleFonts={auto:'随套装',song:'宋体',sans:'黑体',mono:'等宽'};
const titleFamilies={song:"Georgia,'Songti SC',SimSun,serif",sans:"'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif",mono:"Consolas,'Courier New','Microsoft YaHei',monospace"};
const directions={
  fossil:'cacao imprint nib typeset archive dispatch song',
  butterfly:'violetink palette dryflower pigments story centered song',
  tulip:'dahlia letterpress books bookmark imprintpage open song',
  shell:'porcelain exhibit oribird ruffle spread archive song',
  peacockbird:'plume marbling brushes tilework nocturne magazine song',
  jellyfish:'irisnight swatchbook lamp flourishink magazine nocturne sans',
  bonsaibird:'fog binding threadspool sewn story spread song',
  poppy:'dahlia proof easel petites imprintpage letter song',
  quartz:'violetink swatchbook brushes pigments duet magazine mono',
  globe:'cacao exhibit books typeset archive centered song',
  painter:'pool spectra quill confetti dispatch open sans',skater:'blush speed corgi pixelrun panel magazine sans',
  courier:'amber washi aero pageflip open letter sans',stargirl:'violet manga comet gemdust magazine panel song',
  cellist:'wine coda note crescendo exlibris centered song',florist:'fir tealeaf freesia seed spread specimen song',
  pilot:'sky rocket aero dash panel letter mono',detective:'umber folio quill pageflip spread ticket song',
  fox:'sun ridge pinecone fir dispatch spread song',redpanda:'rust washi cottage wheat open specimen sans',
  shiba:'amber manga corgi confetti letter left sans',kitten:'umber moka sleepy steam open centered song',
  owl:'violet typecase quill pageflip specimen letter song',otter:'lagoon brook humming seashell panel open song',
  penguin:'pool pixie kite pixelrun left centered sans',rabbit:'blush tealeaf umbrella silk magazine left song',
  espresso:'umber moka quill steam spread exlibris song',croissant:'amber washi sundae wheat dispatch left song',
  teapot:'matcha porcelain crane seed specimen open song',louvre:'noir folio kite thread letter magazine sans',
  sailor:'pool north wind seashell magazine left song',zeppelin:'sand ridge aero waypoint panel letter song',
  bonsai:'fir tealeaf crane fir exlibris spread song',vinery:'wine coda humming silk left open song',
  boreal:'lagoon ridge comet gemdust magazine centered sans',summit:'slate ridge wind fir magazine letter song',
  silkway:'irisnight eclipse comet gemdust panel magazine song',afterglow:'sun brook wind seashell magazine magazine song',
  mistwood:'fir tealeaf pinecone fir letter centered song',bluehour:'violet typecase crane seed magazine open song',
  saturn:'irisnight rocket comet gemdust nocturne magazine mono',nebulae:'violet spectra stars equinox nocturne centered sans',
  moonrise:'slate folio aero dash letter panel sans',eventide:'noir terminal comet binary magazine letter mono',
  lotus:'jade botanical koi tide specimen open song',iris:'iris ledger morpho thread letter specimen song',
  ginkgo:'amber folio ginkgo crown open letter song',plum:'rouge lantern swallow scroll letter open song',
  wisteria:'lilac botanical orchid bloomline open magazine song',citrus:'rust torn ivy thread specimen left sans',
  prism:'iris terminal prism binary panel letter mono',capsule:'sky eclipse planetary equinox ticket centered mono',
  arcade:'berry montage bokeh morse panel ticket mono',tourbillon:'amber dial golden thread magazine panel song',
  cassette:'rust sonata note crescendo ticket open sans',robot:'teal terminal clover binary left specimen sans',
  beacon:'sky north breaker waypoint magazine letter song',snow:'slate folio wind glacier magazine open song',
  lanterns:'wine lantern umbrella scroll magazine nocturne song',rail:'rust montage bokeh morse magazine ticket mono',
  jiangnan:'jade typecase swallow scroll magazine letter song',dunes:'amber ledger wind waypoint magazine centered song',
  poster:'press duotone off splice magazine ticket sans',whale:'sky coast breaker tide magazine magazine song',
  helix:'peacock terminal facet binary magazine panel mono',ribbon:'berry folio bokeh thread open specimen song',
  gyro:'pine dial stars equinox panel magazine mono',crystal:'iris ledger prism glacier specimen open song',
  wave:'lilac sonata note crescendo magazine ticket sans',folds:'rouge torn paperboat waypoint letter open song'
};
const newEditions={...floraEditions,...objectEditions,...panoramas,...sculptureEditions,...characterEditions,...storyEditions,...travelEditions,...museumEditions,...filmEditions};
for(const [key,set] of Object.entries(newEditions)){
  const [theme,head,edge,divider,front,back,type]=directions[key].split(' ');
  collections[key]={...set,theme,head,edge,divider,front,back,type,foot:key+'End'};
}
const setList=Object.entries(collections);
const chooseType=(font,edition)=>titleFamilies[font==='auto'?edition.type:font]||titleFamilies.sans;
const editionGroups={all:'全部',museum:'博物',film:'山水',space:'宇宙',people:'人物',story:'萌宠',travel:'生活',flower:'花木',vista:'绘景',object:'器物',art:'构成',tech:'科技'};
const editionGroup=k=>Object.hasOwn(museumEditions,k)?'museum':Object.hasOwn(filmEditions,k)?(filmEditions[k].space?'space':'film'):
  Object.hasOwn(characterEditions,k)?'people':Object.hasOwn(storyEditions,k)?'story':
  Object.hasOwn(travelEditions,k)?'travel':Object.hasOwn(floraEditions,k)||k==='garden'?'flower':
  Object.hasOwn(panoramas,k)&&k!=='poster'||k==='hills'?'vista':
  Object.hasOwn(sculptureEditions,k)||['poster','press','air'].includes(k)?'art':
  ['cinema5','keys','optics','record','tourbillon','cassette','arcade'].includes(k)?'object':'tech';
const editionOrder=['boreal','bonsaibird','painter','saturn','fox','tulip','summit','stargirl','butterfly','espresso','silkway','otter','mistwood','skater','nebulae','globe','peacockbird','shell','fossil','quartz','poppy','jellyfish','cellist','shiba','afterglow','teapot','pilot','moonrise','kitten','bluehour','florist','eventide','owl','detective','redpanda','courier','penguin','rabbit','croissant','sailor','louvre','zeppelin','bonsai','vinery','beacon','lotus','gyro','ribbon','rail','iris','tourbillon','wave','jiangnan','robot','ginkgo','whale','prism','poster','plum','snow','crystal','citrus','lanterns','cassette','helix','wisteria','folds','dunes','capsule','arcade',...Object.keys(collections).filter(k=>!Object.hasOwn(newEditions,k))];
function printedBanner(key,foot,cfg,s,layout,g,wrap){
  const t=THEMES[cfg.theme],family=chooseType(cfg.titleType,s),hero=foot?cfg.ending:cfg.mast,
    kicker=foot?'END / '+s.en:cfg.kicker,note=foot?cfg.endline:cfg.follow;
  const art=(open,wide=false)=>{
    if(s.wide)return s.wide(foot);
    if(key==='hills')return group(foot?'translate(-55 0)':'translate(-352 0)',peaks(g,foot));
    if(key==='press')return label(152,176,foot?'Fin':'Aa',132,t.ink,700,-8,'middle','font-family="serif"')+bob(circle(274,168,13,t.primary),0,-12,4);
    if(key==='garden')return group(foot?'translate(65 20) scale(.77)':'translate(22 19) scale(.78)',s.draw(g,foot,open));
    return s.draw(g,foot,open);
  };
  const sec=(css,inside)=>`<section style="${css}">${inside}</section>`;
  const flex=(css,inside)=>sec('display:flex;align-items:center;'+css,inside);
  const copy=(text,px,c,weight=500,ls=0,font=titleFamilies.sans,plus='')=>text?
    `<p style="margin:0;font-family:${font};font-size:${px}px;line-height:1.5;color:${c};font-weight:${weight};letter-spacing:${ls}px;overflow-wrap:anywhere;word-break:break-word;${plus}">${escHtml(text)}</p>`:'';
  const eyebrow=copy(kicker,10.5,t.primary,650,1.5,titleFamilies.mono);
  const short=copy(note,13,t.muted,400,.35);
  const large=(size,more='')=>{
    const width=Array.from(hero).reduce((n,ch)=>n+(/[a-zA-Z0-9]/.test(ch)?.63:1),0);
    const preferred=layout==='letter'&&width>=5?Math.max(20,Math.floor(136/width)):size;
    return copy(hero,Math.min(preferred,width>8?size-5:size),t.ink,700,.25,family,'text-wrap:balance;'+more);
  };
  const rule=sec('flex:1;border-top:1px solid '+t.primary_border+';','');
  const smallArt=(open=true)=>s.wide?wrap(art(open),720,300):wrap(art(open),Object.hasOwn(newEditions,key)?320:340,objectHeight());
  function objectHeight(){return Object.hasOwn(newEditions,key)?242:258}
  const image=(pct,open=true)=>sec('width:'+pct+'%;flex-shrink:0;',smallArt(open));
  const micro=copy(s.en,10,t.primary,600,1.5,titleFamilies.mono);
  const mediaLine=()=>flex('gap:10px;',eyebrow+rule+copy(foot?'FIN':'✦',12,t.primary,600,2));
  if(Object.hasOwn(folios,layout))return setFolio(layout,foot,cfg,s,smallArt(layout!=='nocturne'),!!s.wide);
  const thin='1px solid '+t.primary_border;
  if(layout==='magazine'){
    let picture;
    if(s.wide)picture=wrap(s.wide(foot),720,300);
    else{
      const inset=key==='hills'?peaks(g,foot):group('translate(368 12)',art(false));
      const w=720,h=276,back=box(0,0,w,h,0,g('page',s.colors,'d'));
      const initials=Array.from(hero.match(/[A-Z0-9]/g)||[]).slice(0,2).join('');
      const letters=foot?'Fin.':initials||chars(hero||s.en,1);
      const monogram=label(28,204,letters,foot?125:letters.length===1?178:139,s.ink,700,-4,'start','font-family="'+family+'"');
      picture=wrap(back+(key==='hills'?inset+monogram:monogram+inset),w,h);
    }
    return sec('border-bottom:1px solid '+t.rule+';padding-bottom:8px;',mediaLine()+
      sec('margin:6px 0 8px;',picture)+flex('gap:12px;',sec('flex:1;min-width:0;',large(27))+
        sec('max-width:46%;text-align:right;',short)));
  }
  if(layout==='specimen'){
    const flower=image(s.wide?68:45);
    return sec('text-align:center;padding:4px 0 6px;',flex('gap:10px;',rule+eyebrow+rule)+
      flex('justify-content:center;margin:7px 0;',flower)+large(26)+short);
  }
  if(layout==='letter'){
    return sec('padding:4px 0;',mediaLine()+
      flex('gap:10px;padding:5px 0 0;',sec('flex:1;min-width:0;',large(32)+short)+image(s.wide?45:37)));
  }
  // 横向票根，单独的齿线和印刷码。不把装饰码当成外部跳转链接。
  const marks=repeat(25,i=>box(i*5,0,fix(1+rand(i)*2.6),14,0,t.ink));
  return sec('border:'+thin+';background-color:'+t.primary_soft+';border-radius:5px;padding:12px;',
    flex('gap:12px;',sec('min-width:0;flex:1;',eyebrow+large(24,'margin:4px 0;')+short)+
      sec('width:39%;padding-left:10px;border-left:1px dashed '+t.primary_line+';',smallArt()))+
    flex('gap:10px;border-top:1px dashed '+t.primary_line+';padding-top:7px;margin-top:8px;',micro+sec('flex:1;','')+sec('width:65px',wrap(marks,125,14))));
}
