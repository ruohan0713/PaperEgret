// 纯内联 SVG。坐标与光照单独生成，正文里无脚本、外链、字体资源或位图纹理。
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const fix=n=>Math.round(n*10)/10, rad=a=>a*Math.PI/180;
const group=(tr,body,extra='')=>`<g transform="${tr}" ${extra}>${body}</g>`;
const place=(x,y,s,body,angle=0)=>group(`translate(${x} ${y}) rotate(${angle}) scale(${s})`,body);
const path=(d,c,more='')=>`<path d="${d}" fill="${c}" ${more}/>`;
const line=(d,c,w=1,alpha=1,more='')=>path(d,'none',`stroke="${c}" stroke-width="${w}" opacity="${alpha}" ${more}`);
const circle=(x,y,r,c,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${more}/>`;
const oval=(x,y,rx,ry,c,more='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${more}/>`;
const box=(x,y,w,h,r,c,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${more}/>`;
const label=(x,y,txt,sz,c,weight=500,tracking=0,anchor='start',more='')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${weight}" fill="${c}" letter-spacing="${tracking}" text-anchor="${anchor}" ${more}>${escHtml(txt)}</text>`;
const anim=(attr,values,dur,delay=0)=>`<animate attributeName="${attr}" values="${values}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/>`;
const move=(type,values,dur,smooth=false)=>`<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" ${smooth?'calcMode="spline" keyTimes="0;0.5;1" keySplines=".42 0 .58 1;.42 0 .58 1"':''} repeatCount="indefinite"/>`;
const bob=(body,x=0,y=-6,d=6)=>`<g>${move('translate',`0 0;${x} ${y};0 0`,d,true)}${body}</g>`;
const rotate=(body,d=18,a=360)=>`<g>${move('rotate',`0;${a}`,d)}${body}</g>`;
const pulse=(body,d=4,min=.35)=>`<g>${anim('opacity',`${min};1;${min}`,d)}${body}</g>`;
const stroke=(color,w=1)=>`stroke="${color}" stroke-width="${w}"`;
function paint() {
  const id=nextId('art'), defs=[];
  function gradient(k,cols,axis='x',fx=50,fy=50){
    const tag=axis==='r'?'radialGradient':'linearGradient';
    const coords=axis==='r'?`cx="50%" cy="50%" r="50%" fx="${fx}%" fy="${fy}%"`:
      `x1="0%" y1="0%" x2="${axis==='y'?0:100}%" y2="${axis==='x'?0:100}%"`;
    defs.push(`<${tag} id="${id+k}" ${coords}>`+cols.map((val,i)=>{
      let [color,op,pos]=val.split('/');
      return `<stop offset="${pos||fix(100*i/(cols.length-1))}%" stop-color="${color}"${op?` stop-opacity="${op}"`:''}/>`;
    }).join('')+`</${tag}>`);
    return `url(#${id+k})`;
  }
  return {gradient,wrap:(s,w=720,h=248,style='width:100%;height:auto;display:block;',width='100%')=>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" viewBox="0 0 ${w} ${h}" style="${style}">${defs.length?'<defs>'+defs.join('')+'</defs>':''}${s}</svg>`};
}
function rand(i){const v=Math.sin(i*157.213+31.37)*16481.333;return v-Math.floor(v)}
function flecks(w,h,c,n=34) {
  return repeat(n,i=>circle(fix(rand(i)*w),fix(rand(i+31)*h),fix(.5+rand(i+72)**3*2.4),c,`opacity="${fix(.2+rand(i+119)*.6)}"`));
}
function glint(x,y,s,c='#fff7d8'){
  return place(x,y,s,path('M0 -15Q1 -1 11 0Q1 1 0 15Q-1 1 -11 0Q-1 -1 0 -15',c));
}
function metal(g){
  const gold=g('brass',['#553019','#de9953','#fff1ba','#af6726','#ffe1a1','#66320c'],'d');
  const black=g('gun',['#111520','#666571','#252530','#10111a','#41414a','#0a0b11'],'y');
  const rim=g('rim',['#f2bc77','#502910','#c2813a','#ffe6ad','#7c4b23','#fbd089'],'y');
  const glass=g('lens',['#fff6c8','#efad68','#562c54','#152c4a','#060917','#4f383e'],'r',23,20);
  const shadow=g('shadow',['#0e080b/.85','#130802/.45','#221101/0'],'r');
  return {gold,black,rim,glass,shadow};
}
// 片盘的驱动轴在局部坐标原点，钢圈保持反光方向，镂空盘、卷片轴一起转动。
function reel(m,x,y,r,secs){
  const {gold,black,rim}=m;
  const face=circle(0,0,51,black,stroke('#f5c57e',.9))+circle(0,0,48,rim)+circle(0,0,46,'#171419')+
    circle(0,0,43,gold)+circle(0,0,41,black)+rotate(
    repeat(6,i=>group(`rotate(${i*60})`,circle(0,-28,10.4,'#090811',stroke('#b6824d',1.2))+line('M-8 -22A10 10 0 0 0 8 -22','#ffeeae',1.4,.8)+circle(10,-16,1.2,'#fde4ae')))+
    circle(0,0,12,rim)+circle(0,0,9,'#15141a')+circle(0,0,5,gold)+box(-3,-.9,6,1.8,.5,'#312422'),secs);
  return group(`translate(${x} ${y}) scale(${r/51}) skewY(5) scale(.95 1)`,circle(8,-2,51,rim)+circle(4,-1,51,black)+face);
}
function movieCamera(g) {
  const m=metal(g), {gold,black,rim,glass,shadow}=m;
  const skin=g('cam',['#474345','#1c1a1c','#08090e','#252128'],'d');
  const bronze=g('barrel',['#261304','#da8b3d','#ffecaf','#5d311d','#1d1115','#b0682d','#33180f'],'y');
  const lens=box(0,-29,66,58,4,black)+box(19,-32,38,64,5,bronze)+
    repeat(8,i=>oval(19+4*i,0,13,32,'none',stroke('#261821',1.7)))+box(-5,-36,22,72,2,bronze)+
    oval(-5,0,21,36,black,stroke('#ffda89',2.3))+oval(-6,0,17,32,'#080910',stroke('#b17548',1.5))+
    oval(-7,0,14.5,27,glass)+oval(-8,1,10,18,'#080b18','opacity=".65"')+
    pulse(oval(-13,-11,4,8,'#fff7d1','opacity=".8"')+oval(-5,14,5,2,'#ffc274'),4.2);
  return oval(172,222,152,18,shadow)+
    path('M86 124L127 107L249 200L206 228L80 207Z','#13121a')+
    path('M119 204L247 212L242 226L113 216Z',black,stroke('#a16b37'))+
    path('M84 106L119 94L126 207L84 194Z',black,stroke('#e6a662'))+
    path('M84 106L119 92L285 107L252 120Z',bronze)+path('M250 117L285 107L284 201L250 218Z',black,stroke('#c18e59'))+
    group('matrix(1 .086 0 1 114 87)',box(0,0,150,108,9,skin,stroke('#f2bc76',2))+box(7,7,136,94,6,'none',stroke('#976b43',1.3))+
      box(15,14,119,80,5,skin,stroke('#0d0b0d',1))+repeat(7,i=>box(98+i*4,27,2.2,38,1,'#090909',stroke('#94673e',.5)))+
      circle(59,53,28,black,stroke('#d2a05f',1.8))+circle(59,53,22,'#17161b',stroke('#84613c',1.2))+
      path('M53 42L71 53L53 64Z',gold)+repeat(4,i=>circle(12+125*(i%2),12+83*Math.floor(i/2),2.4,gold))+
      box(93,76,33,6,2,rim)+pulse(circle(104,79,2.4,'#fffdd4')))+
    group('translate(39 145) rotate(-3)',lens)+
    reel(m,124,58,47,13)+reel(m,228,61,53,16)+
    line('M130 11L232 8M125 105L222 114','#eeb363',1.5,.9)+
    path('M263 165L282 157L282 180L263 191Z',rim)+oval(277,171,4,8,'#0d101b');
}
function clap(g) {
  const m=metal(g), gold=m.gold;
  const stripes=repeat(5,i=>path(`M${20+i*47} 0h23l-16 25h-23Z`,gold));
  const upper=box(1,-3,242,29,3,m.rim)+box(0,0,240,25,2,'#17171d')+stripes;
  return oval(165,226,157,18,m.shadow)+group('translate(40 61) rotate(6 120 70)',
    box(4,4,241,155,7,m.rim)+box(0,0,240,155,6,m.black,stroke('#ffdda2',2))+box(6,33,228,116,5,'#111118',stroke('#c78a49',1.5))+
    box(0,0,240,26,2,'#17171d')+stripes+line('M25 80H214M25 123H214M131 80V123','#a98656',1.7)+
    label(25,68,'THE  END',24,gold,700,4)+label(25,109,'SCENE',14,'#f3c28a',600,2)+label(198,111,'01',24,'#ffe2ac',700,1,'end')+
    group('translate(0 -28)',`<g>${move('rotate','0 12 25;-14 12 25;0 12 25;0 12 25;0 12 25',4.2)}${upper}</g>`)+
    path('M0 -27H18L43 23H0Z',m.gold)+circle(10,-13,5,m.black)+circle(11,13,5,m.black)+circle(29,14,4,m.black));
}
// 胶片沿三维曲线路径弯曲，根据所处深度调整画幅和齿孔的投影。
function ribbonFilm(g,x,y,scale,angle=0){
  let gold=g('cell',['#321712','#f3b469','#44211b','#fed086','#864729']);
  function at(t,h){
    const z=1+.17*Math.cos(2*Math.PI*t), f=1/z;
    return fix(310*t)+' '+fix(20*Math.sin(t*6.28)+h*f);
  }
  function band(a,b,y0,y1,fill,attr=''){
    const pts=repeat(5,i=>' '+at(a+(b-a)*i/4,y0))+repeat(5,i=>' '+at(b-(b-a)*i/4,y1));
    return path('M'+pts+'Z',fill,attr);
  }
  return place(x,y,scale,band(0,1,0,49,'#21121b',stroke('#e6b474',1.4))+
    repeat(7,i=>band(i/7+.006,(i+1)/7-.006,10,39,gold,'opacity=".65"'))+
    repeat(25,i=>band(i/25+.006,i/25+.028,3,7,'#efbe84')+band(i/25+.006,i/25+.028,42,46,'#efbe84')),angle);
}
function cinemaArt(g,foot,open=false){
  const halo=g('lamp',['#fff4b8/1','#ffc567/.72','#f98728/.32','#bb4619/0'],'r');
  const rays=g('rays',['#ffc67b/0','#ffda94/.28','#ffeb9e/.83']);
  return (open?'':oval(142,116,209,184,halo))+
    (foot?clap(g):(open?'':pulse(path('M33 143L-157 58V211Z',rays),4,.58))+movieCamera(g))+
    (open?'':foot?ribbonFilm(g,80,222,.73,-3):ribbonFilm(g,127,216,.83,-6))+pulse(glint(258,24,.86)+glint(94,31,.58),3.5)+
    (!foot&&!open?pulse(oval(31,143,72,42,halo)+oval(32,143,145,2.5,rays),4.1,.42):'');
}

function botany(g,rose=false) {
  // 花瓣从阴影、反光到卷边分别绘制。即使动画被禁用，静帧也有完整造型。
  const colors=rose?['#b84d50','#e5746a','#f9a296','#ffd2bb','#ffebcd']:['#cba05a','#e9c98e','#f7e6bc','#fff5d9','#fffef2'];
  const [base,deep,mid,light,shine]=colors;
  function leaf(x,y,s,a){
    const shade=a<-70;
    return place(x,y,s,path('M0 0Q-22 -44 21 -77Q39 -93 39 -105Q56 -31 0 0',shade?'#41785e':'#286354')+
      path('M0 0Q24 -24 39 -105Q56 -31 0 0',shade?'#254d3d':'#173e38')+
      path('M-5 -17Q-10 -50 19 -75Q34 -88 39 -105Q31 -69 19 -48Q2 -39 -5 -17',shade?'#79a375':'#639574')+
      path('M3 -53Q7 -62 22 -78Q36 -91 39 -105Q30 -73 26 -66Z','#b2ca8a')+
      path('M39 -104Q47 -64 29 -37Q39 -73 39 -104','#537b4a')+
      line('M0 0Q27 -30 39 -104M16 -28Q21 -37 35 -42M23 -45Q21 -55 23 -67','#e9e6ad',1.1,.82),a);
  }
  function blossom(x,y,s,a){
    const pet=path('M0 0C-18 10 -46 47 -21 61C2 77 26 61 26 42Q27 13 0 0',deep,stroke(light,.7))+
      path('M-15 12Q-27 25 -29 41Q-31 62 -5 67Q26 66 26 42Q23 23 14 16Q10 42 -15 12',mid)+
      path('M-19 20Q-38 51 -18 61Q2 74 19 58Q29 47 23 32Q9 44 -19 20',light)+
      path('M-25 32Q-39 62 -4 67Q19 67 25 49Q8 62 4 53Q-13 54 -25 32',shine)+
      path('M0 0Q11 34 4 66Q26 58 25 39Q22 17 0 0',shine,'opacity=".54"')+
      path('M0 0Q-16 9 -23 29Q-14 22 -2 22Q4 14 0 0',base,'opacity=".36"');
    const ring=(n,pet)=>repeat(n,i=>group(`rotate(${fix(i*360/n)})`,pet));
    return place(x,y,s,repeat(4,i=>oval(0,6,79-i*4,72-i*4,'#1a3826','opacity=".037"'))+
      ring(7,pet)+circle(0,0,47,base,'opacity=".15"')+group('rotate(24) scale(.68)',ring(6,pet))+
      circle(0,0,19,'#cf812c')+circle(0,0,17,'#f5b83c')+circle(0,0,14,'#ffe389')+
      ring(14,circle(1,14,2.3,'#985119')+circle(0,12,1.8,'#fff3a8'))+
      circle(0,0,8,'#ae5b15')+circle(0,0,6,'#f5af2b')+circle(-1,-2,3,'#ffeb9c'),a);
  }
  function dew(x,y,r){
    return circle(x,y,r,'#f5fffb','opacity=".28"')+circle(x-r*.32,y-r*.38,r*.33,'#f7ffff');
  }
  function sprig(){
    return line('M0 0Q-16 -48 -90 -75','#567956',2.6)+leaf(-11,-22,.54,6)+leaf(-12,-24,.53,-100)+leaf(-35,-49,.42,-27)+leaf(-40,-51,.5,-102)+leaf(-65,-63,.55,-83);
  }
  function branch(){
    return line('M293 264Q155 180 99 43M260 240Q122 159 16 186M213 200Q253 114 293 20','#587450',4)+
      place(119,128,.86,sprig(),-14)+place(245,163,.85,sprig(),79)+place(120,183,.7,sprig(),-65)+
      leaf(152,137,1.3,-16)+leaf(231,149,.85,48)+leaf(171,190,1.45,-109)+leaf(165,204,1,-138)+
      leaf(253,230,1.4,23)+leaf(160,163,1.3,9)+leaf(126,159,.95,-79)+
      blossom(80,140,.49,13)+blossom(224,89,.54,5)+blossom(157,148,1.06,8)+
      dew(252,162,6)+dew(258,151,3)+dew(98,193,5);
  }
  return {leaf,blossom,branch,sprig};
}
function flowerArt(g,foot,open=false){
  const b=botany(g,foot),light=g('sunny',['#fffceb/.91','#f7d598/.32','#fff6cd/0'],'r');
  const scene=foot?group('translate(303 0) scale(-1 1)',b.branch()):b.branch();
  return (open?'':circle(130,138,190,light))+`<g>${move('rotate','-4 208 208;4 208 208;-4 208 208',6,true)}${bob(scene,1,-6,6)}</g>`+
    bob(b.leaf(44,57,.35,-72),-7,15,6)+pulse(glint(221,145,.86)+glint(128,97,.65),3,.16);
}
function cosmos(g,foot,open=false){
  const planet=g('planet',['#f1ffff','#a6e5ff','#858af3','#343684','#211b54','#0b112f','#677cdc'],'r',36,24);
  const orb=g('moon',['#fffbea','#ffce94','#c3684e','#542f55','#191636'],'r',26,16);
  const glow=g('aurora',['#e8feff','#9dc9ff/.67','#9940ff/.19','#3939e8/0'],'r');
  const belt=g('dust',['#b38ffc/.27','#80e7ff','#fcffff','#ffbca0','#bf99f9/.46']);
  const rings=(side)=>[156,150,145,137,133,125].map((r,i)=>line(`M-${r} 0A${r} ${fix(r*.21)} 0 0 ${side} ${r} 0`,belt,[1.6,4,2,7,1.6,4][i],[.65,.95,.9,.95,.75,.4][i])).join('');
  return (open?'':circle(95,100,192,glow))+group('translate(152 123) rotate(-24)',rings(1)+
    circle(0,0,88,planet,stroke('#adcaff',1))+
    line('M-69 -53Q-8 -30 64 -58M-83 -25Q-3 1 83 -26M-85 -14Q-16 14 87 -9M-75 41Q-10 67 75 43','#dedaff',3,.11)+
    line('M-83 -24A87 87 0 0 1 43 -76','#d2fdff',2.6,.8)+
    rings(0)+pulse(circle(-43,-76,49,glow)+glint(-44,-76,1.12),4)+
    `<g>${move('translate','-147 0;-104 22;0 31;104 22;147 0;104 -22;0 -31;-104 -22;-147 0',14)}${circle(0,0,5,'#ffedce')}</g>`)+
    bob(circle(259,46,foot?33:21,orb),-5,9,7)+bob(circle(52,207,10,orb),7,-5,6)+pulse(glint(25,55,.72)+glint(206,217,.9),4.8);
}
function vinyl(g,foot){
  const black=g('wax',['#161420','#0b0a0c','#272631','#0a090c','#16151e'],'d');
  const glaze=g('glaze',['#faf1dc/0','#fff6e5/.28','#fff/0'],'d');
  const gold=g('pickup',['#a78251','#fce6ab','#725f4b','#e7cba3','#474340'],'x');
  const red=g('label',['#ffe0a2','#fc9857','#e03819'],'d');
  const grooves=repeat(18,i=>circle(0,0,43+3.3*i,'none',`stroke="#e3dae4" stroke-opacity="${i%5===0?.26:.1}" stroke-width="1"`));
  const disc=circle(3,8,109,'#54240c','opacity=".42"')+circle(1,4,109,'#22170f')+circle(0,0,108,black,stroke('#f2d296',1.5))+grooves+
    path('M0 0L-102 -29A105 105 0 0 1 -45 -96ZM0 0L102 29A105 105 0 0 1 45 96Z',glaze)+
    rotate(circle(0,0,39,red)+circle(0,0,35,'none',stroke('#ffe0b3',1.3))+label(0,-12,foot?'B SIDE':'A SIDE',10,'#562510',700,1,'middle')+
      repeat(5,i=>box(-12+i*5,10,2,rand(i)*9+3,1,'#64300e'))+circle(0,0,5,'#161521',stroke('#fff6c0',2)),9);
  const arm=circle(4,4,23,'#482716')+circle(0,0,23,gold)+circle(0,0,17,black)+circle(0,0,11,gold)+
    `<g>${move('rotate','0;7;0',14,true)}${line('M0 -4L-14 101L-48 127','#1b0f17',15,.56)}${line('M0 -4L-14 101L-48 127',gold,10)}${line('M-2 -4L-16 99L-48 124','#fff9da',2)}${place(-48,126,1,box(-11,-13,22,41,3,black,stroke('#ffefa8',2))+box(-8,4,16,5,1,'#fc6831'),48)}</g>`;
  return group('translate(136 121)',disc)+group('translate(271 53)',arm)+pulse(glint(252,99,.72));
}
// 用同一斜投影计算芯片表面、倒角、两排针脚及电路走线，层与层按高度错开。
function processor(g,foot,open=false){
  const cap=g('lid',['#fff','#9ef6ff','#93b0ff','#b196ff','#6e61f7'],'d');
  const core=g('core',['#aaebff','#5a68e6','#372b94','#272361'],'d');
  const edge=g('edge',['#4143a5','#b2f9fb','#4658e9','#282a98','#7575ef']);
  const light=g('uv',['#aaffff','#779eff/.53','#4d68ea/0'],'r');
  const pin=g('pins',['#2a2d82','#a3e3ff','#ffffff','#455aa9'],'y');
  const q=(x,y,z)=>[fix(155+(x-y)*.96),fix(156+(x+y)*.425-z)].join(' ');
  const shape=(pts,c,more='')=>path('M'+pts.map(p=>q(...p)).join('L')+'Z',c,more);
  function slab(r,z,h,top){
    const a=r,b=r-6;
    return shape([[-a,a,z],[a,a,z],[a,a,z-h],[-a,a,z-h]],edge)+
      shape([[a,-a,z],[a,a,z],[a,a,z-h],[a,-a,z-h]],core)+
      shape([[-a,-b,z],[-b,-a,z],[b,-a,z],[a,-b,z],[a,b,z],[b,a,z],[-b,a,z],[-a,b,z]],top,stroke('#d5fdff',1.7));
  }
  const traces=repeat(4,i=>group(`translate(155 152) scale(1 .44) rotate(${45+90*i})`,
    repeat(6,j=>line(`M62 ${j*16-42}h${60+j*4}l39 39h100`,'#76eaff',2,.55)+circle(122+j*4,j*16-42,4,'#d2faff'))));
  const pins=repeat(11,i=>{let y=i*10-51;return shape([[61,y,0],[74,y,0],[74,y+5,0],[74,y+5,-8],[60,y+5,2]],pin)+shape([[y,61,0],[y,74,0],[y+5,74,0],[y+5,74,-8],[y+5,60,2]],pin)});
  return (open?'':traces)+oval(153,155,open?146:190,97,light)+slab(65,9,19,core)+pins+slab(57,24,12,edge)+pulse(oval(155,111,156,59,light),3,.35)+
    bob(slab(61,56,14,cap)+slab(48,64,7,core)+slab(41,66,2,cap)+
    group('matrix(1 .44 -1 .44 155 98)',label(0,1,foot?'✓':'AI',39,'#fff',800,1,'middle'))+
    pulse(glint(82,89,.86)+glint(202,61,.63)),0,-20,5.6)+
    repeat(5,i=>bob(box(25+61*i,70+rand(i)*92,2,16,1,'#b1f8fa','opacity=".7"'),0,-38,3+i*.6));
}

function peaks(g,foot){
  const sun=g('dawn',['#f0834d','#f4b36d','#fff5cd'],'y');
  const far=g('far',['#819c99','#d4ddca','#f8efd4'],'y');
  const mid=g('mid',['#527875','#91b3a2','#ecebd2'],'y');
  const near=g('near',['#1f4945','#426760','#648d80'],'d');
  function ridge(seed,baseline,amp,c){
    const heights=Array.from({length:67},(_,i)=>{
      const v=Math.sin(i*.32+seed)+.5*Math.cos(i*.55)+rand(seed*30+i)*.63;
      return fix(baseline-v*amp-(i-33)**2*.023);
    });
    return path('M-30 250'+heights.map((h,i)=>`L${i*12-30} ${h}`).join('')+'V260Z',c);
  }
  const birds=path('M10 7Q8 0 0 0Q8 -2 12 3Q21 -3 26 -2Q19 0 13 7Z','#3f5750');
  return bob(circle(foot?232:525,97,60,sun),0,-8,11)+ridge(3,196,24,far)+bob(ridge(6,226,28,mid),11,-3,12)+
    path('M0 221Q143 214 288 220T730 217V248H0Z','#f8edce','opacity=".75"')+
    bob(line('M18 233h420m-364 -6h170m50 11h133M517 228h145','#e5c58b',1.8),9,0,9)+
    ridge(10,287,34,near)+group(foot?'translate(-160 6)':'translate(46 -7)',bob(place(342,76,.86,birds,-9)+place(380,53,1.12,birds,6)+place(420,68,.65,birds,8),14,-9,9))+
    place(foot?198:456,214,1,path('M0 3Q17 9 53 3L44 10H9Z','#413c32')+path('M27 0L27 -40L5 1Z','#b86a42')+path('M30 -30V0H43Z','#de955f')+line('M28 -45V6','#4f5145',1.5),-3);
}
function airplane(g,foot){
  const base=g('paper',['#fbfdff','#dfebf8','#a3cee9'],'d');
  const fold=g('fold',['#a9c7dc','#486eaf','#42659a'],'d');
  const bright=g('shine',['#fff','#edf6ff','#a8d3f9'],'y');
  const cloud=g('cloud',['#fff/.85','#fbfbff/.1'],'y');
  const mail=path('M0 0H229V137H0Z',fold)+path('M3 3H226V135H3Z',base)+path('M0 0L115 -67L229 0Z',bright)+
    bob(box(23,-30,182,89,1,'#fffbf2')+line('M49 -3H174M49 11H149M49 25H168','#d3be9e',4),0,-13,6)+
    path('M0 0L116 90L229 0V137H0Z',base)+path('M0 137L116 62L229 137Z',bright)+circle(115,67,22,'#d58347')+circle(115,65,20,'#ee984a',stroke('#ffe8ae',2))+glint(115,65,1);
  const plane=path('M4 80L291 5L114 133Z',base)+path('M85 122L291 5L133 218Z',fold)+
    path('M133 218L145 137L291 5Z','#2b598b')+path('M291 5L237 193L117 131Z',bright,stroke('#fbfcff',1.4))+
    line('M0 78L291 5L237 193','#fff',2,.92);
  return bob(path('M-97 256Q-91 171 -15 183Q18 132 60 167Q110 151 143 205T350 176Q420 170 406 256Z',cloud),14,-3,10)+
    (foot?bob(place(40,85,1,mail,-6),0,-7,6):
      line('M-50 216C25 253 73 188 38 164C1 140 -33 207 22 201Q63 201 112 140','#fff',2,.92,'stroke-dasharray="9 7"')+
      bob(group('translate(0 10)',plane),10,-12,6.5))+pulse(glint(60,45,.78)+glint(285,156,.6));
}
const collections={
  cinema5:{name:'鎏金影厅',en:'CINEMA',theme:'amber',head:'take',foot:'wrap',title:'双盘放映机',tail:'杀青场记板',edge:'golden',divider:'splice',colors:['#160f15','#40201d','#a45a2a'],ink:'#fff3d8',accent:'#ffcb7f',draw:cinemaArt},
  garden:{name:'山茶花信',en:'BOTANICA',theme:'pine',head:'bloom',foot:'petals',title:'白山茶与晨露',tail:'山茶落款',edge:'camellia',divider:'twig',colors:['#f9f4e5','#ebf0dd','#a4be98'],ink:'#183e35',accent:'#43755b',draw:flowerArt},
  chip:{name:'冰晶芯片',en:'SILICON',theme:'iris',head:'facet',foot:'stack',title:'悬浮晶芯',tail:'芯片归位',edge:'facet',divider:'beam',colors:['#101533','#1e2663','#4c4fbd'],ink:'#fafcff',accent:'#91f8ff',draw:processor},
  hills:{name:'青山远黛',en:'LANDSCAPE',theme:'jade',head:'seal',foot:'sail',title:'云山日出',tail:'暮色归帆',edge:'bamboo',divider:'mist',colors:['#fbf4df','#f9f0d9','#dbe7d9'],ink:'#193d38',accent:'#a24b24'},
  record:{name:'落日黑胶',en:'STEREO',theme:'rust',head:'track',foot:'sideb',title:'黑胶唱机',tail:'唱片 B 面',edge:'note',divider:'beats',colors:['#ffdc9c','#fcac65','#f46332'],ink:'#391816',accent:'#833224',draw:vinyl},
  orbit:{name:'星际来信',en:'ORBIT',theme:'nebula',head:'moon',foot:'lunar',title:'星环与卫星',tail:'行星背面',edge:'stars',divider:'beam',colors:['#0a0d25','#211c4a','#53308b'],ink:'#f5f4ff',accent:'#e3c8ff',draw:cosmos},
  air:{name:'晴空航线',en:'AIR MAIL',theme:'sky',head:'fold',foot:'mail',title:'折纸滑翔',tail:'打开信封',edge:'wind',divider:'dash',colors:['#e1f1fb','#b5ddf9','#5da6e6'],ink:'#143a62',accent:'#1f5d94',draw:airplane},
  keys:{name:'机械键盘',en:'STUDIO',theme:'teal',head:'keycap',foot:'savekey',title:'机械键盘',tail:'回车收稿',edge:'off',divider:'dash',colors:['#ffeed5','#f6dfc0','#dda581'],ink:'#1c3838',accent:'#93431d',draw:keyboard},
  optics:{name:'光圈对焦',en:'FOCUS',theme:'ice3d',head:'shutter',foot:'expose',title:'镜头光圈',tail:'暗房定格',edge:'stars',divider:'beam',colors:['#0a1019','#0b232f','#125154'],ink:'#f0fff9',accent:'#76f6e3',draw:optics},
  press:{name:'素纸铅印',en:'TYPE',theme:'press',head:'index',foot:'colophon',title:'书刊题签',tail:'书末落款',edge:'off',divider:'rule',colors:['#f5f2ec','#eee9e0','#ebe4d8'],ink:'#191919',accent:'#ad3420'}
};

function masthead(key,kind,cfg=state) {
  const s=collections[key], {gradient:g,wrap}=paint(), foot=kind==='foot',thumb=kind==='thumb';
  if(s.film)return filmBanner(key,kind,cfg,false);
  const w=thumb?408:720,h=248,cin=key==='cinema5',hill=key==='hills',mono=key==='press';
  const layout=foot?cfg.footLayout:cfg.topLayout;
  if(thumb&&s.wide)return wrap(s.wide(false),720,300);
  if(!thumb&&(['magazine','ticket','letter','specimen'].includes(layout)||Object.hasOwn(folios,layout)))return printedBanner(key,foot,cfg,s,layout,g,wrap);
  if(!thumb&&layout&&layout!=='panel')return openBanner(key,foot,cfg,s,g,wrap,layout);
  let out=box(0,0,w,h,0,g('back',s.colors,'d'));
  if(key==='orbit'||cin) out+=flecks(w,h,'#fff7cc',cin?35:68)+pulse(flecks(w,h,'#ffddab',14),4);
  if(key==='chip') out+=repeat(8,i=>line(`M0 ${35*i}l${w} -120`,'#e7daff',1,.065));
  if(hill) out+=thumb?group('translate(-255 0)',peaks(g,false)):peaks(g,foot);
  else if(mono) {
    const mark=label(0,0,thumb?'Aa':(foot?'Fin':'Aa'),thumb?180:154,s.ink,700,-12,'middle','font-family="serif"')+bob(circle(thumb?132:119,-8,13,'#cc432a'),0,-17,3);
    out+=place(thumb?188:foot?144:554,179,1,mark);
  } else {
    const art=s.draw(g,foot);
    // 山茶枝叶的旋转中心偏右，镜像后的文末单独留足左边距。
    const placement=key==='garden'?`translate(${thumb?62:foot?68:409} 21) scale(.79)`:
      thumb?'translate(61 13) scale(.91)':s.front?(foot?'translate(12 4) scale(.97)':'translate(397 4) scale(.97)'):foot?'translate(14 0)':'translate(394 0)';
    out+=group(placement,art);
  }
  if(thumb)return wrap(out,w,h);
  const x=foot?350:38;
  let tag=foot?('END  /  '+s.en):cfg.kicker, title=foot?cfg.ending:cfg.mast, desc=foot?cfg.endline:cfg.follow;
  // 根据字形估算宽度，长中英文混排也不侵入插画区。
  const fit=(s,cap,sz,spacing=0)=>{
    const mono=chooseType(cfg.titleType,collections[key])===titleFamilies.mono;
    const width=Array.from(s).reduce((n,c)=>n+(c.codePointAt(0)>65535?1.55:/[^\x00-\x7F]/.test(c)?1.05:
      /[mwMW@%]/.test(c)?1.16:/[A-Z]/.test(c)?.93:/[il.!| ]/.test(c)&&!mono?.4:.76),0);
    return Math.min(sz,Math.max(6,Math.floor((cap-3-spacing*Array.from(s).length)/Math.max(.01,width))));
  };
  const cap=foot?332:348, dy=hill?-38:0;
  if(tag)out+=line(`M${x} ${hill?34:55}h35`,s.accent,3)+label(x+49,hill?40:61,tag,fit(tag,cap-49,17,2),s.accent,650,2);
  out+=label(x-2,(tag?137:116)+dy,title,fit(title,cap,foot?46:60,0),s.ink,700,0,'start','font-family="'+chooseType(cfg.titleType,s)+'"')+
    label(x,(title?(tag?191:166):130)+dy,desc,fit(desc,cap,25),hill?s.ink:s.accent,500,.15);
  return wrap(out,720,h,'display:block;width:100%;height:auto;border-radius:10px;');
}

// 无底图、镜像对齐、居中落款。让文字以独立可编辑的段落留在正文里。
function openBanner(key,foot,cfg,s,g,wrap,layout){
  const t=THEMES[cfg.theme],center=layout==='centered',left=layout==='left';
  let drawing;
  if(key==='hills')drawing=group(foot?'translate(-55 0)':'translate(-328 0)',peaks(g,foot));
  else if(key==='press'){
    drawing=label(172,184,foot?'Fin':'Aa',141,t.ink,700,-12,'middle','font-family="serif"')+
      bob(circle(292,173,13,t.primary),0,-12,4);
  }else drawing=group(key==='garden'?(foot?'translate(76 21) scale(.83)':'translate(30 24) scale(.84)'):'translate(24 6)',s.draw(g,foot,true));
  const letter=key==='press';
  const art=s.wide?wrap(s.wide(foot),720,300):wrap(drawing,362,259);
  const ornament=`<section style="width:${center?'32':'39'}%;flex-shrink:0;${center?'max-width:140px;':''}">${art}</section>`;
  const align=center?'center':left?'right':'left';
  const tag=foot?'END  /  '+s.en:cfg.kicker;
  const headline=foot?cfg.ending:cfg.mast;
  const note=foot?cfg.endline:cfg.follow;
  const p=(v,fs,fw,color,ls,margin)=>v?`<p style="margin:${margin};font-size:${fs}px;font-weight:${fw};font-family:${fw===700?chooseType(cfg.titleType,s):titleFamilies.sans};line-height:1.55;color:${color};letter-spacing:${ls}px;text-align:${align};word-break:break-word;">${escHtml(v)}</p>`:'';
  const fs=Array.from(headline).reduce((n,c)=>n+(/[^\x00-\x7F]/.test(c)?1:.65),0)>8&&!center?19:(foot?22:26);
  const copy=`<section style="flex:1;min-width:0;">${center&&!letter?'':p(tag,11,650,t.primary,1.5,'0 0 2px')}${p(headline,fs,700,t.ink,.3,'0')}${p(note,13,400,t.muted,.3,'3px 0 0')}</section>`;
  const bar=`<section style="flex:1;border-top:1px solid ${t.primary_border};"></section>`;
  if(center)return `<section style="display:flex;align-items:center;gap:14px;margin:0 0 6px;">${bar}${ornament}${bar}</section>${copy}`;
  return `<section style="display:flex;align-items:center;gap:12px;${letter?'padding:6px 0;':''}">${left?ornament+copy:copy+ornament}</section>`;
}

// 机械键盘。正交投影矩阵的两列分别是键盘横、纵轴。按键沿高度轴移动。
function keyboard(g,foot,open=false){
  const base=g('base',['#242d31','#617879','#203134','#102124','#477672'],'x');
  const ivory=g('ivory',['#ffffff','#fffcf0','#d8d8cc'],'d');
  const clay=g('clay',['#ffcb82','#ff7835','#ed4e17'],'d');
  const teal=g('teal',['#68928c','#386b68','#1f5353'],'d');
  const front=g('front',['#d9dacd','#999e99','#6e706c'],'y');
  const side=g('side',['#ecebdd','#bbbfb7','#abac9e'],'y');
  const under=g('cast',['#0f2626/.7','#133430/.32','#1a2425/0'],'r');
  const lux=g('led',['#fffddf','#ffb161/.8','#ff7936/0'],'r');
  const matrix=(x,y,z,body)=>group(`matrix(.9 .43 -.77 .55 ${fix(151+.9*x-.77*y)} ${fix(55+.43*x+.55*y-z)})`,body);
  function keycap(x,y,wide,ink,txt,delay){
    const w=wide*55-5;
    const top=ink===1?clay:ink===2?teal:ivory;
    const a=ink===1?'#b03916':ink===2?'#113735':front,b=ink===1?'#d8531d':ink===2?'#204844':side;
    const h=22;
    const v=matrix(x,y,0,box(-1,0,w+2,50,6,'#0c1818'))+
      `<g>${move('translate',`0 0;0 0;0 10;0 0;0 0;0 0;0 0`,4.2).replace('dur=',`begin="-${delay}s" dur=`)}`+
      matrix(x,y,4,path(`M1 7L1 44Q1 50 7 50H${w-6}Q${w} 50 ${w} 44V4Z`,a)+path(`M${w-7} 49L${w+1} 42V5L${w-21} -13L${w-29} 33Z`,b))+
      matrix(x,y,h,box(1,1,w-3,45,6,b)+box(1,-1,w-3,45,6,top,stroke(ink?'#ffffff':'#fffef9',1.1))+
       box(5,2,w-11,37,5,top)+label(w/2,28,txt,txt.length>2?13:20,ink?'#fff5da':'#243939',700,.4,'middle'))+'</g>';
    return v;
  }
  const keys=foot?['F','I','N','S','A','V','E','END']:['C','O','D','E','{','}','⌘','RUN'];
  return oval(154,203,158,44,under)+
    matrix(1,0,-27,box(-11,-12,185,188,15,base,stroke('#32403e',2)))+
    matrix(-1,0,-15,box(-11,-12,185,188,15,base))+
    matrix(0,0,0,box(-11,-12,185,188,15,teal,stroke('#ebeadc',2))+box(-4,-6,171,172,9,'#132b2b'))+
    repeat(8,i=>keycap(i%3*55,Math.floor(i/3)*55,i===7?2:1,i===7?1:[0,5,6].includes(i)?2:0,keys[i],fix(i*.47)))+
    pulse(oval(237,90,20,13,lux)+glint(237,90,.58),3.7);
}
// 光圈叶片沿各自的转轴转动，镜片、高光、镜身和齿环分别分层。
function optics(g,foot,open=false){
  const ring=g('ring',['#070d12','#e4e8ed','#3a4249','#0b1014','#26323d','#bcccd5','#0f181e'],'d');
  const body=g('housing',['#162228','#344550','#101619','#344249','#0d1319'],'y');
  const glass=g('optic',['#3575b4','#135066','#101529','#0c0d18','#02575d','#05222b'],'r',30,20);
  const light=g('flare',['#f8fffc','#94ffeb/.59','#00fffc/0'],'r');
  const blade=g('blades',['#608893','#182d3a','#101d24'],'d');
  const drops=g('reflex',['#f1ffff/.8','#00dfea/.4','#7febfc/0'],'d');
  const iris=repeat(8,i=>group(`rotate(${i*45})`,
     `<g>${move('rotate','0 3 -62;22 3 -62;0 3 -62',4.4,true)}${path('M0 -62Q45 -63 59 -22Q30 -40 -21 -29L-40 -47Z',blade,stroke('#0b161c',1.4))}</g>`));
  const ticks=repeat(48,i=>group(`rotate(${i*7.5})`,box(-1.2,-101,2.4,i%4===0?8:4,1,i%4===0?'#fdfef5':'#7f999a')));
  return group('translate(150 121) rotate(-14)',circle(23,9,112,body)+circle(15,6,111,ring)+circle(6,2,111,body)+
    circle(0,0,109,ring)+circle(0,0,105,'#0b1115')+circle(0,0,94,body)+circle(0,0,88,'#080e11',stroke('#9badb2',1.5))+
    `<g>${move('rotate','0;19;0',4.4,true)}${ticks}${circle(0,-98,4,'#ff673c')}</g>`+
    label(0,-73,foot?'FOCUS':'OPTICS',12,'#e2f2ee',600,2,'middle')+label(0,82,'1 : 1.4',11,'#c8dedf',600,1,'middle')+
    circle(0,0,68,ring)+circle(0,0,65,'#132c3b')+circle(0,0,60,glass)+iris+
    circle(0,0,62,'none',stroke('#558996',3))+circle(0,0,65,'none',stroke('#07111a',3))+
    group('rotate(-15)',oval(-10,-33,34,14,drops)+oval(17,34,25,9,drops))+
    pulse(circle(-30,-33,26,light)+glint(-30,-33,.66)+circle(22,32,9,light),4.4)+
    circle(92,9,3,'#e04220'))+pulse(glint(52,46,.8,'#9ffff4'));
}
