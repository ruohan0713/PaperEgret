// 自然志。所有材质直接着色，部件围绕自身铰点摆动。移除动画标签时保留完整插画。
const museumEditions=(()=>{
  const c=circle,e=oval,b=box,p=path,F=place,G=group,R=repeat,n=fix;
  const ink='#252038',ivory='#fff4cd',white='#fffdf8',saffron='#f6b940',brass='#b77831';
  const A=a=>'opacity="'+a+'"';
  const l=(d,clr,w=1.5,alpha=1)=>line(d,clr,w,alpha,'stroke-linecap="round" stroke-linejoin="round"');
  const P=(d,clr,border,w=1.5)=>p(d,clr,stroke(border,w)+' stroke-linejoin="round"');
  const mov=(kind,values,d,s)=>'<g>'+move(kind,values,d,true)+s+'</g>';
  const tilt=(x,y,lo,hi,d,s)=>mov('rotate',[lo,hi,lo].map(v=>v+' '+x+' '+y).join(';'),d,s);
  const turn=(s,lo,hi,d)=>tilt(0,0,lo,hi,d,s);
  const pair=fn=>fn(0)+G('scale(-1 1)',fn(1));
  const shadow=(x,y,w,h)=>R(3,i=>e(x,y,n(w*(1-i*.22)),n(h*(1-i*.26)),ink,A(.055+i*.037)));
  const glint=(x,y,s,clr=ivory)=>F(x,y,s,p('M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12Z',clr));
  const dots=(x,y,s,clr)=>F(x,y,s,c(0,0,2.2,clr)+c(9,-6,1.2,clr)+c(16,1,1.6,clr));
  const bead=(x,y,s,base,middle,light)=>F(x,y,s,
    c(0,0,18,base)+c(-1,-1,16,middle)+c(-4,-5,12,light)+e(-8,-9,5,3,white)+l('M0 14Q11 13 14 3',light,1.6,.8));
  const {sin,cos,PI}=Math;
  const xy=(x,y)=>n(x)+' '+n(y);

  function fossil(g,foot,open){
    const slate='#48434a',clay='#a6653b',sand='#e1bc79';
    const rock=P('M33 96L72 49L145 23L209 38L252 60L287 139L259 199L188 222L82 211L45 182Z','#443f46','#40373a')+
      p('M33 96L72 49L145 23L208 38L251 60L271 135L244 178L180 211L89 201L48 174Z','#776653')+
      p('M35 99L85 50L172 39L240 71L259 130L233 171L168 202L91 199L49 171Z','#5c5351')+
      p('M36 99L77 52L139 32L128 42L85 63L72 94Z M190 206L240 178L270 137L252 185Z','#9c8065')+
      p('M257 188L279 146L258 175L241 200Z M52 177L91 202L127 207L84 205Z',slate)+
      l('M35 115L66 108L78 94L109 88M225 49L229 60L220 74L232 97M139 208L152 184L143 156','#3e3532',2.4)+
      l('M40 117L67 110L84 117M230 64L223 76M147 200L156 183','#b69975',1.4)+
      R(6,i=>dots(56+(i*31)%181,64+(i*31)%113,.76,'#ab9379'));
    // 每片隔壁沿对数螺线生长，外缘与上一圈内缘共用同一参数。
    const ammonite=R(33,i=>{
      const t=i*.414-13.53,pt=(v,u)=>{const radius=83*Math.exp(.18*(v-.1))*u;return xy(radius*cos(v),radius*sin(v));};
      const end=t+.425;
      const layer='M'+pt(t,.31)+'Q'+pt(t+.17,.7)+' '+pt(t,1)+'Q'+pt(t+.212,1.05)+' '+pt(end,1)+'Q'+pt(end+.16,.7)+' '+pt(end,.31)+'Z';
      const rim='M'+pt(t+.06,.46)+'Q'+pt(t+.24,.81)+' '+pt(t+.08,.98)+'L'+pt(end-.07,.98)+'Q'+pt(end+.08,.74)+' '+pt(t+.06,.46)+'Z';
      return P(layer,i%3?'#c28750':clay,'#352b2d',1.15)+p(rim,i%4?sand:'#ffe5af');
    });
    const shell=F(144,125,1.13,ammonite+c(0,0,6,'#4d3529')+c(-1,-1,3,sand),48);
    const fern=F(75,184,1,l('M0 0Q85-52 127-126',sand,4)+R(12,i=>{
      const t=i/12;
      return F(n(170*t-43*t*t),n(-104*t-22*t*t),n(.65+.55*sin(t*PI)-.28*t),
        p('M0 0Q-12-28 0-50Q11-29 0 0M1 1Q21 5 48-5Q38 11 1 1Z',i%3?sand:'#ffd995')+
        l('M0-4V-35M6 2L33 0','#9c7147',1),-8-i*1.2);
    })+p('M120-115Q117-135 139-147L126-117Z',sand));
    const brush=F(239,66,.94,turn(b(-7,-76,14,102,7,'#9b5030',stroke('#3d2b2c',2))+b(-4,-69,3,69,2,'#e5ab6b')+
      b(-11,4,22,31,3,'#cd9855',stroke('#4f3a2b',2))+b(-6,7,5,24,1,ivory)+
      P('M-11 35H11L23 78Q-3 92-24 78Z','#eec88a','#553d34')+
      l('M-9 39L-15 79M-4 43L-7 81M5 40L8 81M9 51L16 78',brass,2.4),-13,12,4.9),49);
    return shadow(160,213,109,16)+rock+(foot?fern+F(219,143,.65,ammonite,132):shell)+
      pulse(dots(198,144,1.7,ivory)+dots(214,107,1,sand),2.8)+brush;
  }

  function butterfly(g,foot,open){
    const edge='#171a36',deep=foot?'#303893':'#a03023',middle=foot?'#3c8ae0':'#ed6527',light=foot?'#76eaff':'#ffba4d';
    const hind=P('M-6 2Q-49-18-88 6Q-122 39-88 58Q-82 77-63 72L-61 92Q-58 102-53 93L-50 72Q-20 84-8 48Z',edge,edge)+
      p('M-11 9Q-54-14-94 22Q-88 60-62 60Q-13 74-11 9Z',middle)+
      p('M-17 12L-49 55L-23 41Z M-86 23L-73 45L-51 39Z',light)+
      l('M-15 9L-87 55M-14 14L-58 65M-14 18L-31 60M-16 9L-94 31',edge,3.4)+
      R(4,i=>F(-88+i*16,n(49+sin(i*.9)*14),.87,e(0,0,6,5,ivory)+e(1,1,4,4,i%2?'#5ecdef':'#ce5644')));
    const front=P('M-4 7C-24-51-95-92-140-80Q-154-72-125-24Q-111 5-88 8Q-78 23-43 17L-7 26Z',edge,edge)+
      p('M-12 14C-36-37-83-66-125-66Q-97 7-12 14Z',middle)+
      p('M-14 12L-83-52L-47-29Z M-32 1L-108-56L-94-27Z M-21 8L-87-16L-69 5Z',light)+
      p('M-102-60L-119-41L-105-18L-83-48Z M-74-44Q-92-16-84 4L-62 12L-66-9L-49-37Z',deep,A(.74))+
      l('M-9 14L-123-66M-9 14L-116-37M-14 15L-114-8M-11 13L-91-60M-84-53Q-109-23-95 1M-57-38Q-75-1-53 12',edge,3.2)+
      p('M-131-68L-114-69L-103-61L-126-60Z M-120-47L-103-55L-112-37Z M-112-28L-97-38L-104-16Z',ivory)+
      R(7,i=>e(-137+i*13,-74+.98*i*i,3.2,2.5,i===2?light:ivory))+R(5,i=>c(-102+i*12,3+i*2,2.2,light));
    const thorax=e(0,10,8,48,edge)+e(0,-8,10,20,edge)+e(-2,-10,3,13,'#766674')+c(0,-31,8,edge)+
      pair(()=>l('M-2-33Q-5-55-22-66',edge,2)+e(-22,-66,3,4,edge))+
      R(6,i=>l('M-5 '+(16+i*6)+'h10','#d69c5a',1.45));
    const insect=pair(i=>mov('scale',i&&foot?'1 1;.42 1;1 1':'1 1;.63 1;1 1',foot?3.2:2.4,hind+front))+thorax;
    const twig=l('M12 217Q175 166 291 203','#495b38',5)+
      p('M67 201Q31 200 21 171Q50 173 67 201M230 193Q252 151 286 166Q277 190 230 193','#639149')+
      p('M129 189Q84 183 73 161Q124 167 129 189M177 190Q196 155 237 158Q211 190 177 190','#93b255');
    return foot?twig+F(152,121,.77,tilt(0,35,-5,4,6,insect),-18):bob(F(159,115,.95,insect,4),3,-9,4.8);
  }

  const blade=(x,y,s,angle,clr,vein)=>F(x,y,s,
    p('M0 0Q-30-62-10-124Q13-87 10-48Q8-22 0 0',clr)+
    p('M-10-124Q0-57 0 0Q24-65-10-124',vein)+
    l('M-10-121Q-6-79 0-7','#d7e1a3',1,.69),angle);
  function tulip(g,foot,open){
    const darker=['#a61b40','#d92949','#f85a5b','#ff99a3','#ffddb9'];
    const gold=['#b5571e','#e97b20','#ffa736','#ffe47a','#fff5cc'];
    const violet=['#8f3354','#c64e70','#e1778c','#ffaabe','#ffe6de'];
    const flower=(x,y,s,ang,H)=>F(x,y,s,
      tilt(0,118,-3,4,5+s,l('M0-8Q8 48 0 118','#427048',6)+l('M1-8Q10 48 2 117','#9abe6b',1.9)+
        P('M0 12Q-46 3-40-61Q-12-55 6-77Q28-66 42-70Q45-9 0 12Z',H[0],H[0])+
        p('M-26-27Q-11-75 7-82Q31-65 29-11L2 5Z',H[2])+
        p('M-32-42Q-4-63 12-67Q30-42 13-14L-12 3Z',H[1])+
        p('M-39-68Q-19-62 7-38Q-6-8 11 8Q-42 9-39-68Z',H[2])+
        p('M-43-70Q-31-54-27-53Q-32-24-14-3Q-38-19-43-70Z',H[3])+
        p('M-17 4Q-2-9 6-46Q15-67 44-73Q42-56 42-44Q39-7 7 10Z',H[1])+
        p('M-8 6Q3-36 41-69Q37-17-8 6Z',H[2])+p('M-5-6Q14-39 39-63L18-27Z',H[3])+
        l('M-37-64Q-15-54 1-39M-9 5Q1-24 12-47Q18-59 38-69',H[4],1.9)+
        l('M7 6Q32-10 37-43M-23-45Q-23-27-10-16',H[0],1.3,.75)),ang);
    const stems=flower(89,117,.81,-28,foot?darker:violet)+flower(226,121,.86,27,foot?violet:gold)+
      blade(156,221,1.1,-45,'#355b43','#6b984d')+blade(182,220,1.07,42,'#204b43','#64844a')+
      flower(158,104,1.03,4,foot?gold:darker)+blade(162,221,.85,-21,'#244939','#64934f')+
      blade(169,219,.78,24,'#699746','#386947');
    const vase=P('M110 146Q124 154 107 173Q88 204 123 222H205Q233 204 219 174Q201 153 214 146Z','#245476','#153952')+
      e(161,146,53,8,'#123e5e')+l('M113 146Q160 159 211 146M118 215Q169 223 211 215',saffron,3)+
      p('M118 161Q100 193 117 205L141 208Q126 183 142 163Z','#427994')+
      R(5,i=>F(122+i*21,186,1,p('M0-11L6 0L0 11L-6 0Z',i%2?ivory:saffron)));
    const tie=p('M144 218L159 191L153 219L169 211L164 176L178 211L192 197L180 220Z','#47754d')+
      P('M140 197L184 201L181 212L143 208Z','#d69649','#925633')+
      P('M159 205Q143 173 133 191Q126 209 159 205Q195 189 198 208Q194 224 159 205Z',saffron,'#995926')+
      p('M159 205L133 219L141 221L135 229L159 210L181 234L179 225L191 227Z','#e29b44')+
      e(159,205,7,6,ivory,stroke('#925633',1.4));
    return shadow(162,222,95,11)+(foot?G('translate(37 7) scale(.76)',stems)+vase:stems+tie);
  }

  const foam=(x,y,s,clr)=>F(x,y,s,bob(pulse(
    p('M-7 2Q-7-6 2-7Q8-6 8 1Q7 9-2 8Z',clr,A(.52))+l('M-4-1Q-4-5 1-5',white,2.1)+
    c(11,-19,3.3,clr,A(.68))+c(10,-20,1.5,white),3.4+s),3,-18,3.8+s));
  function shell(g,foot,open){
    const pink='#ffaba2',shade='#ad5254',peach='#ec8070',bone='#ffe7c5',purple='#733854';
    const spiral=P('M-123 28L-96 11L-81 15L-74-3L-58 1L-51-22L-33-18L-14-56L1-46L26-74L39-55Q72-56 84-35L114-46L111-24Q129 11 114 40L123 57L83 50Q57 88 0 69L-36 53L-53 42L-83 40Z',peach,purple,2.3)+
      p('M-117 26L-96 13L-79 17L-75 0L-56 3L-49-20L-32-16L-14-53L0-43L25-70L39-52Q80-54 93-21L29-18L-46 26Z',bone)+
      p('M-105 30Q-13 16 33-29Q1 34-15 50Z',pink)+
      R(4,i=>F(-90+i*26,19-i*6,.56+i*.29,
        p('M-11-4L2-18L14-9Q3 10 14 37Q-3 20-11-4Z',shade)+
        p('M-9-6L2-22L6-10Q0 5 8 24Q-5 17-9-6Z',bone)+
        l('M7-10L12-11M8 0L12 2M8 12L12 14',purple,2.8),i*4-8))+
      p('M-19-12Q20-57 65-49Q80-26 51 7L18 49Q-12 27-19-12Z',pink)+
      R(6,i=>G('translate('+(i*9)+' '+(i*2)+')',l('M-16-11Q8-23 20-43',i%2?shade:bone,4.4)))+
      P('M-27 48C-17-3 62-56 113-42Q103-21 112-10Q129 15 104 34L115 54Q84 40 65 58Q32 87-27 48Z',bone,shade,2)+
      p('M-13 46C-3-5 73-36 99-31Q90-18 99-6C109 14 93 31 79 33Q45 71-13 46Z',shade)+
      p('M-10 45Q-3 4 85-23Q54-5 54 26Q33 41-10 45Z',purple)+
      p('M11 48Q46 31 63 5Q68-15 89-23Q78 1 90 12Q82 44 11 48Z',pink)+
      l('M-18 41Q17-26 105-36M-14 50Q32 74 69 47',white,3.6)+
      R(8,i=>l('M'+(i*10+5)+' '+n(55-Math.pow(i-2,2)*.75)+'l4 8',peach,2));
    const scallop=R(11,i=>G('rotate('+(i-5)*14+')',
      P('M0 0Q-15-48-14-91Q-11-114 0-110Q12-114 14-91Q16-35 0 0Z',i%2?pink:bone,shade,1.4)+
      p('M0-4Q-16-65-7-101Q0-59 0-4',peach)+l('M0-102Q8-93 5-69',white,2.8)));
    const openShell=F(157,158,1,tilt(0,0,-4,4,6.2,scallop)+
      e(0,13,107,43,shade)+e(0,8,103,39,bone)+e(0,8,90,31,pink)+e(0,3,70,28,purple)+
      bead(0,-17,2.38,'#8586a9','#c7c4d9','#fff6df')+pulse(glint(-18,-43,1.5,white),3)+
      p('M-104 13Q-10 76 104 12Q102 24 79 33Q59 52 35 45Q0 60-32 45Q-63 51-79 31Z',peach)+
      l('M-97 16Q-7 66 96 16',ivory,3.5));
    return shadow(158,207,117,16)+(foot?openShell:F(156,132,1,spiral,-18)+
      bead(80,192,1.08,'#90728c','#c3bbcc','#fcf2ea')+pulse(glint(74,179,.8,white),2.8))+
      foam(47,112,.83,'#5bb2bf')+foam(266,76,.65,'#53a9b1');
  }

  function peacockbird(g,foot,open){
    const imperial='#153765',blue='#1766b0',cyan='#38bebf',jade='#08766c',green='#4d9360';
    const plume=(x,y,s,angle,t)=>F(x,y,s,turn(
      p('M0 6C-5-42-31-96-25-138Q-17-165 0-169Q18-165 25-138Q29-94 0 6Z',t%2?jade:green)+
      p('M0-4Q-2-94-18-138L0-168Q24-156 21-131Z',t%2?'#43a474':'#92b458')+
      l('M0 2V-128M0-46L-14-79M0-74L15-104M0-83L-17-111',ivory,1.35,.66)+
      p('M0-100Q-39-138 0-156Q38-138 0-100Z','#e6bb52')+
      p('M0-109Q-30-135 0-148Q29-131 0-109Z',cyan)+
      p('M0-118Q-23-129 0-141Q21-129 0-118Z','#202762')+
      c(-3,-133,2.5,ivory),-2,2,5+(t%3)*.88),angle);
    const fan=R(13,i=>plume(153,177,fix(.82+.16*cos((i-6)*.24)),(i-6)*13.5,i))+
      R(8,i=>plume(156,182,.57,(i-3.5)*20,1+i));
    const face=F(1,-90,1,
      l('M-5-10L-18-36M1-9V-41M5-12L14-36',imperial,2.2)+
      c(-18,-36,5,cyan)+c(0,-41,5,blue)+c(14,-36,5,jade)+
      P('M15-7L38 1L14 6Z','#f4c06d',imperial)+
      e(0,0,22,17,blue)+p('M-15 0Q-6-13 20-4Q11 7-15 0',white)+
      p('M-5 6Q7 8 17 4Q6 16-5 6',ivory)+c(6,-1,4.5,ink)+c(7,-2,1.6,white));
    const body=P('M-56-9Q-54-51-10-45C10-58-30-71-16-97L8-100Q1-82 22-60C58-20 18 22-24 11Z',imperial,imperial)+
      p('M-35-27Q10-39 0-59Q-14-82-14-96L5-94Q3-80 21-59Q48-26 2 4Z',blue)+
      p('M-1-84Q2-74 21-52Q28-41 21-30Q17-46 5-57Z',cyan)+
      p('M-6-35Q-49-58-69-2Q-24 6-6-35Z',jade)+
      l('M-9-37Q-22-20-55-12M-19-36Q-32-26-54-21',cyan,2.7)+
      l('M-9 10L-12 31L-21 32M5 8L10 30L21 31','#87502e',3.2);
    const bird=F(foot?219:163,foot?127:191,foot?.84:1,
      body+tilt(0,-83,-5,6,4.7,face),foot?-4:0);
    const trail=R(6,i=>plume(196-i*3,124,.88+i*.03,-123+i*8,i));
    const branch=l('M32 199Q119 125 299 153','#573427',12)+l('M40 192Q112 135 299 149','#af7546',3.4);
    return (foot?branch+trail:shadow(157,221,95,10)+fan)+bird;
  }

  function jellyfish(g,foot,open){
    const veil=(x,y,s,ang,tones)=>{
      const [dark,mid,bright,shine]=tones;
      const tendrils=R(7,i=>F((i-3)*19,-3,.8+.09*(3-Math.abs(3-i)),
        turn(l(i%2?'M0 0C-44 48 35 63-5 123':'M0 0C37 34-36 51 1 83Q19 100 4 121',
          i%2?bright:mid,2+i%3,.86),-7+i,8-i,3.8+i*.37)));
      const frills=R(4,i=>F((i-1.5)*20,-2,.94,
        turn(p('M0 0C29 21-6 24 10 43S-9 87 6 108C-34 85 14 62-12 45S8 18-9 0Z',mid,A(.78))+
          l('M-5 0Q15 14 0 27Q-11 38 4 50Q15 63-2 78Q-11 93 5 105',shine,2.4,.78),
          -10,9,4.3+i*.66)));
      const bell=P('M-87 0C-98-108 89-126 87 0Q67 23 46 7Q34 20 20 11Q0 24-16 11Q-36 22-49 8Q-70 24-87 0Z',dark,mid,2)+
        p('M-87 0C-98-108 89-126 87 0Q-4-28-87 0Z',mid)+
        p('M-82-8Q-83-63-13-84Q37-91 65-58Q44-65 26-48Q-28-14-82-8Z',bright,A(.67))+
        p('M-58-47Q-21-92 25-75Q-7-74-12-60Q-45-60-58-47Z',shine,A(.84))+
        p('M-5-68Q-54-43-48-12L-37-15Q-40-47-5-68M25-68Q47-39 49-12L67-9Q61-41 25-68',dark,A(.4))+
        R(8,i=>F(-76+i*21.6,n(-4-10*sin(i*PI/7)),1,
          p('M-11 0Q-9 22 1 18Q13 16 11 0Z',i%2?mid:bright)+
          l('M-10 2Q-8 18 0 18Q9 17 10 4',shine,1.9)))+
        pulse(R(5,i=>dots(-62+i*25,n(-28-11*sin(i*PI/4)),.97,shine)),3.8)+
        l('M-86-8C-84-61-33-92 13-83',shine,2.7,.91);
      return F(x,y,s,bob(tendrils+frills+mov('scale','1 1;.84 1.13;1 1',3.8,bell),4,-16,3.8),ang);
    };
    const mauve=['#452889','#9c64e4','#ff9ed8','#fff5f4'];
    const aqua=['#17538f','#299dce','#62e7dc','#eafff9'];
    return (foot?veil(96,140,.68,-15,mauve)+veil(218,102,.84,19,aqua):veil(162,113,.93,9,mauve))+
      foam(48,100,.88,'#54b6cd')+foam(273,191,.74,'#9475cc');
  }

  function bonsaibird(g,foot,open){
    const teal='#117e7a',cyan='#28bfd1',blue='#155680',navy='#102b51',rust='#ba421c',orange='#f8802f';
    const branch=P('M30 226Q75 158 290 183L298 192Q94 177 51 232Z','#83432d','#4e3532')+
      p('M44 219Q115 159 287 185Q149 173 44 219','#c38449')+
      l('M95 193L50 160L35 101','#845739',6)+
      p('M44 139Q19 139 14 108Q39 108 44 139M42 121Q25 91 57 73Q60 96 42 121','#417c48')+
      p('M44 151Q65 117 86 121Q68 146 44 151M238 180Q259 135 299 146Q282 184 238 180','#78a847')+
      l('M240 182L280 156M47 149L77 126','#d8d987',1.8);
    const head=F(42,-45,1,
      P('M31-11L109-3L33 5Z',navy,navy)+p('M31 2L103-3L31 6Z',rust)+
      P('M-53-7Q-23-56 17-43Q52-33 43-2Q31 29-9 26L-39 15L-62 13L-43 0Z',navy,navy)+
      p('M-57-2Q-36-34-8-40Q26-45 40-18Q10-27-1-19Q-38-19-57-2Z',teal)+
      p('M-12-12Q7-21 30-12L-12-5Z M-50 4L-31-6L-18-4L-32 6Z',cyan)+
      p('M-24 1Q3 8 23 0Q16 19-18 20Z',orange)+
      p('M-43 13L-24 7L-17 17L-37 21Z M19 16L40 3Q45 33 12 49Z',ivory)+
      R(5,i=>F(-36+i*12,n(-20-13*sin(i*.78)),1,l('M-2 2L4-1',cyan,3.2),i*9-10))+
      c(22,-5,9,ink,stroke('#f7ba69',1.3))+c(24,-8,3.1,white)+c(19,-2,1,'#b2eafb'));
    const body=P('M-75 24Q-56-34-13-47L58-35Q101 2 41 36Q-3 53-62 37L-118 67L-125 54Z',navy,navy)+
      p('M-21 29Q15 25 46-29Q90-5 47 32Q19 49-21 29',orange)+
      p('M9 34Q38 26 56 1Q61 26 23 37Z','#ffc45c')+
      p('M-71 26Q-33-44 7-39Q-4 15-71 26Z',teal)+
      p('M-123 54L-43 7L-47 30L-116 58Z',cyan)+
      l('M-111 59L-23 19M-79 47L-34 27',blue,4);
    const wing=p('M-91 37Q-53-31-15-38Q31-27 14-7Q-8 21-91 37Z',blue,stroke(navy,2))+
      p('M-65 14Q-23-54 10-27Q0-5-65 14Z',cyan)+
      p('M-62 27L-6 2L-27-1Z M-19-20L11-19L-35 0Z','#48dcdb')+
      l('M-82 29L-31 7M-72 30L-11 5M-53 27L7 0',navy,2.4)+
      R(4,i=>F(i*10-31,4-i*4,1,dots(0,0,.64,ivory)));
    const legs=l('M-2 32L-12 63L3 63M25 35L25 61L45 60M-13 63L-22 67M25 61L16 67',rust,4.4);
    const glide=p('M-12-15Q-31-51-103-91Q-98-77-78-60Q-108-70-111-65Q-102-44-85-36L-110-43Q-107-26-83-16Q-110-19-100-12Q-36 20-12-15Z',blue)+
      p('M-14-16Q-48 5-81-24L-65-23L-86-47L-67-37L-91-78Q-26-45-14-16',cyan)+
      l('M-94-82L-55-47M-102-60L-54-29M-95-40L-50-19',navy,2.5);
    const still=F(148,123,.91,legs+body+wing+tilt(39,-27,-6,5,4.8,head));
    const dive=F(150,127,.79,bob(tilt(-12,-15,-6,15,3,glide)+body+
      tilt(0,0,-37,6,3.1,wing)+head,13,3,3.1),27);
    const splash=pulse(l('M182 205Q227 199 269 206M179 214Q248 224 293 211','#309dad',2.6),3.1)+
      bob(p('M263 196Q268 181 277 178Q279 190 263 196M234 198Q221 194 222 184Q231 187 234 198',cyan)+dots(281,193,.8,teal),2,-13,2.8);
    return foot?dive+splash:branch+still;
  }

  function poppy(g,foot,open){
    const red=['#821936','#c91a35','#ee3f39','#ff7651','#ffbd80'];
    const yellow=['#ab401a','#ed6f22','#ff9830','#ffbf43','#fff2aa'];
    const stem='#3a6447',moss='#69914e';
    const leaf=(x,y,s,a)=>F(x,y,s,p('M0 0Q-21-49-16-91L-4-74L-1-119L13-80L19-88L15-58L30-67L28-31L39-49Q36-15 0 0Z',moss)+
      p('M1-2L-1-115L13-82L19-88L9-50L26-63L14-27L34-45Z',stem)+
      l('M0 0Q9-42 0-111','#c3cc69',1.7),a);
    const flower=(x,y,s,angle,scheme)=>{
      const [dark,shadow,coral,lit,light]=scheme;
      const petal=p('M-4 4C-14-6-66-28-60-52Q-63-73-45-69Q-40-84-22-77Q-7-90 3-76Q20-77 25-55C41-33 4-3-4 4Z',coral)+
        p('M-3 1Q-16-28-55-57Q-46-43-46-66Q-34-70-24-69Q-14-76-1-71L16-70Q2-28-3 1Z',lit)+
        p('M0-4Q-50-49-57-35Q-32-5 0 1M2-6Q6-52 20-60Q37-33 2-6Z',shadow)+
        l('M-4-12L-17-56M-13-26L-41-63M-7-23L-1-54',light,1.1,.72)+
        p('M2 2Q-25-11-26-23L-14-17L-12-29L-4-13L3-26L7-12Z',dark);
      const petals=R(5,i=>G('rotate('+(i*72+7)+') scale('+(i%2?.86:1)+' .92)',petal));
      const rays=(total,d,clr)=>l(R(total,i=>'M0 0L'+xy(d*cos(i*2*PI/total),d*sin(i*2*PI/total))),clr,1.15);
      const heart=c(0,0,23,dark)+rays(17,24,ivory)+R(17,i=>c(n(24*cos(i*2*PI/17)),n(24*sin(i*2*PI/17)),3.1,ink))+
        c(0,0,13,ink)+c(0,0,10,'#84913f')+rays(10,9,ivory);
      return F(x,y,s,turn(G('scale(1 .84)',petals+heart),-4,4,4.7+s),angle);
    };
    const sprig=l('M94 79Q191 104 163 222M227 135Q170 181 173 222M213 81Q169 119 167 218',stem,4)+
      leaf(163,224,.94,-67)+leaf(170,225,.73,57)+leaf(173,221,.61,-23);
    const pod=F(215,77,.91,turn(P('M-8 7Q-36-11-19-40L-26-44L18-42Q27-16 8 6Z','#779452',stem)+
      l('M-13-38Q-27-5-4 3M-4-39V0M7-38Q21-14 7-1',stem,1.6)+e(-3,-42,22,6,'#aebf7d',stroke(stem,1.6))+
      R(7,i=>l('M-2-43L'+(i*6-21)+'-38',stem,1.8)), -6,5,5.2),38);
    const bud=F(210,79,1,turn(l('M0 0Q28-65 56-16',stem,3.6)+p('M56-18Q88-14 65 16Q35 7 56-18',moss)+
      p('M57-14Q46 6 67 16Q60-6 57-14',stem)+p('M70 7Q73 20 61 21L63 9Z',red[2]),-4,4,5.7));
    return (foot?G('translate(320) scale(-1 1)',sprig+pod+flower(111,90,.93,-19,yellow)+flower(225,134,.63,12,red)):
      sprig+bud+flower(103,86,1.02,-21,red)+flower(230,134,.7,24,red))+
      bob(dots(85,176,1.1,brass)+dots(267,63,.74,saffron),4,-8,4.1);
  }

  function quartz(g,foot,open){
    const plum='#342553',mid='#806cc1',lilac='#d4b4ff',light='#fff0eb',sand='#ddae71';
    const edge='M-111-40L-84-68L-23-86L31-92L54-86L86-58L97-34L116-12L111 28L82 47L70 69L32 83L-45 88L-80 66L-101 24L-118-12Z';
    const layers=['#423747','#896e65','#e7bea1','#fff4d9','#ac91cb','#f8e1de','#745984','#c29acc','#593a85','#513474',plum];
    // 晶洞的细小晶柱朝洞心生长，色带与截面的不规则外沿一致。
    const scales=[1,.965,.91,.86,.81,.79,.75,.7,.67,.58,.45];
    const stone=R(layers.length,i=>G('scale('+scales[i]+')',p(edge,layers[i])))+
      R(28,i=>{
        const a=i*PI/14,radius=55+8*sin(i*3.5),s=.73+.35*cos(i*2.7);
        return F(n(1.22*radius*cos(a)),n(radius*sin(a)),n(s),
          p('M-11 2L-8-11L5-15L12-9L9 3L0 20Z',i%2?'#927ada':mid)+
          p('M-11 2L-8-11L1-2L0 20Z','#564584')+p('M1-2L5-15L12-9L-1 15Z',i%3?lilac:light)+
          p('M-6-7L3-4L5-14Z',white),n(i*360/28+90));
      })+pulse(glint(-42,-13,1.3)+glint(45,31,.83)+glint(25,-49,.67),3.5)+
      pulse(p('M-71 8L-55-9L-42 6L-56 15Z M10 49L24 20L29 52Z M-16-26L-12-63L-28-48Z',lilac,A(.72)),4.3,.12);
    const mineral=F(156,112,1.04,stone,-22);
    const spire=(x,y,s,a)=>F(x,y,s,
      P('M-24-70L-15-104L8-142L28-101L31-22L11-1L-23-12Z','#8863b2',plum)+
      p('M-23-70L-14-104L8-142L4-89L-1-19L-21-14Z',lilac)+
      p('M8-142L4-89L28-101Z','#ba8ee8')+p('M4-89L28-101L31-22L8-12Z',mid)+
      p('M-22-65L-12-91L4-89L-1-21Z',mid)+p('M6-92L-11-100L8-141Z',light)+
      p('M-21-14L0-69L8-19L27-55L30-21L13-2Z',plum,A(.64))+
      p('M-9-101L4-89L-8-81Z M8-88L27-97L10-58Z',white,A(.71))+
      l('M-17-38L-15-80M8-82L11-32M24-91V-64',lilac,2.1)+
      l('M-14-101L6-89L28-101M-14-103L8-140',light,1.5),a);
    const point=P('M63 187H245L272 205L260 220L75 220L48 203Z','#372e3c',plum)+
      p('M63 187H245L272 205L73 205L48 203Z','#6d555d')+
      l('M65 210L258 210',sand,2.5)+
      spire(147,187,.92,-42)+spire(179,186,1.03,40)+spire(142,188,1.18,11)+
      spire(171,200,.69,24)+spire(110,198,.49,-46)+
      F(209,183,.42,stone,12)+pulse(glint(181,53,1.23,white)+glint(146,122,.8)+glint(110,113,.72,white),2.7);
    return shadow(158,220,116,14)+(foot?point:mineral)+
      pulse(dots(68,57,1.04,mid)+dots(254,172,.83,plum),4.7);
  }

  function globe(g,foot,open){
    const walnut='#6c3623',brown='#8d542b',amber='#deac50',sea='#257a83',ocean='#144859';
    // 正交投影。经纬网与陆地以相同相位转过一小段经度，亮面仍朝上。
    // 大西洋居中的装饰性海陆简图，不表达国界。
    const land=[
      [[-80,71],[-51,72],[-46,63],[-64,62],[-56,52],[-46,51],[-39,60],[-30,54],[-29,46],[-40,47],[-49,40],[-56,32],[-55,25],[-61,30],[-72,27],[-70,19],[-62,22],[-64,16],[-54,10],[-57,7],[-76,17],[-80,29]],
      [[-55,9],[-47,12],[-37,10],[-26,3],[-13,-5],[-10,-9],[-16,-20],[-25,-25],[-33,-40],[-42,-51],[-39,-55],[-49,-53],[-46,-34],[-50,-17],[-56,-5]],
      [[8,15],[14,28],[24,36],[34,37],[40,32],[50,31],[57,30],[65,13],[76,11],[66,-3],[66,-15],[59,-24],[51,-34],[43,-35],[36,-18],[35,2],[26,6],[15,5]],
      [[17,36],[15,43],[24,44],[20,49],[34,55],[44,56],[38,63],[31,58],[26,62],[40,70],[65,69],[80,66],[80,18],[70,14],[62,27],[58,39],[49,40],[45,36],[37,44],[32,43],[38,37],[36,36],[27,43],[24,37]],
      [[-39,73],[-19,82],[9,79],[3,67],[-19,60],[-29,67]],
      [[17,50],[20,58],[25,56],[27,51]],[[69,-16],[75,-12],[72,-25],[69,-21]]
    ];
    const point=(lon,lat,angle)=>{
      const y=rad(lat),x=rad(lon+angle);
      return xy(76*sin(x)*cos(y),-76*sin(y));
    };
    const project=(coords,d)=>coords.map(([a,t],i)=>(i?'L':'M')+point(a,t,d)).join('');
    const moving=(build,tone,outline,width,alpha=1)=>'<path d="'+build(0)+'" fill="'+tone+'" '+stroke(outline,width)+' '+A(alpha)+'>'+
      anim('d',[-10,0,10,0,-10].map(build).join(';'),10)+'</path>';
    const earth=c(0,0,78,ocean,stroke(walnut,2.5))+c(-4,-4,72,sea)+c(-12,-12,59,'#40928e')+
      R(land.length,i=>moving(d=>project(land[i],d)+'Z',i%2?'#d3a35b':'#ecc482',brown,1.2))+
      moving(d=>R(6,i=>project([[-68+i*27,-85],[-68+i*27,-65],[-68+i*27,-45],[-68+i*27,-21],[-68+i*27,0],[-68+i*27,21],[-68+i*27,45],[-68+i*27,65],[-68+i*27,85]],d)),'none',ivory,.88,.49)+
      R(7,i=>l('M'+xy(-76*cos(rad((i-3)*19)),76*sin(rad((i-3)*19)))+'h'+n(152*cos(rad((i-3)*19))),ivory,.87,.53))+
      p('M-67-18Q-53-75 4-71Q-15-62-37-34L-62 2Z',white,A(.18))+
      l('M-62-26Q-51-49-31-58',ivory,3,.81);
    const frame=G('translate(157 101) rotate(21)',
      l('M0-91V91M0-88A88 88 0 0 1 0 88',walnut,10)+l('M0-88A88 88 0 0 1 0 88',amber,5.4)+
      b(-5,-96,10,16,2,brass)+earth+b(-7,77,14,9,2,amber)+
      R(14,i=>G('rotate('+(i*12+10)+')',l('M0-85V-90',brown,2))));
    const stand=e(157,217,77,13,walnut)+e(157,212,72,11,brass)+e(157,210,60,8,brown)+
      p('M150 175H166L170 200L199 210H115L145 199Z',walnut)+b(138,196,38,7,3,amber)+
      l('M146 199L153 188M156 209L151 207L146 208',amber,2.4);
    const parchment=P('M47 47L262 27Q283 28 271 64L282 186Q288 203 266 207L45 223L29 198Q42 150 29 71Z','#eac88d',walnut,2)+
      p('M54 58L255 40L270 190L58 209Z','#f8e2b4')+
      p('M53 86L113 65L128 74L143 64L167 78L153 97L113 94L98 123L111 143L76 175L61 183Z','#7fab8d')+
      p('M245 51L201 65L212 83L194 94L202 122L246 157L221 186L268 185Z','#79a391')+
      l('M86 61L93 199M130 54L143 193M188 49L196 195M68 104L244 92M79 154L247 143',brown,1.2,.37)+
      P('M37 219Q26 219 28 178L22 65Q22 36 52 47L60 207Z','#c78c4a',walnut)+
      e(44,211,16,11,'#814622',stroke(walnut,2))+e(44,212,11,7,ivory)+
      l('M37 56L43 192M254 35L266 179',ivory,3);
    const compass=F(175,128,1,c(0,0,63,brown)+c(0,-4,61,amber)+c(0,-4,54,ocean)+c(0,-4,48,'#f7e5b9')+
      R(16,i=>G('rotate('+i*22.5+')',l('M0-42V-48',brown,i%4?1.6:3.4)))+
      R(4,i=>G('rotate('+(i*90+45)+')',p('M0-40L8-8L0 0L-8-8Z',brass)))+
      turn(p('M0-48L10 0L0 48L-10 0Z',ocean)+p('M0-48L10 0H-10Z','#d74d2c')+
        p('M0-48L0 0H-10Z','#ff975d')+c(0,0,7,amber,stroke(brown,2)),8,42,4.7),-7);
    return shadow(156,219,103,11)+(foot?parchment+compass:stand+frame);
  }

  return {
    fossil:{name:'化石纪事',en:'FOSSIL',title:'菊石与岩层',tail:'古蕨印痕',ink:'#34251e',accent:'#825025',colors:['#faf2df','#eddfc7','#d9c4ac'],draw:fossil},
    butterfly:{name:'蝶翼图鉴',en:'PAPILLON',title:'橙蝶振翅',tail:'蓝蝶栖枝',ink:'#1a2841',accent:'#85432a',colors:['#fff5df','#ffe6c0','#f5cfa9'],draw:butterfly},
    tulip:{name:'郁金春信',en:'TULIP',title:'春日郁金香',tail:'蓝釉瓶花',ink:'#3a2837',accent:'#96354f',colors:['#fff6ed','#fcebdf','#efc7cb'],draw:tulip},
    shell:{name:'海螺拾遗',en:'SEASHELL',title:'珊瑚色海螺',tail:'贝中珍珠',ink:'#2b3950',accent:'#874352',colors:['#fffcf4','#edf6f3','#acdfdf'],draw:shell},
    peacockbird:{name:'孔雀翎光',en:'PEACOCK',title:'孔雀开屏',tail:'枝头垂羽',ink:'#15383c',accent:'#2a6c62',colors:['#f4f8e8','#e6eed5','#b8dccc'],draw:peacockbird},
    jellyfish:{name:'深海水母',en:'MEDUSA',title:'紫伞浮游',tail:'水母双舞',ink:'#fbf8ff',accent:'#a3f3ff',colors:['#0d1c40','#153165','#27457d'],draw:jellyfish},
    bonsaibird:{name:'溪畔翠鸟',en:'KINGFISHER',title:'翠鸟栖木',tail:'俯冲入水',ink:'#172f3c',accent:'#1c6566',colors:['#f4f8e8','#dff3eb','#b2dfdc'],draw:bonsaibird},
    poppy:{name:'虞美人笺',en:'POPPY',title:'绯红虞美人',tail:'花与蒴果',ink:'#422627',accent:'#9a3027',colors:['#fff6e8','#f9ebd5','#f6d5c8'],draw:poppy},
    quartz:{name:'晶洞秘藏',en:'GEODE',title:'紫晶切片',tail:'晶柱标本',ink:'#2d214c',accent:'#5e4694',colors:['#faf6ff','#efe6ff','#d1bee9'],draw:quartz},
    globe:{name:'古舆图志',en:'ATLAS',title:'古典地球仪',tail:'航海图与罗盘',ink:'#312821',accent:'#785125',colors:['#f9efd9','#eddfbd','#c9be95'],draw:globe}
  };
})();
