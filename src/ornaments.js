// 章节与装饰。每块图案只用实色和分层透明度，静止时也保留完整主体。
// 小图统一以 144 × 72 设计，另有较宽的页边、段间和固定宽度章签视窗。
const extraHeads={
  folio:'大字页码',lantern:'宫灯竖签',coast:'潮汐下划',ledger:'档案眉题',
  botanical:'花园花冠',dial:'仪表刻度',torn:'折角便笺',terminal:'代码行首',
  eclipse:'弦月夜读',sonata:'乐谱小节',duotone:'黑白对页',north:'航海罗盘',
  montage:'导演场记',typecase:'活字印章'
};
const extraEdges={
  morpho:'蓝闪蝶',ivy:'常春藤',breaker:'浪花',koi:'锦鲤',ginkgo:'银杏',
  prism:'海蓝宝石',bokeh:'斑斓光晕',orchid:'蝴蝶兰',swallow:'双燕',
  planetary:'小行星',cranberry:'冬青果',clover:'四叶草',paperboat:'纸船',lotus:'睡莲'
};
const extraDivs={
  meander:'回形纹',thread:'金线结',tide:'涟漪',equinox:'日月相位',crown:'月桂枝',
  scroll:'如意云',binary:'电路走线',crescendo:'渐强音阶',waypoint:'航路',
  glacier:'冰川群峰',bloomline:'花瓣雨',morse:'点划线'
};

