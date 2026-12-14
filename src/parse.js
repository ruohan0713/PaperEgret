// Node 和浏览器运行同一份解析与渲染逻辑。
let uid=0;
const nextId=prefix=>'wx5_'+prefix+'_'+(++uid)+'_';
const escHtml=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const chars=(s,n)=>Array.from(s||'').slice(0,n).join('');
const safeName=s=>String(s||'').trim().replace(/^.*[\\/]/,'');
function parseMD(raw,project='',sources={}){
  let title='',author='',digest='',topTag='',topHeadline='',footnote='',inResources=false;
  const blocks=[],resources=[],metrics=[],assets=[],letter={};
  const labels={'栏目名':'kicker','顶部引导':'follow','文末标题':'ending','文末引导':'endline','刊头':'mast'};
  const pathFor=(dir,file)=>Object.hasOwn(sources,file)&&typeof sources[file]==='string'?sources[file]:'';
  const catalog=Object.keys(sources);
  const extra=(re,kind,dir)=>{
    const file=catalog.find(f=>re.test(f))||(kind==='封面'&&catalog.find(f=>String(sources[f]).startsWith('01-封面/')));
    if(!file)return null;
    const previewSrc=pathFor(dir,file);
    assets.push({kind,dir,file,src:previewSrc});
    return {file,previewSrc};
  };
  const cover=extra(/封面.*\.(jpe?g|png|webp)$/i,'封面','01-封面');
  const topGif=extra(/顶部.*\.gif$/i,'顶部动图','02-官方图片');
  raw.replace(/^\uFEFF/,'').split(/\r?\n/).forEach((value,i)=>{
    const s=value.trim();
    if(!s)return;
    if(s.startsWith('# ')&&!title){title=s.slice(2).trim();return}
    if(/^标题[：:]/.test(s)&&!title){title=s.slice(3).trim();return}
    const note=s.match(/^(栏目名|顶部引导|文末标题|文末引导|刊头)[：:](.*)$/);
    if(note){letter[labels[note[1]]]=note[2].trim();return}
    if(/^作者[：:]/.test(s)&&!author){author=s.slice(3).trim();return}
    if(/^摘要[：:]/.test(s)&&!digest){digest=s.slice(3).trim();return}
    if(/^数据卡[：:]/.test(s)){
      for(const part of s.slice(4).split(/[;；]/)){
        const [val,label]=part.split(/[|｜]/).map(x=>x.trim());
        if(val&&label&&metrics.length<3)metrics.push({val,label});
      }return;
    }
    if(/^顶部导语[：:]/.test(s)){
      const a=s.slice(5).split(/[|｜]/);topHeadline=a.pop().trim();topTag=a.join(' · ').trim();return;
    }
    if(/^素材说明[：:]/.test(s)){footnote=s.slice(5).trim();inResources=false;return}
    if(/^(项目与官方资料|参考与官方链接|官方资料|参考资料|项目链接)[：:]$/.test(s)){inResources=true;return}
    if(inResources){resources.push(s);return}
    let m;
    if((m=s.match(/^#{2,3}\s+(.+)/)))blocks.push({type:'h2',text:m[1],line:i});
    else if((m=s.match(/^\[(图片|视频)[：:]([^|｜\]]+)(?:[|｜](.*))?\]$/))){
      const isImg=m[1]==='图片',file=safeName(m[2]),dir=isImg?'02-官方图片':'03-官方演示视频/公众号上传版';
      const previewSrc=pathFor(dir,file);
      blocks.push({type:isImg?'image':'video',file,caption:(m[3]||'').trim(),previewSrc,line:i});
      assets.push({kind:isImg?'正文配图':'演示视频',dir,file,src:previewSrc});
    }else if((m=s.match(/^\[组件[：:](divider|edge|top|foot|head|tips|quote|list|metrics)[|｜]([a-zA-Z0-9_]+)(?:[|｜](.*))?\]$/))){
      blocks.push({type:'module',group:m[1],key:m[2],text:m[3]||'',line:i});
    }else if(/^> /.test(s)||(/^\*\*(.+)\*\*$/.test(s)&&s.split('**').length===3&&s.length<=84)){
      blocks.push({type:'quote',text:s.startsWith('> ')?s.slice(2):s.slice(2,-2),line:i});
    }else blocks.push({type:'p',text:s,line:i});
  });
  const footGif=extra(/文末.*\.gif$/i,'文末动图','02-官方图片');
  const body=blocks.filter(b=>b.type!=='module'||['tips','quote','head'].includes(b.group)).map(b=>b.text||'').join('').replace(/\*\*|`/g,'');
  const wordCountWx=(body.match(/[\u4e00-\u9fff]|[a-zA-Z0-9]+(?:[,._/-][a-zA-Z0-9]+)*|[^\s\w]/g)||[]).length;
  const isOpenSource=/开源|MIT|GPL|Apache/i.test(title+digest+body)&&!/闭源|非开源/.test(title+digest+body);
  if(!project)project=letter.mast||body.match(/\b[A-Z][a-zA-Z0-9._-]{2,}\b/)?.[0]||chars(title,10)||'未命名推文';
  return {title,author,digest,project,letter,topTag,topHeadline,metrics,resources,footnote,blocks,assets,cover,topGif,footGif,isOpenSource,wordCountWx,wordCountChars:body.replace(/\s/g,'').length};
}
let ARTICLE=INPUT.article||parseMD(INPUT.raw,INPUT.project,INPUT.sources);
const {THEMES}=DATA;
