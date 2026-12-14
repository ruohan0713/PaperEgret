// 轻量立体雕塑。光泽、背光与投影分别绘制，所有轮廓都可独立呈现。
const sculptureEditions = (() => {
  const c=circle,e=oval,p=path,l=line,R=repeat,G=group,n=fix;
  const {cos,sin,PI}=Math,full=2*PI,white='#ffffff';
  const A=x=>'opacity="'+x+'"',dot=(x,y)=>n(x)+' '+n(y);
  const spin=(s,lo,hi,d)=>'<g>'+move('rotate',lo+';'+hi+';'+lo,d,true)+s+'</g>';
  const orbit=(s,d,side=1)=>rotate(s,d,side*360);
  const shade=(y,w,h=11,clr='#1b2751')=>R(4,i=>e(160,y,w*(1-i*.18),h*(1-i*.21),clr,A(.055+i*.022)));
  const star=(x,y,s,ink=white)=>place(x,y,s,p('M0-15Q1-1 13 0Q1 1 0 15Q-1 1-13 0Q-1-1 0-15',ink));
  // 由一组材质取样色在相邻面之间插值。
  function ramp(colors,t){
    let u=Math.max(0,Math.min(1,t))*(colors.length-1),i=Math.min(Math.floor(u),colors.length-2);
    return '#'+[1,3,5].map(j=>{
      let v=parseInt(colors[i].slice(j,j+2),16),w=parseInt(colors[i+1].slice(j,j+2),16);
      return Math.round(v+(w-v)*(u-i)).toString(16).padStart(2,'0');
    }).join('');
  }
  const pearl=(x,y,r,[base,tone,lit])=>place(x,y,r/20,
    c(0,0,20,base)+c(-1,-2,18,tone)+c(-4,-5,14,lit)+
    p('M-14 0Q-6-19 11-12Q-5-25-14 0',white,A(.64))+
    e(-7,-10,5,3.5,white)+l('M4 16Q14 14 17 2',lit,1.8,.82));
  function helixArt(g,foot,open){
    const aqua=['#12536a','#108d96','#2ad7c7','#9efae3','#e0fffb'];
    const fire=foot?['#444899','#6d6cdb','#b5acff','#f0d8ff','#fffcff']:['#994240','#dc6852','#ff975b','#ffdc90','#fff4db'];
    const depth=foot?63:49,period=foot?2:3,pitch=234/period;
    const strand=(k,side,near)=>{
      const x=n(-117+k*pitch),amp=depth*side;
      const d='M'+x+' '+amp+'c'+dot(pitch*.42,0)+' '+dot(pitch*.58,-2*amp)+' '+dot(pitch,-2*amp);
      const palette=(k%2?-side:side)>0?aqua:fire;
      const filament=(w,i,y=0,alpha=1)=>'<path d="'+d+'" fill="none" stroke="'+palette[i]+'" stroke-width="'+w+'" stroke-linecap="round" opacity="'+alpha+'" transform="translate(0 '+y+')"/>';
      return near?filament(21,0,1)+filament(19,1)+filament(15,2,-1)+filament(8,3,-3)+filament(2.2,4,-5):
        filament(16,0)+filament(12,1,-1)+filament(4,2,-4,.85);
    };
    const links=R(19,i=>{
      let u=(i+.5)/19,x=n(-117+234*u),y=n(depth*cos(PI*period*u)),top=Math.abs(y),dir=y<0?-1:1;
      if(top<10)return '';
      return l('M'+x+' '+(-top)+'V'+top,open?'#2d6976':'#84c7c4',4.4)+
        l('M'+n(x-1)+' '+(-top)+'V'+top,open?'#88bdb8':'#e2ffff',1.4)+
        c(x,dir*top*.48,4.5,aqua[2],stroke(aqua[0],1.3))+
        c(x,-dir*top*.48,4.5,fire[2],stroke(fire[0],1.3));
    });
    const structure=R(period,k=>strand(k,-1,false))+links+
      R(period,k=>strand(k,1,true))+
      pearl(-117,-depth,11,fire)+pearl(-117,depth,12,aqua)+
      pearl(117,depth,12,period%2?fire:aqua)+pearl(117,-depth,11,period%2?aqua:fire);
    const sparkles=pulse(star(-45,depth-3,.76)+star(102,-depth,.6),3.6);
    const field=open?'#197a86':'#70d7d8';
    return shade(219,106,10)+
      place(160,119,1,spin(structure+sparkles,-3,3,6.2),foot?12:-27)+
      bob(pearl(foot?79:53,foot?193:61,10,aqua),3,-12,5)+bob(pearl(foot?225:267,foot?47:180,13,fire),-6,-16,6.2)+
      pulse(c(84,31,3,field)+c(71,45,1.7,field)+c(259,207,2.6,field),4.2);
  }

  function ribbonArt(g,foot,open){
    // 两条空间参数曲线分别形成扭带与双纽线。按离观察者的距离排序，交叉处的遮挡不靠蒙版。
    const colors=foot?['#24156b','#584ce6','#927bf4','#ff65a1','#ffbd76','#fff4bb','#ff9950','#d72f70','#7435ca','#24156b']:
      ['#261477','#5c57ea','#9da5ff','#ffc6ab','#ffa740','#ff5356','#c02f92','#773cdf','#3f22b6','#261477'];
    const bands=72;
    function ray(t,d){
      if(foot){
        const m=111*cos(t),v=104*cos(2*t),len=Math.hypot(m,v),width=23*(.7+.35*cos(t));
        return [111*sin(t)-v*d*width/len,52*sin(2*t)+m*d*width/len];
      }
      const twist=t*1.5-.64,wide=37*cos(twist),high=39*sin(twist);
      return [(98+d*wide)*cos(t),(62+.57*d*wide)*sin(t)+d*high+sin(2*t)*14];
    }
    const panels=Array.from({length:bands},(_,i)=>{
      const u=i/bands,t=full*u,t1=full*(i+1)/bands;
      const coords=[ray(t,-1),ray(t1,-1),ray(t1,1),ray(t,1)];
      const z=foot?cos(t):sin(t);
      const color=ramp(colors,u);
      const gloss=foot?Math.sin(4*t+.7):Math.cos(3*t-1.4);
      const tone=gloss>0?ramp([color,'#fff7ef'],gloss**5*.48):ramp([color,'#200657'],(-gloss)**3*.49);
      const d='M'+coords.map(q=>dot(...q)).join('L')+'Z';
      return {z,body:p(d,tone,stroke(tone,.85)+' stroke-linejoin="round"')};
    }).sort((a,b)=>a.z-b.z);
    const rim=(lo,hi,side)=>{
      const d=R(hi-lo+1,i=>(i?'L':'M')+dot(...ray(full*(lo+i)/bands,side)));
      return l(d,'#6c3676',3,.19)+l(d,white,1.5,.8)+pulse(l(d,'#fff2da',3,.77),3+side);
    };
    // 色光延带面依次掠过。静帧中的底色仍由上面的独立小切面负责。
    const veil=R(6,i=>{
      const contour=(k,d)=>dot(...ray(full*(i*12+k*2)/bands,d));
      const d=R(7,j=>(j?'L':'M')+contour(j,-1))+R(7,j=>'L'+contour(6-j,1))+'Z';
      return '<path d="'+d+'" fill="#ffb16e" opacity=".19">'+
        anim('fill','#ffbf53;#fc2d88;#652aff;#31deff;#ffbf53',8,-i*1.25)+'</path>';
    });
    const surface=panels.map(k=>k.body).join('')+veil+
      (foot?rim(0,14,-1)+rim(58,72,1):rim(4,29,-1)+rim(6,34,1));
    const backdrop=e(160,221,110,12,'#7e465d',A(.065))+shade(221,81,9,'#7e465d');
    const bead=foot?['#3b146e','#7156e8','#dab0fb']:['#c13861','#fe735a','#ffcb79'];
    return backdrop+place(160,116,foot?1:.97,spin(surface,-4,4,6.8),foot?-15:-8)+
      bob(pearl(foot?82:219,foot?54:43,12,bead),-5,-9,3.7)+bob(pearl(foot?242:82,foot?202:190,7,bead),4,-11,4.7);
  }

  function gyroArt(g,foot,open){
    // 半环按后弧、轴心、前弧的顺序分层。两半使用相同的轴、相位和周期。
    const silver=['#273c48','#637a85','#c5ddd7','#f8ffed','#8da29f','#3d5058','#f9fcea'];
    const gold=['#73351c','#ba6838','#f7bc6e','#fff2bf','#d99957','#9b4d29','#ffefaa'];
    const hoops=foot?[[125,44,-10,13,7],[99,42,12,-36,5.3],[73,34,-16,28,4.8]]:
      [[124,50,-24,17,8],[101,48,52,-38,6.1],[72,31,98,51,5.2]];
    function ring(i,front){
      const [rx,ry,start,delta,dur]=hoops[i],s=front?1:-1,colors=i===1?gold:silver;
      const arc=(offset,lo,hi,clr,w)=>{
        const x=t=>dot((rx+offset)*cos(t),s*(ry+offset)*sin(t));
        const begin=PI*lo,to=PI*hi;
        return l('M'+x(begin)+'A'+(rx+offset)+' '+(ry+offset)+' 0 0 '+(front?'1':'0')+' '+x(to),colors[clr],w);
      };
      const metal=arc(0,0,1,0,19)+arc(.7,0,1,1,16)+arc(2,0,1,4,12)+
        arc(3,0,1,2,8)+arc(5,0,1,3,3)+arc(-5,0,1,5,4)+arc(-7,0,1,6,1.5)+
        arc(1,.05,.18,0,12)+arc(2,.14,.2,1,10)+arc(0,.21,.29,3,14)+arc(-1,.23,.25,6,15)+
        arc(1,.45,.57,5,10)+arc(1,.58,.67,4,9)+arc(1,.69,.77,3,12)+arc(-1,.73,.75,6,15)+arc(5,.02,.42,3,1.4);
      return G('rotate('+start+')',spin(metal,-delta,delta,dur));
    }
    const sphere=c(0,0,39,'#19232c')+c(0,-1,38,'#b26c32')+
      c(-2,-4,35,'#eca54d')+c(-5,-9,29,'#ffd685')+c(-9,-14,23,'#fff3c6')+
      p('M-37-1A37 37 0 0 0 37 1Q15-12-37-1','#a44726')+
      p('M-34 7Q-20 34 0 36Q29 32 35 10Q21-5-34 7','#d66327')+
      p('M-17 28Q9 43 29 17Q20 5-17 28','#ffa641')+
      l('M-33-8Q-26-30-6-32',white,3.4,.95)+e(-17,-19,9,5,white)+
      l('M2 33Q24 30 31 15','#ffffa9',2.1);
    const kinetic=ring(0,false)+ring(1,false)+ring(2,false)+sphere+ring(2,true)+ring(1,true)+ring(0,true);
    return shade(225,108,11)+place(160,117,.98,kinetic)+pulse(star(67,79,.76,open?'#84a6a7':white)+
      star(247,161,.57,'#ffecab')+star(153,88,.5),3.5);
  }

  function crystalArt(g,foot,open){
    // 各棱面分出入射光、反射、背面暗部和内部折射。侧面的断层保留一组细小偏色。
    const violet=['#202e82','#5441cc','#8674ff','#c9acff','#f2d9ff','#ffcfe5'];
    const blue=['#082e77','#2054c1','#3e9cf7','#81ceff','#c6fdff','#e0f9ff'];
    const cyan=['#00527e','#1586a7','#4cced1','#80ffec','#d7fff3','#d4eeff'];
    const shard=(x,y,s,ang,M)=>{
      const side=p('M-30-119L-4-173L30-132V-13L0 0L-30-14Z',M[0],stroke(M[1],1.5))+
        p('M-30-119L-4-173L-6-102L-30-14Z',M[3])+
        p('M-4-173L30-132L10-109L-8-102Z',M[2])+
        p('M-4-173L-6-102L10-109Z',M[5])+
        p('M-30-14V-119L-7-102L-5-9Z',M[2])+
        p('M-7-102L10-109L8-3L-7-6Z',M[3])+
        p('M10-109L30-132L29-15L8-3Z',M[1])+
        p('M-30-119L-11-39L-7-102Z M11-106L26-77L30-132Z',M[4],A(.7))+
        p('M-5-166L-25-120L-14-123Z M-26-104L-8-70L-7-102Z M-5-102L10-108L-6-67Z',white,A(.64))+
        p('M-30-14L-7-79L8-50L27-90L30-14L8-1Z',M[0],A(.42))+
        p('M-30-36L-11-69L-7-30L8-16L8-46L29-32L8-4Z',M[5],A(.46))+
        l('M-30-119L-7-102L10-109L30-132M-7-102V-20M-29-120L-5-171',M[4],1.9,.95)+
        l('M-24-98V-43M-20-71V-49M15-104V-28',M[3],1.4,.84)+
        pulse(p('M-6-98L9-105L8-86L-6-56Z M-6-51L8-78V-68L-6-44Z',white,A(.52)),3.7+s);
      return place(x,y,s,side,ang);
    };
    const base=p('M48 177L111 154L214 154L274 181L243 211L136 230L72 208Z',blue[0])+
      p('M48 177L111 154L214 154L274 181L194 211L105 201Z',blue[2])+
      p('M48 177L105 201L136 230L72 208Z',blue[1])+
      p('M105 201L194 211L136 230Z',violet[1])+p('M194 211L274 181L243 211Z',violet[2])+
      l('M49 177L105 201L194 211L273 181',blue[4],1.9);
    const field=shard(158,174,.89,35,blue)+shard(149,175,.8,-29,violet)+
      shard(167,193,1.04,6,blue)+shard(147,191,.62,-57,blue)+shard(188,190,.67,53,violet)+
      shard(126,200,.61,-15,cyan)+shard(182,208,.5,24,cyan)+shard(151,211,.34,-19,violet);
    const fan=shard(166,182,.78,-53,cyan)+shard(160,178,.8,49,violet)+
      shard(155,190,.89,-25,blue)+shard(169,190,.91,26,cyan)+shard(161,194,1.03,0,violet);
    return shade(221,111,13)+
      (foot?G('translate(320 236) rotate(180)',bob(fan,0,8,5.6)):base+field)+
      pulse(star(229,61,.84,'#636ac2')+star(94,149,.85)+star(185,86,1.1),3.3)+
      bob(pearl(60,foot?192:73,8,blue),0,-10,4.2)+bob(pearl(272,foot?153:98,5,violet),2,-15,5.2);
  }

  function waveArt(g,foot,open){
    const palette=['#27ccd7','#94eaf4','#71a2ff','#7351e7','#b379f4','#fe86aa','#ffbb79'];
    const count=foot?29:23;
    const prism=(u,h)=>{
      const col=ramp(palette,u),side=ramp([col,'#17113b'],.57),shine=ramp([col,white],.73);
      const bevel=foot?3:4,width=foot?4:5;
      const tube=p('M-'+width+' 0V-'+h+'L0-'+(h+bevel)+'L'+width+'-'+h+'V0L0 '+bevel+'Z',side)+
        p('M-'+width+' 0V-'+h+'L0-'+(h+bevel)+'V'+bevel+'Z',col)+
        p('M-'+width+'-'+h+'L0-'+(h+bevel)+'L'+width+'-'+h+'L0-'+(h-bevel)+'Z',shine)+
        l('M0 '+(1-h)+'V'+(bevel-1),shine,1.2,.87);
      const values=R(7,i=>(i?';':'')+'1 '+n(.8+.24*sin(full*(i/6+u*1.7))+.18*sin(full*(i/3-u*2))));
      const echo=foot?'':p('M-5 6L0 3L5 6V'+n(.51*h+6)+'L0 '+n(.51*h+9)+'L-5 '+n(.51*h+6)+'Z',col,A(open?.22:.35));
      return '<g>'+move('scale',values,foot?4.8:3.7)+echo+tube+'</g>';
    };
    if(foot){
      const halo=R(count,i=>{
        const t=full*i/count,h=Math.round(25+31*Math.pow(cos(t*3),2)+8*sin(t*2));
        return G('rotate('+n(t*180/PI)+') translate(0 -43)',prism(.5+.5*sin(t),h));
      });
      const disk=c(0,0,37,'#211843',stroke('#8565ef',1.5))+c(0,0,30,'#3a286b',stroke('#c7a0ff',1.3))+
        c(0,0,25,'#211843')+pearl(0,0,19,['#432083','#9663ed','#fce7ff']);
      return shade(224,102,11)+place(160,118,.95,orbit(halo,33,-1)+disk);
    }
    const wave=R(count,i=>{
      const u=i/(count-1),x=26+i*12.2,base=151+17*sin(full*u);
      const h=Math.round(15+99*Math.pow(Math.sin(u*PI),1.3)*Math.pow(.68+.32*cos(full*(u*2.6-.37)),1.18));
      return G('translate('+dot(x,base)+')',prism(u,h));
    });
    const wire=R(3,j=>l('M13 '+(130+j*6)+'C61 152 74 79 111 108S177 183 220 112Q266 59 305 131',open?'#7560db':'#c49bf9',1.1,.4-j*.09));
    return shade(219,113,12)+wire+wave+
      pulse(star(44,83,.65,open?'#4e68c1':'#8aeeff')+star(249,46,.84,'#ffa380'),3);
  }

  function foldsArt(g,foot,open){
    // 纸鹤的两扇翼以各自折线的肩点作小幅反向摆动。收翼时换为低首饮水的姿态。
    const red='#ed442d',verm='#c62e23',blood='#992523',dark='#1f3754',navy='#32517d',gold='#ffbc51',cream='#fff3d1';
    const farWing=foot?
      p('M112 152L154 57L202 157Z',dark)+p('M154 57L135 140L174 126Z',navy)+p('M154 57L133 100L118 142Z','#40689b'):
      p('M140 142L42 49L178 107Z',dark)+p('M42 49L154 105L139 142Z',navy)+p('M42 49L142 105L151 124Z','#567bb2');
    const tail=foot?
      p('M198 151L298 72L210 177L152 185Z',verm)+p('M198 151L298 72L184 174Z',gold)+p('M191 167L298 72L230 154Z',red):
      p('M108 118L13 95L118 169L164 177Z',verm)+p('M13 95L119 123L143 159Z',gold)+p('M13 95L99 130L131 164Z','#ff7947');
    const head=foot?
      p('M151 168L76 72L38 141L50 160L83 110L131 186Z',red)+
      p('M76 72L83 110L131 186L115 146Z',verm)+p('M76 72L38 141L68 113Z','#ff7540')+
      p('M76 72L50 160L83 110Z','#fc834a')+p('M38 141L50 160L27 202Z',dark)+p('M38 141L40 164L27 202Z',navy):
      p('M136 181L242 66L298 78L252 90L203 154Z',red)+
      p('M136 181L242 66L227 101Z','#ff8252')+p('M242 66L252 90L203 154L177 161Z',verm)+
      p('M242 66L298 78L252 90Z',dark)+p('M242 66L298 78L249 78Z',navy);
    const body=foot?p('M90 142L147 118L252 148L172 195L130 189Z',blood)+
      p('M90 142L147 118L252 148L160 167Z',gold)+p('M90 142L160 167L130 189Z','#ff6036')+
      p('M160 167L252 148L172 195Z',verm)+p('M130 189L160 167L172 195Z',red):
      p('M69 126L172 110L226 122L142 183Z',blood)+p('M69 126L172 110L226 122L161 152Z',cream)+
      p('M69 126L161 152L142 183Z','#fe8041')+p('M142 183L161 152L226 122Z',red);
    const wing=foot?
      p('M119 157L258 43L197 164L162 181Z',red)+
      p('M119 157L258 43L155 159Z','#ff8446')+p('M258 43L155 159L162 181Z','#f86136')+
      p('M258 43L197 164L162 181L184 151Z',verm)+
      p('M258 43L205 145L197 164L179 171Z',blood)+l('M119 157L258 43L155 159','#ffd181',1.35):
      p('M115 154L164 12L190 136L143 181Z',red)+p('M115 154L164 12L141 149Z','#ff8246')+
      p('M164 12L141 149L143 181Z','#ff6134')+p('M164 12L190 136L143 181L169 126Z',verm)+
      p('M164 12L190 136L175 150Z',blood)+l('M115 154L164 12L141 149','#ffd181',1.35);
    const pivot=(body,x,y,lo,hi)=>G('translate('+x+' '+y+')',spin(G('translate(-'+x+' -'+y+')',body),lo,hi,5));
    const crane=pivot(farWing,150,126,foot?-1:4,foot?1:-8)+tail+head+body+
      pivot(wing,153,153,foot?1:-9,foot?-2:12);
    const ripples=pulse(l('M69 204Q149 200 221 205M177 215H268M48 212H125',open?navy:'#b48970',1.5,.55),3.4)+
      pulse(l('M12 202H65M107 210H134M213 196H281',navy,1.4,.5),2.9);
    const sun=c(foot?90:209,foot?82:95,65,'#ffbf60',A(.3))+c(foot?90:209,foot?82:95,49,'#ffbe60',A(.58));
    return sun+shade(foot?202:214,94,9,'#914634')+
      (foot?ripples+crane:bob(crane,3,-8,5.3))+
      pulse(star(foot?264:78,foot?59:182,.86,red)+star(foot?69:249,foot?169:132,.61,gold),3.4);
  }

  return {
    helix:{name:'双链流光',en:'HELIX',title:'双螺旋',tail:'交错分子链',ink:'#f2fff8',accent:'#79f4db',colors:['#071d31','#0b3d50','#196272'],draw:helixArt},
    ribbon:{name:'绚彩曲面',en:'RIBBON',title:'扭转缎带',tail:'无穷纽线',ink:'#382344',accent:'#874060',colors:['#fff6ef','#ffeada','#f4d9d7'],draw:ribbonArt},
    gyro:{name:'镜面陀仪',en:'GYROSCOPE',title:'交错金属环',tail:'同心轨道',ink:'#f4f9ec',accent:'#ffcf8a',colors:['#101b1f','#1a3639','#305355'],draw:gyroArt},
    crystal:{name:'冰川晶簇',en:'CRYSTAL',title:'冰蓝晶簇',tail:'倒悬晶帘',ink:'#152f56',accent:'#2854a0',colors:['#f0f8ff','#e4efff','#c6d8fd'],draw:crystalArt},
    wave:{name:'弦彩声场',en:'RESONANCE',title:'立体声波',tail:'环形频谱',ink:'#fff5ff',accent:'#e1c4ff',colors:['#16102c','#2f1d50','#513568'],draw:waveArt},
    folds:{name:'朱砂纸鹤',en:'ORIGAMI',title:'纸鹤振翅',tail:'收翼饮水',ink:'#352a24',accent:'#a6371b',colors:['#fffaf0','#fbf1df','#f6dbc5'],draw:foldsArt}
  };
})();
