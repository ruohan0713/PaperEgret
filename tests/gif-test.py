from pathlib import Path
import tempfile,sys,base64,json,hashlib
from playwright.sync_api import sync_playwright
from PIL import Image,ImageSequence
import numpy as np
here=Path(__file__).resolve().parent
src=here.parent/'src'/'gif.js'
test=here/'gif-check.html'
test.write_text('<meta charset="utf-8"><title>纸鹭 · 离线 GIF 自检</title><script>'+src.read_text('utf8')+'\n</script>',encoding='utf8')
run="""async kind=>{
 const W=720,H=kind==='title'?490:kind==='noise'?212:24,N=kind==='title'?60:24;
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),frames=[];
 let seed=16;
 const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed>>>24};
 const refs={};
 for(let i=0;i<N;i++){
   ctx.clearRect(0,0,W,H);
   if(kind==='title'){
     ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
     const grad=ctx.createLinearGradient(0,0,W,240);grad.addColorStop(0,'#0d343a');grad.addColorStop(.42,'#417991');grad.addColorStop(1,'#f8af8c');
     ctx.fillStyle=grad;ctx.fillRect(0,0,W,244);
     ctx.fillStyle='#fcfaf2';ctx.font='bold 49px Microsoft YaHei';ctx.fillText('纸鹭 · 纸面上的微光',48,101);
     ctx.fillStyle='#fbae6e';ctx.font='26px Georgia';ctx.fillText('PaperEgret   /   0123456789',52,166);
     ctx.fillStyle='#164e53';ctx.font='bold 33px Microsoft YaHei';ctx.fillText('在纸页与花瓣之间，留一点空白。',35,339);
     ctx.fillStyle='#94bb82';ctx.fillRect(53,392,65,18);ctx.fillStyle='#88bfc7';ctx.fillRect(128,392,65,18);
     ctx.save();ctx.translate(582+60*Math.sin(i*2*Math.PI/N),94+42*Math.cos(i*2*Math.PI/N));ctx.rotate(i*2*Math.PI/N);
     for(let k=0;k<9;k++){ctx.rotate(2*Math.PI/9);ctx.fillStyle=k%2?'#ffeedd':'#ffc54a';ctx.beginPath();ctx.ellipse(0,-29,14,24,0,0,Math.PI*2);ctx.fill()}
     ctx.restore();
   }else if(kind==='noise'){
     const image=ctx.createImageData(W,H);
     for(let j=0;j<image.data.length;j+=4){
        const col=random()%251;
        image.data[j]=col;image.data[j+1]=(col*29)%256;image.data[j+2]=(col*53)%256;image.data[j+3]=255;
     }ctx.putImageData(image,0,0);
   }else if(kind==='alpha'){
     ctx.fillStyle='rgba(12,108,136,0.5)';ctx.fillRect(34*Math.floor(i/2),2,28,18);
     ctx.fillStyle='black';ctx.fillRect(500,2,12,20);
   }
   const data=ctx.getImageData(0,0,W,H).data;
   frames.push(data);
   if([0,1,7,N-1].includes(i))refs[i]=canvas.toDataURL('image/png').split(',')[1];
 }
 const now=performance.now(),blob=await encodeLoop(frames,W,H,1000/12);
 const elapsed=Math.round(performance.now()-now);
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=kind+'.gif';a.click();
 return {kind,refs,elapsed,bytes:blob.size,type:blob.type,W,H,N};
}"""
from io import BytesIO
report={}
with tempfile.TemporaryDirectory(dir=here) as td,sync_playwright() as p:
    ctx=p.chromium.launch_persistent_context(Path(td)/'profile',channel='msedge',headless=False,offline=True,service_workers='block',accept_downloads=True,downloads_path=Path(td)/'downloads',args=['--remote-debugging-port=0','--disable-sync','--disable-extensions','--disable-background-networking'])
    try:
        page=ctx.pages[0];page.goto(test.as_uri())
        for category in ['alpha','blank','noise','title']:
            with page.expect_download(timeout=20000) as dl:
                result=page.evaluate(run,category)
            path=here/(category+'.gif')
            dl.value.save_as(path)
            refs=result.pop('refs')
            book=Image.open(path)
            assert book.size==(result['W'],result['H']) and book.info['loop']==0 and book.n_frames==result['N']
            assert result['type']=='image/gif'
            timing=0;mae={};areas=[]
            for n,frame in enumerate(ImageSequence.Iterator(book)):
                rect=frame.dispose_extent;areas.append((rect[2]-rect[0])*(rect[3]-rect[1]))
                timing+=frame.info['duration']
                rgb=frame.convert('RGB')
                if str(n) in refs:
                    rgba=Image.open(BytesIO(base64.b64decode(refs[str(n)]))).convert('RGBA')
                    raw=Image.new('RGBA',book.size,'white');raw.alpha_composite(rgba)
                    err=np.abs(np.array(raw.convert('RGB'),dtype=np.int16)-np.array(rgb,dtype=np.int16))
                    mae[n]=round(float(err.mean()),3)
                    assert err.max()<=1 if category!='title' else mae[n]<4
                    if n==7:rgb.save(here/(category+'-decoded.png'))
            assert abs(timing-1000*result['N']/12)<10
            result.update(mae=mae,total_ms=timing,average_frame_area=round(sum(areas[1:])/(len(areas)-1)))
            report[category]=result
            print(result,flush=True)
        errors=page.evaluate('''async()=>{const caught=[];for(const params of [[[],3,3,100],[[new Uint8ClampedArray(7)],2,2,100],[[new Uint8ClampedArray(4)],-1,1,1]])try{await encodeLoop(...params)}catch(e){caught.push(e.name)}return caught}''')
        assert len(errors)==3
    finally:ctx.close()
report['sha256']=hashlib.sha256(src.read_bytes()).hexdigest()
(here/'encoder-results.json').write_text(json.dumps(report,indent=2),encoding='utf8')
