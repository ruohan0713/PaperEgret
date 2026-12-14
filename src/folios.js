// 以图为主的四种书刊构图，SVG 和 GIF 共用。只用内联文字和自然流式布局。
const folios={spread:'对页',nocturne:'夜映',exlibris:'书标',dispatch:'画报',archive:'馆藏',story:'诗笺',imprintpage:'色签',duet:'双栏'};
function setFolio(layout,foot,cfg,s,image,wide){
  const t=THEMES[cfg.theme],serif=chooseType(cfg.titleType,s);
  const subject=foot?cfg.ending:cfg.mast,description=foot?cfg.endline:cfg.follow;
  const tag=foot?'FIN  /  '+s.en:cfg.kicker;
  const sec=(css,content)=>`<section style="${css}">${content}</section>`;
  const row=(content,more='')=>sec('display:flex;align-items:center;gap:12px;'+more,content);
  const text=(val,color,size,weight,family,ls=.22,m='0')=>val?
    `<p style="margin:${m};line-height:1.45;font-size:${size}px;font-weight:${weight};letter-spacing:${ls}px;font-family:${family};color:${color};overflow-wrap:anywhere;word-break:break-word;">${escHtml(val)}</p>`:'';
  const hero=(size,color=t.ink)=>text(subject,color,Array.from(subject).length>9?size-4:size,700,serif);
  const cap=(color=t.primary)=>text(tag,color,10,650,titleFamilies.mono,1.5);
  const note=(color=t.muted)=>text(description,color,13,400,titleFamilies.sans,.25,'4px 0 0');
  const pic=(width,extra='')=>sec(`width:${width}%;flex-shrink:0;${extra}`,image);
  if(layout==='archive'){
    const meta=row(sec('flex:1;min-width:0;',cap())+text(s.en,t.muted,10,600,titleFamilies.mono,1.1),'margin-bottom:8px;');
    return meta+sec('background-color:'+t.primary_soft+';padding:'+(wide?'0':'8px 0')+';',pic(wide?100:54,'margin:0 auto;'))+
      row(sec('flex:1;min-width:0;',hero(24))+sec('max-width:47%;text-align:right;',note()),'margin-top:8px;');
  }
  if(layout==='story'){
    return sec('text-align:center;',cap()+sec('margin:4px 0 12px;',hero(29))+
      pic(wide?100:50,'margin:0 auto;')+sec('margin-top:8px;',note()));
  }
  if(layout==='imprintpage'){
    return row(sec('min-width:0;flex:1;',sec('display:inline-block;max-width:100%;padding:3px 8px;background-color:'+t.primary+';',cap('#ffffff'))+
      sec('margin:8px 0 5px;',hero(25))+note())+pic(wide?46:42));
  }
  if(layout==='duet'){
    const caption=sec('flex:1;min-width:0;padding:12px 0;',cap(t.primary_light)+sec('margin:5px 0;',hero(22,'#ffffff'))+note('#eaf5f3'));
    const plate=pic(46,'background-color:'+t.primary_soft+';');
    return row(foot?plate+caption:caption+plate,'padding:11px 13px;background-color:'+t.ink+';');
  }
  if(layout==='spread'){
    const page=sec('flex:1;min-width:0;padding:12px 0;',cap()+sec('margin:9px 0 2px;',hero(24))+note());
    const plate=pic(wide?49:42);
    return row(foot?page+plate:plate+page,`padding:10px 14px;background-color:${t.primary_soft};`);
  }
  if(layout==='nocturne'){
    const shot=pic(wide?100:46,'margin:0 auto;');
    const copy=row(sec('flex:1;min-width:0;',cap(t.primary_light)+hero(25,'#ffffff'))+
      sec('max-width:48%;text-align:right;text-wrap:balance;',note('#f6f4ea')),'padding:12px 16px 15px;');
    return sec('background-color:'+t.ink+';'+(wide?'':'padding-top:10px;'),shot+copy);
  }
  if(layout==='exlibris'){
    const side=sec('flex:1;min-width:0;text-align:right;',cap());
    const right=sec('flex:1;min-width:0;text-align:left;',text(s.en,t.primary,10,650,titleFamilies.mono,1.2));
    return sec('text-align:center;',row(side+pic(wide?39:29)+right,'margin:0 0 8px;')+hero(28)+note());
  }
  return row(sec('min-width:0;flex:1;',cap()+hero(30))+pic(wide?48:34),'align-items:flex-end;')+
    row(sec('flex:1;min-width:0;',note())+text(s.en,t.primary,10,600,titleFamilies.mono,1.4),'margin-top:7px;');
}
