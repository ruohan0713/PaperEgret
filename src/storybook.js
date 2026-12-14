// 原创绘本角色。所有着色都是可独立显示的实色图形。每个关节在内层本地坐标里运动。
// 每个 draw 都返回画幅 320 × 242 中的 SVG 片段，由外部提供排版和纸色。
const storyEditions=(()=>{
  const P=path,C=circle,O=oval,B=box,G=group,T=place,R=repeat;
  const cream='#fff5dc',milk='#fffdf5',ink='#402631',rose='#ed6b67',pink='#ffa5a0',gold='#ffbb36',
    teal='#32777a',mint='#77c8b0',navy='#264261',sky='#65a8d0',wine='#a73c43';
  const alpha=v=>'opacity="'+v+'"';
  const outline=(c=ink,w=2.3)=>stroke(c,w)+' stroke-linejoin="round"';
  const p=(d,c,b=ink,w=2.3)=>P(d,c,outline(b,w));
  const l=(d,c=ink,w=2,o=1)=>line(d,c,w,o,'stroke-linecap="round" stroke-linejoin="round"');
  const mirror=s=>G('scale(-1 1)',s);
  const pair=s=>s+mirror(s);
  const tilt=(s,a,d=4,x=0,y=0)=>'<g>'+move('rotate','0 '+x+' '+y+';'+a+' '+x+' '+y+';0 '+x+' '+y,d,true)+s+'</g>';
  const shade=(x=158,w=106)=>O(x,217,w,12,'#9d6250',alpha(.13))+O(x,216,w*.72,8,'#723833',alpha(.18));
  function star(x,y,s=1,c=gold){
    return pulse(T(x,y,s,P('M0 -12Q1 -2 10 0Q1 2 0 12Q-1 2 -10 0Q-1 -2 0 -12',c)+C(0,0,1.9,cream)),3.3);
  }
  const heart=(x,y,s,a)=>T(x,y,s,p('M0 15C-31 -4 -11 -21 0 -9C12 -22 30 -3 0 15',rose,'#b94747',1.4)+
    O(-8,-6,3.6,1.8,'#ffd8bb'),a);
  const joy=(x,y,s,a=0)=>T(x,y,s,l('M-9 -8L-12 -19M0 -10L4 -23M9 -5L17 -13','#eb8a29',4),a);
  // 大部分时间保持睁眼，仅在 160 毫秒内闭合再睁开。眉、眼睑和口鼻彼此独立。
  function eye(x,y,r,c='#8e5142',d=4.2){
    const blink='<animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .065;1 1;1 1" keyTimes="0;.70;.72;.74;1" dur="'+d+'s" repeatCount="indefinite"/>';
    return T(x,y,r,'<g>'+blink+
      O(0,0,8.8,11.4,ink)+O(.4,2,6.8,8.3,c)+O(0,-2,6.8,7.4,'#24192b')+
      C(-3.1,-4.8,3.5,milk)+C(3.7,2.5,1.7,milk)+O(-1,7,2.6,1.2,'#ffe7aa')+'</g>');
  }
  function blush(x,y,r=.9){
    return T(x,y,r,O(0,0,12,5,pink,alpha(.69))+l('M-5 1L-3 -2M0 1L2 -2M5 1L7 -2','#e76863',1.3));
  }
  const smile=(x,y,s=1)=>T(x,y,s,p('M-11 0Q-11 12 0 14Q11 12 11 0Q0 -4 -11 0',wine)+
    P('M-8 6Q0 2 8 6Q0 20 -8 6','#ff9391'));
  const nose=(x,y,s=1)=>T(x,y,s,P('M-10 -2C-10 -9 10 -9 10 -2Q8 5 0 7Q-8 5 -10 -2',ink)+O(-3,-3,3.7,1.7,'#9c7370'));
  function paw(x,y,s,c,a=0,show=false){
    return T(x,y,s,p('M-15 5C-22 -5 -10 -18 -5 -15Q-1 -21 6 -15Q18 -15 17 2Q15 15 0 15Q-12 15 -15 5',c)+
      (show?O(0,4,8,6,'#df786c')+C(-9,-4,3,pink)+C(0,-8,3.4,pink)+C(9,-5,3,pink):l('M-6 -14L-6 -9M6 -14L6 -10',ink,1.5,.8)),a);
  }
  function shoe(x,y,s,c,a=0){
    return T(x,y,s,O(0,0,21,14,c,outline())+P('M-19 2Q0 12 19 2Q14 13 0 13Q-14 13 -19 2',ink,alpha(.19))+
      l('M-11 -4L-9 -8M-4 -6L-4 -10',milk,2,.55),a);
  }
  // 霞光邮差。背包、邮戳和封蜡来自同一封信，落款拆开信，狐尾与耳尖微动。
  function fox(g,f){
    const fur='#ed6628',warm='#ff9844',pawInk='#633636',blue='#247184';
    const ear=p('M-55 -8Q-77 -81 -65 -81Q-44 -79 -14 -38Z',fur)+
      P('M-68 -58Q-73 -80 -64 -80Q-54 -77 -42 -64L-55 -63L-60 -54Z',pawInk)+
      P('M-54 -24L-61 -62Q-38 -50 -32 -32Z','#ffb396')+P('M-55 -26L-56 -45L-48 -40L-45 -47L-35 -31',cream);
    const head=tilt(ear,7,3.8,-44,-25)+mirror(ear)+
      p('M-65 -1Q-52 -39 -13 -42L-21 -51Q-5 -53 4 -43Q54 -43 64 -3L74 9L66 9L77 18Q52 40 7 51Q0 56 -8 51Q-57 38 -77 18L-66 10L-75 10Z',fur)+
      P('M-62 1Q-46 -41 -7 -38Q12 -41 39 -28Q5 -34 3 13L-11 12Q-18 -8 -62 1',warm)+
      pair(P('M0 27Q-17 4 -48 6L-67 15L-59 16L-69 19Q-48 35 -6 50L1 51Z',cream)+
        P('M-55 25Q-37 32 -15 32L-2 51Q-41 37 -55 25','#ffdaaa')+blush(-44,17,.8)+l('M-34 -13Q-29 -17 -22 -14',pawInk,3))+
      eye(-29,2,.9)+eye(29,2,.9)+nose(0,20,.91)+(f?smile(0,28,.72):l('M0 26Q-2 34 -9 29M0 26Q2 34 9 29',ink,2.6))+
      (f?'':T(-14,-45,1,p('M-34 5Q-58 -20 -22 -25Q24 -34 40 -10L32 9Z',blue)+
        p('M-38 2Q-4 -8 35 3L39 9Q-12 18 -38 2',navy)+l('M-36 -3Q-8 -13 35 -3',gold,3)+
        B(-7,-19,18,12,2,cream,outline(ink,1.5))+l('M-6 -17L2 -11L10 -17',wine,1.4),-9));
    const tail=tilt(p('M178 193Q232 189 228 145Q218 84 283 64Q271 80 288 113Q319 194 240 211Q191 220 178 193',fur)+
      P('M209 201Q279 178 246 126Q234 102 275 76Q272 88 284 111Q306 183 224 204',warm)+
      P('M228 138Q221 87 281 66Q271 86 289 119L272 112L272 128L254 120L251 136L240 130Z',cream)+
      P('M228 138Q222 96 263 76Q237 103 241 129Z','#f3cd9a'),f?-5:7,4,194,191);
    const bag=B(71,146,68,57,11,'#923c2b',outline())+B(77,148,59,50,8,'#ce6531')+
      p('M70 146Q72 135 87 137H135L139 165Q101 188 70 166Z','#bd4b21')+B(94,163,15,14,4,gold,outline());
    const mail=B(-48,-30,96,60,5,cream,outline())+
      (f?p('M-48 -29L-8 -57Q0 -62 8 -57L48 -29L0 8Z','#fab25f')+B(-37,-56,74,51,4,milk,outline(ink,1.6))+
        l('M-25 -43H26M-25 -34H13','#c39564',2):'')+
      p('M-48 -29L0 3L48 -29L48 27Q48 30 44 30H-44Q-48 30 -48 27Z','#ffe7b8')+
      l('M-44 26L-9 -2M44 26L9 -2','#de9b63',2)+C(0,3,11,wine)+heart(0,2,.57,0);
    return shade()+tail+(f?'':bag)+O(150,171,51,43,blue,outline())+
      P('M107 166Q143 191 194 153Q200 197 170 208H130Q103 192 107 166',navy)+
      l('M181 137L117 191','#de8735',8)+l('M181 137L117 191',gold,2)+
      shoe(119,206,1,pawInk,-8)+shoe(177,206,1,pawInk,8)+
      T(149,93,.98,tilt(head,f?-5:5,4.8,0,40),f?6:-4)+
      (f?T(146,187,.86,mail,-5)+paw(98,177,.95,pawInk,-19)+paw(194,170,.96,pawInk,22)+
        bob(heart(68,78,1.1,-18)+heart(48,122,.6,17),4,-14,4)+star(246,58,.9):
        T(164,173,.82,mail,-7)+paw(122,178,.89,pawInk,-20)+
        tilt(l('M190 165L214 142',ink,26)+l('M190 165L214 142',blue,21)+paw(223,132,1,pawInk,29,true),19,2.6,190,165)+
        pulse(joy(54,94,.9,-29),2.5)+star(249,48,.95));
  }
  function redpanda(g,f){
    const fur='#b84327',coffee='#512b30',ear=O(-49,-36,24,24,cream,outline())+O(-49,-35,17,18,coffee)+
      P('M-66 -38L-58 -45L-56 -32L-46 -40L-44 -20L-67 -22',pink);
    const head=pair(ear)+p('M-67 -3Q-62 -50 0 -47Q63 -50 67 -4L74 11L68 10Q70 51 0 51Q-68 50 -68 11L-74 11Z',fur)+
      P('M-63 -8Q-55 -45 1 -45Q45 -46 59 -19Q8 -32 -2 10Q-40 -9 -63 -8','#e96a29')+
      pair(P('M-64 -11Q-55 3 -39 3L-26 1L-25 20L-49 37Q-69 27 -64 -11',cream)+
        P('M-45 0Q-21 -17 -9 8L-22 32L-48 39Q-35 19 -45 0',coffee)+
        P('M-39 -11Q-27 -29 -16 -18Q-14 -10 -25 -9Z',cream)+blush(-50,20,.78))+
      O(0,23,27,22,cream)+eye(-27,5,.86)+eye(27,5,.86)+nose(0,14,1.1)+
      (f?smile(0,25,.86):l('M-9 26Q-2 33 9 26',ink,2.6))+
      tilt(P('M-10 -44Q-32 -80 -58 -63Q-39 -43 -10 -44',teal)+P('M-10 -44Q-6 -72 23 -70Q20 -52 -10 -44',mint)+
        l('M-48 -61L-10 -44L16 -66','#3c6144',1.8),9,3.2,-10,-44);
    const tail=tilt(p('M116 203Q23 216 22 132C22 94 62 95 66 132Q72 171 117 167Z','#ec742d')+
      P('M23 136Q21 103 43 106Q60 108 64 126Q45 119 23 136M27 157Q41 138 67 142L77 154Q55 156 42 182ZM59 195Q69 172 89 162L104 167Q85 181 81 202Z',coffee)+
      l('M31 121Q40 99 56 118','#ffcb74',3),-9,4,112,186);
    const pot=p('M207 158Q239 134 263 166Q292 211 244 211Q202 219 194 183L174 170L185 162L201 170Z',teal)+
      O(268,178,19,17,'none',outline(ink,10))+O(268,178,19,17,'none',outline(mint,5))+
      O(233,158,25,7,mint,outline())+C(233,149,5,gold,outline())+l('M208 178Q233 188 258 177',cream,3)+
      P('M232 192Q231 183 243 183Q243 192 232 192',mint);
    const cup=p('M-33 -16Q-32 22 0 22Q32 22 33 -16Z',milk)+O(0,-16,33,8,'#acdcd1',outline())+
      O(0,-15,27,5,'#957032')+l('M-27 -2Q0 11 27 -2',teal,4)+O(0,23,17,4,teal,outline());
    const steam=bob(l('M-8 -26C-16 -38 1 -38 -7 -52M7 -25Q4 -30 11 -39','#89b9a8',3,.9),4,-7,3.2);
    return shade()+tail+O(153,168,60,48,coffee,outline())+
      p('M135 142H173L197 202Q158 219 110 202Z','#639969')+l('M127 164L115 198M175 159L190 198','#b6d698',3)+
      shoe(115,209,.97,coffee)+shoe(186,209,.97,coffee)+
      T(f?154:144,f?85:83,1.04,tilt(head,f?6:-6,5,0,35),f?-6:8)+
      (f?bob(T(152,176,1.16,cup+T(0,-7,.72,steam))+paw(105,176,1,coffee,-35)+paw(200,176,1,coffee,35),0,-5,4.4)+
        bob(heart(253,89,1.18,9),4,-13,4)+star(54,63):
        T(135,197,.92,cup+steam)+paw(99,187,1,coffee,-26)+
        tilt(l('M193 170Q245 150 270 175',ink,26)+l('M193 170Q245 150 270 175',coffee,21)+
          pot+paw(276,177,.81,coffee,26),-16,5.2,183,165)+l('M179 166Q161 164 147 183','#b7721c',4)+star(254,114));
  }
  function shiba(g,f){
    const fur='#dc883b',wheat='#ffb44e',choco='#874834';
    const ears=p('M-63 -2Q-71 -68 -56 -69Q-46 -72 -20 -41Z',fur)+P('M-54 -22L-55 -58L-34 -34Z','#eb886a');
    const head=pair(ears)+O(0,0,70,55,fur,outline())+O(-4,-8,64,46,wheat)+
      P('M-66 9Q-49 17 -29 12Q2 -5 26 11Q53 17 65 9Q56 52 0 53Q-54 54 -66 9',cream)+
      pair(O(-31,-16,10,6,cream)+blush(-47,19,.93))+eye(-31,3,.77)+eye(31,3,.77)+
      p('M-17 25Q-10 48 0 42Q14 42 17 24Z',wine)+P('M-9 31Q0 26 9 31V42Q0 53 -9 42','#fa8582')+
      O(-10,20,14,10,cream)+O(10,20,14,10,cream)+l('M0 18Q-6 35 -22 23M0 18Q7 35 22 23',ink,2.6)+nose(0,13,1.26)+
      p('M-42 -35Q-40 -68 0 -68Q39 -66 43 -36Z','#427774')+C(0,-68,5,teal,outline())+
      p('M-49 -37Q13 -51 48 -36L55 -28Q38 -19 -49 -31Z',mint)+
      l('M-18 -45Q-13 -64 0 -66M23 -46Q15 -63 0 -66',navy,2)+C(0,-54,5,gold);
    const camera=B(-44,-23,88,50,9,navy,outline())+B(-43,-21,86,13,5,'#b3c8ca')+B(-21,-31,36,10,3,ink)+
      B(22,-27,13,6,3,rose,outline())+C(0,4,24,'#cddcdc',outline())+C(0,4,19,navy)+C(0,4,14,'#102031')+
      C(-5,0,8,teal)+C(-7,-3,4,milk)+C(6,11,3,sky)+C(-34,-14,4,gold);
    const photo=B(-38,-42,76,84,3,milk,outline())+B(-32,-36,64,58,2,sky)+C(11,-19,9,'#ffde6f')+
      P('M-32 3L-8 -15L32 10V22H-32Z',teal)+P('M-32 14L14 -5L32 6V22H-32Z',mint)+heart(0,31,.48,0);
    return shade()+tilt(p('M188 188Q231 189 243 158Q245 143 232 148Q216 176 208 143C236 101 300 141 262 188Q237 217 192 202',fur)+
      P('M222 205Q271 173 252 146Q285 180 222 205',cream)+l('M244 153Q249 185 218 183',choco,3),-8,2.9,203,191)+
      p('M124 133L101 197Q161 220 206 197L186 132Z',gold)+l('M121 132L151 178L187 131',ink,6)+
      shoe(122,210,.97,fur)+shoe(187,209,.97,fur)+
      T(154,88,1,tilt(head,f?7:-4,4,0,45),f?-8:3)+
      (f?T(178,172,.93,photo,12)+paw(211,184,.92,fur,27)+
        tilt(l('M112 169L80 140',ink,29)+l('M112 169L80 140',gold,24)+paw(74,128,1.07,wheat,-15,true),-20,2.6,111,164)+bob(heart(257,96,1,17),1,-10,3.5):
        bob(T(152,174,1.04,camera)+paw(107,180,1,wheat,-26)+paw(199,178,1,wheat,26),0,-7,3.7)+
        star(245,110,1.3)+star(270,86,.75)+pulse(joy(76,80,.9,-42),3));
  }
  function kitten(g,f){
    const coat='#59638f',shadow='#384566',glow='#8196b8';
    const ear=p('M-63 -3L-64 -58Q-63 -70 -52 -64L-19 -38Z',coat)+
      P('M-52 -20L-55 -54L-32 -35Z',pink)+P('M-53 -18L-54 -35L-47 -32L-43 -38L-39 -28',cream);
    const head=tilt(ear,7,3.9,-40,-30)+mirror(ear)+
      p('M-66 4Q-65 -48 0 -45Q68 -47 66 8Q70 51 0 51Q-66 51 -66 4',coat)+
      P('M-61 13Q-68 -42 0 -43Q33 -44 48 -28Q-12 -44 -61 13',glow)+
      P('M0 -10Q-6 12 -27 26Q-47 36 -59 23Q-40 49 0 49Q44 49 61 23Q43 36 27 26Q6 14 0 -10',milk)+
      pair(l('M-46 10L-79 4M-48 16L-77 21M-44 22L-69 33',ink,2)+blush(-38,14,.83)+
        P('M-61 -13L-46 -6L-64 -5M-44 -32L-29 -18L-35 -35',shadow))+
      O(-25,0,14,16,cream)+O(25,0,14,16,cream)+eye(-25,1,1.27,mint)+eye(25,1,1.27,mint)+
      (f?smile(0,24,.87):'')+p('M-7 16Q-5 12 7 16Q0 27 -7 16',pink,ink,1.6)+
      l('M0 20Q-3 31 -13 23M0 20Q5 30 13 23',ink,2.4)+
      T(7,-45,1,p('M-41 1Q-67 -15 -27 -25Q18 -38 44 -14Q64 6 24 10Z',wine)+
        P('M-43 -8Q-42 -20 4 -26Q29 -26 39 -12Q5 -20 -43 -8',rose)+
        p('M-41 0Q-3 -10 38 4L32 12Q3 3 -37 8Z','#e45350')+
        l('M0 -25Q-3 -32 4 -34',ink,5)+C(-32,-12,3,gold),11);
    const palette=p('M-24 16Q-55 13 -42 -9Q-32 -32 7 -34Q46 -34 42 -6Q39 17 20 11Q2 7 0 22Q-5 42 -24 16','#e1a968')+
      C(-16,10,8,cream,outline(ink,1.6))+C(-31,-6,7,rose)+C(-13,-19,7,gold)+C(9,-22,7,teal)+C(28,-9,7,navy);
    const brush=p('M-4 16L-4 -64H5L3 16Q0 22 -4 16',gold)+B(-5,-66,11,19,2,mint,outline())+
      p('M-5 -65Q-16 -76 -4 -99Q-2 -91 9 -84Q17 -73 5 -65Z',cream)+
      P('M-8 -77L-4 -95Q-2 -90 8 -83L10 -76L-3 -81Z',rose);
    const canvas=B(-51,-55,106,111,4,'#c6773e',outline())+B(-45,-50,94,96,3,cream)+
      O(-7,16,22,14,teal)+p('M-27 13L-32 -24L-15 -16Q0 -21 15 -16L31 -24L27 13Q0 33 -27 13',gold)+
      C(-13,-2,3,ink)+C(13,-2,3,ink)+l('M-6 5Q0 11 6 5',ink,2)+heart(22,-35,.67,13)+
      O(-26,30,9,5,cream)+O(16,30,9,5,cream);
    const x=f?111:161;
    return shade()+T(x,0,1,tilt(p('M-16 193Q-101 214 -96 148Q-86 110 -110 113Q-132 120 -118 147Q-130 226 -20 213',coat)+
      P('M-119 148Q-129 115 -110 114Q-96 114 -97 144Z',milk)+l('M-117 164L-98 160M-102 193L-90 182',shadow,7),6,4,-36,198)+
      O(0,167,55,45,coat,outline())+p('M-31 125L29 124L44 198Q0 211 -44 198Z','#da5c52')+
      l('M-26 144Q0 161 27 144M-24 160L-32 184',cream,3)+shoe(-28,209,.95,cream)+shoe(30,209,.95,cream)+
      T(0,93,1,tilt(head,f?-5:6,3.7,0,40),f?7:-6))+
      (f?T(225,153,1.03,canvas,6)+paw(173,167,.93,cream,-20)+
        tilt(l('M80 174L64 157',ink,22)+l('M80 174L64 157',coat,18)+paw(64,157,1,cream,-22,true),16,2,80,174)+star(242,52)+star(268,69,.66):
        T(124,180,1,palette,-9)+paw(88,181,.94,cream,-21)+
        tilt(l('M197 177L220 170',ink,24)+l('M197 177L220 170',coat,20)+T(225,166,1,brush,25)+paw(222,171,1,cream,16),-9,3.4,213,174)+star(49,71)+star(279,55,.62));
  }
  function owl(g,f){
    const violet='#57427b',heather='#8863a3',night='#362b5b',peach='#ffdc9b';
    const head=p('M-70 6Q-70 -9 -62 -22Q-78 -31 -77 -56Q-68 -45 -42 -41Q0 -55 42 -41Q68 -45 77 -56Q78 -31 62 -22Q70 -9 70 6Q67 61 0 59Q-67 60 -70 6',violet)+
      pair(P('M-73 -48Q-54 -31 -24 -36L-53 -18Q-69 -26 -73 -48',heather)+
        O(-30,8,35,38,peach)+O(-29,4,32,34,cream)+
        P('M-58 -21Q-28 -39 -4 -3Q-28 -22 -58 -21',night)+blush(-43,28,.72))+
      eye(-28,4,1.9,'#af6d20')+eye(28,4,1.9,'#af6d20')+
      pair(C(-29,6,26,'none',outline('#754126',4))+C(-29,6,26,'none',outline('#ffc752',2))+
        l('M-46 -5Q-43 -11 -37 -12',milk,3))+
      p('M-10 21Q0 9 10 21L0 34Z',gold)+P('M0 20L6 21L0 31Z','#dd7824')+
      (f?T(7,-44,1,p('M-36 -9H36V11Q0 -1 -36 11Z',night)+
        p('M-59 -15L-3 -30L58 -15L0 0Z',navy)+l('M0 -15L46 -12L49 17',gold,2.8)+
        tilt(p('M49 15L55 30L44 32Z',gold),17,3,49,15),7):'');
    const wing=p('M-42 145Q-78 123 -103 102Q-115 104 -102 126Q-118 124 -102 144Q-116 149 -93 162Q-74 172 -48 167Z',violet)+
      P('M-97 129Q-69 151 -52 149L-55 162Q-78 156 -97 129',heather)+l('M-101 126L-80 140M-101 144L-83 151',night,3);
    const book=p('M-79 -37Q-39 -39 0 -18Q34 -39 79 -37V19Q44 22 0 39Q-44 22 -79 19Z',teal)+
      p('M-72 -43Q-29 -45 0 -25Q31 -47 72 -43V14Q31 11 0 30Q-31 11 -72 14Z',cream)+
      l('M0 -23V28','#ba8753',2)+pair(l('M-58 -29L-15 -18M-58 -17L-18 -7M-58 -5L-31 1','#c59561',2.7))+
      P('M19 -33L26 -36L26 4L21 -1L18 7',rose);
    const scroll=B(-61,-15,122,30,10,cream,outline())+O(-56,0,7,15,peach,outline())+O(56,0,7,15,peach,outline())+
      B(-7,-15,14,30,2,wine)+P('M-7 6L-19 34L0 23L12 35L7 5',rose)+C(0,0,12,rose,outline())+C(0,0,7,gold);
    return shade()+T(160,0,1,O(0,158,64,58,violet,outline())+O(0,164,49,48,peach)+
      (f?pair(tilt(wing,27,3.2,-46,150)):'')+
      pair(shoe(-35,212,.87,gold)+l('M-41 214V221M-31 214V221','#a46127',2))+
      T(0,89,1,tilt(head,f?9:-7,4.1,0,31),f?-5:3)+
      (f?T(0,173,1,scroll,-9):T(0,183,.93,book)+
        pair(tilt(p('M-81 151Q-96 179 -73 192Q-46 196 -49 174Q-74 166 -81 151',violet)+
          l('M-80 174Q-75 184 -61 185M-76 166L-63 176',heather,3),-8,3.6,-75,157))))+
      pulse(joy(49,86,.75,-32),4)+star(252,54,1.12)+star(281,90,.63);
  }
  function otter(g,f){
    const bark='#955332',light='#c77c44',latte='#ffe3b1';
    const ear=C(-56,-22,19,bark,outline())+C(-55,-22,12,'#63342c')+O(-56,-20,9,5,pink);
    const head=pair(ear)+O(0,0,72,54,bark,outline())+O(-4,-7,66,44,light)+
      P('M-66 -11Q-57 -16 -45 -9Q-21 -31 0 -8Q18 -33 44 -10Q59 -18 68 -8Q73 51 0 52Q-62 52 -66 -11',latte)+
      pair(l('M-42 -20Q-34 -25 -25 -18',bark,3.4)+blush(-50,16,.84))+
      eye(-33,0,.85)+eye(33,0,.85)+
      (f?smile(0,24,1):O(0,29,6,8,ink))+
      pair(O(-10,17,17,13,cream)+C(-17,14,1.5,bark)+C(-13,20,1.5,bark)+C(-21,19,1.4,bark)+
        l('M-22 18L-54 13M-22 22L-50 26',ink,1.7))+nose(0,10,1.36)+
      (f?T(0,-47,1,p('M-30 -2V-21H30V-2Z',navy)+B(-41,-5,82,10,5,navy,outline())+B(-31,-13,62,7,1,rose),-8):
        l('M-70 0C-78 -84 77 -88 70 0',ink,9)+l('M-71 -7C-69 -81 70 -82 70 -7',mint,4)+
        pair(B(-79,-15,20,40,9,teal,outline())+B(-82,-10,10,29,4,mint,outline())));
    const uke=p('M-1 0Q-5 -30 -31 -32Q-46 -32 -53 -27Q-95 -38 -95 0Q-95 40 -52 27Q-43 34 -24 32Q-4 32 -1 0','#d45e2c')+
      O(-66,0,24,29,gold)+O(-36,0,24,25,'#f4a136')+B(-37,-9,110,18,3,'#5c3731',outline())+
      C(-43,0,13,ink,outline(cream,2.5))+B(-77,-12,7,24,2,bark)+
      B(61,-12,29,24,4,'#f5a94a',outline())+
      R(4,i=>C(69+(i%2)*12,i<2?-14:14,3.7,gold,outline(ink,1.5)))+l('M-74 -4H81M-74 0H81M-74 4H81',cream,1.1);
    const note=T(0,0,1,O(-7,0,8,5,navy)+O(11,-6,8,5,navy)+P('M-2 0V-22L18 -28V-7H15V-20L1 -16V0Z',navy),11);
    return shade()+tilt(p('M134 208Q57 230 23 193Q21 186 30 187Q78 200 119 167Z',bark)+
      P('M28 190Q69 205 106 182Q89 206 49 201',light),6,4.7,117,196)+
      O(157,168,56,47,f?navy:light,outline())+O(157,169,35,42,latte)+
      shoe(117,209,1,bark,-9)+shoe(195,209,1,bark,12)+
      T(155,86,1,tilt(head,f?-8:9,4.6,0,40),f?6:-5)+
      (f?T(157,143,1,p('M0 0Q-36 -23 -24 12Q-22 18 0 3Q29 20 26 -8Q26 -16 0 0',rose)+C(0,0,8,wine,outline()))+
        tilt(l('M198 167L235 134',ink,24)+l('M197 167L235 134',bark,19)+l('M226 149L265 72',ink,5)+
          l('M235 132L265 72',cream,2.4)+paw(234,137,.96,light,20),19,2,194,167)+
        tilt(l('M113 166L82 142',ink,24)+l('M113 166L82 142',bark,19)+paw(74,133,.95,light,-30,true),-19,2.3,113,166):
        T(167,170,1,uke,-17)+paw(220,159,.9,bark,29)+tilt(paw(114,172,1.03,light,31),26,1.65,89,156))+
      bob(T(50,84,.91,note,-16),4,-16,3.6)+bob(T(247,55,.72,note,26),7,-10,4.3)+star(84,37,.62);
  }
  function penguin(g,f){
    const arctic='#1d3555',blue='#28587a',orange='#f58a24';
    const glass=O(-30,0,28,20,ink)+O(-30,0,26,18,'#d8842f')+O(-30,0,22,15,arctic)+O(-30,0,19,13,sky)+
      P('M-48 -3Q-40 -15 -25 -12L-40 10L-46 7ZM-22 -11L-17 -9L-34 12H-39Z','#b2f4ef');
    const head=O(0,0,68,59,arctic,outline())+O(-7,-6,59,50,blue)+
      P('M0 -7C-28 -52 -74 -4 -51 32Q-36 51 0 51Q36 51 51 32C74 -4 28 -52 0 -7',milk)+
      pair(blush(-40,22,.8))+eye(-23,7,.99,blue)+eye(23,7,.99,blue)+
      (f?smile(0,21,1):O(0,25,13,7,orange,outline()))+p('M-19 19Q0 0 19 19Q0 29 -19 19',gold)+
      l('M-6 16L-3 15',cream,2.4)+T(0,-31,1,B(-64,-7,128,14,5,'#804329',outline())+pair(glass),-4);
    const plane=p('M-119 0L-72 -23L95 -17L113 -51L128 -53L128 8Q48 47 -71 40Q-115 30 -119 0','#c14c34')+
      P('M-116 2L-73 -20L97 -14L112 -29L116 -8Q49 25 -111 14',rose)+
      p('M-63 7L55 17L70 33L-67 30L-89 25Z',gold)+
      p('M-105 -10L-73 -22V39Q-115 34 -115 14Z',gold)+C(-110,9,11,ink)+
      tilt(O(-116,-10,5,25,navy)+O(-116,28,5,25,navy)+C(-116,9,8,gold,outline()),16,.91,-116,9)+
      T(73,-2,.64,P('M0 -17L5 -5L17 -4L7 5L10 17L0 10L-10 17L-7 5L-17 -4L-5 -5Z',cream));
    const wing=p('M198 134Q240 131 265 102C275 148 242 181 197 169Z',arctic)+P('M216 147Q243 140 260 119Q237 150 216 147',blue);
    const pilot=O(156,158,53,f?25:59,arctic,outline())+O(152,166,39,f?11:45,milk)+
      (f?'':tilt(p('M176 142Q218 117 278 148L261 161L275 177Q237 149 173 158Z',wine)+
        l('M226 140L224 154M237 143L234 157',cream,3),9,3.3,190,149))+
      T(155,86,1,tilt(head,5,3.5,0,45),f?-6:3)+
      p('M106 123Q163 150 207 121L201 143Q157 167 109 143Z',rose)+l('M132 137L129 148M144 140L141 151',cream,4);
    return shade(160,f?126:87)+(f?bob(T(0,0,1,pilot+T(163,161,1,plane,-6)+O(176,143,15,12,blue,outline())),2,-8,3.8):
      shoe(127,209,1.24,gold,-9)+shoe(185,209,1.24,gold,11)+pilot+tilt(wing,-23,3.1,198,147)+
      T(79,157,1,p('M-57 -33L51 -4L1 1L-19 27L-20 1Z',milk)+P('M-52 -30L1 1L-18 23L-20 0',sky)+
        l('M-52 -30L-3 0L-16 23',navy,1.8),-4)+O(106,162,20,15,blue,outline()))+
      star(53,78,.92)+star(264,61,.63)+pulse(joy(248,79,.78,27),3);
  }
  function rabbit(g,f){
    const fur='#fff5e7',peach='#f6cbac';
    const ear=p('M-50 -29C-87 -121 -34 -146 -21 -33Z',fur)+
      P('M-47 -31C-76 -121 -38 -112 -31 -35Z',pink)+l('M-54 -89L-52 -80',milk,3);
    const head=tilt(ear,-10,3.4,-41,-32)+mirror(tilt(ear,6,4.6,-41,-32))+
      O(0,2,66,51,peach,outline())+O(-2,-2,62,48,fur)+
      eye(-26,2,.95)+eye(26,2,.95)+pair(blush(-41,17,1.05))+
      (f?smile(0,24,.74):'')+l('M-12 19Q-4 27 0 17Q8 27 13 18',ink,2.5)+
      p('M-6 13Q0 9 6 13Q0 23 -6 13',rose,ink,1.5)+
      T(0,-38,1,p('M-26 6V-11C-57 -24 -32 -53 -16 -43Q-3 -61 13 -44Q44 -49 33 -22L24 -13V6Z',milk)+
        l('M-12 -28L-10 -14M12 -29L10 -14','#e4c6ac',2.5)+B(-28,-11,54,15,4,rose,outline()),-5);
    const cake=B(-55,-23,110,48,10,'#d47d39',outline())+B(-54,2,108,8,0,cream)+
      p('M-56 -20Q-56 -36 0 -36Q56 -36 56 -20V-7Q51 2 46 -6L44 -14Q37 -8 33 -13Q31 6 22 1Q18 -2 17 -12Q4 -4 0 -12Q-8 -10 -12 -13Q-14 5 -22 2Q-27 1 -27 -12Q-35 -5 -42 -11Q-51 0 -56 -9Z',milk)+
      R(3,i=>T((i-1)*31,i===1?-36:-29,.94,p('M0 10Q-22 -13 0 -16Q22 -13 0 10',rose)+
        P('M-11 -18L-1 -14L0 -22L4 -14L14 -16L0 -9Z',teal)+C(-4,-7,2,cream)))+
      B(-65,23,130,8,4,mint,outline());
    const bowl=p('M-60 -14Q-56 30 0 31Q54 30 60 -14Z',teal)+O(0,-14,60,12,mint,outline())+
      O(0,-13,54,8,cream)+l('M-48 0Q-10 16 48 0',mint,4)+heart(0,12,.7,0);
    return shade()+O(157,170,52,42,rose,outline())+shoe(120,209,1,fur)+shoe(190,209,1,fur)+
      T(156,108,.91,tilt(head,f?4:-4,4.1,0,34),f?-4:4)+
      (f?T(155,192,.83,cake)+paw(101,200,.82,fur,-27)+paw(209,200,.82,fur,26)+
        bob(heart(247,79,.94,17),3,-12,4)+star(59,91):
        T(147,186,1,bowl)+paw(90,177,.95,fur,-18)+
        tilt(l('M178 174L223 144',ink,5)+l('M207 156L240 133',ink,12)+l('M207 156L240 133',gold,8)+
          paw(217,152,1,fur,33),-14,2.2,210,158)+star(257,120)+star(67,72,.73));
  }
  const frame=(fn,s=.92,y=14)=>(g,f,o)=>T(fix(160*(1-s)),y,s,fn(g,f,o));
  return {
    fox:{name:'霞光邮差',en:'FOX POST',title:'小狐来信',tail:'拆开信封',ink:'#572926',accent:'#9f4024',colors:['#fff8e8','#ffe8cd','#f8c198'],draw:frame(fox)},
    redpanda:{name:'茶山小熊',en:'TEA TIME',title:'春茶初沏',tail:'捧杯小憩',ink:'#293d2d',accent:'#376447',colors:['#fffdec','#e9f1cf','#c0e0ba'],draw:frame(redpanda,.89,21)},
    shiba:{name:'柴犬出游',en:'ON THE ROAD',title:'柴犬摄影师',tail:'旅途留影',ink:'#233f4d',accent:'#286276',colors:['#fffaf2','#e0f1f4','#c4e3eb'],draw:frame(shiba)},
    kitten:{name:'画室奶猫',en:'CAT ATELIER',title:'调色盘与画笔',tail:'猫咪自画像',ink:'#433555',accent:'#72497c',colors:['#fff6f2','#f9e2e8','#e2cfef'],draw:frame(kitten,.88,21)},
    owl:{name:'书林夜读',en:'NIGHT OWL',title:'翻开故事书',tail:'毕业卷轴',ink:'#302456',accent:'#594489',colors:['#fbfaff','#ece9ff','#d3caf1'],draw:frame(owl)},
    otter:{name:'溪畔乐团',en:'RIVER BAND',title:'水獭弹琴',tail:'乐团指挥',ink:'#392913',accent:'#945029',colors:['#fffded','#fff0cd','#ffe3a0'],draw:frame(otter)},
    penguin:{name:'极地飞行',en:'SKY PILOT',title:'纸飞机试航',tail:'飞越极地',ink:'#183153',accent:'#225386',colors:['#f1fcff','#d9f4ff','#b6dfef'],draw:frame(penguin)},
    rabbit:{name:'兔子烘焙',en:'BUNNY BAKERY',title:'奶油搅拌中',tail:'草莓蛋糕出炉',ink:'#4c2633',accent:'#98415b',colors:['#fff9e9','#ffebe7','#ffd7d1'],draw:frame(rabbit,.9,19)}
  };
})();
