// 原创横幅画。720 × 300，分层矢量色块，不使用纹理链接、裁切引用或滤镜。
const panoramas=(()=>{
  const P=path,L=line,C=circle,G=group,B=box,A=a=>`opacity="${a}"`;
  const pal=s=>s.split(' ').map(c=>'#'+c);
  function mix(a,b,t){
    const rgb=c=>[1,3,5].map(j=>parseInt(c.substring(j,j+2),16));
    const x=rgb(a),y=rgb(b);
    return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');
  }
  function sky(top,mid,base,bottom=300,offset=0,n=36){
    const d=bottom-offset;
    return B(0,offset,720,d,0,mid)+repeat(n,i=>{
      const t=i/(n-1),color=t<.55?mix(top,mid,t/.55):mix(mid,base,(t-.55)/.45);
      return B(0,fix(offset+d*i/n),720,fix(d/n+1.5),0,color);
    });
  }
  const reflect=(x,y,w,d,col,n=30)=>bob(repeat(n,i=>{
    let u=rand(i+3),r=fix(3+rand(i)*w*(.26+.75*u));
    return L(`M${fix(x-r/2+(rand(i+44)-.5)*w*(.25+u))} ${fix(y+u*d)}h${r}`,col,fix(.9+rand(i+4)*2),fix(.2+.75*rand(i+7)));
  }),4,1.8,4);
  const flock=(x,y,s,c)=>bob(place(x,y,s,repeat(5,i=>place(i*26,Math.round(Math.sin(i*1.12)*13),fix(1-i*.115),
    P('M-14 -5Q-4 -4 0 3Q7 -9 18 -6Q8 -5 0 8Q-6 -1 -14 -5',c),i*4-8))),18,-9,7);
  const disc=(x,y,r,c)=>repeat(5,i=>C(x,y,r+r*.22*(5-i),c,A(.075)))+C(x,y,r,c);
  function waves(y,c,n=38){return repeat(n,i=>L(`M${Math.round(rand(i+16)*670)} ${fix(y+(298-y)*rand(i+8))}l${fix(6+46*rand(i+56))} 0`,c,fix(1+rand(i)*2),fix(.1+.42*rand(i+67))))}
  function boat(x,y,s,c,cream){
    return bob(place(x,y,s,P('M-35 1H39L27 12H-22Z',c)+P('M1 -7V-79L-32 -7Z',cream)+P('M6 -57V-7H31Z',cream)+L('M-38 17h67m-49 5h64',cream,2,.7)),6,-3,4);
  }
  function cape(foot){
    const [a,b,c,d,e,f,h,s]=pal(foot?'312342 b36885 ffa781 603957 301f45 130f2b ffe0a6 ff6a39':'2e75ab 8ad5da fff3d7 328f9d 165365 0c3043 fff6d8 e34f35');
    const lighthouse=P('M-31 0L-18 -112H18L31 0Z',h)+P('M4 -108L16 -112L31 0H9Z',c,A(.9))+
      P('M-21 -85H21L24 -62H-24ZM-27 -36H27L29 -13H-29Z',s)+B(-25,-118,50,8,1,f)+B(-14,-141,28,23,1,f)+B(-11,-138,22,17,1,foot?h:'#fffedb')+
      P('M-21 -142L0 -159L21 -142Z',s)+L('M0 -157v-13M-25 -118v-10h50v10M0 -47v-12M0 -3v-13',f,3)+
      pulse(P('M-13 -133L-275 -164V-102L-13 -129Z',h,A(foot?.39:.13))+C(0,-130,9,'#ffffe7'),4,.24);
    return sky(a,b,c,202)+bob(disc(foot?320:227,foot?174:115,foot?44:50,h),0,6,8)+
      P('M0 119L66 145L98 143L113 159L167 155L235 197H0ZM720 133L564 179L499 180L418 200H720Z',d,A(.64))+
      sky(d,e,f,300,191,14)+waves(195,h)+reflect(foot?320:227,194,86,95,h)+
      P('M370 300L431 262L477 259L493 206L529 193L583 195L630 166L720 157V300Z',e)+P('M416 300L502 252L538 219L608 205L617 184L720 172V300Z',f)+
      place(554,202,1,lighthouse)+P('M575 188V159H642V188Z',h)+P('M563 160L582 141H635L650 160Z',s)+B(600,165,15,22,0,f)+
      P('M402 300Q512 223 564 225L642 200L720 192V300Z',f)+L('M439 277l80 -42 43 -7 57 -19M530 300l75 -51h54l60 -19',d,2,.66)+
      boat(foot?179:329,235,foot?.91:.66,f,h)+flock(foot?79:290,75,.78,foot?h:e);
  }
  function alpine(foot){
    const [a,b,c,d,e,f,h]=pal(foot?'111b3c 495294 ca8ea3 8078a6 36335c 1c1e3a fff3d9':'7fb2c3 ffd593 f37c45 bb644b 555269 192c42 fff7d7');
    const mt=P('M0 260L116 180L183 186L298 91L331 108L404 30L482 117L530 101L615 177L669 159L720 190V300H0Z',e)+
      P('M42 245L298 91L252 152L264 157L186 215L198 192ZM190 243L404 30L364 118L386 112L329 164L305 160L247 217L269 182ZM376 180L482 117L530 101L482 168L489 172L401 212Z',h)+
      P('M404 30L435 131L422 107L413 148L394 96L351 160L389 91ZM298 91L350 128L320 120L305 137ZM530 101L613 178L548 140L555 164Z',c)+
      P('M404 31L482 117L432 93L446 127L415 79ZM330 164L306 164L248 220L315 187ZM530 101L509 147L540 128Z',d)+
      P('M0 155L95 207L148 211L198 242L370 222L414 245L720 158V300H0Z',f,A(.57))+
      P('M0 203L63 215L177 260L242 275L461 247L586 221L677 199L720 202V300H0Z',f);
    const fir=(x,y,s)=>place(x,y,s,P('M0 -74L-9 -47L-5 -48L-17 -31L-10 -33L-23 -14L-13 -18L-25 -4H-2V2H2V-4H25L13 -18L23 -14L10 -33L17 -31L5 -48L9 -47Z',f));
    const cabin=P('M-28 -35L9 -65L38 -37V0H-28Z',d)+P('M-42 -34L8 -73L53 -34H39L8 -58L-25 -34Z',h)+B(-15,-23,14,23,0,f)+pulse(B(10,-36,16,17,0,'#ffce6c'),4,.46);
    return sky(a,b,c,235)+(foot?flecks(720,152,h,42):'')+bob(disc(foot?559:183,foot?71:113,foot?34:60,h),0,-9,8)+
      P('M0 101L66 152L127 130L218 182L319 137L441 196L626 127L720 94V292H0Z',d,A(.74))+mt+
      bob(P('M-26 214Q110 201 349 238L558 218L760 163V192L548 238L291 264Z',h,A(.17)),18,-6,8)+
      repeat(34,i=>fir(i*23,Math.round(250+46*Math.sin(i*.086)),.25+.94*rand(i*4+6)))+
      (foot?place(526,258,.87,cabin):flock(465,53,.66,e));
  }
  function lanterns(foot){
    const [a,b,c,d,e,f]=pal(foot?'100f30 342055 c2697c 191337 eedaad e36043':'1d2249 754377 ffab74 211738 fff2b2 da4533');
    const town=repeat(34,i=>{
      const x=i*23-5,y=198-fix(rand(i+7)*36),w=20+fix(rand(i+14)*23);
      return B(x,y,w,225-y,0,d)+P(`M${x-7} ${y}q12 0 ${w/2+7} -12q12 12 ${w/2+7} 12Z`,d)+
        repeat(3,k=>B(x+3+7*k,y+7,3,6,0,e,A(.2+rand(k+i)*.67)));
    });
    const lantern=(x,y,z,i)=>{
      const paper=P('M-16 -19Q0 -24 16 -19L13 11Q0 18 -13 11Z',f)+P('M-12 -19Q0 -21 12 -19L9 10Q0 15 -9 10Z','#ff9a40')+
        P('M-7 -17Q0 -20 7 -17L5 11H-5Z','#ffca5c')+pulse(P('M-3 10Q-8 6 0 -4Q7 5 3 10Z',e),2.6)+B(-12,11,24,1,0,d);
      return place(x,y,z,bob(paper,i%2?8:-6,-12-rand(i)*7,5+rand(i)*6),fix(rand(i)*12-6));
    };
    const tall=G(foot?'translate(575 192)':'translate(130 192)',repeat(5,i=>{
      const h=-i*17,w=46-i*6;
      return B(-w*.59,h-18,1.18*w,26,0,d)+P(`M${-w} ${h-21}Q${-w} ${h-14} 0 ${h-31}Q${w} ${h-14} ${w} ${h-21}L${w-8} ${h-13}H${8-w}Z`,d)+
        repeat(5,k=>B((k-2)*w*.22-1.2,h-10,2.4,6,0,e,A(.88)));
    })+P('M-2 -96L0 -132L2 -96Z',d));
    return sky(a,b,c,208)+repeat(33,i=>C(720*rand(i+2),128*rand(i+3),rand(i+9)+.5,e,A(.64)))+
      C(foot?191:541,70,34,e)+town+tall+sky(b,a,d,300,204)+
      repeat(9,i=>reflect(18+i*83,210,52,65,i%2?c:e,21))+
      repeat(29,i=>lantern(15+rand(i+55)*686,14+rand(i+47)*140,.11+rand(i)**2*.42,i))+
      lantern(foot?381:267,88,1.06,17)+lantern(foot?132:600,146,1.69,4)+lantern(foot?252:444,179,.74,7);
  }
  function train(foot){
    const [a,b,c,d,e,f]=pal(foot?'161235 433165 f27c75 ffdf98 382958 10162a':'e37776 f8afa3 fed8a3 fff6bc 73607f 272947');
    const skyline=repeat(27,i=>{
      let h=fix(29+rand(i+24)*74);
      return place(i*27,198,1,B(0,-h,32,h,0,e)+repeat(3,j=>B(4+j*9,-h+6+fix(rand(i*j+6)*18),4,4,0,d)));
    });
    const cars=repeat(4,i=>place(128*i,0,1,B(0,-45,125,42,3,'#ebe6d3')+B(0,-40,125,6,0,'#dc4539')+
      B(0,-14,125,5,0,'#d54934')+B(6,-30,12,26,0,e)+repeat(6,j=>B(23+j*17,-30,13,12,1,foot?d:f))+
      B(0,-4,125,4,1,f)+C(26,0,6,f)+C(103,0,6,f)))+P('M510 -43Q565 -39 582 -3H510Z','#ded4b5')+
        P('M519 -38L547 -32L561 -20H519Z',f)+C(573,-9,4,d);
    const bridge=B(0,211,720,13,0,f)+repeat(6,i=>place(120*i,222,1,P('M0 0H120V80H108V44C95 -4 25 -4 12 44V80H0Z',f)+L('M5 0H115',b,1.8)));
    return sky(a,b,c,206)+disc(foot?192:501,97,foot?39:67,d)+
      (foot?flecks(720,123,d):flock(157,57,.8,e))+P('M0 119Q60 91 170 127T472 148T720 113V199H0Z',e,A(.43))+
      skyline+sky(b,c,e,300,194,15)+reflect(foot?205:510,218,113,74,d)+waves(204,d,25)+
      G('translate(0 205)',`<g>${move('translate','-401 0;261 0; -401 0',22,true)}${cars}</g>`)+bridge+
      repeat(5,i=>place(i*185+16,218,1,L('M0 0V-120M-14 -112H9M-11 -112L0 -99',f,4)+L('M0 -108q92 19 185 0',f,2)));
  }
  function ink(foot){
    const [a,b,c,d,e,f,h]=pal(foot?'384054 9a9498 eab887 aa8681 485166 192735 ffd393':'d6ddd3 fdf5e2 fff8ee aabdb2 577076 233331 eb784c');
    const house=(x,y,k)=>place(x,y,k,B(0,-46,100,46,0,c)+B(56,-46,44,46,0,d)+B(6,-37,34,38,0,e)+
      P('M-22 -48Q-5 -41 12 -61L29 -83L40 -80Q67 -70 86 -68L93 -74Q99 -54 126 -49L113 -44H51L31 -65L10 -47L-10 -44Z',f)+
      L('M26 -84Q51 -70 86 -69M-16 -45L6 -47L30 -72L53 -45L119 -46',f,2.4)+repeat(4,i=>B(59+10*i,-39,6,18,0,foot?h:f)));
    const arch=P('M132 220Q271 137 374 142Q451 141 559 210L558 221H463A94 70 0 0 0 275 220Z',e)+
      L('M149 196Q364 54 554 198M156 203Q363 68 556 208',f,3)+repeat(16,i=>B(165+25*i,fix(114+73*((i-7.6)/7.6)**2),3,24,0,f));
    const willow=repeat(9,i=>place(i*22-22,-5,1,L(`M0 0Q15 40 -19 ${fix(83+rand(i)*112)}`,e,1.6)+repeat(7,j=>place(5-j*j*.42,j*(8+rand(i)*12),.74,P('M1 0Q-12 15 -30 18Q-17 18 1 0M0 2Q14 12 11 25Q17 11 0 2',i%2?e:f)))));
    return sky(a,b,c,228)+disc(foot?490:259,foot?79:87,35,h)+
      P('M0 74Q25 80 86 91T213 115Q269 135 411 114T550 73T723 62V207H0Z',d,A(.52))+
      P('M0 89Q97 126 183 141T450 154T658 83L720 65V214H0Z',d,A(.69))+
      house(510,185,1.4)+house(619,197,1.63)+house(73,206,1.3)+house(-19,198,1.15)+arch+
      sky(d,c,d,300,207,12)+P('M0 206H271L143 222H0ZM720 205H463L657 223H720Z',e)+waves(218,f,29)+
      reflect(foot?461:304,213,104,81,'#ffffe6',16)+flock(foot?302:422,49,.62,f)+
      bob(willow,-8,0,8)+bob(place(foot?418:303,249,1.15,P('M-71 -6Q0 0 68 -9L48 5H-54Z',f)+P('M-40 -4Q-36 -58 20 -6Z',e)+L('M34 -34L69 12',f,2)+C(31,-27,5,f)+L('M31 -25L38 -6',f,8)+C(3,-17,6,h)),12,-1,8);
  }
  function desert(foot){
    const [a,b,c,d,e,f,h]=pal(foot?'211836 724573 e69b90 b05974 6e355c 2e1d46 f7c4a4':'ffdbc2 f8b77a f5a557 db703c ab4027 5a2630 fff5bd');
    const dunes=P('M0 103Q184 212 349 148T720 128V301H0Z',c)+P('M0 113Q265 240 457 153Q590 95 720 158V300H0Z',d)+
      P('M0 131Q147 161 260 217Q70 172 0 173Z',e)+P('M0 218Q133 133 373 199T720 131V300H0Z',e)+
      P('M155 171Q279 140 401 174Q499 195 705 154Q536 210 326 188Z',c)+P('M0 237Q230 164 375 236T720 199V301H0Z',f)+
      P('M0 235Q246 191 374 236Q606 312 721 196V231Q567 330 299 235Q187 201 0 269Z',d)+
      repeat(8,i=>L(`M0 ${266+i*6}Q169 ${208+i*3} 296 ${247+i*6}T720 ${231+i*6}`,e,.9,.88));
    const camel=P('M0 -4L5 -23Q2 -35 12 -34Q20 -57 30 -35L40 -32Q51 -26 53 -57H64L71 -51L63 -49Q60 -25 48 -20L45 -1H42L39 -20H18L14 -1H11L12 -20L4 0Z',f)+C(30,-52,5,f)+L('M29 -47l0 12',f,7);
    return sky(a,b,c,182)+bob(disc(foot?238:474,foot?74:108,foot?38:73,h),0,8,10)+(foot?flecks(720,108,h,53):flock(172,63,.92,e))+dunes+
      bob(place(250,212,.79,camel,-3)+place(325,221,.9,camel,12)+place(405,244,.99,camel,11),7,1,6);
  }
  // 双色丝网印刷，前后翻页、转动的几何动效。
  function bauhaus(foot){
    const [a,b,c,d]=pal(foot?'151f32 f1dcb2 e8462e 31888a':'f6eddb 163449 e64d31 eab72c');
    const iris=repeat(7,i=>G(`rotate(${i*360/7})`,P('M0 0L43 -96Q100 -33 0 0',i%2?b:a)));
    return B(0,0,720,300,0,a)+B(0,0,157,300,0,c)+C(158,150,150,b)+
      repeat(17,i=>L(`M${28+i*8} 17v265`,a,2,.75))+
      place(306,87,1,rotate(repeat(6,i=>G(`rotate(${i*60})`,P('M0 0V-79Q67 -67 0 0',i%2?c:d))),16))+
      B(302,177,150,123,0,d)+P('M302 177L452 300H302Z',b)+P('M452 0H720L452 300Z',d)+
      C(590,151,123,c)+place(590,151,.96,rotate(iris,18,-360))+C(590,151,30,d)+
      place(158,151,1,rotate(foot?B(-44,-44,88,88,0,d):P('M-33 -56L62 0L-33 56Z',d),12));
  }
  function ocean(foot){
    const [a,b,c,d,e,f]=pal(foot?'14315a 12517d 588cb3 0a2948 658fab e2ebdb':'95e6df 209aca 143e80 0a234e 447baa effff7');
    const whale=P('M-234 0Q-207 -68 -38 -55C51 -50 139 24 210 -4Q237 -30 235 -79Q257 -78 259 -35Q293 -69 329 -45Q288 -36 268 -10Q245 21 210 28Q153 40 14 29Q-87 74 -207 37Q-238 31 -234 0',d)+
      P('M-230 16Q-152 25 -69 1Q31 -18 96 13L37 20Q-51 76 -202 37Z',f)+
      repeat(9,i=>L(`M${-215+i*12} ${fix(18-i*.45)}Q${-199+i*14} 35 ${-178+i*14} ${fix(42+7*Math.sin(i*.36))}`,e,1.1))+
      P('M-200 -29Q-76 -83 55 -26Q-31 -49 -88 -38Z',e)+P('M-104 13Q-56 87 45 116Q55 93 -37 22L-8 12Z',d)+
      C(-152,-4,5,f)+C(-152,-4,3,d)+repeat(20,i=>C(fix(-112+259*rand(i+8)),fix(-3-19*rand(i+12)),fix(1+rand(i)*1.8),c,A(.56)));
    return sky(a,b,c)+repeat(10,i=>P(`M${150+i*48} 0h${9+rand(i)*30}l-165 300h-70Z`,f,A(.072)))+
      P('M0 232Q52 242 101 250T332 288T589 246T720 222V300H0Z',d,A(.64))+
      waves(0,f,19)+bob(repeat(22,i=>C(fix(23+rand(i)*644),fix(37+rand(i+4)*223),fix(1.1+rand(i+7)*5),'none',stroke(f,1)+' '+A(.6))),4,-24,7)+
      bob(place(foot?416:316,foot?157:139,foot?.8:1.02,foot?G('scale(-1 1)',whale):whale,foot?-9:7),14,-13,8)+
      bob(repeat(9,i=>place(68+i*23,217+fix(16*Math.sin(i*2)),.32+.24*rand(i+13),P('M0 0Q16 -14 32 0L43 -9V9L32 0Q16 14 0 0',f))) ,32,10,7);
  }
  const make=(name,en,title,tail,draw,colors)=>({name,en,title,tail,wide:draw,colors:pal(colors),ink:'#ffffff',accent:'#ffffff',draw:(g,foot)=>G('translate(0 54) scale(.444)',draw(foot))});
  return {
    beacon:make('向海而行','COAST','白塔与风帆','暮色灯塔',cape,'19465b 2c7691 94c9c3'),
    snow:make('雪岭木屋','ALTITUDE','金色山脊','雪夜木屋',alpine,'323a50 b47251 fbb677'),
    lanterns:make('长街灯会','LANTERNS','江城放灯','灯火阑珊',lanterns,'16213e 0b5163 76bea5'),
    rail:make('黄昏电车','TRANSIT','晚霞电车','末班列车',train,'30223d 9c535a f1ab72'),
    jiangnan:make('江南小满','RIVER','柳岸石桥','水乡灯火',ink,'233a38 4b7a74 a4b6a1'),
    dunes:make('沙海驼铃','DUNES','大漠向阳','星夜驼队',desert,'6d2f38 b45035 e8a969'),
    poster:make('原色放映','FORMA','构成与播放','停机几何',bauhaus,'1e3646 b24332 f6bd52'),
    whale:make('鲸落深蓝','OCEAN','蓝鲸洄游','暮海潜行',ocean,'102844 205894 57c1ca')
  };
})();
