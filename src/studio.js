// 交互层。只在本地读取文件。独立工作台从启动前的干净模板导出。
const template='<!doctype html>\n'+document.documentElement.outerHTML;
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const icons={
  undo:'M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12',redo:'m15 5 5 5-5 5m5-5H10a6 6 0 0 0 0 12',
  folder:'M3 19V5h7l2 3h9v4M3 19l3-8h16l-3 8Z',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',upload:'M12 16V4M7 9l5-5 5 5M4 15v5h16v-5',
  image:'M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h.1',layers:'m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5',text:'M4 5h16M4 10h16M4 15h12M4 20h8',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',spark:'M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3ZM19 2v6m-3-3h6m-2 11v4m-2-2h4',
  pen:'m15 5 4 4M4 15l12-12a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1Zm-1 6 3-3M14 21h7',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  plus:'M5 12h14M12 5v14',down:'m6 9 6 6 6-6',check:'M4 12l5 5L20 6',up:'m5 14 7-7 7 7M5 3h14M12 7v14',
  bottom:'m5 10 7 7 7-7M5 21h14M12 17V3',eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 0 1 6 0',
  moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',expand:'M3 9V3h6M15 3h6v6m0 6v6h-6m-6 0H3v-6',
  copy:'M9 9h12v12H9zM15 6V3H3v12h3',sliders:'M3 6h6M13 6h8M9 4h4v4H9zM3 12h11m4 0h3M14 10h4v4h-4zM3 18h3m4 0h11M6 16h4v4H6z',
  type:'M3 8V4h18v4m-9-4v16M8 20h8',shuffle:'M3 6h3c4 0 8 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-4m4-5q2-3 4-3h3m-3-3 3 3-3 3',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',window:'M3 4h18v16H3zM3 9h18M8 9v11',
  video:'M3 6h12v12H3zM15 10l6-4v12l-6-4z',quote:'M4 6h6v7l-4 5H4l3-6H4zM14 6h6v7l-4 5h-2l3-6h-3z',
  clipboard:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8m-8 4h5',saved:'M19 16a4 4 0 0 0-1-8 7 7 0 0 0-13 1 4 4 0 0 0 1 8m2-3 3 3 5-5',
  top:'M3 4h18v16H3zM3 10h18M7 7h5',end:'M3 4h18v16H3zM3 14h18m-14 3h5',minus:'M4 12h16',x:'M6 6l12 12M18 6 6 18',
  reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',no:'M20 12a8 8 0 1 1-16 0a8 8 0 0 1 16 0M6 6l12 12'
};
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const pressed=x=>`aria-pressed="${!!x}"`;
const active=(sel,fn,attr='aria-pressed')=>$$(sel).forEach(el=>el.setAttribute(attr,String(fn(el))));
const txt=(el,s)=>{$(el).textContent=s};
const projectName=file=>file.replace(/\.(md|markdown|txt|json)$/i,'').split(/公众号|推文正文/)[0];
const indexKey='PaperEgret.1:'+location.pathname+':'+(INPUT.revision||'0');

let timer,saveTimer,lastEdit=0,editKey='',historyBack=[],historyNext=[],favorites=[],openStyle=false;
const ui={tab:INPUT.mode==='gallery'?'library':'styles',prop:'design',cat:'top',width:400,full:false,dark:false,paste:false,still:false,more:false,letter:false,pane:'canvas',section:-1};
const source=$('#source'),dialog=$('#dialog');
function toMarkdown(a){
  return ['# '+a.title,'作者：'+a.author,'摘要：'+a.digest,
   a.metrics?.length?'数据卡：'+a.metrics.map(m=>m.val+'｜'+m.label).join('；'):'',
   ...a.blocks.map(b=>b.file?'['+(b.type==='image'?'图片':'视频')+'：'+b.file+'｜'+b.caption+']':
    b.type==='h2'?'## '+b.text:b.type==='quote'?'> '+b.text:b.text),
   a.resources?.length?'项目与官方资料：':'',...(a.resources||[]),a.footnote?'素材说明：'+a.footnote:''].filter(Boolean).join('\n\n');
}
const missing=new Set();
let raw=INPUT.raw??toMarkdown(ARTICLE),project=INPUT.project||ARTICLE.project||'',
  sources=INPUT.sources||Object.fromEntries((ARTICLE.assets||[]).map(f=>[f.file,f.src]));
