// 六组物件共用 art.js 的几何与 SMIL 工具。材质由局部色块和高光构成，每幅图都能独立静态显示。
const objectEditions = (() => {
  const c=circle, b=box, e=oval, p=path, l=line, G=group, R=repeat;
  const white='#ffffff', night='#10162b', round='stroke-linecap="round" stroke-linejoin="round"';
  const a=v=>'opacity="'+v+'"';
  const swing=(body,at,low,high,d)=>'<g>'+move('rotate',low+' '+at+';'+high+' '+at+';'+low+' '+at,d,true)+body+'</g>';
  const cast=(x,y,w,h,color='#161c40')=>e(x,y,w,h,color,a(.06))+e(x,y,w*.78,h*.73,color,a(.09))+e(x,y,w*.56,h*.51,color,a(.14));
  const spark=(x,y,s,ink)=>place(x,y,s,p('M0-13Q1-1 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13',ink));
  const screw=(x,y,r)=>place(x,y,r,c(0,0,1,'#26303e')+c(.05,-.12,.78,'#d5e4eb')+l('M-.36.31L.36-.45','#3d5166',.36));
  function prismArt(g,foot,open){
    // 三组切面分别接收冷天光、底面反射和背光。以同一斜率投影八个棱块。
    const sky=open?'#688ae6':'#94edff', edge=open?'#6761e8':'#b4b3ff';
    const hues=[
      ['#74f5ff','#2797e6','#3455bb','#4854f2','#c2faff'],
      ['#b3c6ff','#7953ec','#322296','#ec73fc','#f9d3ff'],
      ['#c09dff','#9b5cfc','#463ed5','#6bceff','#fbdeff'],
      ['#80fcf3','#28c4db','#354bd6','#3b80ff','#dbffff']
    ];
    const block=(i,j,k)=>{
      const [top,left,right,light,ice]=hues[(i+2*j+3*k)%4];
      const art=p('M0 0L45 22V68L0 90L-45 68V22Z',right,stroke('#6d78ea',1.2))+
        p('M-45 22L0 44V90L-45 68Z',left)+p('M0 0L45 22L0 44L-45 22Z',top)+
        p('M-44 23L0 44L45 22L38 31L0 52L-36 31L-39 63L-44 68Z',ice,a(.7))+
        p('M0 52L39 30L43 63L6 82Z',light,a(.54))+
        p('M-39 30L-7 48L-2 86L-38 64Z',right,a(.42))+
        p('M-44 68L-5 58L0 89L-12 76Z M0 89L31 44L44 68Z',ice,a(.28))+
        p('M-39 20L-3 3L28 15L5 19L-7 26L9 34L0 40Z',white,a(.34))+
        p('M-43 23L-29 26L-11 8L-1 3L-33 28L-43 49Z M6 47L36 32L6 57Z',white,a(.44))+
        l('M-45 22L0 44L45 22M0 44V89M-45 22L0 0L45 22','#eeffff',1.8,.94,round)+
        l('M-43 52V67L-27 75M1 88L43 67V45',ice,1.4,.85)+
        l('M-9 39L0 44L10 39M0 44V57',white,2.5,.91,round);
      const d=foot?46:49, x=160+(i-j)*d,y=(foot?20:33)+(i+j)*d*22/45+k*(foot?47:52);
      return place(x,fix(y),1,(!foot&&i===1&&j===0&&k===0)?G('translate(17 -18)',bob(art,5,-13,4.4)):art);
    };
    const crystal=R(2,k=>R(4,t=>block(t%2,Math.floor(t/2),1-k)));
    const shard=(x,y,s,clr)=>place(x,y,s,bob(
      p('M0-14L10 0L0 17L-10 0Z',clr)+p('M0-14L10 0L0 3Z','#f7f3ff')+p('M0 3L0 17L-10 0Z','#4749c8')+p('M0-14L-10 0L0 3Z','#a6ebff'),0,-9,3.5+s));
    const base=p('M45 175L160 126L275 175V186L160 237L45 186Z','#312480')+
      p('M45 175L160 226V237L45 186Z','#5046c2')+p('M45 175L160 126L275 175L160 226Z','#8397ff',stroke('#caebff',1.4))+
      p('M61 175L160 132L259 175L160 217Z','#28296f')+
      pulse(l('M45 181L160 232L275 181','#83ffff',2.6),3);
    return cast(159,foot?207:221,105,14)+
      c(280,38,3,sky)+
      shard(36,155,.92,'#748aff')+shard(275,116,.7,'#fc91ef')+shard(91,38,.49,'#b255fc')+
      (foot?base+crystal:bob(crystal,0,-8,5.8))+
      pulse(spark(68,76,.94,sky)+spark(251,153,.78,sky)+spark(133,37,.53,white),2.9)+
      pulse(spark(189,114,1.2,white)+spark(273,54,.61,edge)+spark(41,110,.44,edge),4.2);
  }

  function capsuleArt(g,foot,open){
    const outline='#405476',orange='#ff6727',hot='#ffbe61',ice='#bde6fc';
    const rivets=R(10,i=>G('rotate('+36*i+')',c(0,-34,1.45,'#95abc8')));
    const glass=c(0,0,41,'#7998b8')+c(0,-2,40,'#effaff')+c(0,0,37,'#31435e')+rivets+
      c(0,0,31,'#0b142b',stroke('#719ab9',1.5))+c(0,0,28,'#123569')+
      p('M-28-1A28 28 0 0 1 26-10Q-4-6-23 16Z','#1c568d')+
      p('M-26 10Q-13 17 25-12Q31 4 19 20Q7 29-6 27Q-21 24-26 10','#090f24')+
      p('M-27 5Q-12-16 19-20Q10-31-10-25Q-25-20-27 5',ice,a(.8))+
      l('M-19-11Q-10-22 3-22',white,3.3,.96,round)+l('M-14 21Q5 28 17 17','#5794fc',1.9)+
      pulse(spark(10,6,.51,'#b5fdff')+c(-12,2,1.3,white),3.2);
    const legs=R(2,i=>G(i?'translate(320) scale(-1 1)':'translate(0)',l('M110 148L72 207M124 173L78 199','#26344c',8,1,round)+
      l('M110 148L72 207M124 173L78 199','#9faec0',3.5)+b(58,207,32,7,3,outline)+b(61,206,27,3,1.5,orange)+c(104,157,6,'#fff8ec',stroke(outline,1.8))));
    const fire=R(3,i=>place(130+30*i,169-Math.abs(i-1)*2,i===1?1.23:.86,
      '<g>'+move('scale','1 .74;.79 1;1 .74',.65+i*.09,true)+p('M-12 0Q-11 32 0 49Q11 32 12 0Z','#ef6c2e')+
      p('M-9 0Q-9 22 0 41Q9 22 9 0Z',hot)+p('M-5 0Q-5 17 0 25Q5 17 5 0Z','#fff6c4')+'</g>'));
    const shell=(foot?legs:fire)+
      b(107,145,106,25,10,'#253451')+b(110,167,100,7,3,outline)+R(3,i=>b(117+i*30,167,26,9,2,'#2c3447')+b(119+i*30,171,22,3,1,'#abbecc'))+
      l('M221 119L246 40M98 133L82 85','#4e6377',3.8)+c(246,40,5,orange)+pulse(c(246,40,2.8,'#fff4bc'),1.6)+
      p('M114 54Q124 26 144 24H176Q196 25 206 54L231 132Q237 149 221 156C192 165 129 165 99 156Q83 149 89 132Z','#748dae',stroke(outline,2))+
      p('M114 54Q124 26 144 24H176Q196 25 206 54L217 113Q223 143 196 146H106Q83 148 89 132Z','#cedce9')+
      p('M115 54Q124 26 145 25H169Q183 27 187 51L195 105Q200 135 162 136H114Q91 132 102 98Z','#f9faf7')+
      p('M114 54Q124 26 144 24H176Q195 24 205 52Q158 63 114 54Z','#cd4326')+
      p('M114 54Q124 26 144 24H171Q179 24 187 54Q158 60 114 54Z',orange)+
      p('M121 48Q133 25 147 26H151Q134 38 133 51Z','#ffa655')+e(159,24,22,4.5,outline)+e(159,23,18,3,'#b8cede')+
      b(146,15,26,9,3,'#3b5269')+b(148,14,16,8,2,'#f4fbff')+
      l('M111 64Q165 71 207 59M97 110L94 125Q163 146 226 122L222 107','#5a7296',1.4,.6)+
      l('M124 59L117 79M119 113L115 132M199 68L211 105M185 125L188 135','#647997',1.6,.78)+
      p('M88 132Q161 151 231 132L231 142Q163 163 88 142Z','#29344b')+
      p('M90 133Q106 137 121 139L123 148L91 142Z','#647b92')+
      R(13,i=>b(104+i*9,138+fix(6*Math.sin(i*Math.PI/12)),4,4,1,i%3===0?hot:'#8299a7'))+
      p('M90 145Q160 165 230 145L226 151Q158 171 95 151Z',orange)+
      G('translate(151 98) scale(.88 .89)',glass)+
      R(4,i=>l('M201 '+(86+i*6)+'l9 -2',outline,2.6,.9,round))+
      p('M99 103L112 61L116 62L106 97Z',white);
    const orbit=c(25,173,4,'#5571a1')+c(294,82,3,orange);
    const ground=p('M21 213Q119 152 297 214Q149 254 21 213Z',open?'#c8dae9':'#acbed7')+
      p('M21 213Q100 172 210 202L139 210L152 229Q77 230 21 213Z','#d9e4ef')+
      e(224,217,26,5,'#7f98b3')+e(221,219,22,3,'#b6c8da')+e(76,217,15,3,'#9fb7ce')+cast(158,207,91,11);
    return orbit+(foot?ground+shell:G('rotate(29 160 120)',bob(shell,0,-10,4)))+
      pulse(spark(70,51,.9,'#527cb1')+spark(254,157,1,orange)+spark(40,127,.5,outline),3.4);
  }

  function arcadeArt(g,foot,open){
    const black='#0b0e26',violet='#4747a7',coral='#ff5177',mint='#55f6f2',cream='#fff5ad',blue='#90b5ff';
    // 屏内动画限定在玻璃曲面范围中，不依靠裁剪蒙版。
    const sunset=c(71,34,26,'#ff974a')+p('M46 29Q48 8 71 8Q90 8 96 29Z','#ffe374')+
      R(4,i=>b(43,31+i*6,56,i+1,0,'#562461'))+
      p('M7 43L17 36L24 39L37 28L63 48L76 45L82 46L108 26L124 39L134 35V69H7Z','#744dca')+
      p('M7 49L31 38L60 50L71 46L83 49L111 35L134 46V70H7Z','#231945')+
      l('M7 51H134M7 56H134M7 64H134M71 51V69M64 51L38 69M78 51L104 69M56 51L7 66M86 51L133 66',coral,1,.87)+
      bob(p('M51 51H55V47H59V43H63V39H68V35H74V39H79V43H83V47H87V51H91V54H79V51H63V54H51Z',white)+
      p('M59 51L71 44L83 51V54H59Z',mint)+pulse(p('M62 54H69V61H65V58H62ZM73 54H80V58H77V61H73Z','#ffbf50'),.67),8,-9,3.1);
    const award=b(13,10,116,56,9,'#1d1940')+
      R(4,i=>spark(27+(i%2)*86,22+Math.floor(i/2)*27,.5,i%3?coral:mint))+
      bob(l('M54 22H43V32L50 39H62M88 22H99V32L92 39H80','#ffb445',5)+
        p('M54 16H88V33H84V38H79V43H74V50H83V55H89V60H53V55H59V50H68V43H63V38H58V33H54Z','#ffad3d')+
        p('M54 16H80V35H74V40H63V37H58V33H54Z','#ffe684')+
        p('M70 20L73 25L80 26L75 30L77 36L70 33L64 36L65 30L61 26L67 25Z',white)+b(53,55,36,4,0,cream),0,-5,2.6);
    const display=G('translate(10 37)',b(-5,-4,151,86,13,'#534986')+b(-4,-3,151,85,13,black)+b(3,3,135,72,10,'#141239')+
      b(7,6,127,64,8,'#3f215c')+(foot?award:sunset)+
      R(10,i=>b(8,10+i*6,124,1,0,black,a(.22)))+
      p('M9 18Q10 8 20 8H74L15 57Q9 58 9 51Z',white,a(.12))+
      l('M9 59V19Q10 9 20 8H119',mint,1.5,.69,round)+l('M27 70H123Q134 70 134 60V31','#de77ff',1.7,.78));
    const stick=G('translate(55 130)',e(0,0,18,6,black)+e(0,-1,13,4,'#8887bd')+
      swing(b(-4,-25,8,25,3,'#1c1c43')+b(-3,-24,3,23,1,white)+c(0,-27,13,'#991f56',stroke(black,1.6))+
      c(-1,-29,11,coral)+e(-4,-33,4,2.9,'#ffd0b8'),'0 0',foot?-9:-21,foot?0:13,3.4));
    const button=(x,y,color)=>place(x,y,1,e(0,0,10,5,black)+bob(b(-8,-4,16,4,1,'#64448a')+e(0,-4,8,4,color)+e(-2,-5,4.6,1,white,a(.75)),0,2.6,1.1+x/280));
    const unit=p('M64 33L122 9Q126 7 133 8L282 25L279 53L266 67L261 140L268 154L262 182L258 199L202 228L177 217L188 85Z','#202054',stroke('#0c1530',2))+
      p('M64 33L122 9Q126 7 133 8L282 25L220 49Z','#9293e1')+p('M79 31L127 12L264 26L220 43Z','#7168c2')+
      p('M224 51L282 26L279 51L226 77Z','#6359b9')+
      l('M228 57L276 36M228 64L276 43',coral,3.4)+
      p('M210 111L263 75L260 138L220 170Z','#2e2f73')+
      p('M212 130L247 91L241 118L259 107L223 152L230 126Z',coral)+
      l('M214 217L252 197L256 171L264 161',mint,2)+
      R(4,i=>l('M231 '+(174+i*5)+'l16 -8','#080e24',2.4,1,round))+
      G('matrix(1 .103 -.086 1 64 32)',
        b(0,0,162,178,6,black,stroke(blue,1.8))+b(1,1,160,31,4,violet)+b(6,5,150,22,3,'#141339')+
        R(4,i=>p('M'+(12+11*i)+' 9h7l-6 14h-7Z',i%2?mint:coral)+p('M'+(106+11*i)+' 9h7l6 14h-7Z',i%2?coral:mint))+
        pulse(p('M59 20L66 11L73 20L80 11L87 20L94 11L101 20', 'none',stroke(cream,4)),2.7)+display+
        p('M0 117H162L153 137H-10Z','#928adc',stroke('#ddccff',1.3))+
        p('M-10 137H153V152H-10Z','#3e3b83')+b(-10,138,163,4,1,coral)+
        b(14,153,120,24,1,'#312d63')+b(64,154,27,22,2,black)+b(68,158,17,6,2,coral)+b(72,160,9,2,1,black)+
        R(4,i=>l('M'+(24+i*8)+' 158v12M'+(102+i*8)+' 158v12','#080e24',4,.95,round))+
        button(96,129,coral)+button(122,126,cream)+button(16,126,mint)+stick);
    const tag=(x,y,s,theta)=>place(x,y,s,bob(c(4,1,19,'#ca5d27')+c(0,0,19,'#ffe68a',stroke('#bd6a32',1.2))+
      c(0,0,15,'#ee9140',stroke(cream,2))+p('M0-11L3-4L11-3L5 2L7 10L0 6L-7 10L-5 2L-11-3L-3-4Z',cream),0,-10,3.7),theta);
    return cast(154,214,125,16)+unit+(foot?tag(251,191,1.17,24)+tag(45,105,.77,-23):tag(55,166,1.1,-17))+
      pulse(spark(35,75,.83,open?violet:mint)+spark(272,91,.74,coral)+spark(246,19,.58,open?violet:cream),3);
  }

  function tourbillonArt(g,foot,open){
    const black='#110f17',gold='#df9f54',sparkle='#fff0bd',bronze='#85421c',steel='#53606a',brass='#bd7337';
    // 同心表壳和斜切反光保持固定。轮齿绕自己的轴心转动，摆轮来回振荡。
    const bezel=r=>place(0,0,r/100,
      c(0,0,100,bronze)+c(0,-1,99,gold)+p('M-98 14A99 99 0 0 1 81-58L27-12L-55 82Z',sparkle)+
      p('M-39-92A99 99 0 0 1 77-63L2-19Z M-90 40A99 99 0 0 0-40 91L-26 7Z',brass)+
      p('M-98-10A99 99 0 0 1-61-78L-42-12Z M85-51A99 99 0 0 1 92 36L43 0Z',white,a(.58))+
      c(0,0,97,'none',stroke('#ffdf96',1.8)+' '+a(.61))+
      c(0,0,93,black)+c(0,0,91,'#5e3829')+c(0,0,89,'#201c22')+
      l('M-92-35A99 99 0 0 1-56-81M86 48A99 99 0 0 1 60 79',white,2.4,.94)+
      l('M-93 0A93 93 0 0 0 78 50',sparkle,1.6,.9));
    const gem=(x,y,r)=>place(x,y,r,c(0,0,1,'#5d2b22',stroke('#f2b563',.24))+c(0,.06,.69,'#9c1e43')+c(-.16,-.25,.32,'#fddfc0'));
    const gear=(x,y,r,reverse,duration)=>{
      const tooth=p(R(20,i=>[[-4,-40],[-3,-50],[3,-50],[4,-40]].map(([x,y],k)=>{
        const m=Math.cos(rad(i*18)),n=Math.sin(rad(i*18));
        return (k?'L':'M')+fix(x*m-y*n)+' '+fix(y*m+x*n);
      }).join('')+'Z'),gold);
      const wheel=tooth+c(0,0,41,bronze)+c(0,0,40,gold)+c(0,0,33,black)+
        l('M-38 0A38 38 0 0 1 27-27M38 0A38 38 0 0 1 6 37',sparkle,2.6)+
        R(5,i=>G('rotate('+(72*i)+')',p('M-4 0L-2-34H4L5 0Z',gold)+l('M-3-6L-1-33',sparkle,1.2)))+
        c(0,0,12,brass,stroke(sparkle,1.5));
      return place(x,y,fix(r/50),rotate(wheel,duration,reverse?-360:360)+gem(0,0,7));
    };
    const balance=bezel(36)+rotate(
      R(3,i=>G('rotate('+(120*i)+')',p('M-5 0L-2-31H3L5 0Z',steel)+l('M-2-8L0-31',sparkle,1.6)))+
      c(0,0,26,'none',stroke('#d7c992',1.8))+
      swing(c(0,0,20,'none',stroke(gold,4))+l('M-18-3L18 3M0-20V20',gold,3)+
        p('M-9-23H9V-17H-9ZM-9 17H9V23H-9Z',sparkle),'0 0',-41,41,.9)+
      c(0,0,12,black,stroke(steel,2))+c(0,0,8,'none',stroke(steel,1.8)),11)+gem(0,0,5);
    const dial=bezel(100)+
      l(R(60,i=>i%5?'M'+fix(86*Math.sin(rad(6*i)))+' '+fix(-86*Math.cos(rad(6*i)))+'L'+fix(82*Math.sin(rad(6*i)))+' '+fix(-82*Math.cos(rad(6*i))):''),gold,1.6)+
      R(12,i=>G('rotate('+i*30+')',p('M-3-86H3L1-69H-1Z',sparkle)+p('M3-86L1-69L0-70V-86Z',gold)))+
      c(0,0,67,black,stroke('#967257',1.6))+
      gear(-31,-23,29,false,13)+gear(20,-29,26,true,13)+gear(39,4,14,false,13)+
      p('M-68 2Q-28-5-28-49L-16-57Q-8-31-37-1L-26 28L-39 40Z M14-57L29-52Q8-20 47-7L54 2Q22 4 12-22L-2-5L-9-14Z',steel,stroke('#dfc49a',1.7))+
      screw(-39,7,4)+screw(18,-39,4)+place(0,32,.91,balance)+
      p('M-6 0L-40-26L-43-34L-34-32L4-4Z',gold,stroke(black,1.2))+l('M-3-3L-38-30',sparkle,2.9)+
      p('M-6-1L48-39L58-39L54-30L1 7Z',gold,stroke(black,1.2))+l('M0 0L51-34',sparkle,2.7)+
      rotate(l('M0-73V19','#ff8051',1.8)+c(0,19,3,'#ff8051'),60)+
      c(0,0,9,brass,stroke(sparkle,2))+gem(0,0,5)+
      p('M-84-22A87 87 0 0 1 29-82L-59 64Q-87 36-84-22M41-76L52-70L-39 77L-50 71Z','#efecff',a(.075));
    const crown=b(95,-7,18,14,3,bronze)+b(107,-14,17,28,4,gold,stroke(bronze,2))+R(7,i=>l('M108 '+(-11+i*3.6)+'h15',i<3?sparkle:bronze,1.7));
    const rim=G('translate(159 120) rotate(-13) scale(.93 1)',c(8,7,100,bronze)+c(4,4,101,brass)+crown+dial);
    const exploded=G('translate(173 136) scale(1 .88)',bezel(88)+gear(37,-18,35,true,12)+gear(-27,-19,35,false,12)+
      p('M-64-31L-36-44L-3 15L58-42L65-20L7 48L-6 49Z',steel,stroke(gold,3))+
      screw(-38,-32,5)+screw(46,-17,5)+screw(-3,30,6))+
      G('translate(118 90) scale(2 1.78)',bob(balance,0,-6,4.2))+
      G('translate(251 158)',gear(0,0,43,false,14));
    return cast(161,219,109,14)+

      (foot?exploded:rim)+pulse(spark(80,61,1.24,white)+spark(246,176,.77,sparkle)+spark(45,111,.54,gold),4);
  }

  function cassetteArt(g,foot,open){
    const bone='#fff9e5',orange='#fa5e2b',amber='#feb74c',teal='#146c71',black='#1c202c',silver='#a1aeb6';
    const reel=(x,r,reverse)=>G('translate('+x+' 53)',
      c(0,0,r,'#130f14',stroke('#605750',1.6))+c(0,0,r-4,'#2f2826')+c(0,0,15,bone)+
      rotate(c(0,0,12,black)+R(6,i=>G('rotate('+(i*60)+')',b(-2,-13,4,6,1,bone)))+
      c(0,0,5,silver)+p('M-2-3L3-1L-1 4Z',black),reverse?5:8));
    const tape=b(0,7,196,124,10,'#403136')+b(0,0,196,124,10,black,stroke('#4d4341',1.8))+
      b(9,7,178,88,6,bone)+
      R(3,i=>b(9,47+i*12,178,12,0,[amber,orange,teal][i]))+
      b(15,13,19,20,1,black)+p('M18 30L23 16H27L32 30H29L28 27H22L21 30ZM23 24H27L25 18Z',bone,'fill-rule="evenodd"')+
      l('M43 17H177M43 26H150','#736c63',1.7)+b(45,34,106,39,17,black,stroke(bone,3))+
      b(68,41,60,24,6,'#6d7172')+R(5,i=>b(86+i*6,46,2,i===2?12:7,1,bone))+
      reel(65,19,foot)+reel(131,19,!foot)+
      p('M28 122L37 97H159L168 122Z','#45414a',stroke('#0e1419',1.5))+
      R(2,i=>c(49+i*98,112,6,black)+b(69+i*48,107,10,10,3,black))+
      R(4,i=>screw(6+i%2*184,6+Math.floor(i/2)*112,3.4))+screw(98,91,3.2)+
      l('M16 2H178Q193 2 193 13M14 98H30M170 98H183','#a6aeb9',1.4,.87,round);
    const cable=l('M219 132C301 117 328 23 251 33C178 43 300 193 233 208Q219 211 206 197',black,4.4)+
      l('M233 134C278 133 272 226 298 189Q313 162 266 142',black,4.2);
    const bud=G('rotate(23)',b(-5,3,10,27,4,black)+b(-4,7,3,17,1,silver)+e(0,0,15,17,black)+e(-4,-3,14,15,silver)+
      e(-8,-4,10,11,bone)+e(-11,-4,6,8,black)+e(-11,-4,3,6,'#515868')+l('M5-10Q14 0 6 9',orange,2.7));
    const player=G('matrix(1 -.091 .052 1 30 59)',
      p('M5 1L30-22H226Q235-22 235-11V130L216 150Z','#b52d1c',stroke('#823228',1.6))+
      p('M5 0L30-22H226Q235-22 232-18L213 1Z','#ffba7d')+
      R(4,i=>place(29+i*39,-10,1,bob(p('M0-7L8-14H38V-5L30 4H0Z',black)+p('M0-7L8-14H38L30-7Z','#76818c')+
        b(0,-7,30,8,1,i===1?teal:black)+l('M1-7H29',bone,1.3,.6),0,i===1?4:0,2.6)))+
      l('M222 7V126M228 1V120','#f47643',1.8)+
      b(0,0,218,155,13,'#bd382a')+b(0,-2,216,151,12,orange,stroke('#ffbe77',2))+
      b(10,9,173,131,8,'#913421')+b(12,9,168,127,7,black)+
      place(19,23,.786,tape)+
      p('M14 105V18Q14 11 21 11H134L76 134H49L103 12H90L34 134H21Q14 134 14 126Z','#bdeef3',a(.16))+
      l('M15 97V21Q15 12 23 12H108M59 134H168Q177 134 177 126V71','#e8e6d9',2.2,.82,round)+
      R(12,i=>b(191,i*6+22,16,3,1.5,'#822d20'))+
      b(187,104,24,31,4,black)+b(190,107,18,6,1,orange)+pulse(c(199,124,3.2,'#7cfbe2'),1.7));
    const solo=G('translate(52 72) rotate(-13 98 60) scale(1.14 1.1)',tape);
    const caseBack=G('translate(99 23) rotate(11 90 56)',
      b(0,0,188,114,5,'#ab5b3a')+b(0,0,188,109,5,orange)+b(9,7,170,95,3,amber)+
      R(3,i=>p('M'+(12+i*38)+' 91l61 -82h32l-61 82Z',[orange,teal,bone][i]))+
      l('M4 53V7Q4 3 12 3H174',bone,2,.8));
    return cast(156,211,123,15)+(foot?caseBack+solo:cable+player+place(265,149,1.1,bud,-92)+place(204,191,1.13,bud,-34))+
      pulse(spark(33,54,.9,teal)+spark(280,96,.7,orange)+spark(273,202,.72,teal),3.7);
  }

  function robotArt(g,foot,open){
    const ink='#25384a',rim='#64869b',aqua='#72fff2',sea='#16afa9',snow='#fdfdf7',silver='#b4cfda',sky='#e0f1f0';
    const backlight=R(2,i=>G(i?'translate(320) scale(-1 1)':'translate(0)',b(70,67,24,41,11,ink)+b(67,70,20,34,9,silver)+b(66,76,9,22,4,sea)+b(69,78,3,15,1,aqua)));
    const visor=b(95,49,123,68,31,ink)+b(96,49,117,63,29,'#0b1d31')+
      p('M100 86Q94 57 124 52H183Q198 52 204 62Q132 62 100 86Z','#285274')+
      l('M106 72Q111 59 128 58H150','#8bc1d8',3,.8,round)+
      l('M148 112H182Q205 112 210 95','#28546a',2.3,.86,round);
    const eye=(x)=>G('translate('+x+' 81)',
      foot?l('M-11 0Q0 11 11 0',aqua,5,1,round):
      '<g>'+move('scale','1 1;1 1;1 1;1 1;1 1;1 1;1 1;1 1;1 1;1 1;1 1;1 1;1 .08;1 1;1 1;1 1',4.8)+
        e(0,0,12,17,'#1c958e',a(.3))+b(-7,-12,14,24,7,aqua)+e(-2,-6,3,4,white)+'</g>');
    const head=backlight+
      l('M201 38L215 20',ink,4)+c(215,20,7,sea,stroke(ink,1.7))+pulse(c(213,18,3.5,aqua),1.7)+
      b(78,30,164,104,43,rim,stroke(ink,1.7))+b(78,29,161,100,43,silver)+b(79,29,148,94,41,sky)+
      b(83,29,137,86,38,snow)+
      l('M226 48Q245 97 212 123','#8aa8b5',1.4)+screw(226,106,3.1)+
      l('M104 46Q112 39 137 39H187Q208 39 216 54','#a4bcc6',1.4)+
      visor+eye(131)+eye(180)+l(foot?'M150 99Q155 102 160 99':'M146 96Q155 107 164 96',aqua,3.4,1,round)+
      R(2,i=>l('M'+(112+i*76)+' 96l5 -1','#ff9662',3.6,.9,round));
    const joint=(x,y)=>c(x,y,12,ink)+c(x-1,y-2,9,rim)+c(x-3,y-3,6,sky)+c(x-3,y-3,3,sea);
    const toe=G('translate(0 0)',b(-18,-33,34,37,11,ink)+b(-15,-31,26,27,9,silver)+b(-22,-13,44,20,9,ink)+
      b(-23,-16,42,18,9,silver)+b(-23,-16,32,13,6,snow)+l('M-15 3H9',sea,2.5));
    const body=joint(116,153)+joint(204,153)+
      b(133,120,54,24,8,ink)+b(136,133,48,4,2,rim)+
      p('M117 149Q122 137 140 136H183Q205 136 205 155L200 184Q198 198 179 199H139Q120 198 118 182Z',rim,stroke(ink,2))+
      b(117,137,81,56,21,silver)+b(119,137,69,52,20,snow)+
      p('M122 147Q126 139 142 138H189Q196 138 200 152Q164 164 123 155Z',silver,a(.8))+
      b(146,159,28,23,7,ink)+b(149,162,22,16,5,'#34616a')+
      pulse(p('M161 163L153 172H159L157 178L167 168H161Z',aqua),1.9);
    const forearm=b(-10,-36,20,36,9,ink)+b(-12,-34,24,29,9,silver)+b(-11,-33,15,27,7,snow)+
      b(-10,-33,20,4,2,sea)+c(0,-43,10,ink)+
      R(3,i=>place((i-1)*8,-47,1,b(-3.5,-13,7,15,3.5,snow,stroke(ink,1.7)),(i-1)*18))+
      b(-10,-47,20,15,7,silver,stroke(ink,1.7))+c(-2,-42,5,snow);
    const arm=(x,y,left)=>G('translate('+x+' '+y+')',
      (left||foot?G('rotate('+(left?-156:156)+')',b(-8,-32,16,31,7,ink)+b(-7,-27,14,19,5,silver)+
        place(0,-12,.66,forearm)):l('M0 0L41-10',ink,20,1,round)+l('M0-2L41-12',silver,13,1,round)+
        G('translate(41 -10)',G('rotate(17)',swing(forearm,'0 0',-15,20,2.7))+joint(0,0)))+joint(0,0));
    const dock=e(160,210,105,23,ink)+b(55,199,210,11,2,ink)+e(160,200,105,22,silver,stroke(rim,1.4))+
      e(160,200,89,16,'#365665')+e(160,200,76,13,'#172937')+pulse(l('M114 226Q160 233 206 226',aqua,2.8),2.5);
    const feet=place(133,foot?207:220,1,toe)+place(187,foot?207:220,1,toe);
    const upper=body+arm(111,151,true)+
      G('rotate('+(foot?6:-5)+' 160 98)',bob(head,0,foot?3:-3,3.2))+arm(209,151,false);
    const strokes=l('M258 70L264 55M272 74L287 64M284 86L299 86',sea,4,1,round);
    return cast(160,foot?223:220,106,14)+(foot?dock:'')+feet+(foot?G('translate(0 5)',upper):bob(upper,0,-2.4,4.4))+
      (foot?pulse(spark(65,61,.87,sea)+spark(48,86,.52,rim)+spark(265,79,1,sea),3):pulse(strokes,2.7));
  }

  return {
    prism:{name:'极光魔方',en:'PRISM',title:'极光晶块',tail:'晶格归位',ink:'#f9faff',accent:'#a7f9ff',colors:['#121337','#242269','#5849b1'],draw:prismArt},
    capsule:{name:'月白星舱',en:'LUNAR',title:'星舱启航',tail:'月面着陆',ink:'#132f52',accent:'#24598c',colors:['#e9f5ff','#d6ecfd','#9fceef'],draw:capsuleArt},
    arcade:{name:'霓虹街机',en:'ARCADE',title:'日落竞速',tail:'像素奖杯',ink:'#fff5e0',accent:'#7bf8ee',colors:['#13112d','#2d1d50','#682c74'],draw:arcadeArt},
    tourbillon:{name:'鎏金陀轮',en:'TOURBILLON',title:'镂空机械表',tail:'摆轮与机芯',ink:'#fff2d9',accent:'#edbf77',colors:['#121116','#231c1d','#493029'],draw:tourbillonArt},
    cassette:{name:'橘调磁带',en:'ANALOG',title:'随身听',tail:'磁带换面',ink:'#41221a',accent:'#8a351b',colors:['#fff1da','#ffe1b7','#f3b073'],draw:cassetteArt},
    robot:{name:'釉白机灵',en:'MECHA',title:'挥手机器人',tail:'充电小憩',ink:'#0d383e',accent:'#126463',colors:['#e9faf2','#c7f1e6','#8fdace'],draw:robotArt}
  };
})();
