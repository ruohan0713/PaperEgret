// 花木小景。画幅 320 × 242。明暗、纹理均以实色叠绘，静帧保留全部主体。
// 与 art.js 共用图元，运动只放在未变换的内层组，保留外层定位和旋转中心。
const floraEditions = (() => {
  const ivory = '#fffaf0', brass = '#c49141', dark = '#193e40';
  const turn = (body,angle,duration,x=0,y=0) =>
    '<g>'+move('rotate','0 '+x+' '+y+';'+angle+' '+x+' '+y+';0 '+x+' '+y,duration,true)+body+'</g>';
  const translucent = (body,a) => '<g opacity="'+a+'">'+body+'</g>';
  const flip = body => group('scale(-1 1)',body);
  function pollen(x,y,r,n,seed=0){
    return repeat(n,i=>{
      const a=seed+i*2.4,d=r*(.56+.48*rand(seed+i));
      return circle(fix(x+d*Math.sin(a)),fix(y+d*Math.cos(a)),fix(.65+rand(i+68)*1.6),i%3?brass:'#f1c873');
    });
  }
  function spark(x,y,r){
    return pulse(place(x,y,r,path('M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10','#f4ba51')+
      circle(0,0,1.7,ivory)),3.8);
  }
  function bead(x,y,r){
    return place(x,y,r,oval(1,1,5,4,'#12362e','opacity=".36"')+circle(0,0,4.6,'#cce7d2')+
      circle(.4,-1,3.4,'#669e8a')+circle(-1.6,-2.2,1.6,'#ffffff')+circle(2,1.8,.8,'#ffffff'));
  }
  function rings(x,y,s){
    return place(x,y,s,line('M-46 -3Q-25 -5 -14 -3M-29 3Q-5 6 27 3M33 2H49','#418982',1.5,.7)+
      line('M17 9H56M-53 -9H-29',brass,1.1));
  }
  // 莲池。荷叶展开为不等分的折面，叶脉绕缺口放射，折边与露珠单独受光。
  function pad(x,y,s,a){
    const d='M0 0L-45 -27C-30 -43 -11 -28 0 -35C19 -46 31 -30 47 -32C72 -34 82 -19 79 -12C101 6 66 19 55 19C37 39 25 27 8 34C-12 42 -23 25 -42 26C-68 29 -92 12 -80 1C-89 -10 -71 -23 -56 -23Z';
    return place(x,y,s,group('translate(0 4)',path(d,'#1c625d'))+path(d,'#489888')+
      path('M0 0L-45 -27C-30 -43 -11 -28 0 -35C19 -46 31 -30 47 -32Q24 -29 0 0','#83b490')+
      path('M0 0L-56 -23Q-84 -16 -80 1Q-76 4 -72 2L-42 26ZM0 0L47 -32Q78 -32 79 -12L55 19Z','#2e8077')+
      path('M0 0L8 34Q28 30 55 19L73 14ZM0 0L-62 -6Q-76 -5 -80 1L-77 13Z','#61a880')+
      line('M0 0Q-20 -19 -35 -29M1 0L6 -29M3 0Q33 -16 46 -26M3 1L76 -9M2 1L57 14M2 1L16 29M0 2L-30 20M0 2L-74 6M-5 -1L-62 -18','#d4dca6',1,.8)+
      oval(0,0,5.5,2.8,'#ebe4a2')+bead(-35,8,1.1)+bead(-46,5,.54)+bead(48,-10,.7),a);
  }
  function lotusBloom(x,y,s,a){
    const petal=path('M0 0C-27 -4 -29 -45 0 -82C1 -63 43 -21 0 0','#cb5268')+
      path('M-1 -2C-26 -11 -21 -47 -1 -76C3 -52 35 -25 -1 -2','#f58b9a')+
      path('M0 0Q-32 -24 -3 -65C0 -47 26 -29 0 0','#ffbfc2')+
      path('M1 -2Q-19 -14 -5 -51Q-5 -30 8 -26Q12 -17 1 -2','#fff2df')+
      line('M0 -8Q-1 -34 -6 -57M-5 -11Q-19 -35 -8 -54','#fff7d0',1.2,.74);
    const petals=(angles,height,width)=>angles.map(a=>group('rotate('+a+') scale('+width+' '+height+')',petal)).join('');
    return place(x,y,s,petals([-65,61,-36,29,-4],1,1.15)+petals([-84,84,-48,43,-13,13],.82,.9)+
      oval(0,-11,22,9,'#d47a2c')+oval(0,-13,21,8,'#ffe283')+
      repeat(13,i=>place(0,-8,1,line('M0 0L0 -15',brass,1.3)+oval(0,-16,1.7,3,'#ffc044'),-98+16*i))+
      group('translate(0 3) scale(1 .68)',petals([-101,99,-64,58,-18,19],.7,1))+
      path('M-17 3Q-6 13 6 7L20 2Q10 4 1 1Z','#9a523a'),a);
  }
  function koi(x,y,s,a,white){
    const red=white?'#f9ebd1':'#df4c27',light=white?'#fffdf4':'#ff8c38';
    const fin=path('M0 0Q-7 -19 19 -29Q14 -12 0 0',light,stroke('#cc602c',.8))+
      line('M1 -2L13 -22M0 -3L6 -20',ivory,1,.8);
    const tail=path('M0 0Q16 -25 46 -17Q23 -11 23 0Q37 10 47 5Q25 25 0 0',light,stroke('#d88346',1.2))+
      path('M3 0Q15 -9 26 -9L18 -3L32 8Q14 7 3 0',red)+line('M4 -2Q24 -17 34 -15M4 1L29 11',ivory,1);
    return place(x,y,s,place(8,12,.95,turn(fin,14,2.8),136)+place(6,-11,.94,turn(fin,-12,3.6),-14)+
      place(71,-14,1,turn(tail,21,2.7),-6)+
      path('M-32 2C-30 -20 -1 -19 31 -12Q56 -6 75 -16C60 6 -16 39 -32 2',red,stroke('#b9592b',1.1))+
      path('M-32 2C-24 -14 -3 -16 29 -10Q46 -7 61 -11Q13 5 -32 2',light)+
      path('M-8 -15Q4 -4 -11 15Q-2 20 8 15Q2 3 18 -13ZM27 -12Q22 -2 34 8L49 2Q38 -3 45 -10Z',white?'#e85a2c':ivory)+
      path('M-4 -12L1 1Q7 10 28 -3L13 -1Q5 -2 -4 -12','#e6a15d')+
      line('M-34 -3Q-30 1 -41 -2M-30 8Q-28 11 -40 11','#bd7e3b',1.1)+
      circle(-22,-6,2.6,dark)+circle(-23,-7,.9,ivory)+circle(-23,9,2,dark)+line('M-18 8Q-11 2 -13 -6','#a45434',1.2),a);
  }
  function pond(g,foot,open){
    const water=oval(158,155,135,50,'#9bd9ce','opacity=".18"')+rings(150,206,.95)+
      line('M24 162Q58 156 111 159M158 182Q217 173 294 176M107 129Q197 120 259 125','#7db3a2',1.3);
    if(foot)return water+pad(91,67,.8,-17)+pad(251,180,.64,-4)+rings(224,59,.73)+
      bob(koi(122,162,1.1,-3,false),-14,6,6.2)+bob(koi(198,79,1,178,true),12,-2,5.6)+
      bob(circle(73,121,3,'none',stroke('#65a99e',1.4))+circle(69,111,1.2,brass)+circle(247,111,4,'none',stroke('#6fafa1',1.4)),1,-6,4.5)+
      place(94,204,.58,path('M0 0Q19 -20 40 -8Q23 7 0 0','#ef8998'));
    return water+pad(229,136,.85,-16)+
      turn(line('M159 203Q148 163 157 131M223 177Q254 111 251 75','#296b54',4)+
        line('M158 199Q150 166 156 134M223 177Q251 117 250 77','#a7bd72',1.25)+
        place(251,83,.82,path('M0 0Q-32 -24 -3 -58Q20 -28 0 0','#ec6c84')+
          path('M-2 0Q-24 -18 -6 -49Q6 -21 -2 0','#ffc6cb')+path('M-1 1Q-15 -5 -16 -22L-1 -5L10 -28Q11 -7 -1 1','#43866a'),17)+
        lotusBloom(158,134,1.23,-6),-2.7,6.5,159,203)+
      pad(91,179,.92,11)+pad(217,192,.6,-10)+pollen(84,99,55,8)+spark(87,40,.71);
  }
  // 鸢尾的旗瓣向上卷曲，垂瓣用暖金色的中脊连接蓝紫色的褶裥。
  function irisFlower(x,y,s,a){
    const upright=path('M0 3C-14 -10 -43 -20 -27 -42Q-33 -53 -18 -55Q-11 -72 4 -62C21 -66 21 -53 19 -45Q35 -40 23 -23Q11 -16 0 3','#43419c')+
      path('M0 0C-14 -14 -40 -26 -22 -45Q-24 -51 -12 -52Q-9 -66 2 -59Q15 -61 16 -49Q-7 -40 0 0','#8585de')+
      path('M0 -4Q-25 -24 -17 -41Q-10 -52 -2 -54Q-13 -40 0 -4','#c1ccff')+
      path('M-2 1Q-9 -33 5 -48Q0 -31 5 -21L0 0','#605dc0')+
      line('M0 -5Q-1 -31 12 -38M-3 -5Q-12 -19 -19 -26','#d9e4ff',1);
    const fall=path('M0 0C-9 17 -32 6 -30 36Q-39 45 -25 51Q-21 60 -11 55Q0 69 12 56Q31 59 29 47Q40 31 24 19Q18 11 0 0','#25297a')+
      path('M0 2C-7 21 -28 11 -26 36Q-29 45 -22 47Q-15 56 -7 51Q-1 64 7 50Q24 54 24 40Q33 25 0 2','#495ac0')+
      path('M0 0Q-8 16 -24 25Q-17 19 -20 38L-13 31L-10 46L-4 36L1 46L9 35L16 39L14 28L25 30Q20 19 0 0','#889ce0')+
      path('M0 0Q-5 16 -17 26L-10 24L-11 34L-4 29L1 39L6 30L12 30Q12 20 0 0','#eff3fe')+
      path('M0 1L-5 22Q-1 34 4 24L6 16Z','#f6af2e')+
      line('M-5 14Q-18 23 -20 38M-5 20L-9 38M7 17L15 34M15 21L22 29','#384292',1.5);
    return place(x,y,s,place(0,3,.85,upright,-52)+place(1,1,.91,upright,47)+upright+
      place(0,0,1,fall,72)+place(0,1,.98,fall,-71)+
      path('M-11 7Q-6 -13 -28 -13Q-21 -21 -13 -16L-2 -3L10 -17Q20 -20 28 -14Q9 -12 12 4Z','#a6baff')+
      place(2,3,.98,fall,-4),a);
  }
  function sword(x,y,s,a){
    return place(x,y,s,path('M0 0Q-26 -60 2 -151Q-4 -113 5 -71Q14 -21 0 0','#36796d')+
      path('M0 0Q-11 -70 2 -151Q-4 -114 5 -71Q11 -21 0 0','#154f52')+
      line('M-2 -10Q-10 -72 -1 -132','#91b689',1.6),a);
  }
  function butterfly(x,y,s,a){
    const wing=path('M0 0Q36 -34 29 -6Q28 2 14 4Q25 12 14 16Q4 17 0 0','#b16a26')+
      path('M1 0Q34 -28 26 -6Q23 0 7 3Q20 7 15 13Q8 17 1 0','#ffa92d')+
      path('M3 0L23 -12L19 -6L8 0Z','#ffe2a1')+circle(24,-10,1.7,ivory)+circle(13,9,1.8,ivory);
    return place(x,y,s,turn(wing,-13,1.7)+flip(turn(wing,-13,1.7))+
      oval(0,2,1.8,9,'#512b27')+line('M0 -5Q0 -11 -6 -14M0 -5Q0 -10 6 -14',dark,1),a);
  }
  function porcelain(g,foot,open){
    const leaf=sword(145,219,1.06,-43)+sword(139,216,.98,-18)+sword(163,220,.87,48)+
      sword(160,218,1.28,27)+sword(173,213,.72,73)+sword(151,212,.96,9);
    const bouquet=leaf+line('M166 220Q135 87 93 100M167 218Q151 115 182 73','#235653',5)+
      line('M166 219Q136 88 94 99M167 218Q151 113 182 72','#78ab7d',1.6)+
      turn(irisFlower(99,110,.75,-22),-4,5.5,139,184)+turn(irisFlower(181,90,1.15,18),3.8,6.9,160,198)+
      sword(158,218,.76,-65)+sword(161,218,.67,-31)+sword(161,220,.85,57);
    if(!foot)return pollen(161,115,107,7,6)+
      pollen(142,122,116,12)+bouquet+bob(butterfly(66,45,.72,-20),7,-9,4.7);
    const vessel=path('M124 123L197 123Q208 138 222 157C251 198 197 222 185 222L135 222C76 209 72 168 124 123','#20626d')+
      path('M126 125H189C193 146 263 191 175 218H132C101 209 70 175 126 125','#5c999e')+
      path('M128 126H163Q211 194 156 215Q53 196 128 126','#acd4cc')+
      path('M134 127H152Q104 166 127 203Q82 171 134 127','#e2f3db')+
      line('M102 151Q147 166 211 149M99 156Q153 173 217 155M111 208Q153 217 212 207','#235975',2.3)+
      line('M123 124H197M132 221H187',brass,4.5)+
      repeat(7,i=>place(108+17*i,172+(3-Math.abs(3-i))*2,.85,path('M0 0Q-17 13 0 26Q17 13 0 0','#285a83')+
        path('M0 5L-3 16L0 20L3 16Z','#a6d4c3')));
    return oval(158,221,100,7,'#468b90','opacity=".21"')+
      group('translate(34 5) scale(.76 .67)',bouquet)+vessel+
      bob(butterfly(261,114,.89,24),-8,-19,5.3)+pollen(164,109,105,8);
  }
  // 银杏扇面的每条细筋向外分叉，外沿各自起伏，在枝头和空中呈现不同姿态。
  function fan(x,y,s,a,pale=false){
    const [shade,mid,lit]=pale?['#bf7c2b','#efbf4c','#ffe08a']:['#ad521d','#df8124','#ffb836'];
    const d='M0 1Q-19 -17 -50 -27Q-64 -32 -55 -40Q-57 -50 -48 -51Q-47 -61 -36 -61Q-28 -71 -22 -65Q-8 -75 -6 -63L-3 -43Q1 -73 12 -71Q21 -76 27 -67Q42 -69 43 -59Q59 -57 56 -46Q69 -37 51 -28Q23 -22 0 1';
    return place(x,y,s,line('M0 21Q4 9 0 0',shade,2)+path(d,shade)+
      path('M0 0Q-22 -21 -51 -31Q-61 -35 -52 -41Q-49 -53 -42 -51Q-43 -60 -33 -58Q-27 -67 -20 -62Q-10 -70 -8 -58L-3 -43Q4 -76 14 -68Q23 -74 26 -63Q40 -66 41 -56Q56 -56 54 -45Q62 -38 46 -30Q18 -20 0 0',mid)+
      path('M0 0Q-34 -31 -50 -38Q-51 -52 -39 -50Q-31 -64 -21 -60Q-29 -47 0 0M0 0L-3 -43Q7 -72 15 -66L24 -62Q13 -29 0 0M0 0Q31 -27 41 -54Q65 -41 43 -32Z',lit)+
      line('M-2 -4L-39 -37L-46 -49M-4 -6L-32 -40L-34 -55M-3 -6L-23 -40L-20 -60M-2 -7L-12 -54M0 -6L6 -55L13 -64M2 -7L15 -44L27 -59M2 -6L24 -37L36 -53M8 -11L43 -40L46 -47','#fff1a9',1.1,.84)+
      line('M-40 -35L-53 -40M-33 -42L-41 -48M-22 -42L-27 -56M6 -53L4 -60M17 -45L20 -58M24 -37L29 -53M40 -38L49 -39',shade,.85,.72),a);
  }
  function crane(x,y,s,a){
    const wing=path('M0 0Q-8 -33 36 -54L27 -36L42 -46L29 -24L39 -28Q23 -6 0 0','#fdf8e1',stroke('#875e3f',1))+
      path('M7 -20Q11 -44 36 -54L27 -36L42 -46L29 -24L39 -28Q21 -9 17 -10L26 -24L11 -13L18 -30Z',dark);
    return place(x,y,s,line('M14 4L59 13M18 6L56 17','#755839',1.5)+turn(wing,30,3)+
      path('M17 -3Q37 0 39 11L12 7',dark)+path('M32 7Q15 -14 -14 -5Q-35 1 -52 -10L-57 -7Q-36 9 -15 6Q5 15 32 7','#fffbea',stroke('#956543',1))+
      path('M-25 3Q-47 -1 -51 -11Q-60 -13 -61 -8L-83 -9L-61 -5Q-52 1 -25 3',dark)+
      oval(-56,-11,4.8,2.1,'#c53c1e')+circle(-57,-8,.94,ivory)+
      group('scale(1 -.78)',turn(wing,-20,3)),a);
  }
  function autumn(g,foot,open){
    const air=path('M10 150Q81 93 195 120T308 102Q270 143 190 135Q60 117 10 150','#e7bc6a','opacity=".23"')+
      line('M15 138C126 57 219 180 291 77M81 186C153 138 256 210 309 145M65 193Q122 167 201 190',brass,1.2,.76);
    if(foot)return air+
      bob(crane(140,112,1.19,-9),-9,3,6)+bob(crane(257,74,.58,9),5,-8,5.3)+
      turn(fan(75,205,.78,-29,true),8,7,75,212)+fan(153,206,.6,57)+fan(107,203,.71,10)+
      bob(place(246,164,.56,turn(fan(0,0,1,-63,true),26,4.2)),15,12,5.4)+pollen(169,133,103,11);
    return air+
      path('M38 225Q85 143 209 109Q96 157 50 226Z','#684627')+
      line('M79 181Q122 124 98 86M102 165Q153 165 196 179M141 140Q162 93 206 73','#906030',2.8)+
      turn(fan(100,122,.97,-55),4,7,110,135)+fan(112,96,.86,8,true)+
      turn(fan(193,88,1,18,true),-6.2,6.5,181,104)+fan(218,106,.95,64)+
      fan(171,164,.94,114,true)+turn(fan(143,130,.97,-19),3,5.5,149,149)+
      fan(101,175,.78,107)+bob(fan(268,181,.5,74,true),7,15,6.1)+
      pollen(152,122,112,18)+spark(43,57,.8);
  }
  // 梅枝用两层干笔，花苞、侧花和迎面花分开布置。
  function plumFlower(x,y,s,a,pink){
    const deep=pink?'#da6065':'#a72133',mid=pink?'#f9a09a':'#e44749',bright=pink?'#ffe1ce':'#fa795d';
    const petal=path('M0 0Q-19 -4 -14 -18Q-13 -28 -5 -26Q10 -35 14 -20Q20 -6 0 0',deep,stroke('#e7af62',.9))+
      path('M0 -1Q-15 -8 -11 -18Q-7 -27 0 -23Q10 -29 11 -18Q14 -10 0 -1',mid)+
      path('M-9 -11Q-15 -25 0 -23Q10 -28 11 -16Q6 -23 -1 -17Q-4 -20 -9 -11',bright);
    return place(x,y,s,repeat(5,i=>group('rotate('+i*72+')',petal))+
      circle(0,0,9,deep)+repeat(11,i=>place(0,0,.7+fix(rand(i)*.5),line('M0 0L0 -12','#ffdf87',1.25)+
        circle(0,-12,1.78,'#fff0ac'),33*i))+circle(0,0,4,'#e99d28'),a);
  }
  function twig(){
    const bud=path('M-5 3L-9 -4L1 -12L8 -5Q8 2 -5 3',dark)+circle(0,-8,7,'#c9323d')+
      circle(-2,-10,4,'#ef6763')+circle(-3,-12,1.6,'#ffbc8d');
    return path('M21 203L57 166L91 156L118 130L167 116L207 76L219 79L242 57L290 46L248 61L219 87L210 84L176 126L124 140L94 166L69 175L32 222Z','#492f31')+
      path('M21 205L60 166L94 157L120 131L169 117L209 77L176 119L132 134L152 132L115 146L71 168L49 188L59 185Z','#926348')+
      path('M107 145L98 109L71 84L54 47L76 79L106 106L115 144M140 133L158 147L206 149L234 134L248 136L295 109L253 140L236 140L206 155L157 153Z','#4b3133')+
      line('M100 111Q99 91 105 74L130 40M117 59L119 32M159 118Q173 101 186 70L183 43M224 76L226 39M258 62L263 79L295 81M193 153Q215 177 228 182L265 177M252 138L271 150','#503237',2.8)+
      line('M33 196L73 165L92 161M130 131L170 120L182 107M165 149L206 150L235 135M81 90L100 107M161 118Q175 100 187 70L184 43M196 153Q218 178 228 181L265 176',brass,1.4)+
      place(117,37,.72,bud,5)+place(182,46,.89,bud,-10)+place(222,39,.78,bud,20)+place(292,81,.73,bud,88)+
      place(265,177,.89,bud,65)+place(295,109,.93,bud,37)+place(56,47,.68,bud,-30)+
      place(269,150,.72,bud,120)+place(129,42,.68,bud,48)+
      plumFlower(78,80,.64,13,true)+plumFlower(181,88,.81,12,false)+plumFlower(248,63,1.02,32,false)+
      plumFlower(229,140,.72,12,true)+plumFlower(118,126,1.37,-14,false)+plumFlower(74,157,.78,-21,true);
  }
  function sparrow(){
    return path('M0 0L91 19L49 27L92 35Q32 39 -3 20Z','#253d44')+
      line('M39 26L70 23M39 28L69 33','#dbdbc1',2)+
      line('M1 21L-3 47L-13 49M-3 47L6 48M14 24L14 44L7 47','#624730',3)+
      path('M-37 -29Q-40 -45 -17 -48Q-3 -51 4 -39Q13 -22 29 -17L54 17Q27 34 -5 36Q-51 34 -37 -29','#284653')+
      path('M-37 -20Q-25 -17 -8 -17Q-12 -4 31 20Q-4 45 -26 23Q-44 10 -37 -20','#f3cd92')+
      path('M-37 -20Q-16 -16 -8 -18Q-13 -3 16 19Q-17 14 -33 1Z','#f38c3a')+
      path('M-37 -30L-55 -23L-35 -22ZM-38 -29Q-29 -40 -1 -32Q-7 -8 -36 -20','#122d33')+
      path('M-20 -43Q-3 -44 -3 -35Q-15 -40 -33 -35','#6f9794')+
      circle(-24,-28,5,ivory)+circle(-24,-28,3.8,'#1a2025')+circle(-25,-30,1.4,ivory)+
      turn(path('M-5 -16Q14 -35 54 17Q7 29 -5 -16','#3e6f78')+
        path('M-1 -13Q16 -18 44 13L32 11L36 16L14 9Q4 0 -1 -13','#203c4a')+
        path('M0 -13Q13 -6 23 -8L31 -2Q11 0 2 -6Z',ivory),8,4,1,-13);
  }
  function snow(g,foot,open){
    const petal=path('M0 0Q-7 -12 9 -16Q18 -5 0 0','#ed7571')+path('M0 0Q2 -10 10 -14Q12 -7 0 0','#ffc5b1');
    const drift=(x,y,s,a)=>bob(place(x,y,s,turn(petal,54,5.4),a),13,19,7);
    if(foot)return path('M20 178Q65 120 96 148Q136 182 182 141Q210 120 294 174Z','#bfd5c7','opacity=".74"')+
      line('M16 182Q48 175 95 181M224 183L290 183',brass,1.2)+
      group('translate(31 113) scale(.84 .55)',twig())+
      place(150,122,1.25,turn(sparrow(),-4,4.8,0,44),-4)+
      plumFlower(103,175,.87,-16,false)+plumFlower(244,157,1.12,32,true)+
      drift(51,79,.78,-23)+pollen(149,107,103,13);
    return pollen(158,117,116,13)+turn(twig(),-2.8,6.3,27,208)+drift(139,179,.93,4)+drift(198,197,.72,-72)+
      drift(42,93,.85,18)+spark(155,59,.7);
  }
  // 紫藤的花序从上至下渐小、渐浅。每串以独立的时间围绕藤蔓摆动。
  function raceme(x,y,s,a,d){
    const blossom=path('M0 0Q-19 -13 -24 0Q-28 11 -12 10Q-5 24 6 16Q14 7 8 2Z','#6454ac')+
      path('M0 0Q-20 -13 -24 3Q-22 9 -14 6L-5 12L7 3Z','#a690e1')+
      path('M0 0Q-18 -10 -22 0Q-12 -3 -7 4Z','#e5cbff')+
      path('M-9 4Q-2 12 3 6Q-2 17 -9 4','#f9dfb0');
    return place(x,y,s,turn(line('M0 -1Q8 72 -1 150','#5b694d',2.3)+
      repeat(14,i=>place(fix(5*Math.sin(i/4)),fix(13+i*10+rand(i)*3),fix(1.09-i*.052+.16*rand(i+32)),
        i%2?flip(blossom):blossom,i%2?fix(6+i*2+rand(i)*13):fix(-3-i*2-rand(i)*18)))+
      path('M0 139Q-14 151 0 166Q10 151 0 139','#c2aaef'),d%2?6:-6,d),a);
  }
  function vine(){
    const l=path('M0 0Q-17 -25 11 -52Q24 -17 0 0','#1e6660')+
      path('M0 0Q-16 -27 11 -52Q7 -20 0 0','#679c6b')+line('M0 0L10 -46','#d6d990',1.1);
    return path('M23 65Q70 18 134 42Q168 60 211 34Q243 10 297 23Q252 19 221 42Q182 70 127 49Q68 32 23 65','#584139')+
      line('M27 62Q70 32 124 43T225 29Q259 12 296 23','#a28249',2)+
      place(197,44,.78,l,-59)+place(221,36,.67,l,-51)+place(102,39,.75,l,47)+place(89,40,.78,l,-67)+
      place(48,52,1,l,-148)+place(60,48,.9,l,193)+place(281,22,.86,l,142)+place(268,23,.93,l,174)+
      line('M87 42Q85 82 52 103Q31 116 22 105Q15 91 27 90Q37 89 35 97','#74965f',1.5);
  }
  function violet(g,foot,open){
    if(foot)return circle(171,113,41,'#ffd591')+
      path('M37 165Q71 101 119 153Q170 187 227 132Q249 104 285 161Z','#809ab1','opacity=".56"')+
      line('M61 187H270M79 199H129M181 211H258M107 218H198','#849cba',2)+
      path('M34 172Q160 53 286 172L285 183L234 183C226 120 99 120 86 183L34 183Z','#315268')+
      line('M35 159Q160 38 285 159M35 164Q160 44 285 164','#846947',2.2)+
      repeat(11,i=>box(42+23*i,fix(89+2.08*(i-5)**2),4,24,1,'#68523b'))+
      line('M41 174Q161 59 279 174',brass,2)+rings(166,193,.8)+
      group('translate(26 6) scale(.89)',vine()+raceme(88,39,.69,5,6)+raceme(134,49,.38,3,5)+raceme(233,33,.56,-5,7))+
      bob(butterfly(223,103,.58,15),-10,-11,4.8);
    const drift=path('M0 0Q-15 -1 -14 -10Q-2 -16 0 0','#9176d2')+
      path('M-12 -7Q-7 -13 -2 -3Q-5 -6 -12 -7','#cbabef');
    return vine()+translucent(raceme(152,49,.60,3,5.5),.62)+
      raceme(80,44,.64,15,5)+raceme(228,35,.82,-11,7)+
      raceme(118,45,1.04,6,6)+raceme(180,49,.94,-5,7.4)+
      bob(place(59,162,.8,turn(drift,49,4.4)),11,18,6)+bob(place(212,205,.75,turn(drift,-35,5),55),6,12,5)+
      bob(butterfly(277,171,.79,34),-8,-17,4.9)+spark(82,194,.95)+pollen(152,148,98,9);
  }
  // 橘颂。果皮的高光和果肉的汁胞分别以不规则斑点和放射状短弧表现。
  function citrusLeaf(x,y,s,a){
    const d='M0 0Q-32 -50 12 -91L22 -109Q29 -93 31 -82Q46 -28 0 0';
    return place(x,y,s,path(d,'#165752')+
      path('M0 0Q-32 -50 12 -91L22 -109Q3 -52 0 0','#438862')+
      path('M-8 -27Q-18 -59 8 -83L18 -99Q-8 -50 -8 -27','#83ad60')+
      line('M0 0Q4 -40 21 -104M6 -39L21 -47M9 -52L0 -68M13 -69L24 -75','#cacf83',1.3),a);
  }
  function blossom(x,y,s,a){
    const petal=path('M0 0Q-16 -19 -7 -27Q7 -38 10 -23Q11 -12 0 0','#fcedc6',stroke('#dbac64',1))+
      path('M0 0Q-14 -20 -6 -25Q8 -36 8 -22Q5 -8 0 0','#fffdf5');
    return place(x,y,s,repeat(5,i=>group('rotate('+fix(72*i)+')',petal))+
      circle(0,0,8,'#e89018')+circle(-1,-1,5,'#f8c13b')+
      repeat(8,i=>place(0,0,1,circle(0,-10,1.9,'#db7d1e'),i*45)),a);
  }
  function orange(x,y,s,a,cut=false){
    let body=circle(0,0,60,'#cb4c13')+circle(-2,-3,58,'#ef7818')+circle(-7,-8,52,'#ff9d15');
    if(cut){
      const pulp=path('M0 -5Q-10 -16 -15 -45Q0 -55 14 -45L3 -5Z','#f57519')+
        path('M0 -6L-11 -43Q-1 -51 11 -44L3 -26L6 -43L2 -41Z','#ffac14')+
        line('M-5 -40L-3 -28M-1 -39L0 -32M1 -25L-1 -17M4 -34L8 -43','#ffe396',1.65);
      body+=circle(0,0,55,'#fff2c9')+circle(0,0,51,'#ffdd9a')+
        repeat(10,i=>group('rotate('+36*i+')',pulp))+
        circle(0,0,6,'#fff7d9')+oval(-7,15,2,5,ivory)+oval(6,-13,2.2,4.6,ivory);
    } else {
      body+=path('M-49 2Q-44 -52 4 -49Q-34 -39 -49 2','#ffd14a')+
        repeat(42,i=>{const a=i*2.4,r=fix(51*Math.sqrt(rand(i+12)));
          return circle(fix(Math.sin(a)*r),fix(Math.cos(a)*r),fix(.5+rand(i+87)*1.2),i%3?'#df6716':'#ffe99a','opacity=".7"');})+
        path('M-12 -58L-8 -75L-4 -75L-6 -59Q8 -63 15 -53L3 -54L-4 -43L-9 -52L-25 -49L-17 -57Z','#315337')+
        path('M-10 -58L-5 -58L-8 -52L-21 -51Z','#90a458');
    }
    return place(x,y,s,body,a);
  }
  function oranges(g,foot,open){
    if(foot)return oval(154,203,133,11,'#c99147','opacity=".23"')+
      citrusLeaf(132,131,1.04,-57)+citrusLeaf(146,119,1.08,16)+citrusLeaf(146,136,1.15,53)+
      orange(124,133,1.12,-13)+
      turn(orange(200,149,1.04,15,true),-8,5,200,149)+
      citrusLeaf(114,195,.78,-107)+blossom(93,177,.89,4)+blossom(258,174,.7,33)+
      bob(bead(69,122,1.1)+bead(54,131,.57),-4,-10,4.1)+spark(263,63,.9);
    return path('M25 96Q98 44 164 66Q211 75 284 21Q243 68 178 73Q99 56 25 96','#634626')+
      line('M124 66L112 100M183 70L205 99M230 54L275 80','#815929',3.3)+
      citrusLeaf(111,75,.9,-121)+citrusLeaf(119,65,.77,-70)+
      citrusLeaf(140,68,.7,35)+citrusLeaf(220,58,.72,-61)+
      turn(citrusLeaf(233,58,.79,112),8,6,233,58)+
      turn(orange(212,125,.89,-15),-4,5.6,192,70)+orange(125,156,1.15,-17)+
      citrusLeaf(135,87,.82,19)+citrusLeaf(145,89,.67,103)+
      blossom(93,76,.9,19)+blossom(148,84,.7,13)+
      turn(citrusLeaf(245,181,.8,-126),8,5,245,181)+blossom(256,174,.98,33)+
      pollen(150,116,111,11)+bob(butterfly(58,150,.7,-22),4,-14,4.4);
  }
  // 画面留出摆动、笔触和细枝的空间，供满版和白底两类构图共同使用。
  const framed=(paint,s=.94,x=10,y=7)=>(g,foot,open)=>place(x,y,s,paint(g,foot,open));
  return {
    lotus:{name:'莲池听雨',en:'LOTUS',title:'荷风清露',tail:'双鲤戏水',ink:'#143e3e',accent:'#24655e',colors:['#fff9e9','#e6f4ec','#bfdfd2'],draw:framed(pond)},
    iris:{name:'青瓷鸢尾',en:'IRIS',title:'蓝鸢金蝶',tail:'瓷瓶清供',ink:'#21295c',accent:'#48539d',colors:['#fcfaf2','#e8f0fa','#c7d8ed'],draw:framed(porcelain,.9,16,18)},
    ginkgo:{name:'银杏流金',en:'GINKGO',title:'金扇秋风',tail:'秋鹤归山',ink:'#482810',accent:'#904312',colors:['#fffae8','#ffedc3','#fad398'],draw:framed(autumn,.89,18,14)},
    plum:{name:'暗香疏影',en:'PLUM BLOSSOM',title:'金线红梅',tail:'花间问雀',ink:'#48242b',accent:'#a32935',colors:['#fff9ed','#fcece5','#f2d4cc'],draw:framed(snow)},
    wisteria:{name:'藤萝春晚',en:'WISTERIA',title:'紫藤垂穗',tail:'月照石桥',ink:'#3e2e5f',accent:'#65509b',colors:['#fffaf7','#f0eafa','#ddd9f4'],draw:framed(violet)},
    citrus:{name:'橘颂花信',en:'CITRUS',title:'花果同枝',tail:'鲜橙初切',ink:'#193f30',accent:'#955016',colors:['#fffce7','#fff0bd','#f9d58d'],draw:framed(oranges)}
  };
})();
