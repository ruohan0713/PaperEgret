// 文字模块。无立体框、投影和渐变。所有正文内容只取自原稿。
function fmtInline(value,t){
  const ink=state.emphasis==='color'?t.primary:t.ink;
  const rule=state.emphasis==='underline'?'border-bottom:1px solid '+t.primary_line+';':'';
  return escHtml(value).replace(/\*\*(.+?)\*\*/g,`<strong style="font-weight:600;color:${ink};${rule}">$1</strong>`)
    .replace(/`(.+?)`/g,`<span style="color:${t.code_color};font-family:Consolas,monospace;background-color:${t.code_bg};padding:1px 4px;font-size:14px;">$1</span>`);
}
function proseLine(value,css,editable){
  return `<p${editable?' contenteditable="plaintext-only"':''} style="margin:0;line-height:${state.lh};overflow-wrap:anywhere;${css}">${value}</p>`;
}
function proseGroup(name,html,css=''){
  return `<section data-wx="${name}" style="margin:18px 0 22px;${css}">${html}</section>`;
}
function buildLead(paras,t,ed){
  return proseGroup('lead',paras.map((s,i)=>proseLine(fmtInline(s,t),`font-size:${state.size+(i?0:1)}px;letter-spacing:${state.ls};color:${i?t.body:t.ink};margin-top:${i?state.gap:0}px;${i?'':'font-weight:500;'}`,ed)).join(''),'padding-left:13px;border-left:1px solid '+t.primary_line+';');
}
function buildMetrics(items,t,ed){
  if(!items.length)return '';
  return proseGroup('metrics',items.map(({val,label})=>`<section style="flex:1;min-width:0;">${proseLine(escHtml(val),'font-size:19px;font-weight:650;color:'+t.primary+';',ed)}${proseLine(escHtml(label),'font-size:12px;color:'+t.muted+';',ed)}</section>`).join(''),'display:flex;gap:14px;text-align:center;padding:8px 0;');
}
function buildTipsCard(title,text,t,ed){
  return proseGroup('tips',proseLine(escHtml(title),'font-size:12px;letter-spacing:2px;font-weight:650;color:'+t.primary+';',ed)+proseLine(fmtInline(text,t),'font-size:'+state.size+'px;color:'+t.ink+';',ed),'padding:12px 16px;background-color:'+t.primary_soft+';');
}
function buildNumberedList(t,ed){
  const items=ARTICLE.blocks.filter(b=>b.type==='h2'||b.group==='head');
  if(!items.length)return '';
  return proseGroup('numlist',items.map((b,i)=>proseLine(`<span style="color:${t.primary};font-family:Consolas,monospace;margin-right:13px;">${String(i+1).padStart(2,'0')}</span>${fmtInline(b.text,t)}`,'margin-bottom:7px;font-size:15px;color:'+t.body+';',ed)).join(''));
}
function buildQuote(s,t,ed){
  return proseGroup('quote',proseLine('“'+fmtInline(s,t)+'”',`font-size:${state.size+1}px;font-weight:600;color:${t.ink};font-family:Georgia,SimSun,serif;letter-spacing:1px;`,ed),'padding:4px 16px;');
}
function buildResources(items,t,ed){
  return proseGroup('resources',proseLine('资料索引','font-weight:600;font-size:15px;color:'+t.ink+';',false)+items.map(s=>proseLine(escHtml(s),'margin-top:7px;font-size:13px;color:'+t.primary+';',ed)).join(''),'padding:15px;background-color:'+t.primary_soft+';');
}
