// 装帧、印刷与手作。实色版画，文字与插图各自排版，不使用蒙版或外部画笔。
const atelierHeads={
  proof:'校样批注',imprint:'铅字压印',swatchbook:'纸样册',letterpress:'凸版花字',
  palette:'调色笔触',binding:'手缝书脊',marbling:'浮墨纸纹',exhibit:'展签小题'
};
const atelierEdges={
  brushes:'水彩笔',nib:'蘸水笔',books:'精装书',threadspool:'缠线木轴',
  dryflower:'压花标本',easel:'木画架',oribird:'折纸鹭',lamp:'阅读灯'
};
const atelierDivs={
  typeset:'活字行',sewn:'锁线装',flourishink:'墨花',pigments:'颜料点',
  ruffle:'风琴褶',bookmark:'丝带书签',tilework:'拼花砖',petites:'小书页'
};

// 水彩笔尖位于原点。干笔、银色笔箍、木柄分开着色，落笔与抬笔绕笔尖转动。
function atelierBrush(color,paint){
  return path('M0 0Q9 -11 27 -8L28 0Q17 6 0 0','#764933')+
    path('M0 0Q11 -5 20 -2L15 3Z',paint)+path('M10 -5L24 -7L15 -4Z','#eca65f')+
    path('M24 -9L44 -10L44 -1L24 1Z','#708b99')+
    path('M24 -8L44 -9V-6L24 -5Z','#f1faf8')+line('M29 -9V0M40 -10V-1','#436171',1.6)+
    path('M43 -10L119 -12Q126 -9 119 -7L43 -1Z',color)+
    path('M44 -9L113 -11L44 -6Z','#fff9db','opacity=".62"')+line('M46 -10V-1','#d7aa49',2.6);
}
function atelierPigment(x,y,r,col){
  return place(x,y,r,path('M-10 2Q-12 -7 -3 -8L7 -7Q14 0 8 6Q4 10 -6 8Z',col)+
    path('M-8 3Q-8 -9 5 -6Q-3 -4 -8 3','#fff5da','opacity=".67"')+
    path('M-2 6Q6 4 8 -2Q10 7 -2 6','#20182c','opacity=".25"'));
}
function atelierSketch(key,t){
  const ink='#223043',jade='#206f68',celadon='#81c1ae',red='#b93f2b',coral='#ef8163';
  const copper='#a15128',ocher='#df9940',ivory='#fff4d9',gold='#f5ce76',paper='#f8e9c7';
  const shade=oval(84,74,57,4,'#d9c8b5','opacity=".54"');
  if(key==='brushes'){
    const mark=path('M12 60Q34 53 65 62L92 69L74 70L97 75L65 72L70 76L27 70Z',jade)+
      path('M26 64L99 74L55 67Z',celadon);
    return mark+atelierPigment(28,44,.92,coral)+atelierPigment(46,38,.63,ocher)+
      place(34,66,.98,atelierBrush(red,coral),-21)+
      bob(fineSwing(place(46,66,.86,atelierBrush(ink,jade),-12),46,66,-5,4.8),13,3,4.8);
  }
  if(key==='nib'){
    const pen=path('M0 0L9 -12L31 -10L31 6L12 9Z','#ba7529')+
      path('M0 0L9 -12L31 -10L23 -2Z',gold)+path('M0 0L11 7L23 -2Z','#f3dfad')+
      line('M0 0L17 -2',ink,1.7)+circle(17,-2,3,ink)+
      path('M24 -12L102 -11Q116 -6 103 -2L25 6Z',ink)+path('M25 -9L98 -9L25 -5Z','#849fb1')+
      line('M29 -12L30 6M33 -12L34 5',ocher,2.1);
    const drop='<g>'+move('translate','0 0;0 2;0 12;0 14;0 0',3.6)+anim('opacity','0;1;1;0;0',3.6)+
      path('M57 52Q48 64 57 63Q63 63 57 52',ink)+'</g>';
    return path('M17 35H47L52 44V69H10V44Z',ink)+box(18,27,27,10,2,copper)+
      box(22,25,20,10,1,ocher)+box(15,46,30,17,1,paper)+
      path('M30 49L36 55L30 60L24 55Z',ink)+line('M13 42L21 38H34','#92b8be',2)+
      fineSwing(place(57,52,1,pen,-15),57,52,-5,3.6)+drop+
      path('M53 72Q62 66 121 68L84 70L136 73Z',ink);
  }
  if(key==='books'){
    const vol=(x,y,w,col,tab)=>place(x,y,1,box(0,0,w,18,3,col)+
      path('M21 3H'+(w-3)+'Q'+(w-7)+' 9 '+(w-3)+' 15H21Z',paper)+
      line('M22 7H'+(w-8)+'M21 12H'+(w-11),'#c7a079',1.2)+
      box(4,3,4,12,1,'white','opacity=".33"')+box(13,1,2,16,0,gold)+
      (tab?path('M78 7H92L89 30L82 25L74 30Z',red):''));
    const loose=path('M38 20Q37 14 67 12L121 12V17H51Z',paper)+
      line('M49 17H121','#ad8a54',1.2);
    return shade+vol(21,54,112,ink)+vol(32,36,114,red)+vol(17,18,104,jade,true)+
      fineSwing(loose,38,18,-5,6);
  }
  if(key==='threadspool'){
    const reel=place(75,40,1,box(-24,-26,48,54,3,'#9f3932')+
      box(-21,-26,36,54,3,'#d65a45')+box(-15,-26,13,54,2,coral)+
      repeat(9,i=>line('M-23 '+(-20+i*5)+'l46 -3',i%3?'#af3923':'#ffbe93',1.4,.87))+
      box(-32,21,64,9,3,copper)+oval(0,21,32,5,ocher)+box(-32,-25,64,9,2,copper)+
      oval(0,-25,32,7,gold)+oval(0,-25,14,4,copper)+oval(0,-26,10,2,ink),-12);
    return shade+line('M8 63Q16 51 37 64T90 64',red,2.7)+reel+
      fineSwing(line('M108 67L145 16','#526a7b',3.3)+line('M140 23L144 17','#e2ddc4',1.5)+
      path('M108 67L109 61L113 64Z',ink)+line('M97 47Q136 46 142 20Q151 26 152 49',red,2.2),108,67,-6,5);
  }
  if(key==='dryflower'){
    const leaves=path('M0 0Q-7 -25 -27 -23Q-20 -5 0 0',jade)+
      path('M0 0Q9 -16 31 -16Q18 3 0 0',celadon)+line('M-23 -20L0 0L22 -13',ivory,1.4,.68);
    const flower=(x,y,s,col)=>place(x,y,s,repeat(9,i=>group('rotate('+(40*i)+')',
      path('M0 0C-8 -5 -9 -21 0 -20Q10 -22 4 -3Z',col)+line('M0 -3L-2 -16',ivory,1.4,.52)))+
      circle(0,0,7,'#734134')+circle(-1,-1,4,gold));
    const sprig=line('M130 71L39 35M114 65Q111 39 72 21M110 64L119 29','#757137',2.6)+
      place(81,51,1,leaves,-20)+place(114,54,.8,leaves,12)+
      flower(37,35,1.08,'#cb5b4a')+flower(73,27,.88,'#eea843')+flower(120,26,.8,'#aa6597');
    return fineSwing(sprig,127,68,3.4,6)+path('M95 70L112 45L126 53L111 77Z','#e2c187','opacity=".84"');
  }
  if(key==='easel'){
    const wood=line('M63 29L45 76M102 29L120 76M82 3V71',copper,6)+line('M81 5V67',ocher,2);
    return shade+wood+box(35,9,95,51,1,ink)+box(36,9,93,49,1,paper)+
      circle(62,27,11,'#f4a344')+path('M37 43L55 37L67 41L89 27L126 42V56H37Z','#6fa09a')+
      path('M36 56Q50 45 68 48L110 32L129 43V57Z',jade)+
      bob(path('M72 22Q79 17 80 24Q90 22 92 26H65Z','#fffdf2'),7,-2,5)+
      box(29,57,108,6,1,ocher)+box(75,6,16,7,2,copper)+
      fineSwing(place(104,49,.5,atelierBrush(red,jade),-24),153,28,-8,5);
  }
  if(key==='oribird'){
    const bird=path('M14 48L67 40L111 66L71 67Z','#549e9c')+
      path('M71 67L44 12L96 55Z','#96d5ce')+
      path('M71 67L94 54L124 13L139 23L127 22L116 57Z','#30667b')+
      path('M127 22L139 23L157 34L129 30Z',ocher)+
      path('M91 56L123 14L126 21L109 52Z','#a2ddda')+circle(128,21,2,ink)+
      fineSwing(path('M93 57L19 10L58 60L74 67Z','#27667f')+
        path('M93 57L19 10L72 56Z','#89c9d3')+path('M20 11L58 60L71 66Z','#cce9dd'),88,57,-10,4.6);
    return oval(96,75,47,3,t.primary_tint)+bob(bird,3,-4,4.6);
  }
  if(key==='lamp'){
    const light=path('M87 32L49 68H147L119 31Z','#ffd16f','opacity=".56"')+
      oval(98,68,44,5,'#ffd16f','opacity=".62"');
    const shadeHead=oval(104,35,8,7,'#efb143')+
      path('M84 37L94 15H112L125 37Z',jade)+path('M96 16H103L100 37H89Z',celadon)+
      box(94,10,16,7,3,ink)+box(84,36,41,3,1,ocher);
    return shade+box(18,65,58,7,3,ink)+line('M46 65L30 38L82 11L101 14',ink,4.7)+
      line('M56 65L39 40L83 17',ocher,2.5)+circle(35,39,5,copper)+circle(35,39,2,ivory)+
      fineSwing(pulse(light,5,.65)+shadeHead,100,13,8,5)+box(79,60,56,7,1,red)+box(84,61,51,4,0,ivory);
  }
  return '';
}
function atelierEdge(key,t,side='right',opacity=state.density){
  const ink=atelierSketch(key,t);
  if(!ink)return '';
  const deco='<g opacity="'+opacity+'">'+ink+'</g>';
  if(side==='icon')return ornamentSvg(deco,168,82);
  if(side==='left'||side==='right')
    return ornamentSvg(side==='left'?group('translate(168 0) scale(-1 1)',deco):deco,168,82,64);
  return ornamentSvg(group(side==='start'?'translate(720 0) scale(-.84 .84)':'scale(.84)',deco),720,70);
}

