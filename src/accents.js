// 插画版心 168 × 80。轮廓、高光及阴影都由实色形状组成，关闭动画仍是一张完整插画。
const fineHeads={
  manga:'漫画分镜',pixie:'像素冒险',speed:'疾风手书',rocket:'火箭发射',
  spectra:'光谱色票',ridge:'云山题记',tealeaf:'茶笺小字',washi:'纸胶带',
  porcelain:'青花瓷片',brook:'溪石拾句',moka:'咖啡手账',coda:'剧场帷幕'
};
const fineEdges={
  crane:'丹顶鹤',corgi:'小柯基',sleepy:'瞌睡猫',comet:'彗星',aero:'双翼机',
  freesia:'小苍兰',pinecone:'松果',humming:'蜂鸟',umbrella:'纸伞',
  sundae:'冰淇淋',kite:'风筝',cottage:'林间小屋',quill:'羽毛笔',jelly:'水母'
};
const fineDivs={
  confetti:'彩纸礼赞',ripstop:'千鸟格',seed:'蒲公英',fir:'松林',gemdust:'碎星',
  pageflip:'翻书',steam:'咖啡香',seashell:'贝壳',wheat:'麦穗',pixelrun:'像素跑道',
  silk:'丝绸结',train:'小火车'
};

function fineSwing(body,x,y,degrees,period){
  return '<g>'+move('rotate','0 '+x+' '+y+';'+degrees+' '+x+' '+y+';0 '+x+' '+y,period,true)+body+'</g>';
}
function fineFir(x,y,s,shade,light){
  return place(x,y,s,path('M-2 1V-12H2V1Z','#8b5b37')+
    path('M0 -50L-11 -30L-6 -31L-16 -17L-9 -19L-20 -7L0 -4L19 -7L9 -19L16 -17L6 -31L11 -30Z',shade)+
    path('M0 -50L-11 -30L-6 -31L-16 -17L-9 -19L-20 -7L0 -4L-5 -10L0 -13L-6 -24L0 -23L-4 -34L0 -33Z',light));
}
function accentArt(key,t){
  const ink='#23253f',navy='#153959',jade='#187065',honey='#efa743',rust='#c75e2a';
  const cream='#fff6da',peach='#fbcc99',light='#88cacc',ruby='#c93f51',c=t.primary;
  const shine=(x,y,s=.63)=>pulse(glint(x,y,s,honey)+glint(x+13,y-9,s*.51,'#ef8862'),3.6);
  if(key==='crane'){
    const wing=path('M88 44Q75 14 22 7L45 20L31 18L54 30L42 27L64 39Z',ink)+
      path('M94 43Q76 8 27 9L50 17L43 17L59 25L49 24L65 35Z','#c2dad5')+
      path('M91 41Q80 20 48 16L72 31L59 25L75 38Z','#fffcf4');
    return line('M68 44L8 51M68 45L17 58M19 50L7 48',ink,2)+
      group('translate(0 85) scale(1 -.9)',wing)+
      path('M62 37Q85 44 108 30Q121 19 137 25Q113 28 109 38Q85 59 58 44Z','#99bab7')+
      path('M58 43Q75 31 100 36Q110 32 115 25L128 24Q110 36 108 42Q90 55 58 43','#fdf2df')+
      path('M98 34Q118 29 119 21Q133 15 143 24L158 31L138 27Q126 32 116 27Q110 34 98 34',ink)+
      path('M119 21Q130 11 139 22L132 24L127 21Z','#d94436')+circle(135,24,1.65,'white')+
      fineSwing(wing,88,43,-8,5.4)+shine(101,58,.48);
  }
  if(key==='corgi'){
    const ear=path('M-34 39Q-50 -4 -28 -5Q-16 -3 -9 25Z','#cd752e')+
      path('M-32 30Q-40 -2 -28 0Q-18 6 -17 23Z','#ffb9a3')+
      path('M-30 26L-32 11L-22 22Z','#ffe2ad');
    const eye=circle(-17,42,5.2,ink)+circle(-18,40,1.8,'white')+
      oval(-25,50,5.4,2.3,'#f49773')+path('M-26 34Q-19 27 -14 32Q-19 31 -26 34','#ffefca');
    return oval(85,72,49,4,'#eaded0')+shine(20,40)+group('translate(84 3)',
      fineSwing(ear,0,28,-7,4)+group('scale(-1 1)',ear)+
      path('M-39 49Q-37 12 0 15Q36 13 40 50Q36 71 0 71Q-35 70 -39 49','#ee993e')+
      path('M-39 49L-30 53L-32 47Q-14 58 -8 44L0 15L8 44Q16 58 31 48L30 54L40 50Q35 71 0 71Q-36 70 -39 49',cream)+
      path('M-28 29Q-12 14 0 15L-8 44Q-11 50 -16 49Q-25 44 -28 29','#ffb84e')+
      eye+group('scale(-1 1)',eye)+path('M-7 48Q-6 44 0 45Q8 44 7 48L0 54Z',ink)+
      path('M-7 55Q0 53 7 55Q6 68 0 68Q-6 67 -7 55','#c44c57')+
      bob(path('M-5 57Q0 54 5 57Q5 66 0 66Q-5 66 -5 57','#ff858b'),0,2,2.2)+
      line('M-13 52Q-8 60 0 53Q8 60 13 52',ink,2.7))+
      bob(path('M133 31C118 20 134 15 135 22C143 12 149 26 133 31','#e4584e'),1,-5,3.6);
  }
  if(key==='sleepy'){
    const stripes=path('M93 18L103 30L102 18M111 19L118 30L120 22M122 24L129 36L130 28','#ad6032');
    return oval(81,66,67,6,'#e9dfcf')+bob(
      path('M32 55Q48 20 87 18Q136 12 148 46Q155 72 118 66H47Z','#d77e3b')+
      path('M71 55Q62 24 89 18Q121 14 136 40Q130 58 121 59Z','#eaa555')+stripes,0,-2,4)+
      path('M20 60Q14 54 23 38L22 17L41 27L61 26L79 17L76 39Q85 60 57 66Q36 67 20 60','#e9a452')+
      path('M24 57Q41 49 47 43Q56 52 70 58Q56 70 24 57',cream)+
      path('M26 34L26 23L36 29M65 28L75 23L72 34','#ef897e')+
      path('M38 27L43 36L46 26M49 26L53 36L56 26','#ad6032')+
      line('M27 43Q32 50 39 44M55 44Q61 50 66 43M42 56L47 53L52 56',ink,2.4)+
      path('M43 49H51L47 54Z',ink)+
      fineSwing(path('M146 40Q158 71 87 67C63 62 82 48 96 53Q136 58 146 40',rust)+
        path('M97 53Q116 56 125 52L114 65L102 66L111 57L94 66H86Z','#eeaa5b')+
        path('M96 53Q65 50 83 66L94 66Z',cream),143,52,3,4.4)+
      bob(line('M87 11h9l-8 8h9M100 5h7l-5 6h6',c,2.5),1,-3,4);
  }
  if(key==='comet'){
    const tail=path('M8 65L111 13L128 42Z','#a8e6fa')+
      path('M24 60L116 15L116 43Z','#6276e4')+
      path('M38 53L103 42L127 25Z','#a0419c')+
      path('M35 55L116 20L113 32Z','#fff3bb');
    const star=path('M0 -28L9 -8L31 -5L15 9L20 29L0 18L-20 28L-15 8L-29 -6L-8 -9Z','#ed852a')+
      path('M0 -28L9 -8L31 -5L0 2L-29 -6L-8 -9Z','#ffdb62')+
      path('M0 -28L0 2L-20 28L-15 8L-29 -6L-8 -9Z','#ffeb8e')+
      path('M0 2L20 29L0 18L-20 28Z','#ffbe38')+glint(-10,-5,.58,'white');
    return bob(tail+place(120,31,.9,star,17),5,-3,4.8)+
      pulse(glint(46,31,.8,light)+glint(75,56,.82,'#9663dc')+glint(33,66,.48,honey)+circle(89,13,2.4,c));
  }
  if(key==='aero'){
    const wing=path('M46 1H-34Q-45 5 -35 13H52Q59 4 46 1','#ef8833')+
      path('M50 3H-32Q-38 6 -32 9H53Z','#ffcd56')+box(-21,2,5,11,0,'#fff2ae');
    const plane=path('M-56 -3Q-57 -39 -40 -26L-28 -5Q33 -13 40 0Q56 24 19 19L-56 3Z',rust)+
      path('M-56 -3Q26 -13 38 -4V7H-40Z','#f9bc39')+
      oval(-46,-1,19,4,'#e48732')+box(36,-9,10,27,3,navy)+
      line('M-6 31L3 15L24 31M-17 20V-15M23 20V-15',navy,2.6)+
      circle(-5,29,6,ink)+circle(24,29,5,ink)+circle(8,0,7,navy)+circle(7,-2,4,light)+
      place(-6,-24,.94,wing)+place(-6,10,1.07,wing)+
      group('translate(49 4)',pulse(oval(0,0,3.7,22,navy),1.6)+circle(0,0,6,rust));
    return line('M3 48H33M13 55H43M17 65H31',light,2)+bob(place(88,38,1,plane,-10),4,-3,5);
  }
  if(key==='freesia'){
    const bud=(x,y,s,a)=>place(x,y,s,
      path('M0 1Q4 -15 -13 -27Q-10 -32 -3 -29Q1 -42 8 -32Q22 -37 17 -24Q18 -19 0 1','#e9a137')+
      path('M0 -1Q7 -21 -3 -29Q1 -42 8 -32Q22 -37 17 -24Q10 -12 0 -1','#ffe59b')+
      path('M-10 -27Q7 -23 16 -30Q8 -19 -10 -27',rust)+
      path('M-5 -4L0 5L9 -7L2 -4L-1 -13Z',jade),a);
    const branch=line('M145 71Q90 38 25 48M97 52Q88 30 71 30','#5c7939',2.6)+
      bud(111,55,1.15,11)+bud(87,50,1.25,-11)+bud(68,47,.93,-38)+bud(41,46,.76,-58)+bud(27,47,.53,-87);
    return path('M150 70Q99 49 34 65Q107 43 150 70M146 71Q118 38 143 11Q130 42 146 71',jade)+
      fineSwing(branch,143,71,2,6)+pulse(glint(56,13,.65,honey));
  }
  if(key==='pinecone'){
    const leaves=repeat(9,i=>group('rotate('+(i*8-32)+')',
      path('M0 0Q-24 -5 -47 0Q-24 -1 0 3',i%2?'#40876d':'#194e45')));
    const cone=repeat(6,i=>repeat(i===5?1:i===0?2:3,j=>{
      const x=i===5?0:i===0?j*13-6:(j-1)*13;
      return place(x,i*8,1,path('M-10 0Q0 -8 10 0L6 9L0 14L-7 8Z','#814329')+
        path('M-10 0L0 5L10 0L6 9L-1 10L-7 8Z','#ba7335')+line('M-9 0L0 5L9 0',peach,2.1));
    }));
    return line('M133 10L31 34M84 22L90 35','#6f412a',3.4)+
      place(58,32,1,leaves,2)+place(73,27,1.18,leaves,-12)+place(113,15,.88,leaves,204)+
      fineSwing(place(90,21,.98,cone,19),90,21,-5,5)+shine(136,59);
  }
  if(key==='humming'){
    const wing=path('M18 42Q17 26 -28 3Q-25 12 -22 16L-27 13L-18 25L-23 22Q-16 36 18 42',navy)+
      path('M12 38Q5 23 -26 6Q-18 23 12 38','#2e9793')+
      path('M5 37L-21 19L-14 27Z','#53d4ba');
    const bird=place(18,0,1,fineSwing(place(42,3,.88,wing,15),63,46,10,2.1)+
       path('M68 27Q86 20 91 32L126 37L91 37Q78 52 51 55L15 69L26 60L6 65Q29 49 45 40Z',navy)+
       path('M90 30Q76 17 60 31L26 54L64 45Z','#2aaca4')+
       path('M50 52Q66 44 72 32L90 37Q76 52 50 52','#ebaa44')+
       path('M72 32L90 37Q83 48 72 46Z','#d0485a')+
       circle(81,30,3.5,'#fff')+circle(82,30,2.4,ink)+fineSwing(place(30,4,1,wing),49,45,-21,1.8));
    return bob(bird,2,3,5)+path('M163 71Q151 54 154 37L157 38Q153 54 165 57',jade)+
      place(155,40,.8,repeat(5,i=>group('rotate('+(72*i)+')',
        path('M0 0Q-9 -18 0 -16Q12 -16 0 0','#e76076')))+circle(0,0,4,cream));
  }
  if(key==='umbrella'){
    const canopy=path('M14 41Q42 7 80 11Q129 17 152 41Q137 37 121 46Q93 38 79 50Q55 38 35 45Q24 39 14 41','#bf3b41')+
      path('M14 41Q39 5 80 11Q38 24 35 45Q23 39 14 41M80 11Q121 24 121 46Q93 38 79 50Z','#e56d55')+
      line('M14 41L80 11L152 41M35 45L80 11L121 46M79 50L80 11M55 44L80 11L100 44','#ffe3a8',1.4,.87)+
      path('M67 13L81 8L91 13Z',ink)+
      pulse(glint(60,28,.53,cream)+glint(51,32,.28,cream),4);
    return group('rotate(-10 80 42)',line('M81 4V63Q82 79 69 67','#99592d',3.6)+canopy)+
      bob(path('M41 57Q26 57 32 69Q44 70 41 57M133 42Q121 45 129 53Q141 47 133 42','#e58b93'),-3,4,4);
  }
  if(key==='sundae'){
    const scoop=(x,y,col,tint)=>place(x,y,1,
      path('M-25 4C-20 -25 19 -28 24 3Q30 14 18 13Q8 20 1 13Q-4 21 -15 14Q-29 18 -25 4',col)+
      path('M-21 5Q-16 -18 3 -18Q17 -17 18 -1L8 -8Q-7 -2 -6 7Q-14 4 -21 5',tint)+
      oval(-11,-8,4,2,'#fff8ee'));
    const wafer=group('rotate(25 89 44)',box(83,4,11,42,2,'#f7c272')+repeat(4,i=>line('M83 '+(9+i*9)+'l11 -5',rust,2.8)));
    return oval(83,73,36,3,'#e7cec4')+wafer+scoop(66,37,'#e56372','#feb7b2')+
      scoop(101,37,'#50a78b','#bce7b4')+scoop(86,26,'#f9af45','#ffe5ac')+
      path('M44 44H124Q116 64 88 64V70H101L108 74H60L67 70H80V64Q54 62 44 44','#4a92b2')+
      path('M49 45H114Q103 65 80 62Q57 60 49 45','#9bd4d2')+path('M58 46H74L79 59L68 56Z','#d7fff7')+
      bob(circle(70,14,8,'#c92546')+circle(68,12,2,'white')+line('M71 11L78 4',jade,2),-4,0,4)+shine(29,28)+shine(130,60);
  }
  if(key==='kite'){
    const bow=path('M0 0L-8 -4L-7 6L0 1L8 5L9 -4Z','#db573c');
    return line('M11 66Q45 67 62 48Q82 26 104 42',navy,1.75)+place(38,62,.93,bow,-8)+place(68,43,.85,bow,-27)+
      fineSwing(group('translate(115 30) rotate(17)',
        path('M0 -26L33 -7L0 40L-34 -7Z','#e7593e')+
        path('M0 -26V-7H33ZM-34 -7L0 40V-7Z','#ffc154')+
        path('M0 -7V21L20 -6M-19 -7L0 -19V-7Z','#195285')+
        line('M0 -26V40M-34 -7H33',cream,1.6)+
        path('M-31 -7Q-44 8 -54 4Q-41 12 -29 -4M33 -7Q42 -4 41 7Q45 -8 33 -7',ruby)),104,42,8,5)+
      line('M12 29H49M23 22H65M107 68H128',light,1.7);
  }
  if(key==='cottage'){
    return fineFir(125,61,1.08,'#23554b','#60a287')+fineFir(38,64,.92,'#386961','#87ba93')+
      path('M8 65Q47 56 103 61Q146 61 164 69Q85 78 8 65','#acbd7b')+
      box(93,19,10,19,0,rust)+path('M46 38L68 16L113 38V63H46Z','#96603e')+
      path('M46 38L68 16L89 37V63H46Z','#ffdeb2')+
      path('M36 42L67 11L106 13L129 42H89L67 22L45 42Z','#a03627')+
      path('M67 11L106 13L129 38H91Z','#e77042')+
      box(61,44,12,19,1,navy)+box(96,44,11,12,0,cream)+line('M101 44V56M96 50H107',rust,1.8)+
      pulse(box(62,45,10,8,0,honey),4)+bob(line('M98 18Q90 13 101 9Q109 6 102 4','#b1bcc8',3),-4,-2,5)+
      fineFir(137,66,.63,'#20443e','#4a8075');
  }
  if(key==='quill'){
    const nib=path('M55 56C90 13 103 15 144 6Q129 33 114 31L123 34L91 41L102 43L77 47Z','#2d5785')+
      path('M55 56C90 13 103 15 144 6Q108 29 55 56','#6c9faa')+
      path('M75 42L92 23L90 34L112 12L105 27Z','#fff')+
      line('M39 67Q83 34 133 12',honey,2.5)+path('M38 67L47 55L53 60Z',navy);
    return path('M6 70Q69 64 136 70L77 71L119 73L12 72Z',c,'opacity=".48"')+
      fineSwing(nib,39,67,5,4)+shine(136,51)+circle(27,59,3,c);
  }
  if(key==='jelly'){
    const medusa=repeat(6,i=>bob(line('M'+(65+i*8)+' 37q6 8 -2 16t4 17',i%2?'#b15397':'#7459b3',i%3?3:2,.84),i%2?4:-3,-3,3+i*.47))+
      path('M45 42C40 0 123 -11 125 40Q121 52 108 45Q95 52 84 45Q76 53 63 46Q52 51 45 42','#6456ae')+
      path('M45 40C42 0 123 -11 125 40Q114 39 106 42Q85 34 69 42Q58 38 45 40','#bda3f0')+
      path('M55 39Q55 13 85 8Q70 17 72 41M98 40Q97 19 86 8Q115 12 115 39','#e5d0ff')+
      oval(84,31,15,7,'#e67fb9')+oval(84,32,9,5,'#ffb9bf')+glint(65,23,.65,'white');
    return bob(medusa,1,-3,5)+pulse(circle(31,43,5,light)+circle(24,29,2.7,'#50a7af')+circle(133,54,4,'#50a7af'))+shine(134,25);
  }
  return '';
}
function fineEdge(key,t,side='right',opacity=state.density){
  const s=accentArt(key,t);
  if(!s)return '';
  // 为扇动的翅膀、飘动的风筝和摆动的耳尖预留上下行程。
  const fit={corgi:[4,6,.94],comet:[4,6,.94],aero:[8,5,.9],pinecone:[10,8,.87],
    freesia:[4,6,.94],humming:[7,7,.9],umbrella:[12,8,.85],kite:[20,14,.74]}[key];
  const deco='<g opacity="'+opacity+'">'+(fit?place(...fit,s):s)+'</g>';
  if(side==='icon')return ornamentSvg(deco,168,80);
  if(side==='right'||side==='left')
    return ornamentSvg(side==='left'?group('translate(168 0) scale(-1 1)',deco):deco,168,80,64);
  return ornamentSvg(group(side==='start'?'translate(720 0) scale(-.82 .82)':'scale(.82)',deco),720,66);
}

