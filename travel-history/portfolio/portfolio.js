'use strict';
(()=>{
const $=id=>document.getElementById(id);
const keys=[
 'travel-history:preview:cycle01:week01:v3',
 'travel-history:preview:cycle01:week02:v3',
 'travel-history:preview:cycle01:week03:v1',
 'travel-history:preview:cycle01:week04:v1',
 'travel-history:preview:cycle02:week05:v1',
 'travel-history:preview:cycle02:week06-07:v1',
 'travel-history:preview:cycle02:week07:v1',
 'travel-history-week08-workcard-v1'
];
// Only read known entries. Never copy unknown properties, old peer scores or teacher menu settings.
const fields={
 'w1-plan':{initial_worker:'移工的初始印象',initial_resident:'新住民的初始印象',confidence:'信心',strategy:'策略',strategy_other:'其他策略',goal:'目標'},
 'w1-wsq':{w:'觀察',s:'摘要',q:'提問',r:'反思與行動'},
 'w2-reading':{reading_evidence:'案例與證據',comparison:'另一組的觀點'},
 'w2-ai':{ai_prompt:'原先想法與提問',ai_check:'判斷與查證'},
 'w2-fieldprep-panel':{fieldprep:'行前準備'},
 'w3-map':{},
 'w3-shop':{store:'店家',item1:'商品 1',item2:'商品 2',item3:'商品 3',compare:'超商比較'},
 'w3-talk':{questions:'準備的問題',conversation:'匿名交流或訪談嘗試'},
 'w3-photos':{photo1:'故事 1',photo2:'故事 2',photo3:'故事 3',question:'帶回課堂的問題'},
 'w3-share':{check:'AI 查證筆記'},
 'w4-check':{claim:'原說法與出處',source:'證據',revision:'修正'},
 'w4-reflect':{impressions:'走讀與初始印象',strategy:'信心與方法',evidence:'查證發現',difficulty:'困難',next:'目標與下一步'},
 'w5-plan':{keywords:'關鍵詞',compare:'比較',goal:'目標'},
 'w5-wsq':{w:'觀察',s:'整理',q:'提問'},
 'w5-dish':{dishName:'料理',question:'探究問題',hypothesis:'原先解釋'},
 'w5-check':{claim:'待查說法',source:'資料',result:'證據判斷',revision:'修正'},
 'w5-food':{ingredients:'料理印象',link:'比較',observe:'想觀察的細節'},
 'w5-ask':{ask1:'食材或做法',ask2:'生活或文化',roles:'分工'},
 'w6-camera':{},'w6-clean':{},
 'w7-work':{dish:'菜名',before:'原先想法',seen:'觀察',heard:'交流',team:'合作',taste:'味道比較',history:'延續與改變',claim:'查證',after:'新的想法'},
 'w7-feedback':{review0:'第 1 組',review1:'第 2 組',review2:'第 3 組',review3:'第 4 組',review4:'第 5 組'},
 'w7-reflect':{r0:'目標與方法',r1:'意外發現',r2:'查證',r3:'跨循環理解與行動'},
 'w8-workcard':{project:'專題',topic:'名稱',question:'核心問題',evidence:'資料與證據',revision:'AI 協作、修正與下一步'},
 'w8-finish':{}
};
const choices=['跨文化主題曲','移工人生選擇題','雨港生命故事','舌尖上的歷史','多語文化走讀','聆聽不同文化的聲音','AI 文化導覽員','AI 跨文化知識型影片'];
const confidence=['3 成・需要協助','5 成・有些想法','8 成・能提出解釋'];
const strategies=['觀影與閱讀','回想歷史','查地圖','AI 探究與查證','組內討論','請教料理教師','動手做與品嚐','其他'];
const checks=['選定專題及核心問題','整理可信的來源與學習證據','開始操作所需的 AI 工具','完成初稿或開始第一次生成','檢視 AI 內容並記錄修正方向','確認素材隱私及使用權','儲存作品並確認下一步'];
const lists={photos:['原始食材、香料或調味料','經同意的示範或交流片段','組員輪流洗切、調味與烹煮','下鍋前後的變化','本組成品與五道菜的餐桌全景'],tasks:['確認爐火、電源及用水已依教室規定關閉','洗淨器具和餐具，依規定歸位','擦拭爐臺、工作臺與水槽','分類處理廚餘、廢油及垃圾','清理地面，帶走私人物品，請老師檢查']};
function record(id,d){
 const data=id==='w8-workcard'?d.fields:d;
 let labels=fields[id];
 if(id==='w3-map'){
  const points=Object.keys(d).filter(k=>/^place[1-9][0-9]*$/.test(k)).sort((a,b)=>Number(a.slice(5))-Number(b.slice(5)));
  labels=Object.fromEntries(points.map(k=>[k,'據點 '+k.slice(5)]));
 }
 const rows=[];
 for(const [key,label] of Object.entries(labels)){
  let value=data[key];
  if(typeof value!=='string'||!value.trim())continue;
  if(key==='project'&&/^[A-H]$/.test(value))value+='｜'+choices[value.charCodeAt(0)-65];
  rows.push([label,value.trim()]);
 }
 if(id==='w5-plan'){
  for(const [name,title,list,start] of [['confidence','信心',confidence,2],['strategy','策略',strategies,5]]){
   const values=list.filter((_,i)=>d[name+'-'+(i+start)]===true);
   if(values.length)rows.push([title,values.join('、')]);
  }
 }
 if(id.startsWith('w6-')){
  const name=id==='w6-camera'?'photos':'tasks';
  const group=d.group;
  if(Number.isInteger(group)&&group>=0&&group<5){
   const marked=lists[name].filter((_,i)=>d[group+name+i]===true);
   if(marked.length)rows.push(['第 '+(group+1)+' 組・已勾選 '+marked.length+'／5',marked.join('、')]);
  }
 }
 if(id==='w8-finish'){
  const marked=checks.filter((_,i)=>d.checked[i]===true);
  if(marked.length)rows.push(['已勾選 '+marked.length+'／7',marked.join('、')]);
 }
 if(rows.length&&['w5-dish','w7-work','w7-feedback'].includes(id)&&typeof d.group==='string'&&d.group.trim())rows.unshift(['組別',d.group]);
 return rows;
}
const isObject=v=>v&&typeof v==='object'&&!Array.isArray(v);
function read(i){
 try{
  const raw=localStorage.getItem(keys[i]);
  if(raw===null)return i===7?{fields:{},checked:[]}:{};
  const d=JSON.parse(raw);
  if(!isObject(d)||(i===7&&(!isObject(d.fields)||!Array.isArray(d.checked))))return null;
  return d;
 }catch{return null}
}
function make(tag,text){
 const e=document.createElement(tag);
 e.textContent=text;
 return e;
}
let unlocked=false,items=[],version=0;
function refresh(){
 items=[];
 document.querySelectorAll('.record,.line small').forEach(e=>e.remove());
 const drafts=keys.map((_,i)=>read(i));
 for(const id of Object.keys(fields)){
  const i=Number(id[1])-1,line=$(id),d=drafts[i];
  const rows=d?record(id,d):[];
  const status=make('small',!d?'無法讀取':rows.length?(i===5||id==='w8-finish'?'有勾選':'有草稿'):(i===5||id==='w8-finish'?'尚無勾選':'尚無草稿'));
  line.append(status);
  if(!rows.length)continue;
  status.className='has';
  if(!unlocked)continue;
  const box=document.createElement('div');
  box.className='record';
  const label=document.createElement('label'),check=document.createElement('input');
  check.type='checkbox';check.autocomplete='off';check.onchange=update;
  const title=line.querySelector('a').textContent;
  check.setAttribute('aria-label','匯出第 '+(i+1)+' 週'+title);
  label.append(check,'加入匯出');
  const details=document.createElement('details'),dl=document.createElement('dl');
  details.append(make('summary','查看已儲存的內容'),dl);
  for(const [name,value] of rows)dl.append(make('dt',name),make('dd',value));
  box.append(details,label);
  line.after(box);
  items.push({check,rows,title,week:i+1});
 }
 const failures=drafts.filter(d=>!d).length;
 $('overview').textContent='本機有紀錄的任務共 '+document.querySelectorAll('.line .has').length+' 項。'+(failures?'有 '+failures+' 週無法讀取，請回原頁確認。':'')+'紙本評量與外部作品不列入計數。';
 update();
}
function update(){
 const n=items.filter(x=>x.check.checked).length,f=$('files').files.length;
 $('notice').textContent='已選 '+n+' 項紀錄、'+f+' 個附件。';
 $('download').disabled=!unlocked||!(n||f||$('reference').value.trim());
 $('download').textContent=f?'下載紀錄與附件 ZIP':'下載文字紀錄 TXT';
}
function toggle(on){
 version++;
 unlocked=on;
 $('files').value='';$('reference').value='';
 $('controls').hidden=!on;$('locked').hidden=on;
 $('unlock').textContent=on?'隱藏紀錄並清空本次選擇':'確認是我的紀錄，開啟預覽與勾選';
 $('unlock').setAttribute('aria-pressed',String(on));
 refresh();
}
$('unlock').onclick=()=>toggle(!unlocked);
$('close').onclick=()=>{toggle(false);$('unlock').focus()};
for(const mode of ['all','none'])$(mode).onclick=()=>{
 items.forEach(x=>x.check.checked=mode==='all');update();
};
$('remove').onclick=()=>{$('files').value='';update()};
$('files').onchange=update;$('reference').oninput=update;
window.addEventListener('pageshow',()=>toggle(false));
window.addEventListener('pagehide',()=>toggle(false));
window.addEventListener('storage',event=>{
 if(event.key===null||keys.includes(event.key)){
  toggle(false);
  $('overview').textContent+='其他分頁已變更紀錄，請重新確認。';
 }
});
// ZIP32, stored entries. Only read a small slice at a time for CRC, reuse original blobs.
async function archive(files,progress){
 const table=Uint32Array.from({length:256},(_,n)=>{
  for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0);
  return n
 });
 const total=files.reduce((n,f)=>n+f.blob.size,0);
 if(total+files.length*200>=0xffffffff||files.length>=65535)throw Error('超過 ZIP 格式容量，請減少影音。');
 let done=0,offset=0,centralSize=0;
 const parts=[],central=[];
 for(const {name,blob} of files){
  let crc=0xffffffff;
  for(let pos=0;pos<blob.size;pos+=2097152){
   const bytes=new Uint8Array(await blob.slice(pos,pos+2097152).arrayBuffer());
   for(let j=0;j<bytes.length;j++)crc=(crc>>>8)^table[(crc^bytes[j])&255];
   done+=bytes.length;progress(Math.floor(100*done/total))
  }
  const filename=new TextEncoder().encode(name);
  const local=new Uint8Array(30),l=new DataView(local.buffer);
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,33,true);
  l.setUint32(14,~crc,true);l.setUint32(18,blob.size,true);l.setUint32(22,blob.size,true);l.setUint16(26,filename.length,true);
  const header=new Uint8Array(46),c=new DataView(header.buffer);
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);header.set(local.subarray(4),6);c.setUint32(42,offset,true);
  parts.push(local,filename,blob);central.push(header,filename);offset+=30+filename.length+blob.size;centralSize+=46+filename.length;
 }
 const end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);
 end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,centralSize,true);end.setUint32(16,offset,true);
 return new Blob([...parts,...central,end.buffer],{type:'application/zip'})
}
function save(blob,name){
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download=name;document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
$('download').onclick=async()=>{
 if(!unlocked)return;
 const token=++version;
 const lines=['行旅文史｜我的學習歷程','個人整理・僅含本次選取的本機紀錄，未正式繳交。','匯出日期 '+new Date().toLocaleDateString('zh-TW')];
 let last=0;
 for(const {check,title,week,rows} of items){
  if(!check.checked)continue;
  if(last!==week)lines.push('','第 '+week+' 週｜'+$('w'+week).querySelector('h3').lastChild.textContent);
  last=week;lines.push('',title);
  for(const [name,value] of rows)lines.push('【'+name+'】',value);
 }
 const ref=$('reference').value.trim();
 if(ref)lines.push('','專題作品名稱或展示網址',ref);
 const attachments=Array.from($('files').files,(blob,i)=>({
  name:'works/'+(i+1)+'-'+blob.name.replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_'),blob
 }));
 if(attachments.length)lines.push('','自行選取的附件',...attachments.map(f=>f.name));
 const report=new Blob(['\ufeff',lines.join('\r\n')],{type:'text/plain;charset=utf-8'});
 $('download').disabled=true;
 try{
  if(!attachments.length)save(report,'travel-history-portfolio.txt');
  else{
   const zip=await archive([{name:'portfolio.txt',blob:report},...attachments],p=>{
    if(version!==token)throw Error();
    $('notice').textContent='正在本機打包 '+p+'%';
   });
   if(version===token)save(zip,'travel-history-portfolio.zip');
  }
  if(version===token)$('notice').textContent='已啟動下載，請確認檔案內容並妥善保管。';
 }catch{
  if(version===token)$('notice').textContent='無法打包，請減少附件大小，或先匯出文字紀錄。';
 }finally{if(version===token)$('download').disabled=false}
};
})();
