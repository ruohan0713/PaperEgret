// 标题的图案与文字分开排。花枝只画在独立的留白或章节号行里。
const edges={...atelierEdges,...fineEdges,...extraEdges,camellia:'白山茶',floret:'樱花',sprig:'桉叶',bamboo:'竹叶',golden:'金桂',stars:'星芒',facet:'晶体',note:'音符',wind:'飞鸟',off:'无'};
const heads={...atelierHeads,...fineHeads,...extraHeads,take:'胶片场次',bloom:'花间小题',facet:'叠晶序号',seal:'朱印题签',track:'黑胶音轨',moon:'星环章节',fold:'折纸书签',index:'铅印大字',keycap:'机械键帽',shutter:'对焦框',plain:'纯文字'};
const divs={...atelierDivs,...fineDivs,...extraDivs,splice:'片尾齿孔',twig:'叶脉',beam:'星光',mist:'远山',beats:'音轨',dash:'航迹',rule:'细线',off:'无'};
const getTitles=obj=>Object.fromEntries(Object.entries(obj).map(([key,m])=>[key,m.name]));
const topList={...Object.fromEntries(setList.map(([key,m])=>[key,m.title])),gif:'本期 3D 动图',off:'无'};
const footList={...Object.fromEntries(setList.map(([key,m])=>[m.foot,m.tail])),gif:'本期 3D 动图',off:'无'};
function sprigIcon(key,g,c) {
  if(key==='off')return '';
  if(['floret','camellia','sprig'].includes(key)) {
    const b=botany(g,key==='floret');
    return group('translate(127 58) scale(.66 .55) rotate(-19)',b.sprig())+
      (key==='sprig'?'':b.blossom(88,32,.34,14)+b.blossom(49,38,.16,-11));
  }
  if(key==='bamboo')return line('M128 0Q68 7 18 39',c,1.6)+repeat(5,i=>place(47+i*15,24-i*4,.6+rand(i)*.3,path('M0 0Q-26 20 -27 45Q-20 26 0 0',c),i%2?-52:20));
  if(key==='golden')return line('M126 55Q90 29 15 25','#b18850',1.8)+
    repeat(5,i=>place(41+16*i,26+i*3,.67+rand(i)*.6,path('M0 0Q-30 -1 -31 -17Q-17 -16 0 0',i%2?'#dba34d':'#a67436'),i%2?-51:17))+
    repeat(3,i=>place(49+22*i,29-i*4,1,pulse(glint(0,0,.88,'#dc9c41'),3+i)));
  if(key==='stars')return pulse(glint(86,29,1.8,c)+glint(42,34,.75,c),3.4)+glint(119,12,.8,'#e0a730')+circle(107,45,3,c);
  if(key==='facet')return repeat(3,i=>place(28+32*i,22+i*6,1,bob(path('M0 -14L22 -3L0 7L-21 -3Z',c)+path('M-21 -2L0 9V19L-21 8Z','#66b9db')+path('M21 -2L0 9V19L21 8Z','#a896ff'),0,-5,3+i)));
  if(key==='note')return repeat(11,i=>box(8+i*10,30-fix(rand(i)*19),5,fix(rand(i)*38)+5,2,c));
  return path('M65 20Q80 17 90 26Q99 15 122 16Q104 20 91 34Q79 23 65 20M10 33Q22 30 30 38Q37 29 53 29Q40 32 30 45Q23 36 10 33',c);
}
function flourish(key,t,mode='right',opacity=state.density){
  if(Object.hasOwn(atelierEdges,key))return atelierEdge(key,t,mode,opacity);
  if(Object.hasOwn(fineEdges,key))return fineEdge(key,t,mode,opacity);
  if(Object.hasOwn(extraEdges,key))return extraEdge(key,t,mode,opacity);
  if(key==='off')return '';
  const {gradient:g,wrap}=paint();
  const sprig=sprigIcon(key,g,t.primary);
  const deco=`<g opacity="${opacity}">${bob(sprig,1,-2,6.8)}</g>`;
  if(mode==='icon')return wrap(deco,135,62);
  if(mode==='right')return wrap(deco,135,62,'display:block;width:54px;height:auto;flex-shrink:0;',54);
  return wrap(group(mode==='start'?'translate(720 0) scale(-.81 .81)':'translate(0 0) scale(.81)',deco),720,51);
}
function chapterSign(style,num,t){
  const {gradient:g,wrap}=paint(), c=t.primary, hi=t.primary_light;
  const grad=g('foil',[hi,c,t.ink],'d');
  const number=(x,y,n=24,fill=c)=>label(x,y,num,n,fill,700,1,'middle');
  let w=60,h=56,body='';
  if(style==='keycap'){
    body=box(4,12,52,42,9,t.ink)+bob(box(4,4,52,43,9,grad)+box(7,4,46,35,8,t.primary_tint,stroke('white'))+number(30,30,23,t.ink),0,6,3.6);
  } else if(style==='shutter'){
    body=pulse(line('M4 18V5H17M43 5H56V18M56 38V51H43M17 51H4V38',c,4),3.5)+number(30,37,26,t.ink);
  } else if(style==='bloom'){
    const b=botany(g,true);
    body=b.leaf(22,43,.42,-58)+b.blossom(30,26,.32,-9);
  } else if(style==='take'){
    w=158;body=box(1,4,60,48,5,t.ink)+repeat(5,i=>box(7+i*10,8,5,4,.8,'#f2c989')+box(7+i*10,44,5,4,.8,'#f2c989'))+
      number(31,36,24,'#ffdd9b')+label(71,36,'SCENE',21,c,700,2)+
      bob(box(4,16,2,23,.5,'#ffca67'),50,0,5);
  } else if(style==='facet'){
    body=bob(path('M2 29L29 16L57 29V38L29 52L2 38Z',grad)+path('M2 21L29 7L57 21L29 36Z',hi)+
      path('M2 21L29 36L57 21V27L29 42L2 27Z',grad)+number(30,30,20,t.ink),0,-5,4);
  } else if(style==='track'){
    w=192;body=circle(28,28,27,'#252128')+repeat(3,i=>circle(28,28,19+i*3,'none',stroke('#584b43',1)))+circle(28,28,15,'#fc8e48')+
      group('translate(28 28)',rotate(circle(0,-10,2.5,'#fff3c1'),6))+circle(28,28,3,t.ink)+label(66,35,'TRACK '+num,20,c,700,1);
  } else if(style==='seal'){
    body=group('rotate(-6 28 28)',box(5,4,47,47,5,'#b7462a')+box(8,7,41,41,3,'none',stroke('#ffedce',1.3))+number(29,36,24,'#fff5db'));
  } else if(style==='moon'){
    body=group('rotate(-21 30 28)',circle(30,28,23,grad)+oval(30,28,30,7,'none',stroke(hi,1.7)))+number(30,36,20,'white')+pulse(glint(48,11,.65,'#f8b34b'));
  } else if(style==='fold'){
    body=path('M5 5H43L53 15H42V52L24 42L5 52Z',grad)+path('M43 5V15H53Z',t.ink)+number(24,33,23,'white');
  } else if(style==='index') {
    w=86;h=82;body=label(4,62,num,50,t.ink,700,0,'start','font-family="serif"')+circle(67,58,5,c);
  }
  return wrap(body,w,h,`display:block;width:${w*.54}px;height:auto;flex-shrink:0;`,w*.54);
}
function divider(key,t) {
  if(Object.hasOwn(atelierDivs,key))return atelierDivider(key,t);
  if(Object.hasOwn(fineDivs,key))return fineDivider(key,t);
  if(Object.hasOwn(extraDivs,key))return extraDivider(key,t);
  if(key==='off')return '';
  const {wrap}=paint(),c=t.primary;
  const base=line('M0 23H305M415 23H720',t.rule,1);
  const pieces={
    rule:line('M0 23H720',t.primary_border,1),
    splice:base+repeat(7,i=>box(319+i*12,16,8,13,1,c,`opacity="${i===3?1:.42}"`)),
    dash:line('M0 24H310Q352 24 347 12Q335 3 335 19Q339 35 386 24H720',c,1.6,.68,'stroke-dasharray="8 6"')+bob(path('M356 20L392 8L379 33L373 23L385 13L371 22Z',c),8,0,6),
    twig:base+group('translate(331 9)',repeat(5,i=>place(i*14,16,.86,path('M0 0Q-18 -12 -11 -18Q3 -14 0 0',c),i%2?160:15))),
    mist:base+path('M286 31L333 14L359 24L382 9L432 31Z',c,'opacity=".46"')+path('M273 32L344 18L420 32Z',c),
    beam:base+pulse(glint(360,23,1.3,c)+glint(326,23,.52,c)+glint(394,23,.52,c)),
    beats:base+repeat(11,i=>box(319+8*i,20-fix(15*rand(i)),4,5+fix(30*rand(i)),2,c))
  };
  return `<section data-wx="divider" style="margin:23px 0 14px;">${wrap(pieces[key],720,46)}</section>`;
}
function heading(num,txt,t,style,editable=false) {
  if(Object.hasOwn(atelierHeads,style))return atelierHeading(num,txt,t,style,editable);
  if(Object.hasOwn(fineHeads,style))return fineHeading(num,txt,t,style,editable);
  if(Object.hasOwn(extraHeads,style))return extraHeading(num,txt,t,style,editable);
  const side=state.location!=='ends'&&state.edge!=='off', centered=['seal','bloom'].includes(style);
  const sign=style==='plain'?'':chapterSign(style,num,t);
  const space=side?flourish(state.edge,t):'';
  if(['index','keycap','shutter','fold'].includes(style)){
    const littleEdge=space?`<section style="display:flex;justify-content:flex-end;margin:0 0 3px;">${space}</section>`:'';
    return `<section data-wx="h2-${style}" style="margin:27px 0 15px;">${littleEdge}<section style="display:flex;align-items:center;gap:12px;${style==='index'?'border-top:1px solid '+t.rule+';padding-top:10px;':''}">${sign}<p ${editable?'contenteditable="plaintext-only"':''} style="flex:1;min-width:0;word-break:break-word;font-size:${state.headSize}px;font-weight:650;line-height:1.55;letter-spacing:.35px;color:${t.ink};margin:0;">${fmtInline(txt,t)}</p></section></section>`;
  }
  const bar=sign||space?`<section style="display:flex;align-items:center;margin:0 0 7px;gap:10px;">${centered?`<section style="flex:1;border-top:1px solid ${t.rule};"></section>`:''}${sign}${style==='bloom'?labelHTML('第 '+num+' 节',t.primary):''}<section style="flex:1;${style!=='index'?'border-top:1px solid '+t.rule+';':''}"></section>${space}</section>`:'';
  return `<section data-wx="h2-${style}" style="margin:30px 0 14px;">${bar}<p ${editable?'contenteditable="plaintext-only"':''} style="margin:0;color:${t.ink};font-weight:650;font-size:${state.headSize}px;line-height:1.55;letter-spacing:0.4px;text-align:${centered?'center':'left'};word-break:break-word;">${fmtInline(txt,t)}</p></section>`;
}
function labelHTML(txt,c){
  return `<span style="font-size:13px;line-height:1.6;letter-spacing:1px;font-weight:600;color:${c};">${escHtml(txt)}</span>`;
}
