// 原创角色。眼睛、指节、衣缝等共用笔法，人物轮廓、发型、服装和道具各自起稿。
const characterEditions = (()=>{
  const c=circle,e=oval,b=box,p=path,G=group,r=repeat,F=place;
  const ink='#282036',snow='#fffdf2',gold='#ffbf43',red='#ed503b',blue='#254669';
  const round='stroke-linecap="round" stroke-linejoin="round"';
  const l=(d,color=ink,w=1.8,alpha=1)=>line(d,color,w,alpha,round);
  const P=(d,color,w=2.1,edge=ink)=>p(d,color,stroke(edge,w)+' '+round);
  const A=v=>'opacity="'+v+'"';
  const hinge=(x,y,lo,hi,sec,s)=>'<g>'+move('rotate',lo+' '+x+' '+y+';'+hi+' '+x+' '+y+';'+lo+' '+x+' '+y,sec,true)+s+'</g>';
  const flip=(s,yes=true)=>yes?G('translate(320 0) scale(-1 1)',s):s;
  const glimmer=(x,y,s,clr)=>F(x,y,s,p('M0-13Q2-2 10 0Q2 1 0 13Q-2 1-10 0Q-2-2 0-13',clr));
  const peach=['#ffdbb5','#f09b7d','#a94f49'],rose=['#ffe0c8','#f4a18e','#b3545b'],tan=['#db8b61','#ae5949','#6d3534'],honey=['#efaa73','#c56848','#803930'];
  const airy=(body,angle=-3)=>hinge(0,42,angle,0,5.8,body);
  function eyes(col,look,shut,slope,wide){
    const eyelid='M-13-3Q-5-14 10-4L13-1Q4-7-10-2Z';
    const upper=p(eyelid,ink)+p('M-13-3L-17-5L-12 0L-9 1Z',ink);
    const openEye=P('M-12-3Q-3-12 11-2C10 6 7 10-2 10Q-9 9-12-3','#fffefd',1.15)+
      e(look,-.3,7.3,9.3,ink)+e(look,1.3,6,7.1,col)+e(look,-.6,3.9,5.6,ink)+
      p('M-5 6Q0 10 6 5Q1 13-5 6','#ffe18b',A(.65))+c(look-3,-4,2.65,'#ffffff')+c(look+3,3,1.25,snow)+upper;
    const blink='<animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .045;1 1;1 1" keyTimes="0;0.68;0.71;0.745;1" dur="4.3s" repeatCount="indefinite"/>';
    return r(2,i=>{
      const closed=shut===2||(shut===1&&!i),sign=i?-1:1,dx=i?24:-13;
      const brow=p('M-13-15Q-5-23 11-14Q4-16-13-15',ink,stroke(ink,1.1));
      const arch=closed?p('M-15 3Q-3-10 12 3Q-1-3-10 4L-15 2Z',ink):
        '<g>'+blink+G('translate('+(i?-2*look:0)+' 0)',openEye)+'</g>';
      return G('translate('+dx+' 0) scale('+(i?-.81:1)+' '+wide+') rotate('+slope+')',brow+arch);
    });
  }
  function face({skin:S=peach,iris='#87584a',look=1,close=0,tilt=0,size=1,adult=false,mouth='smile',freckles=false,earring='',extras=''}={}){
    const [skin,shadow,blush]=S;
    const jaw=adult?'M-43-16Q-36-57 8-52Q42-51 42-11L39 15L24 40L7 48L-16 40L-35 22Z':
      'M-43-16Q-37-57 8-52Q42-51 42-11L39 13Q34 34 8 43Q0 46-17 36Q-40 23-43-16Z';
    const mouths={
      smile:l('M-2 24Q7 30 16 22',ink,1.9)+l('M6 30H10',blush,1.1,.7),
      laugh:P('M-5 21Q5 24 18 19Q15 33 7 34Q0 34-5 21','#8f3945',1.4)+p('M2 30Q6 26 13 29Q8 37 2 30','#ff9183')+p('M-3 22Q5 25 16 20L14 24Q4 27-3 22',snow),
      grin:P('M-5 24Q7 25 20 19Q11 34-5 24',snow,1.5),
      soft:l('M0 24Q7 27 13 23',blush,2.3)+l('M4 28H9',snow,1.1),
      think:l('M1 26Q9 23 16 25',ink,1.9)+l('M6 30H11',blush,1.1)
    };
    return P('M-36 1Q-53-12-52 5Q-50 19-35 20Z',skin,1.8)+l('M-46 5Q-44 0-39 11',blush,2)+
      P(jaw,skin)+p('M-40-7Q-34-52 5-49Q32-48 41-20Q18-30-8-22L-24-8L-22-18L-37 5Z',shadow)+
      p('M-40 1Q-32 34 5 43Q-23 28-32-9Z',shadow,A(.8))+
      e(-20,13,10,4.3,'#f2736c',A(.39))+e(29,11,7,3.6,'#f2736c',A(.35))+
      (freckles?l('M-25 12h.1M-20 14h.1M-14 11h.1M23 11h.1M29 14h.1M32 11h.1',blush,2.3):'')+
      eyes(iris,look,close,tilt,size)+
      (adult?p('M11 0L16 15L8 17Z',shadow)+l('M14 14L10 16',blush,1.5):l('M10 11L12 14L9 15',blush,1.65))+
      mouths[mouth]+(earring?c(-41,18,3.2,earring,stroke(ink,1.2)):'')+extras;
  }
  const neck=(x,y,S)=>F(x,y,1,P('M-17-13L-19 8L-33 17L-2 38L24 13L12 6V-17Z',S[0])+
    p('M-17-10L-17 4L7 18L12 6V-12Z',S[1]));
  // 四指弯曲包住柄部，拇指置于掌心上方。握持点是局部原点。
  const grip=(S=peach)=>P('M-12 12Q-20 5-13-9L-2-14Q3-16 3-11L10-11Q15-10 13-5Q18-1 13 3Q15 9 10 10Q9 17-2 16Z',S[0],1.9)+
    p('M-11 10Q3 14 10 8Q8 19-8 13Z',S[1])+l('M13-5L4-4M13 3L5 3M10 10L4 9',S[2],1.45)+
    P('M-13 2Q-12-5-5-11L4-13Q10-10 3-5L-3-2',S[0],1.55);
  const edgeHand=(x,y,S,angle=0)=>F(x,y,1,
    P('M-18 11L-15-6Q-12-12-7-10Q-3-17 3-12Q9-15 12-8Q19-7 19 4L17 9Q14 12 12 9Q9 14 5 11Q1 15-4 11Q-10 14-10 8L-11 11Z',S[0],1.9)+
    l('M-7-9L-9 7M3-11L2 10M11-7L12 8',S[2],1.5),angle);
  const peace=S=>P('M-9 16L-11 7Q-21-8-14-12L-12-13L-20-35Q-20-41-14-38L-2-14L4-41Q6-46 11-40L7-12Q16-15 14-4Q20-2 14 6L10 12L10 20Z',S[0],2)+
    p('M-9 16L-11 4Q-1 11 14 3L10 12L10 20Z',S[1])+
    l('M7-11Q-4-12 1 0L6 1M13-5Q1-7 7 4Q12 6 14 3',ink,1.6)+
    P('M-13 1Q-16-7-13-10Q-7-14 2-7Q6-2 1-2L-5-3Q-3 5-7 7',S[0],1.7);

  function painter(g,foot,open){
    const navy='#24365a',sky='#5682ab',clay='#e66437',S=peach;
    const hair=P('M-42 21Q-64 6-52-19L-59-17Q-46-67-1-59Q38-66 52-23L47-25Q55-16 45 9L39-12L29-25L4-32L-24-15L-36 10Z',ink)+
      p('M-45-8Q-60-30-30-48L15-49L-24-25Z','#485071');
    const fringe=P('M-44-6Q-36-45-4-46L46-34L49-18Q42-14 32-24L37-15Q21-17 14-29Q9-17-9-12L-4-24Q-19-5-36-5L-28-15L-40 8Z','#34314b',1.7)+
      p('M-34-18Q-23-38-12-34L-18-24L-9-26L-25-15L-25-20Z M0-35L18-32L7-23Z','#5d6286')+
      l('M-37-9L-25-21M37-24L43-15',ink,1.6);
    const hat=P('M-47-20Q-69-24-56-43Q-45-60-12-58Q17-70 42-52Q63-43 43-34Q4-42-47-20Z',clay)+
      p('M-55-39Q-38-57-6-54Q31-65 40-48Q7-52-55-30Z','#ff9262')+
      P('M-4-57Q-8-67-1-67L5-59Z',navy,1.6)+P('M-47-20Q-14-46 43-36L44-29Q7-38-46-13Z',navy,1.6);
    const head=F(143,87,1,airy(hair+face({skin:S,iris:'#4d8a95',look:foot?-1:2,size:.88,tilt:4,mouth:foot?'grin':'smile',
      extras:p('M-29 15L-15 11L-18 17L-31 20Z',clay)+c(-25,22,2.3,sky)})+fringe+hat),foot?6:-5);
    const body=P('M76 219L73 178Q74 150 105 143L123 136L155 133L204 149Q221 156 224 192L221 218Q144 250 76 219Z','#fff3d6')+
      p('M76 194L95 159L94 202L119 221L117 230L76 217ZM174 140L190 182L180 231L202 223L208 171Z','#e2b695')+
      l('M75 180L100 184M75 195L100 199M198 169L218 167M200 183L222 181',navy,5)+
      neck(144,133,S)+l('M110 140Q134 179 170 138',navy,5)+
      P('M102 146L113 141L120 176H169L181 142L192 147L180 184L194 229Q148 238 96 226L106 183Z',sky)+
      p('M104 193L115 215L179 190L193 228Q151 237 97 225Z',navy,A(.62))+
      l('M112 180H176M134 200L164 200L162 220',snow,1.6)+c(115,174,3.6,gold)+c(177,174,3.6,gold);
    const pen=F(67,127,1,b(-3,-42,6,77,3,navy)+b(-4,-57,8,20,2,'#c9d9d6',stroke(ink,1.4))+
      P('M-4-56Q-12-64 0-85Q10-68 4-56Z',clay)+p('M-5-67L1-80L5-58Z',red)+grip(S),-17);
    const raised=P('M54 152L55 128L73 127L84 151Z',S[0])+P('M49 149L80 136L105 183Q119 222 90 225Q64 229 49 149Z','#ffefcc')+
      l('M58 164L83 151M62 178L90 165',navy,5)+l('M91 194L86 211','#c99072',2);
    const scene=P('M-55-39H55V39H-55Z',snow)+p('M-46-31H45V29H-46Z','#89cada')+c(14,-12,12,'#ffe377')+
      p('M-46 8L-26-15L7 13L24-6L45 17V29H-46Z','#32716f')+p('M-46 12Q-23-4 45 28L-46 29Z',gold)+
      p('M-9 29L-4 5L4 5L15 29Z','#fff2d2');
    const sheet=foot?F(207,177,1,scene+edgeHand(-23,-37,S)+edgeHand(50,18,S,95),-10):
      F(210,178,1,P('M-39-43H39V43H-39Z','#985332')+b(-33,-38,66,76,2,'#e5ae69')+b(-14,-48,28,13,2,navy)+
        l('M-28-28H25M-28-23H11','#b87f4b',1.5)+edgeHand(35,10,S,90),15);
    const accents=pulse(p('M62 69Q71 51 76 57Q78 65 62 69',clay)+c(61,48,4,gold)+c(34,70,3,sky),3.8);
    const present=P('M78 162Q60 189 78 214Q100 237 158 200L161 180L104 189L98 169','#ffe9c4')+
      p('M81 207Q98 217 149 193L154 198Q92 239 81 207Z','#e3b488')+
      l('M110 188L116 221M122 187L128 217',navy,5)+P('M169 163L165 149Q166 134 186 144L194 156Z',S[0],1.6);
    return flip(body+head+(foot?present+hinge(169,165,-3,3,4.1,sheet):sheet+hinge(91,204,-6,5,4.6,raised+pen)+accents),foot);
  }

  function skater(g,foot,open){
    const mint='#6aebcc',deep='#173b4a',teal='#197a78',hot='#ee3958',pink='#ff7b86',S=honey;
    const pony=hinge(110,65,-5,4,4.6,P('M124 49C34 6 65 101 16 123Q31 125 40 120Q31 134 17 135C77 166 84 98 115 79Z',deep)+
      p('M106 55Q75 25 62 77Q49 129 29 135Q68 140 76 96Q87 65 111 70Z',teal)+
      p('M57 104Q67 74 71 65L72 80L85 60L75 98L69 93Z',mint)+l('M98 62Q83 40 63 71',mint,2));
    const hair=P('M-42 25Q-74-32-31-47Q36-72 49-22Q58 4 41 17L32-15L0-25L-32 13Z',deep);
    const bangs=P('M-48-12Q-41-46 30-38L52-15L43-1L27-22Q14-10-5-10L5-19L-22-10L-30 25Q-43 15-39-3Z',teal)+
      p('M-33-7L-24-28L-20-19L-10-30L-18-12Z M34-26L45-16L37-14Z',mint)+
      P('M-55-18Q-57-73 5-65Q48-62 50-24Z',hot)+
      p('M-48-28Q-44-64 11-62L30-55Q-13-53-29-24Z',pink)+
      P('M-54-6L-58-22Q-5-45 49-32L55-15Q15-24-54-6Z','#ff5967')+
      l('M-47-20L-45-10M-39-23L-37-13M-31-25L-29-16M29-31L31-20M36-30L38-19','#b52148',2.2)+
      P('M-7-30L13-32L16-21L-5-18Z',snow,1.5)+p('M0-27L9-28L6-23H-2Z',teal);
    const head=F(149,85,1,airy(hair+face({skin:S,iris:'#407964',look:2,close:foot?1:0,mouth:'laugh',earring:gold,tilt:5})+bangs,4),foot?-9:7);
    const body=P('M60 207Q52 173 88 140Q67 104 117 118L163 133Q205 107 208 144L223 162L226 217Q149 249 64 219Z',hot)+
      p('M60 192L92 169L88 200L144 231Q98 230 64 217Z M202 158L185 228L220 219Z','#b0244e')+
      neck(151,132,S)+P('M89 128L150 164L206 134L190 163L145 176L99 150Z',pink)+
      l('M117 152L110 193M167 161L174 195',snow,3.2)+p('M122 205L142 177L140 193L165 184L149 212L150 199Z',gold);
    const deck=P('M-27-67Q-25-97 0-97Q27-95 27-67V69Q23 99 0 98Q-27 94-27 69Z',deep)+
      b(-24,-94,47,187,22,mint)+p('M-23-43L23-60V-37L-23-19Z M-23 48L23 32V51L-23 67Z',teal)+
      P('M-12-6L7-32L3-9L19-14L-9 24L-5 4L-19 10Z',hot,1.6)+
      r(2,i=>F(0,i?64:-64,1,b(-10,-11,20,22,4,deep)+l('M-24 1H24','#94a5b9',6)+
        b(-31,-9,13,21,4,gold,stroke(ink,2))+b(18,-9,13,21,4,gold,stroke(ink,2))+c(0,0,4,snow)));
    const skate=foot?F(149,177,.96,deck+edgeHand(21,55,S,83)+edgeHand(-23,-56,S,-86),78):
      F(237,130,1,deck+edgeHand(23,7,S,84),11);
    const sleeve=foot?P('M72 178Q68 222 106 226L127 218L107 184Z M171 145Q225 145 225 215L194 213L186 151Z',pink):
      P('M196 168L237 137L267 144Q271 205 199 216Z',pink)+l('M245 159L266 163','#be374e',3);
    const wave=P('M72 210Q50 190 57 158L85 151Q103 203 92 211Z',pink)+F(69,142,1,peace(S),-16);
    return flip(pony+body+head+sleeve+hinge(160,199,-3,2,4.3,skate)+(foot?'':hinge(75,200,-5,6,3.5,wave)),foot);
  }

  function courier(g,foot,open){
    const navy='#193652',lime='#c5dc69',green='#3d977a',deep='#21645c',S=tan;
    const curls=P('M-39 19Q-58 20-55 5Q-68-13-53-23Q-47-52 0-49Q51-69 47-22Q59-6 41 8L32-20L-30-7Z','#342333');
    const helmet=P('M-54-9Q-58-58-5-64Q43-68 53-21L26-23Z',gold)+
      p('M-48-18Q-44-60 0-62Q-25-54-24-26Z','#ffec8e')+
      p('M-52-13L20-36L50-27L52-17L-50-8Z','#df7330')+
      P('M-54-12L13-29L59-23Q70-19 60-15L14-20L-54-2Z',navy)+
      r(3,i=>F(-30+21*i,-40,1,p('M-4 2Q-7-7 5-13L4-1Z',navy),22))+
      P('M-44 1Q-58-14-31-15Q-27-28-13-18Q3-29 10-18Q13-10 2-11Q-2-3-12-10Q-25-2-32-6L-33 6Z','#352638',1.4)+
      l('M-43-6L-28 23L5 46L17 42',navy,4)+c(-28,22,3.7,gold,stroke(ink,1.5));
    const head=F(158,86,.98,airy(curls+face({skin:S,look:1,adult:true,size:.79,tilt:4,mouth:foot?'grin':'smile',iris:'#875838'})+helmet),foot?-5:8);
    const bag=P('M89 97Q26 102 28 128L33 198L94 211L133 156L114 104Z','#d78030')+
      P('M27 120L96 122L106 217L34 207Z','#ffb637')+
      p('M30 147L99 153L103 164L30 160Z',snow)+l('M45 130L49 207M78 132L85 208',navy,5);
    const coat=P('M72 194Q67 150 129 130L174 134L215 151Q224 159 238 205Q158 251 70 221Z',green)+
      p('M80 165L115 155L124 226L77 222Z M171 151L206 149L213 208L169 230Z',deep)+neck(157,135,S)+
      P('M121 128L161 154L190 134L185 160L164 170L130 152Z',lime)+
      l('M161 162L173 226',navy,3.1)+l('M126 149Q109 164 117 211M194 149Q204 156 206 205',navy,11)+
      b(110,179,14,16,3,gold,stroke(ink,2))+p('M132 162L153 174L160 193L131 177Z M174 177L193 166L194 183L176 196Z',lime);
    const wind=hinge(115,133,-7,3,3.2,p('M126 128Q84 93 27 77L48 96L22 91Q59 120 124 144Z',red)+p('M29 95L65 104L98 127Z','#b52e2b'));
    const handle=l('M67 208L184 220L260 195',navy,8)+l('M68 207L184 218L256 194','#94b2bc',2.2)+
      e(211,211,9,7,navy)+F(256,196,1,b(-14,-5,28,10,4,navy),-19)+
      P('M192 179L215 148L244 157L236 198Q218 219 204 201Z',green)+l('M212 161L239 171',lime,5);
    const arm=P('M81 166Q66 181 69 201Q72 221 96 218L132 199L124 174L99 183Z',green)+
      l('M100 183L104 205',lime,6);
    const packet=F(184,183,.95,P('M-54-28L13-45L56-26V29L-6 45L-54 25Z','#e6a053')+
      p('M-53-28L13-44L55-26L-6-9Z','#ffdc91')+p('M-6-9L55-26V29L-6 44Z','#c27637')+
      p('M-26-34L-12-38L34-21V34L20 38L20-16Z',snow)+b(-46,-8,28,19,2,snow)+l('M-41-1H-23M-41 4H-31',navy,2)+edgeHand(-51,11,S,-80)+edgeHand(53,2,S,83));
    const mail=F(236,130,.93,P('M-42-30H42V30H-42Z',snow)+
      l('M-42 29L-5-6L41 30','#ad7a5c',1.8)+P('M-42-30H42L0 8Z','#ffefcb',1.7)+
      c(0,5,8,red)+p('M-5 4L-1 8L6 0L-1 5Z',snow)+edgeHand(-4,29,S,180),12);
    return flip(bag+wind+coat+head+arm+(foot?hinge(165,199,-2,3,4,packet):handle+edgeHand(85,203,S,9)+hinge(223,163,-5,5,3.4,mail)),foot);
  }

  function stargirl(g,foot,open){
    const lavender='#967ee2',violet='#443679',night='#2e225e',ice='#a1effd',S=rose;
    const locks=hinge(128,82,-3,3,6.1,
      P('M89 51Q138-10 183 52Q197 66 193 112Q194 168 250 182Q206 205 150 180L101 208Q45 191 14 208Q23 183 51 180L16 178C49 143 66 194 89 51Z',violet)+
      p('M93 55C93 162 57 161 30 174Q78 178 103 113Q87 186 31 193Q110 195 119 116Z',lavender)+
      l('M87 100Q65 170 24 166M193 109Q201 163 242 171','#c5b4ff',2.2));
    const hair=P('M-46 32C-76-46-23-77 14-59Q62-44 47 16L34-18L-31-12Z',violet)+
      p('M-48-2Q-53-54-1-57Q-33-50-36-8Z',lavender);
    const fringe=P('M-36 25Q-57-31-8-55Q39-62 51-14L41-1L27-22L35-11Q12-13 7-38Q2-17-17-12L-10-25L-30-5Q-40 6-29 41Z','#7461bd')+
      p('M-39-15Q-24-54 10-50L-3-41L8-43L-18-28L-15-39Z M17-45Q36-43 45-22L34-29L36-22Z','#bdb4ff')+
      p('M-34-25L-22-33L-28-24L-21-26L-29-18Z',ice)+
      F(-40,-11,1,glimmer(0,0,1.3,gold)+c(0,0,3,snow),23)+
      l('M-39 18Q-36 36-45 43',gold,1.6)+glimmer(-45,43,.64,ice);
    const head=F(143,88,1.04,airy(hair+face({skin:S,iris:'#7864dc',look:2,close:foot?2:0,mouth:'soft',size:1.12,earring:gold})+fringe,3),foot?10:-12);
    const gown=P('M59 213L76 161Q83 141 137 133L183 141Q208 141 220 184L229 217Q157 248 59 213Z',night)+
      neck(141,132,S)+P('M84 147L120 133L147 159L170 133L202 149L164 187L93 165Z',lavender)+
      p('M108 143L147 160L177 140L150 200Z',ice)+P('M102 148L145 162L183 146L149 183Z',violet,1.8)+
      glimmer(146,164,1.15,gold)+l('M82 178Q125 210 187 196',gold,1.8)+
      r(4,i=>glimmer(96+29*i,195+10*(i%2),.38,ice));
    const star=(x,y,s)=>F(x,y,s,P('M0-34L10-11L36-10L16 7L23 31L0 17L-23 31L-16 7L-36-10L-10-11Z','#ffcb51',2,'#c97635')+
      p('M0-33V1L-34-10L-10-11Z M0 1L35-10L16 7L23 29Z','#fff9c6')+
      p('M-16 7L0 1L-21 28Z M0 1V17L21 30Z','#ed8234')+pulse(glimmer(-3,-2,1,snow),2.4));
    const reach=P('M213 166Q215 174 241 147L267 159Q253 219 214 221L184 183Z',violet)+
      P('M236 157L226 145L217 135Q217 131 225 134L231 137L223 123Q224 118 230 121L244 131L261 127L276 114Q282 113 280 120L269 135L249 162Z',S[0],1.8)+
      l('M243 131L255 136L269 127',S[2],1.5)+P('M221 167L235 150L264 159L255 177Z',lavender)+l('M229 157L260 166',gold,2.4);
    const embrace=P('M76 167L117 184L148 202L193 173L223 192Q192 226 149 235Q71 226 70 195Z',violet)+
      edgeHand(115,189,S,-35)+edgeHand(173,188,S,46);
    const moon=F(144,175,.94,P('M-1-37A38 38 0 1 0 38 10Q4 23-8-6Q-14-24-1-37Z',gold,1.9,'#ca6e33')+
      p('M-12-32Q-42 3-9 29Q-55 8-12-32Z',snow)+star(15,-14,.51));
    const stars=pulse(glimmer(65,66,.87,gold)+glimmer(242,41,.65,open?violet:ice)+glimmer(44,119,.5,lavender),3.3);
    return flip(locks+stars+gown+head+(foot?bob(moon,0,-4,4.6)+embrace:hinge(211,198,-3,4,5,reach)+bob(star(248,86,.95),2,-15,4.4)),foot);
  }

  function cellist(g,foot,open){
    const wine='#802549',ruby='#ca4158',mahogany='#883320',wood='#df6630',S=honey,plum='#35203c';
    const bun=hinge(90,75,-2,2,4.8,P('M104 69Q67 26 45 56Q22 94 62 112Q52 136 23 140Q50 150 65 129Q56 159 32 175Q97 162 109 107Z',plum)+
      p('M50 90Q30 53 79 49Q56 58 50 90ZM70 101Q102 103 69 145Q85 110 70 101Z','#75425b')+l('M45 75Q58 99 75 99',gold,3));
    const hair=P('M-37 15Q-64-16-42-45Q-19-76 23-53Q55-43 45 14Q38-1 28-26L-26-12Z',plum);
    const locks=P('M-34-1Q-39 24-27 42C-73 5-41-63 8-55Q48-49 48-1Q30-15 24-37Q6-13-34-1Z','#54293f')+
      p('M-29-26Q-16-52 14-50Q-6-47-15-26L-13-34Z M29-43Q46-28 45-15Z','#af6263')+
      l('M15-41Q-3-16-40-17M-39-8Q-49 29-29 39',plum,2.2)+
      F(-43,-20,.88,p('M0 0Q-20-8-12-15Q-2-18 2-4Q6-21 13-14Q21-8 4 0Z',gold)+c(1,0,4.5,snow),-28)+
      hinge(-41,18,-12,10,3.8,l('M-41 17V37',gold,2.4)+e(-41,37,3.2,6,'#fff4d3',stroke(plum,1.2)));
    const head=F(128,83,1,airy(hair+face({skin:S,iris:'#ac6c3d',close:foot?0:2,size:.88,tilt:6,mouth:foot?'smile':'soft',earring:gold})+locks),foot?-8:11);
    const bodice=P('M55 212Q62 153 80 146L111 132L148 129L183 151L218 123L240 139L204 204Q118 255 55 212Z',wine)+
      neck(129,127,S)+P('M93 142L108 134Q129 145 146 132L170 143L128 183Z',S[0])+
      P('M81 145L131 173L171 141L197 166L140 203L73 166Z',ruby)+
      l('M95 142L130 168L170 143M75 173L120 203',gold,2)+e(130,166,6,8,gold,stroke(plum,1.4))+e(130,164,3,5,snow);
    const woodBody='M0-65C-41-67-53-48-43-28Q-21-14-43 0C-65 16-56 51-28 55Q0 61 28 55C56 51 65 16 43 0Q21-14 43-28C53-48 41-67 0-65Z';
    const cello=G('translate(5 3)',P(woodBody,mahogany))+P(woodBody,wood)+
      p('M1-63Q-42-62-43-38Q-22-6-39 6Q-52 16-40 39Q-25 54 1 55Z','#ff9144')+
      p('M35-53Q53-44 21-18L31 9Q53 31 23 51Q58 50 49 14Q14-13 42-33Q44-43 35-53',mahogany)+
      l('M-38-40Q-36-54-15-56M-44 15Q-56 36-32 46','#ffcf79',3.6)+
      P('M-5-145H6L10-7H-10Z',plum)+b(-11,-153,22,36,6,mahogany,stroke(ink,2))+
      c(0,-154,12,wood,stroke(ink,2))+c(-1,-155,6,'none',stroke(mahogany,3))+
      l('M-16-144H17M-15-132H15',ink,5)+
      P('M-16 16H16L6 45V57H-6V45Z',plum)+P('M-14 3H14L17 10H-17Z','#ffe79d',1.6)+
      r(4,i=>l('M'+(i*3-4.5)+'-133V35','#ffe8ac',1.15,.82))+
      r(2,i=>G(i?'scale(-1 1)':'translate(0)',l('M-21-20Q-29-24-24-5Q-19 17-29 10',ink,3)+c(-21,-20,3,ink)+c(-29,10,3,ink)));
    const fiddle=foot?F(204,181,.87,cello+edgeHand(12,-65,S,87),8):
      F(172,174,.89,cello+F(7,-84,1.15,grip(S),-8),24);
    const sleeve=foot?P('M173 156L193 143L212 120L227 132L216 173L188 196Z',wine)+
      P('M209 134L218 113L231 129L227 139Z',S[0],1.7):
      P('M173 164L196 144L211 108L231 124L208 186Z',wine)+P('M202 127L205 106L223 108L226 124Z',S[0],1.8);
    const bow=foot?l('M71 209L61 34',mahogany,4)+l('M76 204L67 35',gold,2)+l('M64 35L68 35',ink,4):
      l('M60 183L290 155',mahogany,4.5)+l('M69 190L291 161','#ffdb91',2.6)+l('M290 155L291 161',ink,3);
    const player=foot?P('M73 158L65 188L91 194L114 161L94 215Q52 228 53 192Z',ruby)+F(70,179,1,grip(S)):
      P('M71 154Q37 185 69 218L109 194L94 173L76 180Z',ruby)+F(98,181,1,grip(S),86);
    const note=F(266,70,1,p('M0 0V-24L19-29V-7H15V-21L4-18V0Z',wine)+e(-3,0,7,5,wine)+e(12,-7,7,5,wine),-13);
    return flip(bun+bodice+head+sleeve+fiddle+(foot?hinge(71,190,-4,6,4.5,bow+player):bob(bow+player,-19,3,3.7)+bob(note,-2,-9,3.3)),foot);
  }

  function florist(g,foot,open){
    const brown='#70372f',rust='#ae5832',grass='#43735a',sage='#8bb67c',yellow='#f9ce7d',S=peach;
    const bloom=(x,y,s,tone)=>F(x,y,s,p('M0-6C-10-24 10-28 9-11Q25-16 17 0Q27 13 10 12Q7 29-4 14Q-19 25-15 7Q-32 1-15-8Q-16-22 0-6Z',tone,stroke(brown,1.4))+
      c(1,1,8,'#ffb22a')+c(-1,-2,4,'#ffe478'));
    const braids=P('M-42-34Q-72-27-56-9Q-71-1-53 13Q-65 28-44 37Q-49 51-35 58Q-27 46-30 29L-17 2L18 21L31 43Q61 45 45 28Q70 13 48-4Q66-36 29-43Z',brown)+
      p('M-46-12Q-65-21-40-28L-31-12Q-53-2-41 9Q-57 7-46-12Z M-48 21Q-29 17-35 46L-41 33Z',rust)+
      l('M-46 38L-31 42',yellow,4.4);
    const strands=P('M-44 1Q-51-43-6-45L44-33Q56-9 43-7Q28-6 24-22Q22-7 0-12Q-13-6-19-15Q-20 6-34 2L-36 18Z',rust)+
      p('M-28-18Q-20-31-12-25L-17-18Z M2-24Q11-33 18-25L12-18Z','#f29550');
    const hat=P('M-74-13Q-82-21-49-33Q-46-72-2-64Q32-64 42-36Q83-29 72-16Q64-10 47-9Q8-31-43-10Z',yellow)+
      p('M-70-17Q2-44 70-19L55-13Q10-30-49-11Z','#db9245')+
      P('M-50-31L-46-42Q-5-55 41-42L45-31Q-7-40-50-31Z',grass,1.6)+
      l('M-36-51Q-14-64 26-52M-66-25L-50-31M58-23L49-27','#c08545',1.8)+
      bloom(-40,-32,.79,snow)+bloom(-54,-25,.52,'#ff7341');
    const head=F(132,87,1,airy(braids+face({skin:S,freckles:true,close:foot?2:0,look:1,iris:'#739957',mouth:foot?'soft':'laugh'})+strands+hat),foot?13:-6);
    const apron=P('M57 205Q49 166 89 148L113 138L151 134L181 147Q214 152 211 209L195 219Q124 250 57 205Z','#fff3cb')+
      neck(135,133,S)+P('M96 143L107 140L116 170H154L166 138L177 144L172 179L189 222Q134 243 86 219L101 175Z',sage)+
      p('M103 194L159 190L162 227Q128 238 103 222Z',grass)+c(110,168,4,snow)+c(161,168,4,snow)+
      l('M64 180L86 192M63 193L82 201','#d0a775',2);
    const leaf=(x,y,ang,clr)=>F(x,y,1,p('M0 0Q-16-26 0-43Q20-26 0 0',clr)+l('M0 0V-30','#bfd57f',1.8),ang);
    const bouquet=F(204,176,1,l('M-3 32L-11-49M-7 38L26-58M-13 24L-39-27',grass,5)+
      leaf(-12,0,-55,grass)+leaf(14,-19,44,grass)+leaf(-21,-22,0,sage)+leaf(28,-8,68,sage)+
      bloom(21,-53,1.03,snow)+bloom(-9,-46,1.12,'#ff6571')+bloom(31,-24,.88,'#ff884a')+
      bloom(-28,-19,.95,'#fdbd39')+bloom(4,-23,1.11,snow)+
      P('M-45-17L-1 0L52-19L9 49L-13 49Z','#d98c59')+P('M-45-17L-19 30L35-10L1 0Z','#ffdca1')+
      P('M-18 24L18 18L12 28L-13 33Z','#e55247')+edgeHand(-19,19,S,-60),13);
    const rosebud=F(180,156,1,l('M0-36Q4 16-13 58',grass,4.8)+leaf(1,7,53,grass)+leaf(-3,23,-40,sage)+
      bloom(0,-32,1.18,'#ff6873')+grip(S),-12);
    const sleeve=P('M65 171Q36 226 144 226L186 209L176 180L104 195L92 179Z','#ffebbe')+
      l('M135 190L140 223M144 187L149 221','#cdaa6a',2.1)+
      (foot?P('M174 179L170 160L190 154L199 172L206 201L185 212L162 197Z','#ffebbe')+
        l('M174 175L194 169M176 181L197 175','#cdaa6a',2):'');
    return flip(apron+head+sleeve+(foot?hinge(171,184,-4,3,4.8,rosebud):hinge(196,205,-3,4,5.3,bouquet))+
      bob(leaf(256,79,64,sage),-9,11,4.7)+bob(bloom(62,146,.44,'#ffa473'),0,-7,3.5),foot);
  }

  function pilot(g,foot,open){
    const S=honey,cocoa='#5e392e',leather='#925434',wool='#fff0cf',sky='#76d7ee';
    const hair=P('M-40 25Q-64-21-34-45Q-28-62 2-58Q22-70 35-54Q53-38 44 11L26-24L-33-5Z',cocoa);
    const fringe=P('M-44 5Q-57-35-6-44L39-33L51-11L33-20L40-13L16-23L-2-13L1-21L-21-9L-18-20L-33 9Z','#404054')+
      p('M-46-13L-30-20L-37-4L-30-8L-35 6Z M21-28L40-23L45-17Z','#bbc7d0');
    const goggles=P('M-52 3Q-77-69 5-65C31-66 52-57 51-17L35-23L-38-11Z',leather)+
      l('M-17-61Q-39-47-38-14M20-61Q34-49 32-24','#d89152',2.6)+
      l('M-48-22L44-34',ink,13)+P('M-57-26L-40-23L-43 16Q-48 28-57 13Z',leather)+
      e(-48,4,9,15,cocoa,stroke(ink,2))+e(-47,1,6,9,'#b16e46')+
      r(2,i=>F(i?30:-11,i?-31:-27,i?.9:1,P('M-20-10Q0-22 19-11L17 8Q0 20-17 9Z',wool)+
        P('M-16-8Q0-17 15-8L13 6Q0 16-13 6Z',blue,1.4)+p('M-15-7Q-2-15 13-8L-12 5Z',sky)+
        l('M-11-6L1-10M4 2L12-1',snow,2.1),-6));
    const head=F(146,83,1,airy(hair+face({skin:S,adult:true,iris:'#427588',size:.69,tilt:-2,look:1,mouth:foot?'grin':'smile',
      extras:l('M-25-15L-8-18M21-16L32-18',ink,3.2)+l('M-14 30L-11 34M-9 33L-6 37M-3 36L0 40M5 37L7 41M12 37L14 39M21 31L20 34',cocoa,1.3,.75)})+fringe+goggles),foot?-9:0);
    const scarf=hinge(121,142,-7,5,4.6,P('M126 135C74 151 66 89 12 126L33 132L15 142C52 127 58 176 129 158Z',red)+
      p('M47 126Q93 175 127 139L116 159Q71 168 47 126Z','#a02933'));
    const jacket=P('M58 210Q56 166 91 148L125 136L160 133L204 146Q227 150 237 212Q144 255 58 210Z',leather)+
      p('M78 210L104 182L109 226L78 218Z M155 173L183 181L174 231L160 232Z',cocoa)+
      neck(147,134,S)+P('M117 128L151 144L176 132L189 150L154 172L108 150Z',red)+
      P('M92 142L115 130L155 169L135 190L85 160Z M187 130L156 170L169 191L207 156Z',wool)+
      l('M154 170L159 230',ink,4)+l('M151 174L155 230','#f1b274',1.4)+
      P('M92 190H125V207H92Z',cocoa,1.4)+p('M95 193H121L109 201Z',gold);
    const forearm=P('M194 161L224 140L212 96L243 89L267 161Q264 204 217 210Z',leather)+
      p('M222 161L233 182L265 155Q267 191 222 207Z',cocoa)+
      P('M210 105L209 91L244 83L249 104L219 113Z',wool)+l('M223 143Q237 153 249 147',cocoa,2.2);
    const salute=P('M216 94L210 83L180 65Q176 59 183 59L212 65L232 76L239 88Z',S[0])+
      p('M207 81L220 93L238 87L230 76L214 78Z',S[1])+
      l('M188 66L214 74L222 80M189 62L214 69L226 77',S[2],1.45);
    const plane=F(240,73,.91,P('M-48-12L69-36L9 13L-12 36L-20 6Z',snow)+
      p('M-22 4L64-34L-5 6L-12 34Z','#81c9e5')+p('M-12 34L-5 6L9 12Z',blue)+
      l('M-4 5L65-34',blue,1.5),-7);
    const launch=P('M211 96L200 84L197 65Q201 58 206 66L214 77L230 76L250 59Q258 58 253 67L239 86L234 92Z',S[0])+
      l('M216 82L230 84L246 69',S[2],1.4);
    return flip(scarf+jacket+head+(foot?bob(plane,8,-11,4.7)+hinge(230,172,-3,4,5.2,forearm+launch):
      hinge(234,173,-3,5,5,forearm+salute)),foot);
  }

  function detective(g,foot,open){
    const S=peach,khaki='#c48a51',sand='#f5c580',coffee='#513234',maroon='#932f3a';
    const hair=P('M-41 22Q-64-23-32-47Q7-68 38-42Q53-21 44 13L34-16L-29-14Z',ink);
    const bangs=P('M-48-6L-44-33L36-41L50-12L31-21L34-12L6-25Q-15-3-32-5L-38 13Z','#403649')+
      p('M-32-12L-16-30L-9-26Z M23-28L39-22L30-23Z','#766079');
    const hat=P('M-52-25L-40-61Q-35-72-6-64L20-69Q37-70 41-54L47-25Z',khaki)+
      p('M-29-57Q-2-57 20-64L0-54Z M28-62L40-49L45-31L24-37Z','#8d5435')+
      P('M-50-39Q3-32 45-44L48-28Q3-16-51-26Z',coffee)+
      P('M-79-26Q-77-34-43-29Q-5-22 48-34Q74-36 79-30Q54-13 6-16Q-60-14-79-26Z',sand)+
      p('M-62-25Q7-17 58-31Q42-15-62-25Z',coffee)+P('M-33-33L-30-52L-24-33Z',maroon,1);
    const head=F(150,90,1,airy(hair+face({skin:S,adult:true,look:foot?-2:2,size:.74,tilt:-9,mouth:foot?'smile':'think',iris:'#6e6250',
      extras:l('M-28-14L-8-10M19-10L33-15',ink,3.1)+l('M-26 9L-21 11M32 8L29 10',S[2],1.6)})+bangs+hat),foot?-5:5);
    const coat=P('M60 209Q64 168 107 139L147 132L193 141Q233 151 240 210Q157 257 60 209Z',khaki)+
      neck(150,135,S)+P('M110 144L145 154L175 135L175 195L150 224Z',snow)+
      P('M134 157L143 149L156 155L150 169L165 211L144 219L141 168Z',maroon)+
      P('M98 124L116 127L147 227L87 175L104 163L83 161Z M175 121L209 132L201 162L185 157L207 174L157 224Z',sand)+
      l('M107 145L137 209M187 139L164 208',coffee,1.7)+c(123,214,4.5,coffee)+c(181,214,4.5,coffee);
    // 镜框是手持放大镜。镜面只投两束斜光，始终能看到后面的眼睛。
    const glass=hinge(235,193,-4,4,4.5,
      l('M210 129L245 204',coffee,15)+l('M207 129L243 201','#99502f',6)+
      c(195,99,43,'#b3efef',A(.2))+c(195,99,43,'none',stroke(coffee,8))+c(195,99,44,'none',stroke(gold,2.7))+
      l('M216 71Q234 86 225 112',snow,4,.94)+l('M162 104Q164 119 182 129',snow,3,.75)+
      P('M192 184L212 157L243 165L243 196Q236 222 196 221Z',khaki)+
      P('M205 170L215 157L241 165L237 181Z',sand)+F(228,155,1.12,grip(S),-32));
    const note=F(107,181,1,P('M-50-42H-3L7-36L14-42H57V35L4 43L-51 35Z',coffee)+
      P('M-43-37Q-6-41 4-32Q20-42 52-36V31Q18 26 4 38Q-7 30-43 30Z',snow,1.6)+
      l('M4-31V36M12-18H44M12-10H37M12 1H44M12 9H32','#b57d58',1.8)+
      p('M-34 8Q-36-19-10-26Q-4 2-34 8Z','#628866')+l('M-36 17L-17-14',coffee,1.6)+edgeHand(-46,6,S,-95),-7);
    const think=P('M225 196L202 150L186 143L164 165L178 218Q215 232 225 196Z',khaki)+
      P('M178 162L166 146L146 138Q140 134 149 131L167 133L158 125Q156 119 163 120L182 132Q199 139 193 151Z',S[0])+
      l('M166 133L178 141M156 137L168 138L177 146',S[2],1.6)+P('M163 157L194 143L202 157L170 175Z',sand);
    return flip(coat+head+(foot?hinge(100,187,-3,3,5.3,note)+hinge(200,180,-3,2,4.4,think):glass),foot);
  }

  return {
    painter:{name:'画室晨光',en:'ATELIER',title:'提笔起稿',tail:'画作完成',ink:'#263151',accent:'#993e23',colors:['#fff5e6','#f9e8ca','#ffd2aa'],draw:painter},
    skater:{name:'滑板少女',en:'SKATE',title:'街头招呼',tail:'抱板眨眼',ink:'#243054',accent:'#993148',colors:['#edfdf7','#c3f5ec','#94dfd2'],draw:skater},
    courier:{name:'单车邮差',en:'POST',title:'单车来信',tail:'包裹送达',ink:'#163e3a',accent:'#845123',colors:['#fffbe4','#f7eeae','#e1e8a9'],draw:courier},
    stargirl:{name:'摘星少女',en:'STARDUST',title:'掌心摘星',tail:'怀抱小月亮',ink:'#fff7fe',accent:'#ffd985',colors:['#1b1438','#342668','#5d458f'],draw:stargirl},
    cellist:{name:'大提琴手',en:'CELLO',title:'提弓演奏',tail:'收弓谢幕',ink:'#502b40',accent:'#993044',colors:['#fff2ef','#f9d9dc','#eab6bd'],draw:cellist},
    florist:{name:'花房手记',en:'FLORIST',title:'送你一束花',tail:'低头闻花',ink:'#173f36',accent:'#356735',colors:['#f6fae8','#e1f1d5','#bee4c6'],draw:florist},
    pilot:{name:'云上航员',en:'AVIATOR',title:'飞行员致意',tail:'纸飞机启程',ink:'#243748',accent:'#335978',colors:['#eff9ff','#d3eafb','#85c8e9'],draw:pilot},
    detective:{name:'雾都侦探',en:'MYSTERY',title:'放大镜下',tail:'翻阅笔记',ink:'#352837',accent:'#764130',colors:['#fff6eb','#efdeca','#dfc6a9'],draw:detective}
  };
})();