// 细分隔聚在中间，左右的纸面留白保持连续。
function atelierDivider(key,t){
  const c=t.primary,ink=t.ink,light=t.primary_light,pale=t.primary_edge,gold='#c68939',ivory='#fff4da';
  const mirror=s=>s+group('translate(720 0) scale(-1 1)',s);
  let a='';
  if(key==='typeset'){
    const block=(i,body)=>place(294+33*i,12,1,path('M0 0H25V27L19 34H-6V7Z',ink)+
      path('M0 27H25L19 34H-6Z',light)+box(0,0,25,27,0,i===2?gold:c)+body);
    a=repeat(5,i=>{
      const piece=block(i,i===2?glint(12,13,.84,ivory):
        line(i%2?'M8 7H17M8 13H14M8 19H16':'M8 6V20M14 6V15M19 6V20',ivory,2.2));
      return i===2?bob(piece,0,-7,3.2):piece;
    });
  }else if(key==='sewn'){
    const eye=repeat(9,i=>circle(260+25*i,27,3,ink));
    const stitch=repeat(8,i=>line('M'+(260+25*i)+' 27q13 '+(i%2?14:-14)+' 25 0',c,3));
    a=eye+stitch+fineSwing(path('M436 27L491 8L489 13Z',gold)+line('M476 15L486 12',ink,1.6)+
      line('M459 27L483 14Q489 17 486 26',c,2),436,27,12,4);
  }else if(key==='flourishink'){
    const inkLeaf=path('M347 29Q309 -3 302 21Q318 15 330 25Q294 13 279 35Q319 20 347 29',c)+
      path('M339 29Q332 42 311 43Q318 31 339 29Z',light)+circle(290,17,3,gold);
    a=mirror(fineSwing(inkLeaf,347,29,-5,5))+path('M349 28L360 10L371 28L360 46Z',ink)+
      path('M349 28L360 10L360 46Z',gold);
  }else if(key==='pigments'){
    a=['#ca523c','#e89438','#f1be55','#43a79c','#4167a2','#8c4f7f'].map((col,i)=>
      bob(atelierPigment(282+31*i,29,i%2?1.26:1,col),0,i%2?5:-5,3.2+i*.4)).join('');
  }else if(key==='ruffle'){
    const paper=repeat(6,i=>group('translate('+(271+i*30)+' 0)',
      path('M0 20L15 9V35L0 46Z',i===2?gold:c)+path('M15 9L30 20V46L15 35Z',i===2?'#efbd65':light)));
    a=group('translate(360 0)','<g>'+move('scale','1 1;.82 1;1 1',5,true)+group('translate(-360 0)',paper)+'</g>');
  }else if(key==='bookmark'){
    const tail=path('M343 7H360L351 49L342 37L330 44Z',c)+
      path('M354 7H371L389 40L373 36L365 47Z',gold)+
      path('M354 7L371 7L360 18Z',ink);
    a=mirror(line('M258 22H319L339 7M258 30H316',pale,2)+circle(269,37,2.6,c))+
      fineSwing(tail,356,8,7,4.4);
  }else if(key==='tilework'){
    const petal=repeat(4,i=>group('rotate('+(90*i)+')',path('M0 0Q-13 -12 0 -17Q13 -12 0 0',i%2?light:c)));
    a=repeat(5,i=>place(276+i*42,28,i===2?1.1:.84,(i===2?rotate(petal,12):petal)+box(-3,-3,6,6,.2,gold),i%2?45:0));
  }else if(key==='petites'){
    const leaf=path('M0 3L-18 -11V13L0 24Z',pale)+line('M-14 -3L-4 5M-14 3L-4 11',c,1.6);
    a=repeat(3,i=>place(299+i*61,20,1.13,leaf+group('scale(-1 1)',leaf)+
      fineSwing(path('M0 4L13 -12V12L0 24Z',i===1?gold:c),0,24,-31,3.2+i*.7)));
  }
  return a?'<section data-wx="divider" style="margin:17px 0 14px;">'+ornamentSvg(a,720,56)+'</section>':'';
}

