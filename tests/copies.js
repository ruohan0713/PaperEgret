() => {
 const result={sets:[],components:{},componentsList:{},editions:{},issues:[]};
 const verifyPictures=(id,h,shots)=>{
    const orig=document.createElement('template'),pack=document.createElement('template');
    orig.innerHTML=h;pack.innerHTML=shots.html;
    const names=[],keys=[];
    let number=0;
    const pad=n=>String(n).padStart(2,'0');
    for(const element of orig.content.children){
       const key=element.dataset.wx||'';
       const name=key.startsWith('h2-')?'章节'+pad(++number):({'top-follow':'刊头','foot-follow':'文末','footer-follow':'文末',edge:'边饰',divider:'分隔'})[key];
       if(name){names.push(pad(names.length+1)+'-'+name);keys.push(key)}
    }
    const markers=Array.from(pack.content.querySelectorAll('[data-wx=art-slot]'),e=>e.textContent);
    if(JSON.stringify(shots.names)!==JSON.stringify(names)||JSON.stringify(markers)!==JSON.stringify(names.map(n=>'[插入组件图片] '+n))||pack.content.querySelector('svg')||orig.content.children.length!==pack.content.children.length)
       result.issues.push(['bad markers',id,names,shots.names,markers]);
    return {keys,names};
 };
 const originalText=ARTICLE.blocks.find(b=>b.type==='p').text.slice(0,8);
 const wordcount=ARTICLE.wordCountWx;
 const validate=(id,button)=>{
    const before=window.mockState.counter;
    window.clipPayload='';button.click();
    const html=window.clipPayload;
    const frag=document.createElement('template');frag.innerHTML=html;
    const ids=frag.content.querySelectorAll('[id],filter,defs,[clip-path],script,img,video,[href],[contenteditable],[data-line],[onclick]');
    if(window.mockState.counter!==before+1||!html||ids.length||/url\(#|file:|blob:|NaN|undefined/.test(html))
       result.issues.push(['bad fragment',id,html.length,ids.length]);
    return html;
 };
 if(dialog.open)dialog.close();
 document.querySelector('[data-tab=styles]').click();
 for(const key of editionOrder){
    document.querySelector('[data-preset="'+key+'"]').click();
    const h=validate(key,document.querySelector('#btn-copy-all'));
    const copy=window.getWechatCopyHtml(),count=(h.match(/<animate/gi)||[]).length;
    const shots=pictureEdition(),film=collections[key].film;
    const shot=verifyPictures(key,h,shots);
    const expected=shot.names.length;
    result.editions[key]=shot;
    if(copy!==h||!h.includes(originalText)||!window.plainPayload.includes(originalText)||state.preset!==key||
       !count||ARTICLE.wordCountWx!==wordcount||shots.names.length!==expected||shots.html.includes('<svg')||
       (film&&(!h.includes(key+'.gif')||!h.includes(collections[key].after+'.gif'))))
        result.issues.push(['edition mismatch',key,h.length,count,shots.names.length,expected]);
    if(dialog.open)dialog.close();
    result.sets.push([key,h.length,count]);
 }
 const saved={state,footnote:ARTICLE.footnote};
 try{
   ARTICLE.footnote='图片占位校验。';
   for(const key of editionOrder){
     state={...saved.state,...bundle(key),...closing(key),location:'both',dividerStyle:'twig',edge:'facet'};
     const shot=verifyPictures(key+'+both',window.getWechatCopyHtml(),pictureEdition());
     const expected=[...(!collections[key].film?['刊头']:[]),'边饰',...ARTICLE.blocks.filter(b=>b.type==='h2').map((_,i)=>'章节'+String(i+1).padStart(2,'0')),'分隔','边饰',...(!collections[key].film?['文末']:[])];
     if(JSON.stringify(shot.names.map(n=>n.slice(3)))!==JSON.stringify(expected))result.issues.push(['missing groups',key,expected,shot.names]);
     result.editions[key+'+both']=shot;
   }
 }finally{ARTICLE.footnote=saved.footnote;state=saved.state}
 document.querySelector('[data-preset=lotus]').click();
 document.querySelector('[data-tab=library]').click();
 for(const cat of ['top','foot','head','edge','divider','body']){
   document.querySelector('[data-cat='+cat+']').click();
   const keys=[];
   for(const btn of document.querySelectorAll('#library [data-part]')){
     const key=btn.dataset.part,html=validate(cat+'-'+key,btn);
     const clip=document.querySelector('#module-'+key+' img[data-film]')?.dataset.film;
     if(clip&&!html.includes(clip+'.gif'))result.issues.push(['missing film marker',cat,key,clip]);
     keys.push(key);
   }
   result.componentsList[cat]=keys;
   result.components[cat]=keys.length;
 }
 document.querySelector('[data-tab=styles]').click();
 return result;
}