// 分隔只占一小段留白，不用通栏线。相同元素可缩小后用于标题上的印花。
function inkPixels(){
  return path('M0 6H6V0H12V6H24V0H30V6H36V24H30V30H24V24H12V30H6V24H0Z','#247577')+
    path('M6 6H30V18H6Z','#95dbb9')+path('M11 10H14V16H11ZM22 10H25V16H22Z','#132941');
}
function cupInk(c){
  return path('M16 20Q45 8 37 26Q34 33 20 33L21 27Q34 27 32 20Z',c)+
    path('M-29 15H26Q27 37 10 40H-11Q-29 36 -29 15',c)+
    path('M-22 18H-11L-8 36Q-19 34 -22 18','#fff','opacity=".38"')+
    oval(-2,15,27,5,'#eed6ae')+oval(-2,16,21,3,'#6d371a')+
    bob(line('M-12 8Q-5 4 -11 -1Q-15 -5 -8 -10M5 6Q12 2 7 -3',c,2.8,.75),2,-3,4);
}
function fineDivider(key,t){
  const c=t.primary,ink=t.ink,hi=t.primary_light,p=t.primary_line,amber='#df9541';
  const dots=(x,fill)=>repeat(3,i=>circle(x+i*14,29,1.7+i*.6,fill));
  const sides=a=>a+group('translate(720 0) scale(-1 1)',a);
  let a='';
  if(key==='confetti'){
    const palette=[c,amber,hi,'#d76470','#51a299'];
    a=repeat(13,i=>bob(place(245+19*i,17+17*rand(i),1,
      i%3?box(-4,-6,8,14,1,palette[i%5]):path('M-6 6L0 -5L7 7Z',palette[i%5]),i*71),
      i%2?3:-3,i%2?6:-6,3+i*.25));
  }else if(key==='ripstop'){
    const check=path('M0 0L7 6V0L14 6V12L22 20H15L22 27L8 20V14H0L-6 8H0L-7 0Z',c);
    a=repeat(7,i=>place(264+29*i,14,1,i===3?pulse(check):check));
  }else if(key==='seed'){
    const tuft=repeat(7,i=>group('rotate('+(i*21-63)+')',line('M0 0V-13',c,1.5)+circle(0,-12,2.2,p)));
    a=repeat(5,i=>bob(place(274+42*i,21+10*rand(i),.68+.27*rand(i+42),tuft+
      line('M0 0V18',c,2)+oval(0,18,2,4,amber),21+i*13),8,-4,6+i*.2));
  }else if(key==='fir'){
    a=repeat(7,i=>fineFir(283+25*i,48,[.44,.73,.58,.85,.52,.68,.4][i],i%2?c:t.primary_line,i%2?hi:t.primary_edge))+
      bob(path('M393 12Q403 14 405 20Q408 14 419 10Q409 11 405 15Q400 11 393 12',ink),6,-4,6);
  }else if(key==='gemdust'){
    a=sides(dots(237,p)+pulse(glint(298,28,.9,hi)+glint(331,25,.56,c),3))+
      bob(group('translate(360 28)',path('M0 -19L12 0L0 22L-12 0Z',c)+path('M0 -19V22L-12 0Z',hi)),0,-3,5);
  }else if(key==='pageflip'){
    a=sides(path('M360 22Q335 6 318 16V41Q338 36 360 47Z',c)+
      path('M360 21Q340 8 324 13V37Q341 32 360 43Z',t.primary_tint)+
      line('M332 20L353 25M332 27L353 32',p,2)+dots(259,p))+
      fineSwing(path('M360 20Q367 12 384 8L386 31Q371 34 360 44Z',hi),360,44,-13,5);
  }else if(key==='steam'){
    a=place(360,19,.88,cupInk(c))+
      sides(place(290,32,1,oval(0,0,8,13,'#8e572e')+line('M1 -12Q-5 1 2 12','#f0d4a0',2.4),-24)+circle(266,28,3,p));
  }else if(key==='seashell'){
    a=group('translate(360 47)',repeat(7,i=>place(0,0,.92,
      path('M-4 0Q-16 -40 -3 -41Q14 -40 5 0Z',i%2?c:hi)+line('M0 0V-36','#fff',1.7,.76),18*i-54)))+
      sides(pulse(glint(292,22,.71,amber))+circle(310,38,4,p)+circle(272,34,3,hi));
  }else if(key==='wheat'){
    const kernel=path('M0 0Q-12 -4 -13 -21Q-3 -19 0 0',amber)+line('M-10 -16L-16 -27',amber,1.3);
    a=sides(fineSwing(place(339,39,1,line('M8 0H-69',c,2.5)+
      repeat(4,i=>place(-i*15,0,.85,kernel,-7)+place(-i*15,0,.66,kernel,-97)),8),339,39,3,6))+
      glint(360,27,.77,c);
  }else if(key==='pixelrun'){
    a=repeat(10,i=>box(231+i*25,40,17,6,0,i%2?p:c))+
      bob(place(309,9,.96,inkPixels()),12,-6,3)+pulse(path('M392 11H404V25H392ZM420 11H432V25H420Z',amber),3.6);
  }else if(key==='silk'){
    a=sides(path('M357 28Q328 -1 307 12Q296 39 331 36Q313 45 272 28L279 42L262 43Q315 64 357 28Z',c)+
      path('M353 28Q316 9 311 20Q303 35 353 28Z',hi)+
      line('M278 41Q310 53 335 36',p,2.3))+
      box(350,20,20,17,5,ink)+pulse(box(354,23,6,11,2,hi));
  }else if(key==='train'){
    const car=box(0,10,51,20,4,c)+repeat(3,i=>box(4+15*i,14,11,7,1,t.primary_tint))+
      circle(10,31,4,ink)+circle(40,31,4,ink);
    a=bob(place(254,10,1,car+place(55,0,1,car)+place(110,0,1,car)+
      path('M159 10H179L203 30H159Z',c)+path('M166 14H178L187 22H166Z',ink)),11,0,6)+
      line('M217 21H245M232 31H250',p,1.8);
  }
  return a?'<section data-wx="divider" style="margin:17px 0 15px;">'+ornamentSvg(a,720,56)+'</section>':'';
}