function ornamentSvg(body,w,h,px){
  const {wrap}=paint();
  return px?wrap(body,w,h,'display:block;width:'+px+'px;height:auto;flex-shrink:0;',px):wrap(body,w,h);
}
function ornamentInk(key,t){
  const gold='#cd8734',navy='#102d54',warm='#ffd583',jade='#216854',c=t.primary;
  const stars=pulse(glint(26,24,.72,gold)+glint(121,45,.52,warm)+circle(40,48,2,gold),4);
  const ripples=line('M8 55h38m11 0h72M24 62h77m6 0h13','#409698',2.4,.56);
  if(key==='morpho'){
    const wing=path('M0 0Q12 -27 39 -29Q40 -8 21 1C43 16 14 34 7 23L4 30Z',navy)+
      path('M3 0Q14 -18 31 -22L21 -9L8 -2L27 -9L19 -2Z','#32d2ed')+
      path('M4 2L18 -1Q30 9 15 20L8 17Z','#2c70ce')+
      path('M4 2L20 5L8 7L18 12L12 15Z','#57ddff')+
      circle(33,-23,2,'#fff')+circle(28,-14,1.7,'#fff')+circle(19,18,2,warm)+circle(14,21,1.6,warm);
    const flutter='<g>'+move('scale','1 1;.64 1;1 1',2.6,true)+wing+'</g>';
    return line('M6 54C30 68 54 48 39 44C22 40 27 70 64 43',gold,1.8,.66,'stroke-dasharray="4 4"')+
      bob(place(83,37,.96,group('scale(-1 1)',flutter)+flutter+
        line('M0 -3Q-1 -18 -10 -19M0 -3Q1 -18 10 -19',navy,1.8)+oval(0,4,3.2,17,navy),9),-3,-3,6)+
      pulse(glint(32,19,.72,gold)+glint(129,32,.6,gold));
  }
  if(key==='ivy'){
    const leaf=(x,y,s,a)=>place(x,y,s,
      path('M0 0Q-9 6 -18 -3L-11 -9L-16 -19L-6 -15L0 -29L7 -14L18 -19L12 -9L17 -4Q8 6 0 0',jade)+
      path('M0 0L0 -29L7 -14L18 -19L5 -6L16 -4Q7 5 0 0','#73a76f')+
      line('M0 3V-21M-9 -13L0 -6L12 -14','#c8d992',1.4),a);
    return line('M137 8C105 5 94 54 57 39C19 21 0 46 16 48C27 50 22 36 16 41M99 28Q81 56 50 55',jade,2.7)+
      leaf(113,18,.86,-69)+leaf(105,24,1,101)+leaf(78,40,1.14,-10)+leaf(70,43,.8,136)+
      bob(leaf(44,36,.75,-42)+leaf(42,35,.83,-149),-3,3,6)+leaf(23,34,.49,-46);
  }
  if(key==='breaker'){
    return path('M3 58Q33 59 48 33C63 4 105 -6 116 26Q103 19 106 35C88 22 73 58 139 56L124 63L33 64Z','#174775')+
      path('M13 58Q44 53 53 39Q72 9 100 16Q66 16 56 48Q50 60 13 58M61 60Q73 25 97 27Q75 48 104 59Z','#139cad')+
      path('M24 62C56 59 57 44 70 38Q60 59 49 62M79 38Q68 61 127 60Q91 61 85 56Q65 49 79 38','#95e4eb')+
      bob(path('M43 35Q79 -20 118 20L122 31L111 24L109 33Q98 21 95 32L88 25L78 30L81 21L69 25L66 21Z','#71c7d8')+
      line('M55 29Q96 -4 116 24M101 25Q91 24 90 35','#eafaff',3),1,-3,4)+
      pulse(circle(42,20,3,'#58b8c6')+circle(55,9,2,'#58b8c6')+circle(124,40,3,'#72d7e5'),3);
  }
  if(key==='koi'){
    const fish=path('M28 1Q33 -6 52 -15Q48 -2 41 0Q46 5 49 13Q32 10 28 1','#e76537')+
      path('M-9 -6Q-7 -22 6 -20L6 -3M-7 5Q-6 19 5 20L7 4','#e9a269')+
      path('M-33 2Q-34 -20 -6 -14Q13 -10 35 0Q12 3 6 8Q-19 22 -33 2','#ffeed8',stroke('#c88753',1.2))+
      path('M-27 -9Q-16 -18 -7 -14Q-12 -9 -7 -3Q-13 5 -24 2Q-21 -5 -27 -9M-7 10Q-6 2 1 -4L-2 -13Q12 -10 18 -6L15 4Q5 10 -7 10','#e34823')+
      path('M-11 -13Q-6 -15 0 -7L-6 -4Q-10 -1 -11 -13M3 6Q8 -3 15 1L13 6Z','#344453')+
      circle(-26,1,2.5,navy)+circle(-26.6,.2,.9,'white');
    return bob(place(68,35,1.2,fish,-17),-4,3,6)+circle(15,32,4,'none',stroke('#50a9b5',1.6))+circle(23,23,2,'#50a9b5');
  }
  if(key==='ginkgo'){
    const fan=(x,y,s,a)=>place(x,y,s,
      line('M2 13Q5 6 0 -3','#ad6825',2.8)+
      path('M0 0Q-13 -21 -35 -24Q-30 -38 -20 -38Q-14 -47 -3 -45L0 -31L5 -47Q17 -48 23 -40Q36 -39 39 -27Q19 -25 0 0','#f5b530')+
      path('M0 0Q17 -23 5 -47Q17 -47 23 -40Q31 -40 39 -27Q20 -24 0 0','#dc8317')+
      repeat(7,i=>group('rotate('+(i*14-42)+')',line('M0 -3Q-2 -29 1 -40','#fff1a8',1.5,.85))),a);
    return line('M4 57Q61 69 123 30',gold,2.2)+fan(94,39,.8,34)+fan(44,49,.7,-48)+
      bob(fan(75,53,1,-14),-2,2,5)+pulse(glint(126,50,.62,gold));
  }
  if(key==='prism'){
    const gem=path('M-40 -7L-24 -26H24L40 -7L0 30Z','#135496')+
      path('M-40 -7L-24 -26L-13 -7L0 -26L13 -7L24 -26L40 -7Z','#86ebfa')+
      path('M-24 -26H0L-13 -7ZM0 -26H24L13 -7Z','#34abdf')+
      path('M-40 -7L-13 -7L0 30ZM13 -7H40L0 30Z','#208cd0')+
      path('M-13 -7H13L0 30Z','#58d8ed')+path('M-25 -23L-34 -10H-17Z','#f2ffff')+
      line('M-40 -7H40M-24 -26L0 30L24 -26','#dbffff',1.5);
    return oval(77,63,29,3,t.primary_tint)+bob(place(73,34,.94,gem,-8),0,-3,5)+stars+pulse(glint(61,18,.76,'#fff'),3);
  }
  if(key==='bokeh'){
    const lens=(x,y,r,fill)=>circle(x,y,r,fill,'opacity=".48"')+
      circle(x,y,r*.84,fill,'opacity=".36"')+circle(x,y,r*.94,'none',stroke('#fff',1.6));
    return lens(28,39,14,'#feb453')+bob(lens(61,33,25,t.primary_light)+lens(104,19,12,'#ffd16d'),2,5,7)+
      lens(87,46,18,'#e48478')+lens(119,40,9,'#a29cea')+
      pulse(glint(50,23,.8,'#fff')+glint(89,40,.7,'#fff')+glint(14,13,.48,c)+glint(126,58,.58,c),3.6);
  }
  if(key==='orchid'){
    const flower=(x,y,s,a)=>place(x,y,s,
      repeat(5,i=>group('rotate('+(72*i)+')',
        path('M0 4C-24 -11 -11 -31 0 -26Q23 -29 8 -5Z',i%2?'#b34682':'#dd74a3')+
        path('M0 0Q-17 -15 0 -26Q12 -25 2 -11Z','#f2b3cd')+
        line('M0 0L-4 -15M0 -3L6 -17','#fff7ef',1.5,.75)))+
      path('M-10 -3Q0 0 10 -3L6 13L0 10L-5 13Z','#8c2867')+circle(0,3,6,warm)+circle(0,1,3,'#fff'),a);
    return line('M139 61C121 34 76 -2 16 36','#6c7936',3.4)+
      path('M123 52Q124 32 140 23Q139 42 123 52M123 53Q113 42 94 50Q107 61 123 53',jade)+
      oval(13,38,7,5,'#bb5987')+flower(46,32,.83,-26)+bob(flower(90,36,1.18,12),2,-2,6);
  }
  if(key==='swallow'){
    const bird=path('M-32 -8L-20 -10Q-13 -14 -8 -8Q10 -12 27 -24L13 -5L2 -1L31 3L13 5L24 17L-2 4Q-12 20 -34 22Q-21 16 -16 -2L-21 -6Z','#1a344f')+
      path('M-18 -6Q-11 4 8 3L-8 -6Z','#eff7f7')+path('M-22 -9Q-20 -4 -14 -4L-12 -8Z','#ba5742')+circle(-18,-10,1,'#fff');
    return circle(110,27,18,'#f7ba79')+bob(place(42,41,.97,bird,-17),-5,-3,6)+
      bob(place(94,23,.77,bird,5),-5,2,5)+line('M67 52h28m7 0h24M88 59h26',t.primary_edge,1.8);
  }
  if(key==='planetary'){
    const saturn=circle(0,0,27,navy)+
      path('M-27 0A27 27 0 0 1 23 -14Q10 18 -27 0','#456fc0')+
      path('M-25 -10Q0 3 26 -10L27 -4Q-2 8 -27 -4Z','#aeeaff')+
      path('M-18 -20Q-3 -13 17 -20Q5 -31 -18 -20','#9ecdf3')+
      line('M-24 -12C-91 -6 -21 22 34 9Q69 0 24 -12','#df9231',4.4)+
      line('M-22 13Q31 23 50 5',warm,2.2);
    return place(74,36,1,saturn,-21)+stars+bob(circle(117,14,5,c)+circle(37,56,3,gold),1,-5,6);
  }
  if(key==='cranberry'){
    const holly=(x,y,s,a)=>place(x,y,s,
      path('M0 0Q-8 -14 -18 -12Q-7 -22 -16 -32Q-5 -32 0 -46Q6 -31 16 -33Q9 -23 17 -14Q6 -12 0 0','#32704f')+
      path('M0 0L0 -46Q6 -31 16 -33Q9 -23 17 -14Q6 -12 0 0','#549875')+
      line('M0 0V-37M-9 -25L0 -16L11 -27','#d7dfa5',1.5),a);
    const berry=(x,y,r)=>circle(x,y,r,'#8c2631')+circle(x-1,y-1,r*.83,'#d6383d')+circle(x-r*.3,y-r*.35,r*.22,'#ffcfad');
    return holly(83,40,1.2,59)+holly(71,40,1.3,-75)+holly(83,38,.73,-15)+
      bob(berry(76,32,11)+berry(64,46,12)+berry(88,48,10)+berry(106,40,6),1,-2,6)+pulse(glint(38,52,.6,gold));
  }
  if(key==='clover'){
    const quatrefoil=repeat(4,i=>group('rotate('+(90*i)+')',path('M0 0C-29 -10 -13 -36 0 -23C14 -36 26 -11 0 0',jade)+
      path('M0 0V-23C14 -36 26 -11 0 0','#68b76a')+line('M-10 -13L0 -8L10 -13','#d0ebb0',2.5)))+circle(0,0,3,'#fcdf80');
    return line('M17 63Q61 63 83 32M16 63Q45 61 36 41',jade,2.6)+
      place(36,41,.63,quatrefoil,11)+bob(place(82,34,1,quatrefoil,-19),3,-2,5)+pulse(glint(120,31,.8,gold));
  }
  if(key==='paperboat'){
    return ripples+circle(109,23,16,'#ffe6ac')+bob(place(72,37,1,
      path('M-44 -9L-13 -4L4 -30L19 -5L45 -10L24 15L-22 17Z',c)+
      path('M-44 -9L-22 17L4 -2Z',t.primary_light)+path('M-13 -4L4 -30L4 -2Z','#f49659')+
      path('M4 -30L19 -5L4 -2Z','#f9ce80')+path('M4 -2L45 -10L-22 17Z',t.ink)+
      line('M-44 -9L4 -2L45 -10M4 -2L-22 17','#fff',1.4),-4),-5,-3,5);
  }
  if(key==='lotus'){
    const petal=(a,s,fill,hi)=>place(0,0,s,
      path('M0 0C-19 -12 -13 -27 0 -42C14 -25 18 -10 0 0',fill)+
      path('M0 0Q-14 -23 0 -42Q-2 -25 5 -12Z',hi),a);
    return oval(72,56,55,9,'#52947f')+path('M68 55L118 47L123 56Z','#fff')+
      bob(group('translate(71 54)',petal(-68,1.1,'#c04e68','#e9889e')+petal(68,1.1,'#c04e68','#e9889e')+
      petal(-36,1.09,'#df698b','#f19cb3')+petal(36,1.09,'#df698b','#f19cb3')+
      petal(0,1.15,'#e2608b','#ffc5cd')+petal(-52,.83,'#ed7093','#ffb4be')+petal(52,.83,'#ed7093','#ffb4be')+
      petal(0,.63,'#f692af','#ffe1d2')),2,-2,6)+pulse(glint(26,18,.6,gold));
  }
  return '';
}
function extraEdge(key,t,side='right',opacity=state.density){
  const ink=ornamentInk(key,t);
  if(!ink)return '';
  const deco='<g opacity="'+opacity+'">'+ink+'</g>';
  if(side==='icon')return ornamentSvg(deco,144,72);
  if(side==='right'||side==='left')
    return ornamentSvg(side==='left'?group('translate(144 0) scale(-1 1)',deco):deco,144,72,60);
  return ornamentSvg(group(side==='start'?'translate(720 0) scale(-.88 .88)':'scale(.88)',deco),720,64);
}