const original={raw,project,sources,config:{...state}};
function toast(s){
  txt('#toast',s);$('#toast').classList.add('on');clearTimeout(timer);
  timer=setTimeout(()=>$('#toast').classList.remove('on'),3100);
}
function snapshot(){return {raw,project,sources,config:{...state}}}
function checkpoint(k=''){
  if(!k||editKey!==k||Date.now()-lastEdit>1050){
    historyBack.push(snapshot());if(historyBack.length>60)historyBack.shift();
  }
  lastEdit=Date.now();editKey=k;historyNext=[];
}
function cleanPaths(data){
  const clean=Object.create(null);
  for(const [name,p] of Object.entries(data||{})){
    // 浏览器选择的本地文件不能跨会话复用。保留首尾动图和封面的文件名，重开时显示待关联。
    if((p===''||typeof p==='string'&&p.startsWith('blob:'))&&name===safeName(name)&&
       /(?:顶部|文末).*\.gif$|封面.*\.(?:png|webp|jpe?g)$/i.test(name))clean[name]='';
    if(typeof p==='string'&&/^(images|videos|media|01-封面|02-(?:官方)?图片|03-(?:官方演示)?(?:视频|音频))(?:\/[^/\\:?#]+)+$/.test(p)&&!/(?:^|\/)\.{1,2}(?:\/|$)|%(?:2e|5c|2f)/i.test(p))clean[safeName(name)]=p;
  }return clean;
}
function stored(){
  const used=new Set(ARTICLE.assets.map(a=>a.file));
  return {version:5,raw,project,sources:cleanPaths(Object.fromEntries(Object.entries(sources).filter(([k])=>used.has(k)))),config:{...state}};
}
function swap(snap){
  missing.clear();raw=snap.raw;project=snap.project||'';sources=snap.sources||{};
  ARTICLE=parseMD(raw,project,sources);
  state={...defaultState(),...cleanConfig(snap.config)};
  source.value=raw;raw=source.value;editKey='';
}
function saveNow(){
  clearTimeout(saveTimer);
  try{
    localStorage.setItem(indexKey,JSON.stringify({...stored(),favorites}));
    $('#saved').innerHTML=icon('saved')+'已存本机';
  }catch{txt('#saved','请导出工作台留存')}
}
function persist(){
  clearTimeout(saveTimer);saveTimer=setTimeout(saveNow,250);
}
try{
  const draft=JSON.parse(localStorage.getItem(indexKey)||'null');
  if(draft?.version===5&&typeof draft.raw==='string'){
    swap({...draft,sources:cleanPaths(draft.sources)});
    favorites=(draft.favorites||[]).map(f=>({name:chars(f.name,22),style:cleanConfig(f.style,false)}));
    $('#saved').innerHTML=icon('saved')+'已恢复本机编辑';
  }else txt('#saved','本地编辑');
}catch{txt('#saved','本地编辑')}
source.value=raw;raw=source.value;
window.addEventListener('pagehide',()=>{if(saveTimer)saveNow()});
function undo(back=true){
  const stack=back?historyBack:historyNext;
  if(!stack.length)return;
  (back?historyNext:historyBack).push(snapshot());
  swap(stack.pop());sync();persist();
}
function change(values,where,fast=false){
  checkpoint(fast?Object.keys(values)[0]:'');
  if(values.preset&&values.preset!==state.preset){
    const old=closing(state.preset),after=closing(values.preset);
    for(const field of ['ending','endline'])if(state[field]===old[field]&&!Object.hasOwn(values,field))state[field]=after[field];
  }
  Object.assign(state,values);
  if(fast){preview();markHistory()}else sync();
  if(where)jump(where,true);
  persist();
}
function setTab(tab){
  ui.tab=tab;active('[data-tab]',b=>b.dataset.tab===tab,'aria-selected');
  $$('.pane').forEach(p=>p.hidden=p.id!==tab);
  $('#left').scrollTop=0;
  if(tab==='assets')assets();
  if(tab==='library')library();
  if(tab==='styles')renderFavorites();
}
function setPane(k){
  ui.pane=k;document.body.dataset.pane=k;active('[data-pane]:not(body)',b=>b.dataset.pane===k);
}
ui.group='all';
const matchWords=(word,terms)=>terms.filter(Boolean).join(' ').toLowerCase().includes(word.trim().toLowerCase());
$('#find-set').oninput=()=>filterGrid(ui.group);
function filterGrid(name){
  ui.group=name;
  active('[data-edition]',el=>el.dataset.edition===name);
  const shown=$$('#presets button').filter(el=>{
    const k=el.dataset.preset,s=collections[k];
    el.hidden=name!=='all'&&editionGroup(k)!==name||!matchWords($('#find-set').value,[s.name,s.en,k,s.title,s.tail,editionGroups[editionGroup(k)],heads[s.head],edges[s.edge],divs[s.divider],s.film?'gif 写实 动图':'']);
    return !el.hidden;
  });
  txt('#total-sets',shown.length);
  $('#compare').disabled=!shown.length;
  $('[data-do=next]').disabled=!shown.length;
  $('#empty-search').hidden=!!shown.length;
}
function presetGrid(){
  $('#design-filter').innerHTML=Object.entries(editionGroups).map(([k,n])=>`<button data-edition="${k}">${n}</button>`).join('');

  $('#presets').innerHTML=editionOrder.map(key=>[key,collections[key]]).map(([key,s])=>`<button class="set" data-preset="${key}" aria-label="${s.name}" title="${s.title} · ${heads[s.head]} · ${s.tail}"><span class="art ${s.wide?'land':''}">${animated(masthead(key,'thumb'),'off')}${s.film?'<span class="film-label">GIF</span>':''}</span><span class="check">${icon('check')}</span><span class="preset-name">${s.name}<span class="dots">${[s.ink,s.colors[2],s.accent].map(c=>`<i style="background:${c}"></i>`).join('')}</span></span></button>`).join('');
  for(const img of $$('#presets img[data-film]')){
    const card=img.closest('button'),still=img.src;
    const play=()=>{if(state.motion!=='off')img.src=filmAsset(img.dataset.film,'gif')};
    const pause=()=>{img.src=still};
    card.onmouseenter=play;card.onfocus=play;card.onmouseleave=pause;card.onblur=pause;
  }
  filterGrid('all');
}
const proof=$('#proof');
let trio=[],proofCursor=0;
function proofKeys(){
  const keys=$$('#presets button').filter(b=>!b.hidden).map(b=>b.dataset.preset);return keys.length?keys:editionOrder;
}
function compare(next=false){
  const keys=proofKeys();
  if(!next)proofCursor=0;
  if(!next&&ui.group==='all'&&!$('#find-set').value)trio=[...new Set([state.preset,'boreal','painter','saturn','lotus'])].slice(0,3);
  else {
    if(keys.length<3){
      trio=[...keys,...editionOrder.filter(k=>!keys.includes(k)&&(!next||!trio.includes(k)))].slice(0,3);
      proofRender();if(!proof.open)proof.showModal();return;
    }
    const rest=keys.filter(k=>!trio.includes(k));
    trio=Array.from({length:3},(_,i)=>(rest.length>=3?rest:keys)[(proofCursor+i)%(rest.length>=3?rest.length:keys.length)]);
    proofCursor=(proofCursor+3)%keys.length;
  }
  proofRender();
  if(!proof.open)proof.showModal();
}
function proofCard(key,i){
  const before=state;
  try{
    const fresh=bundle(key),s=collections[key];
    state={...state,...fresh};
    for(const k of ['ending','endline'])if(before[k]===closing(before.preset)[k])state[k]=closing(key)[k];
    const theme=THEMES[fresh.theme],title=ARTICLE.blocks.find(b=>b.type==='h2')?.text||'第一节',
      para=ARTICLE.blocks.find(b=>b.type==='p')?.text||'';
    const selection=editionOrder.map(k=>`<option value="${k}" ${k===key?'selected':''}>${collections[k].name}</option>`).join('');
    const content=animated(banner('top',key,theme,false)+
      (para?`<p style="font-size:15px;color:${theme.body};margin:16px 0;line-height:1.8;text-align:justify">${fmtInline(chars(para,66)+(Array.from(para).length>66?'…':''),theme)}</p>`:'')+
      heading('01',title,theme,s.head)+divider(s.divider,theme)+banner('foot',s.foot,theme,false));
    return `<section class="proof-sample"><div class="proof-toolbar"><select data-proof-col="${i}" aria-label="第 ${i+1} 栏的套装">${selection}</select><button class="btn" data-choose="${key}">应用这套</button></div><div class="page-sample">${content}</div></section>`;
  }finally{state=before}
}
function proofRender(){
  $('#proof-body').innerHTML=`<div class="proof-title"><h2>同稿对比</h2><small>本地节选 · 刊头、第一节与落款</small><button class="link" data-do="again">${icon('shuffle')}再看三套</button><button class="icon" data-do="dismiss" aria-label="关闭">${icon('x')}</button></div><div class="trio">${trio.map(proofCard).join('')}</div>`;
}
proof.addEventListener('change',e=>{
  if(e.target.dataset.proofCol!=null){
    const i=+e.target.dataset.proofCol;trio[i]=e.target.value;
    e.target.closest('.proof-sample').outerHTML=proofCard(trio[i],i);
  }
});
function renderFavorites(){
  $('#favorite').innerHTML=favorites.map((f,i)=>`<div class="line"><i class="dot" style="background:${THEMES[f.style.theme]?.primary||'#434343'}"></i><div>${escHtml(f.name)}</div><button class="link" data-fav="${i}">应用</button><button class="icon" title="移除此搭配" data-delete="${i}">${icon('x')}</button></div>`).join('');
}
function markHistory(){$('#undo').disabled=!historyBack.length;$('#redo').disabled=!historyNext.length}
function canvasSize(){
  if(!$('#paper'))return;
  $('#paper').style.width=ui.width+'px';
  $('#canvas').style.setProperty('--pw',ui.width/2+'px');
  $('#canvas').classList.toggle('tight',$('#viewport').clientWidth<ui.width+174);
  active('[data-width]',b=>+b.dataset.width===ui.width);
}
new ResizeObserver(canvasSize).observe($('#viewport'));
function lostMedia(el){
  if(!el?.matches?.('img,video'))return;
  const src=el.getAttribute('src');
  if(!src)return;
  missing.add(src);
  const item=ARTICLE.assets.find(a=>a.src===src);
  const holder=el.closest('figure');
  if(holder){
    const btn=document.createElement('button');btn.dataset.do='dir';btn.className='relink';
    btn.textContent='重新关联素材文件夹 · '+(item?.file||el.alt||'本地素材');
    el.replaceWith(btn);
  }else{
    el.hidden=true;
    const info=el.closest('.line')?.querySelector('small');if(info)info.textContent=(item?.kind||'素材')+' · 待关联';
  }
}
document.addEventListener('error',e=>lostMedia(e.target),true);
function filmDownload(key,label=''){
  const ext=state.motion==='off'?'jpg':'gif';
  return `<a class="film-download" href="${filmAsset(key,ext)}" download="${key}.${ext}" title="${key}.${ext}">↓ ${label||filmEditions[key].name} ${ext.toUpperCase()}</a>`;
}
function selectedFilms(){
  const items=[['top',state.topBanner],...ARTICLE.blocks.filter(b=>b.type==='module').map(b=>[b.group,b.key]),['foot',state.footBanner]];
  const ids=items.map(([group,id])=>{
    if(group==='top')return id==='aurora'?'boreal':Object.hasOwn(filmEditions,id)?id:null;
    if(group==='foot')return setList.find(([,s])=>s.film&&s.foot===(id==='auroraEnd'?'borealEnd':id))?.[1].after;
  });
  return [...new Set(ids.filter(Boolean))];
}
function downloadPanel(){
  const ids=selectedFilms(),panel=$('#film-hint');
  panel.hidden=!ids.length;
  panel.innerHTML=ids.length?'复制只带影像标记，粘贴后请在微信插入原图。<div id="film-links">'+ids.map(k=>filmDownload(k)).join('')+'</div>':'';
}
function preview(){
  txt('#project',ARTICLE.project);
  document.title=ARTICLE.project+' · 纸鹭 PaperEgret';
  $('#sample').hidden=INPUT.mode!=='studio'||raw!==original.raw;
  txt('#wordcount','正文 '+ARTICLE.wordCountWx+' 字');
  txt('#counting','正文 '+ARTICLE.wordCountWx+' 字 · 摘要 '+Array.from(ARTICLE.digest).length+' 字');
  $('#paper-info').hidden=ui.paste||!ARTICLE.title&&!ARTICLE.author;
  txt('#paper-title',ARTICLE.title);
  txt('#byline',ARTICLE.author);
  $('#byline').hidden=!ARTICLE.author;
  const view=$('#viewport'),body=$('#paper-body'),scroll=view.scrollTop;
  const atEnd=scroll>0&&view.scrollHeight-view.clientHeight-scroll<4;
  const content=document.createElement('template');
  const html=buildArticleHtml(ui.paste);
  content.innerHTML=ui.still?animated(html,'off'):html;
  // 同一批媒体仅更新图注。保持视频在文档中，防止编辑、变色或切换模式时重新加载。
  const before=Array.from(body.querySelectorAll(':scope > figure'));
  const after=Array.from(content.content.querySelectorAll('figure'));
  const url=f=>f.firstElementChild.getAttribute('src');
  if(before.length&&before.length===after.length&&after.every((f,i)=>url(f)===url(before[i]))){
    for(const item of Array.from(body.childNodes))if(item.tagName!=='FIGURE')item.remove();
    let i=0;
    for(const item of Array.from(content.content.childNodes)){
      if(item.tagName!=='FIGURE')body.insertBefore(item,before[i]||null);
      else{
        const still=before[i++];
        still.querySelector('figcaption')?.remove();
        if(item.lastElementChild.tagName==='FIGCAPTION')still.append(item.lastElementChild);
        if(item.dataset.line)still.dataset.line=item.dataset.line;
      }
    }
  }else{
    for(const f of after)if(missing.has(url(f)))lostMedia(f.firstElementChild);
    body.replaceChildren(content.content);
  }
  view.scrollTop=atEnd?view.scrollHeight:scroll;
  $('#preview-msg').hidden=!ui.paste&&!ui.still;
  txt('#preview-msg',ui.still?'停播模拟 · 退出模拟':'本地粘贴预览 · 返回文章');
  txt('#still',ui.still?'退出停播模拟':'模拟停播');
  $('#still').setAttribute('aria-pressed',String(ui.still));
  $('#paper').classList.toggle('dark',ui.dark);$('#canvas').classList.toggle('night',ui.dark);
  for(const k of ['paste','dark','full'])active(`[data-do="${k}"]`,()=>ui[k]);
  downloadPanel();canvasSize();
}
function jump(where,first=false){
  const view=$('#viewport'),h=$$('#paper-body [data-wx^="h2-"]');
  if(where==='start'){view.scrollTop=0;ui.section=-1;return}
  if(where==='end'){view.scrollTop=view.scrollHeight;return}
  if(where==='chapter'){
    if(!h.length){toast('在文稿中用 ## 添加章节');return}
    ui.section=first?0:(ui.section+1)%h.length;
    const y=h[ui.section].getBoundingClientRect().top-view.getBoundingClientRect().top;
    view.scrollTop+=y-60;
  }
}
const titleRow=(title,right='')=>`<div class="section-title"><h3>${title}</h3>${right}</div>`;
const seg=(key,values,labels=[],extra='')=>`<div class="seg ${extra}">${values.map((v,i)=>`<button data-cfg="${key}" data-val="${v}" ${pressed(v===state[key])}>${labels[i]||v}</button>`).join('')}</div>`;
const row=(title,control)=>`<div class="row"><label>${title}</label>${control}</div>`;
const showGif=k=>k==='topBanner'?!!ARTICLE.topGif:!!ARTICLE.footGif;
const select=(key,values,title,where,ico)=>`<div class="row"><button class="key" data-jump="${where}" title="跳至预览位置">${icon(ico)}${title}</button><select aria-label="${title}" data-select="${key}">${Object.entries(values).filter(([v])=>v!=='gif'||showGif(key)).map(([v,n])=>`<option value="${v}" ${state[key]===v?'selected':''}>${n}</option>`).join('')}</select></div>`;
const textField=(key,title)=>row(title,`<input aria-label="${title}" data-text="${key}" class="input" value="${escHtml(state[key])}" maxlength="${copyFields[key]}">`);
const toggle=(k,t,disabled=false)=>row(t,`<button role="switch" class="switch" aria-label="${t}" data-switch="${k}" aria-checked="${state[k]==='on'}" ${disabled?'disabled':''}><i></i></button>`);
const sideAction=(act,name)=>`<button class="link grey" data-do="${act}">${name}</button>`;
function properties(){
  active('[data-prop]',b=>b.dataset.prop===ui.prop,'aria-selected');
  let theme=THEMES[state.theme],keys=Object.keys(THEMES);
  const palette=keys.map(k=>`<button data-cfg="theme" data-val="${k}" style="--chip:${THEMES[k].primary}" title="${THEMES[k].name}" aria-label="${THEMES[k].name}" ${pressed(state.theme===k)}>${icon('check')}</button>`).join('');
  const section=(html)=>`<div class="group">${html}</div>`;
  const edgeButtons=Object.entries(edges).map(([k,n])=>`<button class="edge" data-cfg="edge" data-val="${k}" ${pressed(state.edge===k)}><span>${k==='off'?icon('no'):animated(flourish(k,theme,'icon'),'off')}</span>${n}</button>`).join('');
  const description=ARTICLE.metrics.length?`数据行（${ARTICLE.metrics.length} 项）`:'数据行（原稿未提供）';
  $('#right').innerHTML=ui.prop==='design'?
    section(titleRow('文章配色',`<span class="fine">${theme.name}</span>`)+`<div class="swatches">${palette}</div>`)+
    section(titleRow('场景与标题',sideAction('letter',ui.letter?'收起文案':'编辑文案'))+
      select('topBanner',topList,'顶部引导','start','top')+
      (Object.hasOwn(collections,state.topBanner)?row('刊头构图',seg('topLayout',Object.keys(frameNames),Object.values(frameNames),'layouts')):'')+
      (ui.letter?`<div class="details">${textField('mast','刊头短标题')}${textField('kicker','栏目名')}${textField('follow','关注引导')}</div>`:'')+
      row('刊头字体',seg('titleType',Object.keys(titleFonts),Object.values(titleFonts),'typefaces'))+
      select('hstyle',heads,'章节标题','chapter','type')+select('dividerStyle',divs,'分隔线','end','minus')+
      select('footBanner',footList,'文末收尾','end','end')+
      (setList.some(([,s])=>s.foot===state.footBanner)?row('文末构图',seg('footLayout',Object.keys(frameNames),Object.values(frameNames),'layouts')):'')+
      (ui.letter?`<div class="details">${textField('ending','收尾标题')}${textField('endline','收尾引导')}</div><p class="hint">短标题、栏目名与收尾标题用于新套装。微信原生文章标题另行复制。</p>`:''))+
    section(titleRow('边角点缀',`<span class="fine">${edges[state.edge]}</span>`)+`<div class="edge-grid">${edgeButtons}</div>`+
      (state.edge==='off'?'':row('位置',seg('location',['chapters','ends','both'],['章节','首尾','两处']))+row('浓淡',seg('density',[.42,.78,1],['轻淡','适中','浓郁']))))+
    section(titleRow('动效节奏',`<button class="link grey" data-do="replay">${icon('reset')}重播</button>`)+seg('motion',['off','slow','normal','fast'],['静止','舒缓','标准','轻快'],'fullrow')):
    section(titleRow('正文文字',sideAction('type-reset','还原默认'))+
      row('字号',seg('size',[15,16,17,18],['15','16 px','17','18']))+
      row('字重',seg('weight',[300,400,500],['纤细','常规','中等']))+
      row('行距',seg('lh',['1.65','1.75','1.88','2.0']))+
      row('字间距',seg('ls',['0px','0.5px','0.8px','1.2px'],['0','0.5','0.8','1.2']))+
      row('段后距',seg('gap',[12,16,20,24]))+row('两端缩进',seg('pad',[0,4,8,12,16]))+
      row('对齐',seg('align',['justify','left'],['两端对齐','左对齐'])))+
    section(titleRow('标题与强调')+row('小标题字号',seg('headSize',[17,18,19,20,21]))+row('重点词',seg('emphasis',['weight','color','underline'],['加粗','主色','底线'])))+
    section(titleRow('可选正文编排',sideAction('simple','全部关闭'))+toggle('leadCard','导语缩进')+toggle('metricStrip',description,!ARTICLE.metrics.length)+toggle('quoteCard','金句摘录')+toggle('resCard','资料索引')+'<p class="hint">只显示原稿中写明的数据。正文统计不含封面、摘要、图片说明与文末资料。</p>');
  $('#slot-options').innerHTML=seg('slots',['keep','omit'],['保留素材占位','跳过原稿图视频']);
  txt('#slot-hint',state.slots==='keep'?'图片、视频用文件名标记位置，粘贴后在微信里插入。':'只复制排版正文和内联装饰，图片、视频请另行插入。');
}
function sync(){
  markHistory();preview();properties();
  active('[data-preset]',b=>b.dataset.preset===state.preset);
  if(ui.tab==='library')library();
  if(ui.tab==='assets')assets();
  if(ui.tab==='styles')renderFavorites();
}

const categories={top:'刊头',head:'章节',foot:'文末',edge:'边角',divider:'分隔',body:'摘录'};
const kinds={top:topList,head:heads,foot:footList,edge:edges,divider:divs};
const assignments={top:'topBanner',head:'hstyle',foot:'footBanner',edge:'edge',divider:'dividerStyle'};
const jumps={titleType:'start',topLayout:'start',footLayout:'end',topBanner:'start',footBanner:'end',hstyle:'chapter',headSize:'chapter',dividerStyle:'end',leadCard:'start',metricStrip:'start',resCard:'end'};
function pieceFor(key){
  const a=ARTICLE,group=ui.cat==='body'?key:ui.cat;
  let text=group==='head'?a.blocks.find(b=>b.type==='h2')?.text||'在这里写小标题':group==='tips'?a.digest:a.blocks.find(b=>b.type==='quote')?.text;
  return {key,group,text:text||'在这里写一句想强调的话'};
}
function library(){
  const t=THEMES[state.theme],cat=ui.cat;
  const items=kinds[cat]||{quote:'引号金句',tips:'要点摘录',...(ARTICLE.blocks.some(b=>b.type==='h2'||b.group==='head')?{list:'章节清单'}:{}),...(ARTICLE.metrics.length?{metrics:'原稿数据'}:{})};
  $('#library').innerHTML=`<div class="section-title"><h2>组件库 <small>${Object.keys(items).filter(k=>!['off','gif'].includes(k)).length}</small></h2><span class="fine">可单独复制或插入原稿</span></div>
    <div class="filters">${Object.entries(categories).map(([k,v])=>`<button data-cat="${k}" ${pressed(cat===k)}>${v}</button>`).join('')}</div>`+
    '<input type="search" class="seek" id="find-part" aria-label="搜索组件" placeholder="在当前分类搜索名称或关键字">'+
    Object.entries(items).sort(([a],[b])=>{
      const order=cat==='top'?editionOrder:cat==='foot'?editionOrder.map(k=>collections[k].foot):null;
      const pos=k=>order?.includes(k)?order.indexOf(k):999;
      return pos(a)-pos(b);
    }).filter(([k])=>k!=='off'&&(k!=='gif'||showGif(assignments[cat]))).map(([key,n])=>{
      const current=state[assignments[cat]]===key;
      const part=modulePiece(pieceFor(key),t,false,true);
      const shot=part.match(/data-film="([a-z]+)"/)?.[1],base=cat==='top'?key:cat==='foot'?setList.find(([,s])=>s.foot===key)?.[0]:'';
      const words=[n,key,shot?'gif 写实 动图':'',base?editionGroups[editionGroup(base)]:'',collections[base]?.name].join(' ');
      return `<div class="component" data-search="${escHtml(words)}"><div class="comp-stage" id="module-${key}">${animated(part)}</div><div class="flex ends comp-controls"><b title="${n}">${n}</b><div class="flex">${shot?filmDownload(shot,state.motion==='off'?'静图':'原图'):''}${cat==='body'?'':`<button class="mini ${current?'active':''}" data-apply="${key}">${current?'已用':'应用'}</button>`}${key!=='gif'?`<button class="mini" data-insert="${key}">插入</button><button class="link" data-part="${key}" title="复制模块">${icon('copy')}</button>`:''}</div></div></div>`;
    }).join('');
  const finder=$('#find-part');
  finder.value=ui.findPart||'';
  finder.oninput=()=>{
    ui.findPart=finder.value;
    const visible=$$('#library .component').filter(node=>!(node.hidden=!matchWords(finder.value,[node.dataset.search])));
    txt('#library h2 small',visible.length);
  };
  finder.oninput();
  $$('#library [contenteditable]').forEach(el=>el.setAttribute('contenteditable','plaintext-only'));
}
function assets(){
  const a=ARTICLE,info=[['title','标题'],['author','作者'],['digest','摘要']];
  $('#assets').innerHTML=`<div class="section-title"><h2>发布信息</h2>${sideAction('draft','编辑文稿')}</div>`+
    (a.cover?.previewSrc?`<img class="cover" src="${escHtml(a.cover.previewSrc)}" alt="封面">`:'')+
    info.map(([key,n])=>`<div class="line"><div><small>${n}</small>${escHtml(a[key]||'未填写')}</div><button class="link" data-meta="${key}" ${a[key]?'':'disabled'}>复制</button></div>`).join('')+
    `<div class="section-title"><h2>本地素材</h2><div class="flex">${sideAction('files','选择文件')}${sideAction('dir','关联文件夹')}</div></div><p class="hint">按文件名匹配原稿。选择封面、配图和视频后，仅在本机预览。重开后可重新关联文件夹。</p>`+
    a.assets.map((f,i)=>`<div class="line">${f.src?(f.kind.includes('视频')?`<video muted preload="metadata" src="${escHtml(f.src)}"></video>`:`<img src="${escHtml(f.src)}" alt="">`):icon('image')}<div><small>${f.kind} · ${f.src?'已匹配':'待关联'}</small>${escHtml(f.file)}</div><button data-attach="${escHtml(f.file)}" class="link grey">${f.src&&!missing.has(f.src)?'替换':'关联'}</button><button data-name="${i}" class="link">复制名</button></div>`).join('')+
    `<button class="ai" data-do="ai">${icon('spark')}复制给 AI 的排版要求</button>`;
}
function safeFragment(html){
  return wechatMarkup(html.replace(/\s+(contenteditable|spellcheck|data-line)="[^"]*"/gi,''));
}
window.getWechatCopyHtml=()=>safeFragment(buildArticleHtml(true));
// 刊头、章节与文末的序号与 export_media.py 一致。避免粘贴后重复出现同一组标题。
function pictureGuide(){
  const {html,names}=pictureEdition();
  const files=selectedFilms();
  if(!names.length&&!files.length)return toast('当前没有可导成图的组件');
  modal('使用桌面导出器',`<p>这份副本将刊头、章节、边饰、分隔和落款改成 ${names.length} 个图片占位。正文保留为文字，组件里的文字会合进图片。${files.length?'独立影像按英文文件名匹配，图旁的文字仍可编辑。':''}</p>
    <p>1. <button class="link" data-do="work">保存当前独立工作台</button>，再双击工具包的 <b>src/export_media.py</b>，选择刚保存的 HTML。输出在它旁边的组件目录。</p>
    <p>2. 点下方「复制图片版」，粘贴后逐个用同编号原图替换占位。动图用 GIF，静帧用 PNG。请保存后发到微信手机端，核对图文和播放效果。</p>
    <p class="hint">${names.concat(files).join('　')}<br>本机需安装 Python、Playwright、系统 Chrome 或 Edge、FFmpeg。原始配图与视频沿用「复制全文时」的选项。</p>`,'复制图片版',()=>clipboard(html,'已复制图片版，请在微信后台按编号插入原图，清除占位提示。'));
}
async function clipboard(html,success,plain){
  if(!plain){
    const tmp=document.createElement('div');tmp.innerHTML=html;
    tmp.querySelectorAll('svg').forEach(el=>{
      const words=Array.from(el.querySelectorAll('text')).map(t=>t.textContent).filter(Boolean);
      el.replaceWith(document.createTextNode(el.closest('[data-wx$="-follow"]')?words.join(' ')+' ':''));
    });
    plain=Array.from(tmp.children).map(el=>el.textContent.trim()).filter(Boolean).join('\n\n')||tmp.textContent;
  }
  // 先走原生 copy 事件，避免异步 Clipboard API 的 HTML 清洗改写 SVG。
  let ok=false;
  const send=e=>{
    if(!e.clipboardData)return;
    e.preventDefault();e.clipboardData.setData('text/plain',plain);
    if(html)e.clipboardData.setData('text/html',html);
    ok=true;
  };
  document.addEventListener('copy',send,{once:true});
  try{ok=document.execCommand('copy')&&ok}catch{}finally{document.removeEventListener('copy',send)}
  if(!ok)try{
    if(html)await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([plain],{type:'text/plain'})})]);
    else await navigator.clipboard.writeText(plain);
    ok=true;
  }catch{}
  toast(ok?success:'复制失败，请允许剪贴板权限或导出微信正文');
}
const copyText=(s,msg='已复制')=>clipboard('',msg,s);
const requirements=`请用纸鹭 PaperEgret 编排一篇公众号文章。先阅读 README.md、docs/GUIDE.md 和 docs/CATALOG.md，核对原稿内容、授权素材与来源。不要虚构数据。用 Markdown 保留标题、摘要、署名、正文、配图与资料。根据读者与主题对照三套方案，正文以自然段为主，刊头、章节和落款各有节奏。运行 python -X utf8 src/render_wechat_pro.py "稿件路径" --preset 套装键。交付独立工作台、正文片段、原稿媒体和所用影像。用浏览器核对手机宽度与复制片段，必要时调用 src/export_media.py 导出组件图。列出缺失素材，提醒我在微信手机端复核。未获同意不操作线上内容。`;
function download(name,text,type){
  const url=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),12000);
}
function exportFile(mode){
  const name=chars(ARTICLE.project,38).replace(/[\\/:*?"<>|]/g,'_')||'公众号';
  if(mode==='work'){
    const data={...stored(),mode:'article',revision:Date.now(),preset:state.preset,preferences:state};
    const content=JSON.stringify(data).replace(/</g,'\\u003c');
    const out=template.replace(/(<script id="article-data"[^>]*>)[\s\S]*?(<\/script>)/,(_,a,b)=>a+content+b);
    download(name+'公众号-微信高定动效排版工作台.html',out,'text/html');
    toast('工作台已导出，放回素材目录可继续预览相对路径素材');return;
  }
  if(mode==='json')download(name+'-排版工程.json',JSON.stringify(stored(),null,2),'application/json');
  if(mode==='save-style')download(name+'-样式.json',JSON.stringify({version:5,style:cleanConfig(state,false)},null,2),'application/json');
  if(mode==='body')download(name+'公众号-微信粘贴片段-body.html',window.getWechatCopyHtml(),'text/html');
  if(mode==='md')download(name+'公众号原创文章.md',raw,'text/markdown');
}
function modal(title,body,confirmText='知道了',callback=null){
  $('#modal').innerHTML=`<div class="section-title"><h2>${title}</h2><button class="icon" data-do="close">${icon('x')}</button></div>${body}<div class="buttons flex">${callback?'<button class="btn" data-do="close">取消</button>':''}<button class="btn primary" id="confirm">${confirmText}</button></div>`;
  $('#confirm').onclick=()=>{dialog.close();if(callback)callback()};
  dialog.showModal();
}
function rawUpdate(k='source'){
  const prev=ARTICLE.letter;checkpoint(k);raw=source.value;ARTICLE=parseMD(raw,project,sources);
  if(!ARTICLE.metrics.length)state.metricStrip='off';
  for(const [key,value] of Object.entries(cleanConfig(ARTICLE.letter)))if(value!==prev?.[key])state[key]=value;
  markHistory();preview();properties();persist();
}
function markSource(start,end){
  setPane('catalog');setTab('draft');source.focus();source.setSelectionRange(start,end);
  const before=raw.slice(0,start),cols=Math.max(10,(source.clientWidth-22)/13);
  source.scrollTop=Math.max(0,before.split('\n').reduce((n,s)=>n+Math.max(1,Math.ceil(s.length/cols)),0)*25-source.clientHeight*.35);
}
function insertText(value,inline=false,n=0,length=0){
  let a=source.selectionStart,b=source.selectionEnd;
  if(!inline){
    a=raw.indexOf('\n',b);if(a<0)a=raw.length;b=a;
    const resource=raw.search(/^(?:项目与官方资料|参考与官方链接|官方资料|参考资料|项目链接|素材说明)[：:]/m);
    if(resource>=0&&a>=resource)a=b=Math.max(0,resource-1);
    value='\n\n'+value+'\n';n+=2;
  }
  source.setRangeText(value,a,b,'end');rawUpdate('');markSource(a+n,a+n+length);
}
function mdShortcut(key){
  const a=source.selectionStart,b=source.selectionEnd,s=raw.slice(a,b);
  if(key==='strong')return insertText('**'+(s||'重点词')+'**',true,2,s.length||3);
  if(key==='video'||key==='image')return insertText('['+(key==='video'?'视频':'图片')+'：文件名｜说明]',false,4,3);
  const marker={h1:'# ',h2:'## ',quote:'> '}[key];
  const left=raw.lastIndexOf('\n',a-1)+1;
  source.setRangeText(marker,left,left,'end');rawUpdate('');markSource(left+marker.length,left+marker.length);
}
function addModule(key){
  const part=pieceFor(key),el=$('#module-'+key);
  const text=['head','quote','tips'].includes(part.group)?(el.querySelector('[contenteditable]:last-child')?.innerText||part.text).trim().replace(/\r?\n/g,' '):'';
  const p=`[组件：${part.group}｜${key}`;
  insertText(p+(text?'｜'+text:'')+']',false,p.length+1,text.length);
  toast('组件已插入原稿，可撤销或移动这一行');
}
async function importFile(file){
  if(!file)return;
  let data;
  try{
    const content=(await file.text()).replace(/^\uFEFF/,'');
    if(/\.json$/i.test(file.name)){
      data=JSON.parse(content);
      if(data.style){
        if(typeof data.style!=='object'||!Object.keys(data.style).some(k=>Object.hasOwn(configOptions,k)))throw Error();
        change(cleanConfig(data.style,false),'start');toast('已应用样式，保留本期文字');return;
      }
      if(typeof data.raw!=='string'||data.version!==5||openStyle)throw Error();
      data={...data,project:chars(String(data.project||''),50),sources:cleanPaths(data.sources)};
    }else{
      if(openStyle||!/\.(txt|md|markdown)$/i.test(file.name))throw Error();
      data={raw:content,project:projectName(file.name),sources:{}};
    }
  }catch{toast('请打开有效的 Markdown、TXT 或设计器导出的 JSON 文件');return}
  checkpoint();
  swap(data);
  if(!data.config){const pick=recommend(ARTICLE);state={...state,...bundle(pick),...closing(pick),...cleanConfig(ARTICLE.letter)}}
  ui.paste=false;setTab('draft');sync();jump('start');persist();toast('已打开，可用撤销返回之前的文稿');
}
function attachMedia(files){
  const map={...sources};let added=0;
  const desired=new Set(ARTICLE.assets.map(a=>a.file));
  for(const file of files){
    if(!/\.(png|webp|gif|jpg|jpeg|mp4|webm|mov|m4v)$/i.test(file.name))continue;
    if(!desired.has(file.name)&&!(/(封面|文末|顶部)/.test(file.name))&&files.length>60)continue;
    map[file.name]=URL.createObjectURL(file);added++;
  }
  if(!added)return toast('没有可用的图片或视频');
  missing.clear();
  checkpoint();sources=map;ARTICLE=parseMD(raw,project,sources);sync();persist();
  toast(`本机已关联 ${ARTICLE.assets.filter(a=>a.src).length} 个素材，文件不会上传`);
}

function menu(open){
  $('#menu').hidden=!open;$('#export').setAttribute('aria-expanded',String(open));
}
function guide(){
  modal('纸鹭 PaperEgret',`<div class="pe-about"><img src="${document.querySelector('.brand img').src}" alt=""><div><b>公众号排版设计器 · 1.0.0-rc.1</b><br>免费开源　/　MIT　/　离线编辑</div></div>
  <p><b>01　写稿</b>　在「文稿」输入正文，或拖入 Markdown。用 ## 标出小标题，双击预览定位原文。</p>
  <p><b>02　设计</b>　选套装或点「同稿对比」。右侧分别搭配刊头、章节、文末。点画布上方的风景图标可切换工作区底色。</p>
  <p><b>03　发布</b>　先做「发布检查」，点「发布图片版」下载原图包并复制。手动替换标记。直接复制可能丢失 SVG 动效。请保存为微信草稿，在手机检查动效与颜色。</p>
  <p class="hint">编辑内容和我的搭配自动存入当前浏览器，未加密。请用 Ctrl / ⌘ + S 保存工程。编辑器不会自动上传或发布。清除后，下次编辑会再次保存。</p>
  <button class="link" data-do="forget">清除此页面的本机存档</button>`,'开始使用');
}
function auditGuide(){
  const body=window.getWechatCopyHtml(),files=selectedFilms(),a=ARTICLE;
  const assets=a.assets.filter(m=>!m.src||missing.has(m.src));
  const html=document.createElement('template');html.innerHTML=body;
  const warnings=html.content.querySelectorAll('script,img,video,defs,[id],[href],[contenteditable],[clip-path]').length;
  const tags=html.content.querySelectorAll('animate,animateTransform,animateMotion').length;
  const unsupported=a.blocks.filter(b=>b.type==='module'&&!modulePiece(b,THEMES[state.theme],true));
  const row=(ok,title,note)=>`<div class="audit-row"><b class="${ok?'ok':'wait'}">${ok?'✓':'!'}</b><div><strong>${title}</strong><br>${escHtml(note)}</div></div>`;
  modal('发布检查',[
    row(!!(a.title&&a.wordCountWx&&a.digest),'文稿与分享卡',`正文 ${a.wordCountWx} 字　·　摘要 ${Array.from(a.digest).length} 字${a.title?'':'　·　缺少标题'}。标题和摘要在「素材」中单独复制。`),
    row(!assets.length,'原稿素材',assets.length?'未关联或加载失败　'+assets.map(m=>m.file).join('、'):a.assets.length?'已关联 '+a.assets.length+' 项，请在微信插入原件。':'未引用外部媒体。'),
    row(!files.length,'独立影像',files.length?'另存并手动替换全部文件名标记，包含 '+files.map(k=>filmEditions[k].name).join('、'):'没有需要另存的影像。'),
    files.map(k=>filmDownload(k)).join('　'),
    row(!unsupported.length&&!warnings,'复制片段',unsupported.length?'以下标记没有可复制内容　'+unsupported.map(m=>m.key).join('、'):warnings?'发现不兼容标签，请检查粘贴预览。':'没有检测到本地媒体标签、脚本、编号或编辑属性。'),
    row(!tags,'动效复核',tags?'包含 SVG 动画。若微信过滤动画，请用「发布图片版」导出。':'无内联动画。')
  ].join('')+'<p class="hint">以上是本地检查。请在微信保存后发送到自己的手机，检查效果并清除占位文字。</p>','查看粘贴预览',()=>{ui.still=false;ui.paste=true;setPane('canvas');preview()});
}
function doAction(action){
  switch(action){
    case 'guide':return guide();
    case 'surface':{
      const names=['薄雾','棉纸','深海','浅藤'];
      ui.surface=((ui.surface||0)+1)%names.length;
      $('#canvas').dataset.surface=String(ui.surface);toast('画布 · '+names[ui.surface]+'，不影响正文');return;
    }
    case 'audit':return auditGuide();
    case 'forget':
      dialog.close();
      return modal('清除这份本机存档？','<p>删除此页面在浏览器中的缓存文稿与收藏。当前打开的正文仍在，继续编辑将重新保存。不会删除磁盘文件。</p>','确认清除',()=>{
        clearTimeout(saveTimer);saveTimer=0;
        try{localStorage.removeItem(indexKey);favorites=[];renderFavorites();txt('#saved','已清除本机存档')}catch{toast('浏览器不允许管理本机存档')}
      });
    case 'compare':return compare();
    case 'again':return compare(true);
    case 'dismiss':return proof.close();
    case 'next':{
      const alt=proofKeys().filter(k=>k!==state.preset);
      if(!alt.length)return toast('当前只匹配一套，换一个关键词试试');
      return change(bundle(alt[Math.floor(Math.random()*alt.length)]),'start');
    }
    case 'menu':return menu($('#menu').hidden);
    case 'close':return dialog.close();
    case 'draft':case 'library':return setTab(action);
    case 'open':case 'style-import':
      openStyle=action==='style-import';$('#file').accept=openStyle?'.json':'.md,.markdown,.txt,.json';$('#file').click();break;
    case 'dir':$('#directory').click();break;
    case 'files':$('#files').click();break;
    case 'md':case 'work':case 'body':case 'save-style':case 'json':return exportFile(action);
    case 'still':ui.still=!ui.still;setPane('canvas');return preview();
    case 'paste':ui.still=false;ui.paste=!ui.paste;setPane('canvas');return preview();
    case 'dark':ui.dark=!ui.dark;preview();if(ui.dark)toast('深色为本机模拟，发布前请在微信预览');break;
    case 'full':ui.full=!ui.full;document.body.classList.toggle('full',ui.full);return preview();
    case 'copy':{
      const files=selectedFilms(),op=clipboard(window.getWechatCopyHtml(),files.length?'已复制文字和影像标记，请另存原图。':'已复制。粘贴后插入素材，微信会过滤 SVG，动效请优先使用「发布图片版」。');
      if(files.length)modal('已选择直接复制','<p>微信可能改变或移除 SVG 动画。请下载以下原图，在微信里逐个替换同名标记。保存草稿后请在手机预览。</p>'+files.map(k=>'<p>'+filmDownload(k)+'　'+k+'.'+(state.motion==='off'?'jpg':'gif')+'</p>').join(''));
      return op;
    }
    case 'pictures':return packGuide();
    case 'desktop':return pictureGuide();
    case 'ai':return copyText(requirements,'排版要求已复制，可交给其他 AI');
    case 'undo':return undo(true);
    case 'redo':return undo(false);
    case 'replay':ui.still=false;return preview();
    case 'simple':return change({leadCard:'off',metricStrip:'off',resCard:'off',quoteCard:'off'},'start');
    case 'type-reset':return change({size:16,weight:300,lh:'1.75',ls:'0.8px',pad:8,gap:16,align:'justify',emphasis:'weight',headSize:19});
    case 'letter':ui.letter=!ui.letter;return properties();
    case 'format':return modal('稿件格式',`<pre>${escHtml('# 文章标题\n作者：署名\n摘要：一句话 Slogan\n\n第一段写在这里，**重点**用双星号。\n[图片：文件名.jpg｜图注]\n\n## 章节标题\n正文段落\n[视频：文件名.mp4｜说明]\n> 一句金句\n\n项目与官方资料：\n项目名：https://example.com\n\n素材说明：说明文字')}</pre><p class="hint">每行作为一个自然段。图片、视频在「素材」中关联。卡片可在右栏自行开启。</p>`);
    case 'favorite':return modal('保存为我的搭配',`<input class="entry" aria-label="搭配名称" id="favname" maxlength="22" value="${collections[state.preset].name} · ${THEMES[state.theme].name}"><p class="hint">只保留设计参数。此页内可重复应用，跨页面请导出样式。</p>`,'保存',()=>{
      const name=$('#favname').value.trim()||'我的搭配';favorites.push({name,style:cleanConfig(state,false)});saveNow();renderFavorites();
    });
    case 'reset':return modal('恢复打开时的原稿','<p>恢复此工作台随附的文稿与搭配。刚才的修改仍可通过撤销找回。</p>','恢复',()=>{
      checkpoint();swap(original);ui.paste=false;sync();jump('start');persist();
    });
    case 'new':return modal('新建文章','<p>新文章将替换当前编辑区，当前文稿可先通过「保存与导出」保存。</p><input class="entry" id="newProject" placeholder="本期项目名或刊头短标题" maxlength="14">','新建',()=>{
      checkpoint();swap({raw:'',project:$('#newProject').value.trim()||'新文章'});ui.paste=false;sync();jump('start');persist();setPane('catalog');setTab('draft');source.focus();
    });
  }
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!e.target.closest('#export'))menu(false);
  if(!btn)return;
  const d=btn.dataset;
  if(d.edition){$('#find-set').value='';return filterGrid(d.edition)}
  if(d.choose){
    proof.close();
    if($('#find-set').value||ui.group!=='all'&&editionGroup(d.choose)!==ui.group){$('#find-set').value='';filterGrid('all')}
    change(bundle(d.choose),'start');
    $('[data-preset="'+d.choose+'"]').scrollIntoView({block:'nearest'});
    setPane('canvas');return;
  }
  if(d.do)return doAction(d.do);
  if(d.pane)return setPane(d.pane);
  if(d.tab)return setTab(d.tab);
  if(d.prop){ui.prop=d.prop;properties();$('#right').scrollTop=0;return}
  if(d.width){ui.width=Number(d.width);return canvasSize()}
  if(d.jump)return jump(d.jump);
  if(d.preset)return change(bundle(d.preset),'start');
  if(d.cfg){
    const k=d.cfg,v=configOptions[k].find(a=>String(a)===d.val);
    const target=k==='location'||k==='edge'||k==='density'?(v==='ends'||k!=='location'&&state.location==='ends'?'start':ARTICLE.blocks.some(b=>b.type==='h2')?'chapter':'start'):jumps[k];
    if(k==='motion')ui.still=false;
    return change({[k]:v},target);
  }
  if(d.switch)return change({[d.switch]:state[d.switch]==='on'?'off':'on'},jumps[d.switch]);
  if(d.cat){ui.findPart='';ui.cat=d.cat;library();$('#left').scrollTop=0;return}
  if(d.apply){const k=assignments[ui.cat];return change({[k]:d.apply},jumps[k]||(k==='edge'?'chapter':null))}
  if(d.insert)return addModule(d.insert);
  if(d.part){
    const element=$('#module-'+d.part);
    for(const el of element.querySelectorAll('[contenteditable]')){
      if(el.querySelector('*:not(span,strong,br)')||[...el.querySelectorAll('*')].some(n=>[...n.attributes].some(a=>a.name!=='style'))){toast('组件中只能粘贴纯文字');return}
    }
  }
  if(d.part&&$('#module-'+d.part+' img[data-film]'))return clipboard(safeFragment(padPiece(modulePiece(pieceFor(d.part),THEMES[state.theme],true))),'已复制文字和影像标记，请点「原图」另存并在微信插入。');
  if(d.part)return clipboard(safeFragment(padPiece($('#module-'+d.part).innerHTML.trim())),'已复制组件。保存草稿后请在微信手机端检查。');
  if(d.meta)return copyText(ARTICLE[d.meta]);
  if(d.name)return copyText(ARTICLE.assets[+d.name].file);
  if(d.attach){
    const field=$('#one-file');
    field.dataset.forName=d.attach;
    field.accept=/\.(mp4|mov|webm|m4v)$/i.test(d.attach)?'video/*':'image/*';
    field.click();return;
  }
  if(d.md)return mdShortcut(d.md);
  if(d.fav)return change(favorites[+d.fav].style,'start');
  if(d.delete)return modal('移除搭配','<p>移除「'+escHtml(favorites[+d.delete].name)+'」？当前文章保持原样。</p>','移除',()=>{favorites.splice(+d.delete,1);saveNow();renderFavorites()});
});
document.addEventListener('change',e=>{
  const b=e.target,k=b.dataset.select;
  if(k)return change({[k]:b.value},jumps[k]);
  if(b.id==='file'){importFile(b.files[0]);b.value=''}
  if(b.id==='one-file'&&b.files.length){
    const originalName=b.dataset.forName,replacement=b.files[0];
    const actualName=replacement.name;
    const role=ARTICLE.topGif?.file===originalName?'顶部':ARTICLE.footGif?.file===originalName?'文末':ARTICLE.cover?.file===originalName?'封面':'';
    if(role&&actualName!==originalName&&(!actualName.includes(role)||!(role==='封面'?/\.(png|jpe?g|webp)$/i:/\.gif$/i).test(actualName))){
      b.value='';return toast('请选用文件名包含「'+role+'」的'+(role==='封面'?'图片':'GIF'));
    }
    checkpoint();
    if(actualName!==originalName){
      raw=raw.split('\n').map(s=>{
        const m=s.match(/^(\s*\[(?:图片|视频)[：:])([^|｜\]]+)(.*)$/);
        return m&&safeName(m[2])===originalName?m[1]+actualName+m[3]:s;
      }).join('\n');
      source.value=raw;
    }
    sources={...sources,[actualName]:URL.createObjectURL(replacement)};
    if(originalName!==actualName)delete sources[originalName];
    ARTICLE=parseMD(raw,project,sources);sync();persist();b.value='';
    toast('已关联本机文件，素材占位将使用当前文件名');
  }
  if(['files','directory'].includes(b.id)){attachMedia(b.files);b.value=''}
});
document.addEventListener('input',e=>{
  const k=e.target.dataset.text;
  if(k)change({[k]:e.target.value},k.startsWith('end')?'end':'start',true);
});
source.addEventListener('input',event=>{
  const replacing=source.value.length>30&&event.inputType==='insertFromPaste'&&(source.value.length-(event.data||'').length<4||!raw);
  if(replacing){
    checkpoint();raw=source.value;project='';sources={};ARTICLE=parseMD(raw,project,sources);
    const pick=recommend(ARTICLE);state={...defaultState(),...bundle(pick),...closing(pick),...cleanConfig(ARTICLE.letter)};sync();jump('start');persist();return;
  }
  rawUpdate();
});
$('#paper').addEventListener('dblclick',e=>{
  const header=e.target.closest('[data-wx="top-follow"],[data-wx="foot-follow"],[data-wx="film-top"],[data-wx="film-foot"]');
  if(header&&!header.hasAttribute('data-line')&&!ui.paste){
    if(ui.full)doAction('full');
    ui.prop='design';ui.letter=true;properties();setPane('inspector');
    const field=['top-follow','film-top'].includes(header.dataset.wx)?'mast':'ending';
    const control=$('[data-text="'+field+'"]');
    control.scrollIntoView({block:'center'});control.select();return;
  }
  const target=e.target.closest('[data-line]');
  if(!target&& !e.target.closest('#paper-title'))return;
  const n=target?+target.dataset.line:Math.max(0,raw.split('\n').findIndex(s=>/^(# |标题[：:])/.test(s.trim()))),start=raw.split('\n').slice(0,n).reduce((v,l)=>v+l.length+1,0);
  if(ui.full)doAction('full');markSource(start,start+raw.split('\n')[n].length);
});
$('#preview-msg').onclick=()=>doAction(ui.still?'still':'paste');
document.addEventListener('keydown',e=>{
  if(dialog.open||proof.open)return;
  if(e.key==='Escape'){menu(false);if(ui.full)doAction('full')}
  if(!e.ctrlKey&&!e.metaKey)return;
  if(e.key==='s'){e.preventDefault();exportFile('json')}
  if(e.target.closest('input,select,textarea,[contenteditable]'))return;
  if(['z','y'].includes(e.key.toLowerCase())){e.preventDefault();undo(e.key.toLowerCase()==='z'&&!e.shiftKey)}
});
document.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{
  if(!e.dataTransfer.files.length)return;
  e.preventDefault();openStyle=false;
  const files=Array.from(e.dataTransfer.files),md=files.find(f=>/\.(txt|md|markdown|json)$/i.test(f.name));
  if(md)importFile(md).then(()=>{if(files.length>1)attachMedia(files)});else attachMedia(files);
});
presetGrid();setTab(ui.tab);setPane('canvas');sync();