// 文字独立排版，插图从不覆盖标题。章号会随正文的实际章节顺序更新。
function fineHeading(num,txt,t,style,editable=false){
  const c=t.primary,ink=t.ink,hi=t.primary_light,p=t.primary_line,cream='#fff6d9';
  const gold='#d28a29',soft=t.primary_tint,n=escHtml(num);
  const song="font-family:Georgia,'Songti SC',SimSun,serif;";
  const section=(content,css)=>'<section style="'+css+'">'+content+'</section>';
  const row=(content,css='')=>section(content,'display:flex;align-items:center;'+css);
  const fill=section('','flex:1;min-width:0;');
  const print=(html,css='')=>'<span style="font-size:13px;color:'+c+';font-weight:650;letter-spacing:1px;line-height:1.3;flex-shrink:0;'+css+'">'+html+'</span>';
  const title=(css='')=>section('<p '+(editable?'contenteditable="plaintext-only" ':'')+
    'style="margin:0;color:'+ink+';font-weight:650;font-size:'+state.headSize+'px;letter-spacing:.45px;line-height:1.55;overflow-wrap:anywhere;word-break:break-word;'+
    css+'">'+fmtInline(txt,t)+'</p>','min-width:0;flex:1;');
  const edge=state.location!=='ends'&&state.edge!=='off'?flourish(state.edge,t):'';
  const eyebrow=(art,css='')=>row(art+fill+edge,'gap:6px;margin-bottom:5px;'+css);
  const balanced=s=>row((edge?section('','width:60px;'):'')+fill+s+fill+edge,'margin-bottom:6px;');
  const bottom=s=>row(s+fill+edge,'gap:6px;margin-top:5px;');
  const number=(x,y,px,col,font='')=>label(x,y,num,px,col,700,.7,'middle',font);
  const marks=badge=>ornamentSvg(badge,90,88,43);
  let body='';
  if(style==='manga'){
    // 双格分镜。斜切处留一线纸白，云层和纸面网点相互独立。
    const panels=path('M13 6H107L95 68H1ZM114 6H221L208 68H102Z',ink)+
      path('M117 10H215L204 63H106Z','#ffc55a')+
      repeat(3,j=>repeat(4,i=>circle(23+i*6-2*j,16+6*j,1.7,'#ffdf89')))+
      bob(path('M128 27Q129 20 141 21Q150 7 158 22Q170 21 174 27Z',cream),9,0,6)+
      path('M109 60L112 45H123V51H132V37H141V29H147V48H158V39H171V22H177V31H184V49H196V41H207L204 65H108Z',ink)+
      repeat(4,i=>box(134+13*i,52,5,7,0,'#ffdf89'))+
      number(59,53,43,'#fff','font-style="italic"');
    body=eyebrow(ornamentSvg(panels,222,73,106))+
      title('font-weight:800;letter-spacing:1.15px;');
  }else if(style==='pixie'){
    const heart=path('M0 5H5V0H12V5H17V0H24V5H29V15H24V20H20V25H9V20H5V15H0Z','#ee6763')+
      box(4,6,5,4,0,cream);
    const lives=repeat(3,i=>place(50+i*24,10,.62,i<2?heart:pulse(heart,3)));
    const status=bob(place(0,7,1,inkPixels()),0,-6,2)+lives;
    body=row(ornamentSvg(status,124,40,63)+print('LV. '+n,'font-family:Consolas,monospace;')+fill+edge,'gap:7px;')+
      section(title('letter-spacing:.2px;'),'margin-top:4px;');
  }else if(style==='speed'){
    const dash=path('M4 61L115 44L102 51L125 50L8 72L31 64Z',hi)+
      group('skewX(-13)',number(76,54,55,ink,'font-style="italic"'))+
      bob(path('M4 24L38 18L15 25ZM6 40L23 37L8 43ZM100 9L125 3L104 12Z',c),-4,1,3.5);
    body=row(ornamentSvg(dash,128,76,56)+title('font-weight:800;letter-spacing:.2px;'),'gap:9px;')+
      (edge?row(fill+edge,'margin-top:2px;'):'');
  }else if(style==='rocket'){
    const ship=path('M-13 2L-25 22L-8 18H9L25 22L13 2Z','#dd4836')+
      path('M-12 16Q-19 -20 0 -36Q18 -19 12 16Z',c)+
      path('M-10 -23L0 -36L10 -23Z','#ed5647')+path('M0 -20Q-10 -11 -8 16H-3Z',hi)+
      circle(1,-5,7,cream)+box(-9,16,18,5,1,ink)+
      pulse(path('M-7 21L0 39L7 21Z','#ffaa33'),2.6);
    const flight=path('M3 62L93 37L88 48Z',p)+bob(place(113,34,.89,ship,56),5,-6,4.8)+
      pulse(glint(53,26,.68,gold)+glint(72,15,.4,c));
    body=eyebrow(print('T− '+n,'font-family:Consolas,monospace;letter-spacing:1px;')+
      ornamentSvg(flight,158,70,72))+title();
  }else if(style==='spectra'){
    const palette=['#ff6b52','#fea445','#f9d36c','#6fc9ab','#4182bc','#7551a3'];
    const swatches=repeat(6,i=>place(3+i*14,[12,7,9,6,5,10][i],1,
      i===3?bob(box(0,0,11,39,1,palette[i]),0,-5,4):box(0,0,11,39,1,palette[i])));
    const badge=ornamentSvg(swatches,88,55,39);
    body=row(badge+title('font-weight:750;'),'gap:12px;align-items:flex-start;')+
      bottom(print('Nº '+n,song+'font-weight:500;font-size:15px;letter-spacing:1.5px;padding-left:2px;'));
  }else if(style==='ridge'){
    const peaks=path('M0 47Q30 45 55 23L73 32L90 17L122 40L169 25L213 47Z',p)+
      path('M9 51Q53 32 76 43L119 13L144 36L155 31L226 51Z',c)+
      path('M55 49L119 13L101 32L105 38Z',hi)+
      path('M45 52Q95 41 143 48L173 45L198 53Z',ink)+
      bob(line('M133 8Q141 8 143 14Q145 8 153 8M159 19L165 23L170 18',ink,2.8),6,-3,6);
    body=balanced(ornamentSvg(peaks,229,62,105))+
      title(song+'text-align:center;letter-spacing:1.1px;')+
      row(print('卷 '+n,song+'font-weight:500;letter-spacing:2px;'),'justify-content:center;margin-top:4px;');
  }else if(style==='tealeaf'){
    const leaf=path('M-1 1Q-24 -24 -1 -42Q20 -15 -1 1',c)+
      path('M-1 1Q-15 -25 -1 -42Q-3 -9 6 -8Z',hi)+line('M-1 0L-2 -30','#fff',1.6,.72);
    const sprig=line('M16 78Q51 49 49 21',c,3)+
      fineSwing(place(47,47,.92,leaf,-27)+place(44,43,1,leaf,47)+place(34,62,.84,leaf,-71),20,69,3,5.6)+
      place(34,62,.75,leaf,94);
    body=row(marks(sprig)+section(eyebrow(print('第 '+n+' 则',song+'font-weight:500;letter-spacing:2px;'))+
      title(song+'font-weight:700;'),'flex:1;min-width:0;'),'gap:7px;');
  }else if(style==='washi'){
    const strip=path('M9 8H137L130 16L136 23L129 31L135 40L127 47L6 46L12 38L5 29L11 23L4 17Z',soft)+
      repeat(4,i=>box(19+i*32,9,13,37,0,hi,'opacity=".37"'))+
      repeat(2,i=>box(10,15+i*18,118,7,0,hi,'opacity=".5"'))+
      number(70,39,30,ink,'font-family="Georgia,serif"');
    const sticker=group('rotate(-6 74 28)',strip)+pulse(glint(144,36,.78,gold)+glint(161,18,.5,c));
    body=eyebrow(ornamentSvg(sticker,172,59,84))+
      section(title('font-weight:700;letter-spacing:.7px;'),'padding-left:12px;');
  }else if(style==='porcelain'){
    const blue='#204982';
    const bouquet=path('M4 33Q26 18 39 37Q55 52 75 24Q57 56 34 38Q23 24 4 33',blue)+
      path('M28 27Q12 9 7 18Q11 30 28 27M45 43Q34 31 24 43Q30 53 45 43M49 26Q38 8 32 16Q32 27 49 26',blue)+
      place(56,25,.95,repeat(5,i=>group('rotate('+(i*72)+')',path('M0 0Q-15 -13 0 -17Q14 -10 0 0','#427ac1')))+
        pulse(circle(0,0,5,'#ffe398')));
    body=balanced(ornamentSvg(bouquet,80,58,35)+print(n,song+'color:'+blue+';font-size:22px;padding:0 9px;')+
      ornamentSvg(group('translate(80 0) scale(-1 1)',bouquet),80,58,35))+
      title(song+'text-align:center;font-weight:700;letter-spacing:1.3px;');
  }else if(style==='brook'){
    const pebble=path('M5 64Q8 44 42 48Q83 48 84 67Q80 75 37 75Q8 75 5 64',ink)+
      path('M19 36Q30 26 51 28Q85 36 62 47Q34 52 19 43Z',c)+
      bob(path('M29 17Q32 6 52 9Q75 13 58 25Q34 30 29 17',hi),1,-4,6)+
      line('M16 64Q29 55 43 55M26 37L35 34',cream,2,.84);
    body=row(marks(pebble)+section(title(song)+bottom(print('拾 · '+n,'font-size:12px;letter-spacing:2.5px;')),
      'flex:1;min-width:0;'),'align-items:flex-start;gap:12px;');
  }else if(style==='moka'){
    const coffee=place(46,24,1.18,cupInk('#874827'));
    body=row((edge||fill)+fill+print('No. '+n,song+'font-weight:500;font-style:italic;letter-spacing:1px;font-size:21px;color:#864a2a;')+
      marks(coffee),'gap:8px;margin-bottom:3px;')+title('text-align:right;letter-spacing:.8px;');
  }else if(style==='coda'){
    const hem=path('M0 7H55Q50 30 20 37L33 61H0Z','#94303c')+
      path('M2 7H39Q36 29 10 34L18 61H2Z','#cd4751')+
      path('M6 7H22Q19 25 6 29Z','#eb7071')+path('M1 32Q14 39 24 33L25 39Q11 45 1 38Z','#ffc676');
    const stage=hem+group('translate(229 0) scale(-1 1)',hem)+
      number(114,48,38,ink,'font-family="Georgia,serif"')+
      pulse(glint(70,34,.76,gold)+glint(159,34,.76,gold),4);
    body=balanced(ornamentSvg(stage,229,68,104))+title('text-align:center;letter-spacing:.7px;');
  }
  return body?'<section data-wx="h2-'+style+'" style="margin:28px 0 15px;">'+body+'</section>':'';
}