// 纹样两端保持安静，动效限制在中心附近。
function extraDivider(key,t){
  const c=t.primary,ink=t.ink,light=t.primary_light,pale=t.primary_edge,gold='#c08b3d';
  const both=piece=>piece+group('translate(720 0) scale(-1 1)',piece);
  const rails=(x=302)=>both(line('M0 27H'+x,pale,1.8));
  let s='';
  if(key==='meander'){
    s=both(line('M0 23H288V13H323V37H298V22H314V29H307M0 31H278V45H333V8H340',c,2.4,.84))+
      place(360,27,1,box(-9,-9,18,18,0,ink)+pulse(box(-5,-5,10,10,0,'#f5c879')),45);
  }else if(key==='thread'){
    s=both(line('M0 27H273C298 27 335 49 352 29C370 7 335 2 352 31S391 27 407 24',gold,2.5))+
      pulse(glint(360,27,1.22,c),4)+both(circle(267,27,4,c));
  }else if(key==='tide'){
    s=both(line('M0 31H201Q240 30 270 22Q297 15 331 26L360 33',pale,2.2))+
      bob(line('M215 35Q271 32 316 24T403 27T505 34',c,2.5),-6,-4,5)+
      line('M245 38Q311 44 371 26T481 35',light,2)+pulse(circle(360,16,7,'#e7a557'));
  }else if(key==='equinox'){
    s=rails(252)+both(circle(277,27,5,pale)+circle(304,27,9,c)+
      path('M338 15A12 12 0 1 0 338 39Q326 27 338 15',ink))+
      circle(360,27,15,'#f1bd61')+pulse(circle(360,27,20,'none',stroke(gold,1.7)),5);
  }else if(key==='crown'){
    const branch=line('M352 36Q319 41 279 18',c,2.4)+repeat(5,i=>
      place(289+13*i,[24,29,33,36,37][i],.95-i*.065,
        path('M0 0Q-3 -15 -17 -19Q-15 -4 0 0',c)+
        path('M0 0Q-11 9 -23 3Q-10 -5 0 0',light),10+i*4));
    s=rails(255)+both(branch)+pulse(glint(360,24,1,gold));
  }else if(key==='scroll'){
    s=both(line('M0 34H322Q338 34 338 24C338 8 314 12 319 23Q322 29 328 24M299 26H263M360 41H305',c,2.8))+
      bob(path('M328 35Q330 21 342 24C348 -1 378 5 377 23Q391 21 393 35Z',t.primary_tint)+
      line('M329 35Q330 20 342 24C348 1 377 5 377 23Q386 21 392 35H354C332 35 355 10 360 24',c,2.7),0,-3,6);
  }else if(key==='binary'){
    s=both(line('M0 33H239L251 21H314L325 32H347M205 21H227L236 12H293',c,2.3)+
      circle(293,12,4,c)+circle(251,21,4,light)+circle(205,21,3.6,ink))+
      box(345,12,30,30,6,ink)+box(350,17,20,20,3,c)+pulse(box(354,21,12,12,1,'#91dfff'),3)+
      bob(circle(263,21,3.6,light),48,0,5);
  }else if(key==='crescendo'){
    s=rails(254)+repeat(23,i=>{
      const h=[2,4,8,14,6,4,11,18,8,5,13,22,9,14,5,7,15,9,6,10,5,4,2][i];
      const mark=box(259+9*i,27-h,4,2*h,2,i%3?c:light);
      return i%3?mark:pulse(mark,2.4+i*.1,.42);
    });
  }else if(key==='waypoint'){
    s=both(line('M0 27H229',pale,2)+circle(237,27,5,c))+
      line('M237 27Q273 44 300 27C381 -21 401 62 483 27',c,2.1,.8,'stroke-dasharray="7 6"')+
      bob(place(349,20,1,path('M-19 10L0 -12L19 10L0 4Z',c)+path('M0 -12L19 10L0 4Z',ink),81),16,2,5);
  }else if(key==='glacier'){
    s=both(line('M0 39H297',pale,1.8))+
      bob(circle(386,22,13,'#e9a54c'),0,-4,8)+
      path('M244 39L305 20L332 32L360 6L386 32L421 19L476 39Z',pale)+
      path('M286 39L323 28L350 39L360 6L399 39L418 30L453 39Z',light)+
      path('M307 39L360 6L348 23L363 18L344 39M375 39L421 19L411 34L442 39Z',c)+
      path('M328 26L360 6L348 24L347 18L340 24Z','#fff');
  }else if(key==='bloomline'){
    const petal=path('M0 0Q-14 -8 -8 -17L-3 -15L0 -19Q10 -10 0 0','#e99fac');
    s=rails(267)+both(bob(place(295,29,.68,petal,-49),4,3,6)+place(324,36,.72,petal,9))+
      group('translate(360 27)',repeat(5,i=>place(0,0,1.1,petal,72*i))+circle(0,0,6,gold)+pulse(circle(0,0,3,'#fff')));
  }else if(key==='morse'){
    s=both(line('M0 27H251',pale,1.8)+repeat(3,i=>circle(269+i*13,27,3.5,c))+
      box(306,23,29,8,4,ink))+pulse(box(341,23,38,8,4,light),3)+
      line('M360 8V16M360 38V46',ink,2.6);
  }
  return s?'<section data-wx="divider" style="margin:23px 0 14px;">'+ornamentSvg(s,720,54)+'</section>':'';
}

