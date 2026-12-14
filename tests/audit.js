()=>{window.runAudit=(layout,sample)=>{
const d=document.createElement('div'),cases=[],issues=[];
d.style.cssText='position:fixed;top:0;left:-1800px;overflow:visible;line-height:1.75;font-family:"PingFang SC","Microsoft YaHei",sans-serif;overflow-wrap:anywhere';
document.body.append(d);
for(const [k,s] of setList){
 state={...initial(),...bundle(k),...closing(k),topLayout:layout,footLayout:layout,motion:'normal'};
 if(sample==='stress')Object.assign(state,{mast:'W'.repeat(14),kicker:'W'.repeat(22),ending:'W'.repeat(10),follow:'W'.repeat(16),endline:'W'.repeat(16)});
 for(const side of ['top','foot']){
 const foot=side==='foot',id=k+'/'+layout+'/'+side+'/'+sample,t=THEMES[state.theme],bkey=foot?s.foot:k;
 const warn=(...args)=>issues.push([id,...args]);
 try{
 const raw=banner(side,bkey,t,false), normal=animated(raw),copied=animated(banner(side,bkey,t,true)),still=animated(raw,'off');
 d.innerHTML=normal;
 const animations=[...d.querySelectorAll('animate,animateTransform,animateMotion')];
 const img=d.querySelector('img'),svgs=[...d.querySelectorAll('svg')];
 if(!raw||/url\(|NaN|undefined|<defs|<filter|\bid="/.test(normal))warn('bad markup');
 if(s.film){
   const expected=foot?s.after:k;
   if(!img||img.dataset.film!==expected||img.src!==filmAsset(expected,'gif')||!still.includes(filmAsset(expected,'jpg'))||!copied.includes(expected+'.gif')||copied.includes('blob:'))warn('wrong image',expected);
 }else{
   if(!svgs.length||!animations.length)warn('missing',svgs.length,animations.length);
   if(normal!==copied)warn('copy differs');
   if(still.includes('<animate'))warn('off mode');
   if(!normal.includes(wechatMarkup(masthead(k,side))))warn('wrong SVG');
 }
 for(const a of animations){
   const get=n=>a.getAttribute(n),v=get('values')?.split(';')||[],kt=get('keyTimes')?.split(';').map(Number),ks=get('keySplines')?.split(';');
   if(!(parseFloat(get('dur'))>0)||!get('attributeName')||!v.length||v.some(a=>!a.trim())||kt&&(kt.length!==v.length||kt[0]!==0||kt.at(-1)!==1||kt.some((t,i)=>!isFinite(t)||t<kt[i-1]))||ks&&(ks.length!==v.length-1||ks.some(s=>s.trim().split(/[ ,]+/).length!==4)))warn('animation',a.outerHTML.slice(0,260));
 }
 for(const w of [375,680]){
   d.style.width=(w-32)+'px';
   if(d.scrollWidth>d.clientWidth+1)warn('overflow',w,d.scrollWidth);
   const texts=[...d.querySelectorAll('p')],pictures=[...d.querySelectorAll('img,svg')];
   for(const p of texts){
    const r=p.getBoundingClientRect();
    if(p.clientWidth&&p.scrollWidth>p.clientWidth+2)warn('p overflow',w,p.innerText.slice(0,22));
    for(const el of pictures){
     const b=el.getBoundingClientRect();
     if(Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top)>1&&Math.min(b.right,r.right)-Math.max(b.left,r.left)>1)warn('html overlap',w,p.innerText.slice(0,22));
    }
   }
   for(const el of pictures){
     const b=el.getBoundingClientRect();
     if(b.width<1||b.height<1)warn('empty',w);
     for(const tx of el.querySelectorAll('text')){
       const r=tx.getBoundingClientRect();
       if(r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2)warn('svg text overflow',w,tx.textContent.slice(0,20));
       if(layout==='panel'&&tx.parentElement===el&&(!foot&&(r.right-b.left)*720/b.width>395||foot&&(r.left-b.left)*720/b.width<342))warn('panel text overlap',w,tx.textContent.slice(0,20),Math.round((r.right-b.left)*720/b.width));
     }
   }
   cases.push([id,w,animations.length,svgs.length,img?.dataset.film||'']);
 }
 }catch(e){warn('error',String(e))}
 }
}
d.remove();return {issues,cases};
}}