// 字号、章节编号、可编辑标题及点缀遵循全篇设置。图形中不放用户的标题正文。
function atelierHeading(num,txt,t,style,editable=false){
  const c=t.primary,ink=t.ink,hi=t.primary_light,pale=t.primary_tint;
  const red='#c3452d',gold='#c2832f',ivory='#fff3da',n=escHtml(num);
  const serif="font-family:Georgia,'Songti SC',SimSun,serif;";
  const sec=(s,css)=>'<section style="'+css+'">'+s+'</section>';
  const flex=(s,css='')=>sec(s,'display:flex;align-items:center;'+css);
  const fill=sec('','flex:1;min-width:0;');
  const tag=(s,css='')=>'<span style="flex-shrink:0;color:'+c+';font-weight:650;font-size:13px;line-height:1.25;letter-spacing:1.1px;'+css+'">'+s+'</span>';
  const topic=(css='')=>sec('<p '+(editable?'contenteditable="plaintext-only" ':'')+
    'style="font-size:'+state.headSize+'px;line-height:1.55;letter-spacing:.45px;font-weight:650;margin:0;'+
    'overflow-wrap:anywhere;word-break:break-word;color:'+ink+';'+css+'">'+fmtInline(txt,t)+'</p>','flex:1;min-width:0;');
  const corner=state.edge!=='off'&&state.location!=='ends'?flourish(state.edge,t):'';
  const rail=(s,css='')=>flex(s+fill+corner,'margin-bottom:6px;gap:7px;'+css);
  const centered=s=>flex((corner?sec('','width:64px;'):'')+fill+s+fill+corner,'margin-bottom:6px;');
  const number=(x,y,size,color)=>label(x,y,num,size,color,700,-.8,'middle','font-family="Georgia,serif"');
  let body='';
  if(style==='proof'){
    const mark=path('M1 57Q46 47 92 53L67 55L89 57Z',red)+
      number(44,43,42,ink)+line('M78 44L88 28L98 39',red,3.2)+
      fineSwing(path('M84 26L111 3L118 10L89 30L78 32Z',red)+
        path('M78 32L84 26L89 30Z',gold)+line('M90 23L110 7',ivory,1.8),78,32,10,3);
    body=rail(ornamentSvg(mark,124,63,63))+sec(topic(serif+'letter-spacing:.8px;'),'padding-left:14px;');
  }else if(style==='imprint'){
    const sort=path('M8 7H73L87 25V72H22L8 57Z',ink)+path('M73 7L87 25V72L73 57Z',hi)+
      box(8,7,65,50,1,c)+number(41,46,37,ivory)+line('M22 66H71',gold,2);
    const die=oval(48,82,36,4,t.primary_edge)+bob(sort,0,8,3);
    body=flex(ornamentSvg(die,96,89,46)+topic('font-weight:750;'),'gap:13px;')+
      (corner?flex(fill+corner,'margin-top:3px;'):'');
  }else if(style==='swatchbook'){
    const fan=[ink,c,hi,'#e6b951','#ce6043'].map((color,i)=>{
      const strip=path('M0 -18H87V17H0L-4 12V-13Z',color)+box(38,-14,19,28,0,'#fff','opacity=".22"')+
        box(59,-14,24,28,0,'#fff','opacity=".48"');
      return fineSwing(group('rotate('+(i*8-32)+')',strip),0,0,-(4-i)*2.2,4.2);
    }).join('');
    const cards=group('translate(24 77)',fan+circle(5,0,5,ivory)+circle(5,0,2,ink));
    body=rail(ornamentSvg(cards,120,98,52)+tag('纸样 '+n,serif+'font-size:14px;'))+
      topic('letter-spacing:.9px;');
  }else if(style==='letterpress'){
    const sprig=path('M2 35Q24 6 52 24Q62 31 71 27C78 23 71 15 66 21Q69 9 80 16Q88 29 71 34Q41 14 2 35',c)+
      path('M50 28Q32 30 18 44Q42 45 50 28M49 19Q25 2 12 14Q33 31 49 19Z',hi)+
      fineSwing(path('M74 33Q50 32 48 50Q72 47 74 33',gold),74,33,10,4.8);
    const ornament=ornamentSvg(sprig,90,59,38)+tag(n,serif+'font-size:26px;padding:0 6px;')+
      ornamentSvg(group('translate(90 0) scale(-1 1)',sprig),90,59,38);
    body=centered(ornament)+topic(serif+'font-weight:700;text-align:center;letter-spacing:1px;');
  }else if(style==='palette'){
    const strokeInk=path('M2 24Q60 2 125 12L94 17L136 18L99 26L132 30L103 31L114 37L8 44Z',hi,'opacity=".49"')+
      path('M3 40L107 29L38 41L94 43L2 50Z',c,'opacity=".4"')+
      number(55,39,35,ink)+bob(place(112,31,.58,atelierBrush(ink,c),-15),12,-4,4);
    body=rail(ornamentSvg(strokeInk,202,56,94))+topic(serif);
  }else if(style==='binding'){
    const holes=repeat(4,i=>circle(19,i*22+10,3.5,ink)+
      path('M18 '+(i*22+10)+'q-16 -1 -17 6q8 -3 17 -3Z',c));
    const stitched=path('M5 4L25 2V87L5 90Z',pale)+line('M18 9V76',c,2.2)+holes+
      fineSwing(path('M19 74Q41 87 32 63Q28 56 24 62Q34 78 19 74',gold),19,74,18,4);
    body=flex(ornamentSvg(stitched,42,93,21)+sec(rail(tag('第 '+n+' 辑',serif+'letter-spacing:2px;'))+
      topic(serif+'letter-spacing:.7px;'),'flex:1;min-width:0;'),'gap:9px;align-items:flex-start;');
  }else if(style==='marbling'){
    const marble=path('M1 18C31 0 49 4 72 27S115 51 159 23C134 51 103 79 51 40Q20 17 1 18',c)+
      path('M1 18Q35 4 68 32T154 27Q119 79 57 37Q24 13 1 18',hi)+
      bob(path('M10 20Q45 17 68 43T138 47Q104 77 63 47T10 20',gold),0,-6,5)+
      line('M27 5C69 1 70 61 135 28',c,2);
    body=flex(tag(n,serif+'font-size:31px;font-style:italic;')+ornamentSvg(marble,163,67,70)+fill+corner,
      'gap:7px;margin-bottom:4px;')+topic('text-align:right;');
  }else if(style==='exhibit'){
    const painting=box(0,4,67,75,0,'#fae6c9')+path('M0 32Q42 11 47 52L49 79H0Z',ink)+
      bob(circle(44,24,15,red),0,9,5)+path('M8 79L67 42V79Z',gold)+
      path('M10 61L61 58L19 67Z',ivory)+box(73,62,24,4,0,c)+box(73,70,12,2,0,hi);
    body=flex(ornamentSvg(painting,100,83,54)+sec(topic()+
      flex(tag('Fig. '+n,serif+'font-size:14px;letter-spacing:1px;')+fill+corner,'margin-top:3px;'),
      'flex:1;min-width:0;'),'gap:12px;align-items:flex-start;');
  }
  return body?'<section data-wx="h2-'+style+'" style="margin:27px 0 15px;">'+body+'</section>':'';
}
