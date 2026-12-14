// 生活专题。每个场景由独立的实色面组成，停掉动画后依然保留主体与材质。
const travelEditions=(()=>{
  const c=circle,e=oval,b=box,p=path,R=repeat,G=group,F=place;
  const ink='#342632',cream='#fff1cd',snow='#fffdfa',honey='#edab48';
  const A=v=>'opacity="'+v+'"';
  const l=(d,color,w=2,v=1)=>line(d,color,w,v,'stroke-linecap="round" stroke-linejoin="round"');
  const P=(d,color,border=ink,w=1.75)=>p(d,color,stroke(border,w)+' stroke-linejoin="round"');
  const swing=(x,y,s,lo=-3,hi=3,t=5)=>'<g>'+move('rotate',[lo,hi,lo].map(angle=>angle+' '+x+' '+y).join(';'),t,true)+s+'</g>';
  const shade=(x,y,w,h)=>R(3,i=>e(x,y,fix(w*(1-i*.23)),fix(h*(1-i*.24)),ink,A(.08+.04*i)));
  const steam=(x,y,s=1)=>F(x,y,s,R(3,i=>F((i-1)*21,i===1?-4:0,i===1?1:.8,
    swing(0,0,bob(pulse(p('M0 0C-26-25 16-45-7-65C29-42-15-28 0 0','#ba7950',A(.6))+
    l('M1-5C-11-25 12-38 1-54',snow,4.6,.91),3+i*.71,.15),i*4-4,-12-i*2,3.7+i*.5),-9,8,4.8-i*.62))));
  const bean=(x,y,k,angle)=>F(x,y,k,e(0,1,14,9,'#532722')+e(-1,-1,12,8,'#9c4b29')+
    l('M-11-2Q-5-7 2-2T12 1','#492023',2.6)+l('M-7-6L-2-7','#e9914f',1.5),angle);
  function espresso(g,foot,open){
    const green='#1f5952',jade='#34746a',dark='#153b3b';
    const saucer=e(141,190,111,32,dark)+e(140,185,112,30,jade)+e(140,183,107,27,cream)+
      e(142,182,89,20,'#d4a173')+e(148,184,78,19,'#85533d');
    const cup=l('M205 108C290 79 281 147 211 154',dark,19)+l('M205 104C290 79 281 147 211 150',jade,10)+
      l('M232 99Q273 87 262 118',cream,2.8)+
      P('M52 101Q54 165 112 182V189Q139 196 171 187V181Q222 167 226 101Z',dark)+
      p('M55 105L201 120Q195 174 132 181Q67 179 55 105Z',green)+
      p('M58 108L149 126L133 179Q75 171 58 108Z',jade)+
      p('M70 119L92 125Q92 152 109 168Q82 151 70 119Z','#75aca0')+
      l('M66 143Q104 179 206 152M108 182Q139 190 176 179',honey,2)+
      e(139,101,87,28,cream,stroke('#965132',1.8))+e(139,101,79,23,'#55291e')+e(141,104,76,20,'#b96832')+
      e(137,103,64,16,'#df9b56')+
      p('M182 102Q151 87 133 93Q130 96 151 100Q102 82 106 95Q105 99 127 101Q88 96 95 104Q107 115 136 106Q109 121 151 114L185 104L109 102Z',snow)+
      l('M160 91Q199 97 192 106Q188 111 171 114M125 90Q88 89 84 102Q83 114 115 116',cream,1.6)+
      R(5,i=>c(165+i*5,96+i%2,1.1,'#bf7138'));
    const pot=l('M218 69Q270 63 265 86L245 136','#29272a',15)+
      P('M79 58L40 47L96 105L116 126H201L231 56Z','#788d93')+
      p('M81 57L120 61L138 123L108 121Z','#d6e8e3')+p('M120 60H180L179 120H138Z','#fcfae9')+
      p('M206 61L227 58L201 122L188 121Z','#384a51')+
      P('M78 55L138 26H168L232 55Q156 70 78 55Z','#b4c9cc')+
      p('M84 52L141 29L122 56Z',snow)+b(138,18,32,16,5,ink)+b(143,19,8,12,3,'#746868')+
      p('M136 67L150 67L158 116H151Z M180 69L197 66L187 117L178 117Z','#cad4c7')+
      b(106,120,98,15,4,ink)+P('M108 134H202L233 198Q158 216 76 198Z','#55737d')+
      p('M111 135H141L118 203L81 198Z','#a3bdc4')+p('M141 135H178L187 204L119 204Z','#dbe9e5')+
      p('M149 135L160 135L155 205L129 204Z',snow)+c(163,157,8,'#7d5730')+c(161,154,4,honey)+
      l('M211 67L229 63M109 123L195 123M91 192L116 198L184 200','#f5eee0',2.2,.74)+
      l('M237 71Q268 69 260 94L253 112','#a3958d',2.6,.84);
    const beans=bean(225,209,.95,28)+bean(252,198,1.1,-30)+bean(57,192,.84,-8)+bean(266,212,.82,-45);
    return shade(151,204,132,25)+(foot?pot+steam(53,48,.46):saucer+cup+steam(144,88,.86))+beans;
  }

  function croissant(g,foot,open){
    const crust='#a44718',butter='#f48b2f',warm='#ffd371';
    const curl=F(160,108,1,
      P('M-80 91Q-139 63-117 8Q-99-19-73-12Q-53-52-21-42Q12-55 42-39Q76-42 83-13Q130-12 123 37Q122 78 79 95Q67 91 77 74Q88 43 61 43Q23 63-6 49Q-51 62-70 44Q-92 48-75 79Z',crust,'#7b3517')+
      R(2,i=>G(i?'scale(-1 1)':'translate(0)',
        p('M-83 90Q-115 77-118 47Q-106 40-88 41Q-98 58-83 90Z',butter)+
        p('M-116 48Q-135 5-95-10L-75 23Q-106 24-116 48Z',warm)+
        p('M-119 35Q-120-14-84-9L-65 28L-87 33Q-96 9-119 35Z',butter)+
        p('M-107 9Q-103 0-92-5L-84 16Z',warm)+
        P('M-94-5Q-72-47-35-38L-12 25Q-33 23-59 51Q-67 21-94-5Z',butter,crust)+
        p('M-92-5Q-75-34-41-37L-30-12Q-57-10-59 36Q-79-6-92-5Z','#ffbb4f')+
        p('M-87-6Q-71-32-48-31L-59-17L-69-9L-65-18Z',cream)+
        l('M-114 49L-92 41M-87 66L-100 71M-81 20L-63 41',warm,3)))+
      P('M-53-35Q-18-69 42-43Q55-10 30 42Q7 72-33 41Q-29-6-53-35Z',butter,crust,2.7)+
      p('M-48-33Q-21-59 39-41Q44-20 30 8Q13-6-29 26Q-30-6-48-33Z','#ffb343')+
      p('M-44-32Q-20-53 37-38L20-25L23-32L-1-24L-7-29L-34-11Z',warm)+
      l('M-33-33Q-15-43 12-39M-28 35Q3 49 29 30M-14 43Q3 51 21 42',cream,3.1),foot?8:-8);
    const plate=e(158,170,136,51,'#818996')+e(158,164,138,51,'#faf6e7',stroke('#c9ac87',2))+e(156,166,120,38,'#dfc1a4');
    const pastry=foot?G('translate(16 33) scale(.76)',curl):curl;
    const jam=b(193,139,81,72,15,'#9f2434',stroke('#6f232d',2))+b(198,148,67,51,8,'#de3d44')+
      b(195,157,77,36,4,cream)+p('M232 186Q207 157 233 169Q260 155 232 186','#df3939')+
      b(190,128,86,16,4,'#ae3140')+R(8,i=>b(194+i*10,129,4,12,1,snow,A(.65)));
    const flakes=R(5,i=>F(84+i*38,43+(i%2)*19,.74,'<g>'+
      move('translate','6 -32;0 11;-2 24',1.7+i*.3)+anim('opacity','0;1;0',1.7+i*.3)+
      p('M0 0Q-8-5 2-9L8-4L4 4Z',i%2?warm:cream)+'</g>'));
    const butterPat=F(121,181,1,p('M-31-7L9-17L33-3L34 10L-4 18L-31 7Z','#dca342')+
      p('M-31-7L9-17L33-3L-5 6Z','#fff5a8')+p('M-31-7L-5 6V18L-31 7Z','#ffe272')+
      l('M-25-5L-6 3L26-3',snow,2),-5);
    return shade(156,209,113,14)+plate+shade(foot?135:156,167,foot?82:105,21)+pastry+
      (foot?jam+steam(130,69,.64)+butterPat:flakes+steam(148,57,.45))+
      R(5,i=>e(68+i*15,195-(i%3)*4,4,2,i%2?butter:crust));
  }

  function teapot(g,foot,open){
    const pine='#16453e',jade='#428778',celadon='#97cdb0',mint='#d6edd2';
    const cup=F(241,192,1,P('M-40-19Q-32 20-17 20H18Q35 16 40-19Z',jade,pine)+
      p('M-38-18Q-29 13-11 18L4 18L7-15Z',celadon)+e(0,-19,40,10,mint,stroke(pine,1.7))+e(0,-17,32,6,'#c3913d'));
    const pot=l('M79 99C13 67 12 169 79 161',pine,15)+l('M76 97C16 75 16 165 75 158',jade,8)+
      P('M168 112C202 120 209 75 222 69L250 72Q229 78 222 109Q206 155 165 158Z',jade,pine)+
      p('M191 123Q219 113 224 75L240 74Q227 82 222 99Q210 135 185 141Z',celadon)+
      P('M69 88Q35 140 78 181Q121 203 170 181Q212 147 177 88Z',pine,pine)+
      e(120,126,66,59,jade)+e(111,123,55,51,celadon)+e(98,113,31,38,mint)+
      p('M84 143Q107 139 121 109Q124 130 93 148M110 132Q86 133 83 115Q104 119 110 132M111 139Q122 126 137 135Q128 149 111 139',pine)+
      l('M80 150L120 123M102 136L97 104',pine,1.5)+
      p('M99 118Q87 112 87 107Q93 105 99 118M99 116Q98 105 112 102Q111 110 99 116Z',pine)+
      l('M67 126Q62 109 82 100M104 75Q119 68 127 69',snow,2,.72)+
      l('M65 140Q71 171 117 182M186 134Q181 162 155 176','#d4d89c',1.9,.9)+
      e(124,87,56,13,pine)+
      P('M69 84Q116 38 177 82Q138 105 69 84Z',jade,pine)+p('M75 84Q100 59 128 65L117 89Z',mint)+
      e(124,59,13,10,pine)+e(120,56,8,6,celadon);
    const tray=p('M21 182L159 157L300 176L302 196L175 226L23 203Z','#7f432c')+
      p('M21 182L159 157L300 176L173 211Z','#c88653');
    const pouring=G('translate(9 -16) rotate(14 141 120) scale(.93)',pot);
    const stream=l('M251 74Q271 108 242 175','#ae6f1a',4.5)+
      pulse(l('M251 74Q271 108 242 175','#ffe09b',2.7),1.9)+
      '<path fill="none" d="M251 74Q271 108 242 175" stroke="#fff1ae" stroke-width="2" stroke-dasharray="7 18">'+
      anim('stroke-dashoffset','25;0',.7)+'</path>'+
      pulse(e(242,175,11,2,'none',stroke('#ffeaab',1.55)),1.2,.25);
    return shade(160,212,120,16)+tray+
      l('M39 188L173 217L281 190M64 178L161 164','#dbad6f',1.8)+
      (foot?shade(129,185,68,12)+pouring:pot)+cup+steam(foot?221:239,168,.83)+
      (foot?stream:steam(236,68,.53));
  }

  // 玻璃塔的所有横梁与斜梁都在两块独立的投影面内插值。
  function louvre(g,foot,open){
    const sky=foot?'#84bfd4':'#548ca1',shadeColor=foot?'#5e4542':'#a86844';
    const brass=foot?'#ecb667':'#f4c984',wall=foot?'#916151':'#f2cd90';
    const facade=(x,y,w,h)=>{
      const n=Math.floor(w/15);
      return G('translate('+x+' '+y+')',
        p('M0 0L8-21H'+(w-8)+'L'+w+' 0Z',foot?'#4b4260':'#416078')+
        b(0,0,w,h,0,wall)+b(0,h*.51,w,h*.49,0,shadeColor)+
        R(n,i=>F(i*w/n+2,3,1,
          p('M0 23V8Q5-4 10 8V23Z',foot?(i%3?brass:'#503b40'):'#5c5260')+
          l('M5 5V23M0 13H10',wall,1.5)+
          p('M0 50V36Q5 21 10 36V50Z',foot?(i%4?'#ffd47e':'#523847'):'#573e3a')+
          b(-2,1,2,51,0,brass)))+
        R(Math.floor(n/2),i=>F(i*30+12,-14,1,p('M-6 6V-1L0-7L6-1V6Z',brass)+b(-3,-2,6,8,1,shadeColor)))+
        b(-2,-3,w+4,4,1,brass)+b(-1,26,w+2,3,0,brass)+b(0,h-3,w,5,1,brass));
    };
    const pavilion=facade(20,119,280,55)+
      F(22,87,1,facade(0,0,59,85)+l('M4 82H52M7 58H54',brass,3))+
      F(241,94,.95,facade(0,0,59,83))+
      p('M15 176L283 167L311 182L128 214L13 195Z',foot?'#9c7052':'#dfbd8f')+
      p('M14 193L139 208L302 181L289 192L131 223L18 205Z',foot?'#315c7e':'#6fb4c9');
    const tip=foot?[152,45]:[164,24],base=foot?[183,206]:[138,207];
    const panel=(one,two,col,gloss)=>{
      const pt=(u,v)=>[0,1].map(i=>fix(tip[i]*(1-u-v)+one[i]*u+two[i]*v)).join(' ');
      const lattice=R(8,i=>{
        const u=(i+1)/9;
        return 'M'+pt(u,0)+'L'+pt(u,1-u)+'M'+pt(0,u)+'L'+pt(1-u,u);
      });
      return P('M'+pt(0,0)+'L'+pt(1,0)+'L'+pt(0,1)+'Z',col,sky)+
        p('M'+pt(.1,.15)+'L'+pt(.32,0)+'L'+pt(.83,.17)+'L'+pt(.33,.67)+'Z',gloss,A(.41))+
        p('M'+pt(.02,.42)+'L'+pt(.71,.29)+'L'+pt(.27,.73)+'Z',foot?brass:cream,A(.39))+
        l(lattice,foot?'#a4c6c8':'#34566b',1.4,.85)+l(lattice,foot?'#ffd07e':snow,.64,.82)+
        l('M'+pt(1,0)+'L'+pt(0,0)+'L'+pt(0,1),gloss,2.5);
    };
    const bird=(x,y,s)=>F(x,y,s,bob(l('M-14-5Q-6-7 0 1Q5-7 13-7',foot?'#be8d61':'#33425d',2.6),10,-8,4.2));
    const water=pulse(l('M66 212L139 219L206 206M117 226L142 231L184 221M145 214L191 205',foot?honey:'#5a98ba',2.7),4,.26);
    const evening=p('M17 158L21 94L62 78Q131 29 204 39L269 71L296 121V167Z','#3e496b')+
      p('M43 93Q126 58 213 76L276 114L276 140H40Z','#c27654')+
      pulse(R(5,i=>c(118+i*28,63+i%2*8,1.4,cream)),3.2);
    const lit=pulse(b(40,99,5,11,1,cream)+b(55,127,6,10,1,cream)+
      b(275,132,5,9,1,cream)+b(259,105,6,9,1,cream),3.6);
    return (foot?evening:'')+c(foot?91:236,foot?52:51,25,foot?'#ffce84':'#ffbd61')+pavilion+
      (foot?lit:'')+
      panel([36,179],base,foot?'#486687':'#97d5df',foot?'#f1a545':'#d9f7f6')+
      panel(base,[284,174],foot?'#264267':'#5587ad',foot?'#879dd8':'#95dae8')+water+
      (foot?'':bird(78,45,.96)+bird(110,62,.7));
  }

  function sailor(g,foot,open){
    const navy='#16334d',ocean='#218fb2',foam='#afe8e6',coral='#e45337';
    const mast=(x,y,s)=>F(x,y,s,l('M0-131V6',navy,4.6)+
      swing(0,-130,P('M0-130L41-124L0-112Z',coral,navy),-4,4,2.6)+
      P('M-5-117Q-56-54-71-5L-5-12Z',cream,navy)+
      p('M-9-106Q-53-47-53-17L-9-15Z',snow)+
      p('M-6-108L-24-8L-6-11Z','#ded2b1')+
      l('M-32-73L-6-77M-55-32L-6-39','#b88962',1.4)+
      P('M6-106L56-13L6-9Q23-56 6-106Z','#ef744c',navy)+
      p('M14-83L35-16L8-12Q22-52 14-83Z','#ff9c54')+
      p('M17-54L33-60L41-45L16-40Z',cream));
    const hull=P('M-116-1L-91 23Q0 49 84 27L121-6L47 0Z',navy,navy)+
      p('M-96 13Q0 33 106 9L85 25Q-9 49-91 23Z','#bd422b')+
      l('M-111 2Q-15 15 115-3',cream,3)+R(10,i=>c(-76+16*i,11-(i-4)*(i-4)*.17,2.6,honey));
    const ship=l('M-114 1L-34-126L35-93L116-5M-110-2L-35-8L35-5L113-10',navy,1.35)+
      mast(-34,0,1.06)+mast(35,2,.77)+P('M47-75L114-12L77-16Z',snow,navy)+
      b(-30,-7,47,11,2,navy)+l('M-27-3H14',honey,2)+
      l('M-104-5L-34-10L31-8L113-12M-96-4V2M-48-7V3M49-9V2M92-11V1',navy,1.75)+hull;
    const water=R(3,i=>F(9+i*7,175+i*18,1-i*.06,bob(
      p('M4 0Q26-9 48 1T94 1T141 1T187 1T232 1T279 1L290 13Q250 26 207 21T130 22T53 20L3 14Z',
        [ocean,'#227993',foam][i])+
      l('M24 3Q41-3 53 4T90 4M151 0Q171-3 192 4T234 5',snow,2.6,.8),i%2?9:-8,2,3+i*.61)));
    const lighthouse=F(225,169,1,p('M-70 14L-34-11L-8-19L39-15L63 9Z',navy)+
      P('M-31-11L-19-100H19L31-11Z',snow,navy)+
      p('M-27-37L-24-59L25-59L28-37Z',coral)+p('M5-99L18-100L30-12L12-12Z',navy,A(.28))+
      b(-24,-111,48,13,3,navy)+P('M-15-110V-138H15V-110Z',honey,navy)+
      P('M-26-138L0-158L26-138Z',coral,navy)+l('M-9-110V-137M9-110V-137',navy,2.5)+
      pulse(p('M0-125L-144-97L-146-144Z','#ffbf5c',A(open?.35:.62))+c(0,-125,8,snow),3.6,.16)+
      b(-8,-34,16,23,5,navy));
    return (foot?lighthouse:c(235,57,29,'#ffcc70'))+
      (foot?F(101,166,.61,swing(0,8,ship,-4,4,5)):F(156,161,.99,swing(0,8,ship,-3,4,4.7)))+water;
  }

  function zeppelin(g,foot,open){
    const navy='#20334a',rust='#b34b2c',wheat='#ffdf97';
    const cloud=(x,y,s)=>F(x,y,s,bob(p('M0 0Q-5-13 18-17C23-44 62-42 72-21Q96-23 100 0Z',open?'#c1d7e4':snow,A(.84)),14,1,6.8));
    const fins=P('M95 8L4-51Q1-57 37-57L95-23Z M77 4L2 51L46 54L105 23Z',rust,navy)+
      p('M29-54L46-54L74-30L54-32Z M22 48L58 22L69 25L38 51Z',wheat);
    const hull=P('M18 0C80-69 239-102 279-13Q303 47 185 62Q93 67 18 0Z',wheat,navy,2.3)+
      p('M21 2C109-15 238-28 282-4Q280 57 181 62Q93 62 21 2Z','#df8d47')+
      p('M35 11C113 36 230 48 275 17Q253 58 171 62Q88 52 35 11Z',rust)+
      p('M21-2Q140-83 253-36Q171-66 21-2Z',snow)+
      l('M20 0Q171-88 267-27M23 1Q177-22 282-4M35 10Q221 73 276 14','#845034',1.75,.82)+
      l('M70-34Q34 0 82 37M121-53Q66-4 128 55M198-64Q158-20 199 59M243-48Q212 0 246 44',navy,1.9,.86)+
      p('M121-53Q150-63 163-62Q124-4 166 60L128 55Q66-4 121-53Z',rust,A(.82))+
      p('M133-55L147-60Q105-4 149 59L140 57Q92 0 133-55Z',cream)+
      l('M72-22Q176-72 240-43',snow,3,.92)+
      p('M56 15Q139 31 240 22Q192 40 99 32Z','#efa858',A(.7))+
      p('M146 50Q228 74 271 26Q220 55 146 50Z','#8d3f32')+
      P('M5-1L73-13L105-1L62 11Z',navy,navy)+l('M12-1H81',wheat,2.5);
    const gondola=l('M123 49L144 79L180 78L208 53M155 58V72M179 60V78',navy,2.8)+
      P('M115 69H210L197 89H135Z',navy,navy)+b(120,70,85,6,1,rust)+
      R(6,i=>b(138+i*10,77,6,6,1,wheat))+
      G('translate(117 80) scale(.48 1)',rotate(p('M-4 1Q-13-26-1-22L3-2Q13 27 0 21Z',navy),1.3)+c(0,0,5,honey));
    const craft=fins+hull+gondola;
    const town=p('M24 197L55 170L76 178L99 151L125 176L145 171L165 181L194 169L216 148L243 173L278 171L295 207L123 227Z','#b47a51')+
      P('M147 215V168Q153 116 217 116Q272 118 272 170V211Z','#426372',navy)+
      p('M156 210L157 168Q160 128 214 126Q239 128 245 173V208Z',navy)+
      R(5,i=>b(166+15*i,170,9,29,1,wheat))+l('M43 194L137 207M136 207L184 191',wheat,3);
    return cloud(17,65,.84)+cloud(205,190,.82)+(foot?town:'')+
      (foot?F(23,73,.63,bob(craft,10,-9,5.8),7):F(13,128,1.02,bob(craft,4,-13,6),-8));
  }

  function bonsai(g,foot,open){
    const bronze='#733e2c',bark='#4a312b';
    const leaf=foot?['#7b2523','#bf3b20','#f36629','#ffb339']:['#123d3c','#1c5a48','#428251','#8cb65c'];
    const bowl=P('M70 178L90 214L219 214L243 178Z','#24576a','#19344a')+
      p('M76 182L94 211L141 211L123 182Z','#427f83')+
      p('M202 182L191 212H216L239 182Z','#152d48')+
      b(88,211,29,10,4,'#172639')+b(194,211,27,10,4,'#172639')+
      e(156,177,91,12,'#152d48')+e(156,173,91,12,'#568187')+e(156,173,84,8,bark)+
      l('M75 190Q155 201 235 190M88 207Q157 214 222 207','#d6a356',1.8);
    const roots=P('M83 173Q158 159 122 119C68 86 156 74 176 70L192 37L189 72Q120 97 140 104C193 124 167 157 209 173Q180 183 148 164L116 177Z',bronze,bark,2.3)+
      p('M107 168Q149 154 126 118Q165 133 137 165L127 169Z M120 104Q127 84 174 75Q132 91 132 110Z M152 116Q179 160 197 169L179 165Z','#b27643')+
      l('M125 119Q74 121 50 94M130 120L102 139L68 128M167 143L220 110L258 109M143 89L108 61L71 68M197 125L219 82L241 70',bark,7.3)+
      l('M125 116Q74 118 51 93M165 141L220 108L257 108M140 88L108 60L71 67M197 123L219 80L241 68','#9c5a38',2.7)+
      l('M149 158Q155 139 141 127M113 168Q144 147 132 127M132 91Q147 83 181 73',bark,2.4);
    const rock=(x,y,s)=>F(x,y,s,p('M-27 0L-20-16L1-35L12-26L16-16L28 0Z','#404957')+
      p('M-27 0L-20-16L1-35L-8-8L-7 0Z','#9ca8ae')+
      p('M1-35L12-26L-8-8Z','#d5dad6')+p('M-7 0L0-11L14-18L27 0Z','#5c7072'));
    const pad=(x,y,s,ang)=>F(x,y,s,swing(0,6,
      p('M-51 4Q-48-9-30-9Q-26-26-6-23Q6-35 21-21Q44-23 43-7Q60 2 46 11Q25 18-8 12Q-35 19-51 4Z',leaf[0])+
      p('M-51 4Q-49-11-29-10Q-21-27-7-23Q9-38 22-22Q43-24 43-7Q55-4 52 4L25 0L7 5L-24 1Z',leaf[1])+
      p('M-42-4Q-34-13-23-10Q-20-21-7-19Q3-35 22-21Q41-23 43-8Q22-16 12-7L-4-11L-15-6Z',leaf[2])+
      p('M-21-10Q-17-23-7-19Q2-32 19-22L5-22L-2-15L-11-16Z M16-9Q22-21 38-12L27-13Z',leaf[3])+
      l('M-8 5L3 2M27 8L38 5M-34-1L-21-5',leaf[2],2),-2,3,3.8+s),ang);
    const canopy=pad(177,45,1.05,-3)+pad(96,65,.78,-9)+pad(229,78,.92,3)+
      pad(66,100,.89,5)+pad(228,113,1.08,7)+pad(89,133,.61,1);
    const falling=bob(F(272,147,.95,p('M0 0Q-11-22 1-26Q12-15 0 0Z',leaf[2]),38),10,21,5.7)+
      bob(F(48,161,.72,p('M0 0Q-11-22 1-26Q12-15 0 0Z',leaf[2]),-47),-7,12,3.6);
    const garden=bowl+rock(120,171,.68)+roots+rock(181,177,.75)+rock(202,175,1.03)+pad(124,171,.41,-3)+canopy;
    const fallen=R(6,i=>F(47+i*42,213+i%3*7,.57,
      p('M0 0Q-16-8-13-24L-5-19L0-32L4-17L14-20Q13-6 0 0',leaf[1+i%3]),i%2?70:-63));
    return shade(153,220,99,11)+(foot?G('translate(320) scale(-1 1)',garden)+fallen:garden)+falling;
  }

  function vinery(g,foot,open){
    const oak='#a45c30',wine='#4c244b',leafGreen='#3e7551',iron='#303846';
    const leaf=(x,y,s,angle)=>F(x,y,s,p('M0 0Q-49 5-49-21L-32-28L-49-48L-25-45L-19-65L-9-55L0-77L15-49L32-57L29-40L51-42L37-24L48-17Q33 6 0 0Z',leafGreen)+
      p('M0 0L0-77L15-49L32-57L29-40L51-42L37-24L48-17Q33 6 0 0Z','#72934f')+
      l('M0-4L0-68M0-8L-37-20M0-12L28-19M0-24L-35-40M0-30L27-43','#cad273',1.8),angle);
    const grape=(x,y,s,i)=>F(x,y,s,c(0,1,17,wine)+c(-2,-1,15,i%2?'#914676':'#6a407f')+
      p('M-15 0Q-17-13-3-15Q6-17 10-8Q-10-9-15 0',i%2?'#cea1bf':'#b697d2')+
      e(-7,-7,4.3,2.8,'#fff0de',A(.84))+l('M0 11Q10 10 12 2','#d786a2',1.2,.75));
    const bunch=R(5,j=>R(5-j,i=>grape((i-(4-j)/2)*26,23*j,1-j*.024,i+j)))+
      R(3,j=>R(3-j,i=>grape((i-(2-j)/2)*31,14+26*j,1.1-j*.04,i+j+1)));
    const barrel=P('M-59-61Q-84 1-59 65Q0 84 59 65Q85 5 59-61Z',oak,ink,2)+
      p('M-54-61Q-75-4-51 66L-24 71Q-42-4-29-58Z','#cf8441')+
      p('M36-59Q48 0 36 71L60 64Q80 1 58-60Z','#743c29')+
      R(7,i=>l('M'+(i-3)*17+'-54Q'+(i-3)*25+' 2 '+(i-3)*17+' 67','#60301c',2.3))+
      R(2,i=>G('translate(0 '+(i?38:-40)+')',p('M-68-7Q0 10 68-7V7Q0 24-68 7Z',iron)+
        l('M-66-5Q0 12 66-5','#a6afb0',2)+R(5,j=>c((j-2)*26,10-(j-2)**2,2.1,honey))))+
      e(0,-61,60,14,iron)+e(0,-62,55,10,'#d99854')+
      l('M-39-67L-30-54M-12-70L-4-52M16-71L24-54M35-67L43-57','#805032',2)+
      c(2,10,13,iron)+c(2,10,10,honey)+b(-3,8,10,21,4,'#ab6139')+
      b(-5,18,14,10,3,'#7b4121')+l('M-2 15L-2 24','#f6bc63',2.3)+
      P('M-11 6L2 3L14 6L2 10Z',honey,oak)+
      l('M-46 22Q-52-2-46-27M-35 22L-34-12M38-18L37 7','#f0ab58',1.65,.8);
    const vine=l('M31 73C78-17 167 80 289 25M140 39L166 94M184 46Q240 69 237 108','#533120',8.5)+
      l('M34 70C78-20 167 77 288 22M143 39L164 85','#ba7337',2.7)+
      l('M92 40C125 86 72 119 61 96Q51 72 80 81Q89 85 79 97',leafGreen,3.2);
    const ripe=vine+swing(156,52,leaf(124,45,.99,-125)+leaf(169,57,1.07,108),-3,4,4.8)+
      swing(154,69,F(158,102,1.08,bunch),-4,4,5.7)+swing(213,65,leaf(209,67,.85,163),-6,4,4.2);
    const harvest=F(126,132,1,barrel)+F(226,165,.62,bunch,-13)+
      swing(213,126,leaf(213,126,.8,49)+leaf(233,134,.66,94),-4,5,4.3)+
      grape(174,211,.72,0)+grape(147,218,.55,1);
    return shade(158,218,116,11)+(foot?harvest:ripe);
  }
  return {
    espresso:{name:'咖啡晨光',en:'ESPRESSO',title:'拿铁拉花',tail:'摩卡壶',ink:'#352419',accent:'#8b4026',colors:['#fcf4e6','#fbe5c3','#e0b88e'],draw:espresso},
    croissant:{name:'烘焙日记',en:'BAKERY',title:'酥皮羊角包',tail:'面包与果酱',ink:'#41261c',accent:'#9a4419',colors:['#fff7e8','#fce7bd','#f3c38b'],draw:croissant},
    teapot:{name:'松风茶席',en:'TEA',title:'青瓷茶席',tail:'斟茶待客',ink:'#143b36',accent:'#336552',colors:['#f7f7e9','#e6ecd4','#b8cfac'],draw:teapot},
    louvre:{name:'玻璃艺廊',en:'GALLERY',title:'玻璃金字塔',tail:'美术馆夜景',ink:'#1b3352',accent:'#2d517b',colors:['#fff4df','#efebdb','#c0dbea'],draw:louvre},
    sailor:{name:'远洋帆影',en:'SAILING',title:'扬帆远行',tail:'灯塔引航',ink:'#1c354f',accent:'#28547c',colors:['#eaf8ff','#d9edf9','#97d3ea'],draw:sailor},
    zeppelin:{name:'云端邮轮',en:'ZEPPELIN',title:'复古飞艇',tail:'飞艇归港',ink:'#2e3049',accent:'#8b3c26',colors:['#fef4e4','#ede8df','#b5d5e2'],draw:zeppelin},
    bonsai:{name:'山石四季',en:'BONSAI',title:'常青松柏',tail:'山间秋叶',ink:'#233b33',accent:'#5b6030',colors:['#f6f2dc','#eee8cd','#d3d7b9'],draw:bonsai},
    vinery:{name:'葡园拾光',en:'VINEYARD',title:'紫葡萄藤',tail:'橡木桶与果实',ink:'#442640',accent:'#83415b',colors:['#fff1eb','#f3dfdd','#dfc1d2'],draw:vinery}
  };
})();