// 标题保留可编辑的真实文字。序号、插画与文字各占自己的位置，长标题自然折行。
function extraHeading(num,txt,t,style,editable=false){
  const ink=t.ink,c=t.primary,hi=t.primary_light,soft=t.primary_tint,pale=t.primary_edge;
  const gold='#c78a37',scarlet='#b63828',n=escHtml(num);
  const serif="font-family:Georgia,'Songti SC',SimSun,serif;";
  const section=(css,inside)=>'<section style="'+css+'">'+inside+'</section>';
  const row=(inside,css='')=>section('display:flex;align-items:center;'+css,inside);
  const print=(s,css='')=>'<span style="flex-shrink:0;line-height:1.15;letter-spacing:1px;color:'+c+';font-size:12px;font-weight:600;'+css+'">'+s+'</span>';
  const title=(css='')=>section('flex:1;min-width:0;',
    '<p '+(editable?'contenteditable="plaintext-only" ':'')+'style="margin:0;word-break:break-word;overflow-wrap:anywhere;'+
    'color:'+ink+';font-size:'+state.headSize+'px;font-weight:650;line-height:1.55;letter-spacing:.35px;'+css+'">'+fmtInline(txt,t)+'</p>');
  const lineFill=(color=pale,kind='solid')=>section('flex:1;border-top:1px '+kind+' '+color+';','');
  const edge=state.location!=='ends'&&state.edge!=='off'?flourish(state.edge,t):'';
  const spacer=section('flex:1;','');
  const center=body=>row((edge?section('width:60px;',''):'')+spacer+body+spacer+edge);
  const rule=(s,h=16)=>ornamentSvg(s,720,h);
  const badge=(s,w=84,h=84,px=42)=>ornamentSvg(s,w,h,px);
  const under=(s,l=7)=>row(s+edge,'gap:8px;margin-top:'+l+'px;');
  const tick=(body,dx=6)=>bob(body,dx,0,4);
  const number=(x,y,size,color)=>label(x,y,num,size,color,700,.5,'middle');
  let html='';
  if(style==='folio'){
    const marker=row(print(n,serif+'font-size:46px;font-weight:500;letter-spacing:-2px;line-height:1;')+
      badge(line('M23 3L4 62',ink,2.4)+tick(circle(9,43,4,hi),3),28,65,15)+lineFill()+edge,
      'gap:10px;margin-bottom:5px;');
    html=marker+title(serif+'font-weight:700;letter-spacing:.85px;');
  }else if(style==='lantern'){
    const light=line('M42 0V20',gold,3)+oval(42,43,34,31,'#921e1b')+
      oval(42,42,27,30,'#c63c25')+oval(42,40,16,28,'#e95a2f')+
      line('M42 12V72M28 16Q-1 42 29 69M56 16Q85 42 55 69','#ffbd64',2)+
      box(26,10,32,8,2,'#78231d')+box(26,69,32,7,2,'#78231d')+
      pulse(oval(42,42,22,20,'#ffdc7d'),4,.42)+number(42,50,23,'#742012')+
      line('M42 75V91',gold,3)+circle(42,86,5,'#f6ad43')+path('M42 89L50 110H34Z',scarlet);
    html=row(badge('<g>'+move('rotate','-4 42 0;4 42 0;-4 42 0',6,true)+light+'</g>',84,114,37)+
      section('min-width:0;flex:1;',row(lineFill('#e2bd88')+edge,'gap:8px;margin-bottom:4px;')+
        title(serif+'font-weight:700;')),'gap:12px;align-items:flex-start;');
  }else if(style==='coast'){
    html=row(print(n,serif+'font-size:24px;font-style:italic;')+badge(path('M0 18Q13 -7 29 7Q23 6 24 15Q14 9 0 18',c)+
      tick(circle(25,3,2.8,hi)),38,21,22)+spacer+edge,'gap:7px;margin-bottom:4px;')+title()+
      rule(line('M0 14Q38 1 80 10T166 8T258 11H720',pale,2)+
      tick(line('M0 9Q32 0 66 10T134 8T201 12',c,4.5),9),24);
  }else if(style==='ledger'){
    const tab=badge(path('M0 2H136L155 19V42H0Z',ink)+
      label(13,29,'FILE',18,'#fff',600,2)+label(82,30,num,22,'#fff',700,1)+
      pulse(circle(136,26,5,hi),3),155,42,78);
    html=row(tab+spacer+edge,'align-items:flex-end;border-bottom:1px solid '+pale+';padding-bottom:0;')+
      rule(repeat(49,i=>box(i*15,0,1.3,i%6?4:10,0,c)),16)+
      section('padding:2px 0 0 3px;',title('letter-spacing:.9px;'));
  }else if(style==='botanical'){
    const stem=line('M93 33Q43 46 6 18','#42765b',2.4)+
      repeat(5,i=>place(22+i*14,[27,34,36,39,37][i],.9,
        path('M0 0Q-13 -3 -17 -20Q-2 -18 0 0',i%2?'#348761':'#8fa66a')+
        line('M0 0L-10 -13','#d3ebbc',1.2),i%2?-78:8));
    const flower=repeat(5,i=>place(0,0,1,path('M0 0Q-16 -18 0 -20Q16 -14 0 0','#d47672'),72*i))+
      pulse(circle(0,0,6,'#ffcf68'),4,.65);
    const spray=stem+bob(place(84,24,.88,flower,8),1,-2,5);
    html=center(badge(spray,108,56,51)+print('第 '+n+' 节',serif+'font-size:14px;padding:0 6px;')+
      badge(group('translate(108 0) scale(-1 1)',spray),108,56,51))+
      section('margin-top:5px;',title('text-align:center;letter-spacing:1px;'+serif+'font-weight:700;'));
  }else if(style==='dial'){
    const gauge=circle(48,48,44,ink)+circle(48,48,40,c)+circle(48,48,33,ink)+
      repeat(25,i=>group('rotate('+(i*10-120)+' 48 48)',box(46.8,8,i%4?1.8:3,i%4?5:8,1,i%4?'#fff':hi)))+
      '<g>'+move('rotate','-60 48 48;52 48 48;-60 48 48',5,true)+path('M46 35L48 11L51 35Z','#ffae52')+'</g>'+
      number(48,59,29,'#fff')+box(40,71,16,3,1,hi);
    html=row(badge(gauge,96,96,48)+title(),'gap:12px;')+
      under(section('flex:1;',rule(line('M0 7H720',pale,2)+box(0,3,56,8,1,c)+tick(box(61,3,18,8,1,hi),36))),2);
  }else if(style==='torn'){
    const fold=badge(path('M0 0H45V44H0Z',c)+path('M0 0H45V44Z','#fff')+
      path('M0 0L45 44H0Z',hi)+pulse(line('M1 1L44 43','#ffe4bb',3),4),45,44,22);
    html=section('background-color:'+t.primary_soft+';padding:0 0 12px 13px;border-left:3px solid '+c+';',
      row(print('NOTE '+n,'letter-spacing:1.8px;')+lineFill(pale,'dashed')+edge+section('align-self:flex-start;',fold),
        'gap:9px;min-height:30px;')+
      section('padding-right:12px;margin-top:2px;',title()));
  }else if(style==='terminal'){
    const prompt=badge(path('M3 5L17 18L3 31L9 36L28 18L9 0Z',c)+pulse(box(28,29,23,5,.5,hi),2.4,.2),55,38,26);
    const prefix=print(n,'font-family:Consolas,monospace;font-weight:400;font-size:16px;padding-right:10px;border-right:2px solid '+pale+';');
    html=row(prefix+prompt+title('letter-spacing:0;'),'gap:10px;align-items:baseline;')+
      under(lineFill(pale,'dashed'),4);
  }else if(style==='eclipse'){
    const moon=circle(44,44,40,'#22254d')+circle(40,41,26,'#ffdb82')+
      circle(50,33,23,'#22254d')+pulse(glint(55,33,.94,'#fff9d6')+glint(64,51,.54,'#fff'),3)+
      circle(24,59,2,'#fff')+circle(34,75,1.8,'#fff');
    html=center(badge(moon,88,88,43))+
      section('margin-top:6px;',title('text-align:center;'))+
      row(lineFill()+print(n,serif+'font-size:15px;')+lineFill(),'margin:5px 18% 0;gap:12px;');
  }else if(style==='sonata'){
    const staff=repeat(5,i=>line('M0 '+(12+7*i)+'h520',pale,1.55));
    const notes=place(66,22,1,line('M0 11V-9L34 -17V4',ink,4)+path('M0 -9L34 -17V-10L0 -2Z',ink)+
      oval(-6,11,9,6,ink)+oval(28,4,9,6,ink));
    const score=section('flex:1;',ornamentSvg(staff+notes+
      bob(place(157,38,1,oval(0,0,9,6,c)+line('M8 0V-28Q10 -17 21 -18',c,3)),-6,-5,5)+
      box(507,8,3,37,0,c)+box(515,8,5,37,0,c),520,54));
    html=row(print('Op. '+n,serif+'font-size:19px;font-style:italic;')+score+edge,'gap:9px;margin-bottom:6px;')+
      title('text-align:right;letter-spacing:.65px;');
  }else if(style==='duotone'){
    const page=badge(box(0,0,100,96,0,ink)+number(50,65,48,'#fff')+
      tick(box(12,80,30,4,0,hi),44),100,96,50);
    html=row(title('letter-spacing:.6px;')+page,'gap:13px;border-top:1px solid '+pale+';')+
      (edge?row(edge+lineFill(),'gap:12px;margin-top:5px;'):'');
  }else if(style==='north'){
    const needle=path('M48 15L57 48H39Z','#c94128')+path('M48 81L57 48H39Z',c)+
      path('M48 15L57 48L48 81Z','#fff','opacity=".34"');
    const compass=circle(48,48,44,'none',stroke(c,2))+circle(48,48,36,soft)+
      repeat(16,i=>group('rotate('+(22.5*i)+' 48 48)',box(47,4,2,i%4?5:10,0,ink)))+
      '<g>'+move('rotate','22 48 48;41 48 48;22 48 48',6,true)+needle+'</g>'+
      circle(48,48,6,gold)+circle(48,48,2,'white');
    const route=section('flex:1;',rule(line('M2 8H720',c,2,.68,'stroke-dasharray="9 6"')+
      circle(6,8,5,c)+circle(713,8,5,c)));
    html=row(badge(compass,96,96,45)+section('min-width:0;flex:1;',
      row(print('N° '+n,serif+'font-size:15px;')+route+edge,'gap:8px;')+title()),'gap:12px;');
  }else if(style==='montage'){
    const stripes=repeat(4,i=>path('M'+(i*21+4)+' 2h10l-6 12H'+(i*21+2)+'Z','#ffce78'));
    const slate=box(3,25,85,56,3,ink)+
      group('translate(3 26)',stripes)+
      group('translate(3 26)','<g>'+move('rotate','-4 0 0;-15 0 0;-4 0 0',4,true)+
        group('translate(0 -14)',box(0,0,85,15,2,ink)+stripes)+'</g>')+
      number(46,71,30,'white');
    const tape=section('flex:1;',rule(repeat(36,i=>box(1+i*20,2,13,11,2,i%5?soft:pale))));
    html=row(badge(slate,92,86,45)+title(),'gap:11px;')+under(tape,4);
  }else if(style==='typecase'){
    const sign=group('rotate(-4 29 43)',box(6,4,48,78,5,scarlet)+
      box(10,8,40,70,2,'none',stroke('#ffc4a3',1.6))+
      number(30,34,23,'#fff9ed')+label(30,65,'章',25,'#fff9ed',600,0,'middle'));
    const col=badge(sign,60,88,30);
    const align=section('min-width:0;flex:1;',title(serif+'font-weight:700;letter-spacing:.9px;')+
      row(lineFill(ink)+badge(pulse(box(2,2,10,10,0,scarlet),4,.68),14,14,8)+edge,'gap:6px;'));
    html=row(col+align,'gap:11px;');
  }
  return html?'<section data-wx="h2-'+style+'" style="margin:27px 0 15px;">'+html+'</section>':'';
}
