'use strict';
(()=>{
const $=id=>document.getElementById(id), prefix='travel-history:preview:cycle02:week', key=prefix+'07:v1';
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const five=read(prefix+'05:v1'),six=read(prefix+'06-07:v1'),menu=read(prefix+'05:v1:menu'),saved=read(key);
const pages=[
 ['一道料理的故事',['dish','菜名','中文與印尼文名稱，未確認可先留中文'],['before','原先的想法','第五週提出什麼推論？為什麼？']],
 ['廚房裡的發現',['seen','親眼觀察','選一個食材或步驟，說明你們實際看到什麼。'],['heard','交流所得','現場講解者或示範者怎麼說？依實際說話者記錄，沒問到可寫待查，別代替對方回答。']],
 ['一起動手做',['team','合作與調整','怎麼分工？遇到什麼困難？如果再做一次會怎麼改？']],
 ['從味道看交流',['taste','餐桌上的比較','從味道、做法或食材跟臺灣料理比較。沒試吃可談觀察。'],['history','延續與改變','移居後哪些做法可能保留或改變？有什麼證據？也可以留下問題。']],
 ['我們現在怎麼想？',['claim','AI 或同儕說法與查證來源','摘錄一個說法，附資料來源。沒用 AI 可寫討論結果。'],['after','保留、修正或待查','用現場證據說明理由。一次實作能說明什麼？還缺哪些資料？']]
];
const names=Array.from({length:5},(_,i)=>'第 '+(i+1)+' 組'),group=$('group'),fields=[],individual=[];
const say=t=>$('status').textContent=t;
function add(parent,tag,t='',cls=''){const e=document.createElement(tag);e.textContent=t;e.className=cls;parent.append(e);return e}
function field(parent,id,title,tip,list){
 const box=add(parent,'div','','field');add(box,'label',title).htmlFor=id;
 if(tip)add(box,'small',tip);
 const input=add(box,'textarea');input.rows=2;input.id=id;input.value=saved[id]||'';list.push([id,title]);
}
const media=pages.map(()=>[]),renders=[];
let loading=0,packing=false,mediaDirty=false;
const mb=n=>(n/1e6).toFixed(1)+' MB';
function usage(){
 const list=media.flat(),videos=list.filter(x=>x.video);
 const size=videos.reduce((v,x)=>v+x.file.size,0),secs=videos.reduce((v,x)=>v+(x.seconds||0),0);
 const warn=[];
 if(videos.some(x=>x.file.size>1e8))warn.push('單支超過 100 MB');
 if(size>5e8)warn.push('影片合計超過 500 MB');
 if(secs>120)warn.push('片長超過 2 分鐘');
 if(videos.some(x=>x.error))warn.push('有影片無法預覽，請換檔或轉成 H.264 MP4');
 $('usage').className=warn.length?'warn':'';
 $('usage').textContent='照片 '+(list.length-videos.length)+' 張・影片 '+videos.length+' 支／'+mb(size)+'／已讀取 '+Math.round(secs)+' 秒'+(warn.length?'。提醒：'+warn.join('、'):'');
 $('htmlOnly').disabled=!!videos.length||!!loading||packing;
 $('download').disabled=!!loading||packing;
}
function changeMedia(){usage();mediaDirty=media.some(a=>a.length);$('zipStatus').textContent='';say('影音已變更・請下載展示包保存')}
function release(item){if(item.video)URL.revokeObjectURL(item.src)}
function resetMedia(){media.forEach((a,i)=>{a.forEach(release);a.length=0;renders[i]()});changeMedia()}
pages.forEach(([title,...items],i)=>{
 const box=add($('slides'),'section');add(box,'h3',(i+1)+' / 5　'+title);
 items.forEach(args=>field(box,...args,fields));
 if(i===2)add(box,'p','料理過程影音紀錄｜依洗切、下鍋、燉煮、上桌的順序排列片段，挑一個需要合作的時刻說明。','check-note');
 const row=add(box,'div','','actions'),file=add(row,'input');file.type='file';file.multiple=true;file.accept='image/jpeg,image/png,image/webp,video/*,.mp4,.mov,.m4v,.webm';file.setAttribute('aria-label',title+'選照片或影片');
 const holder=add(box,'div'),list=media[i];
 function render(){
  holder.querySelectorAll('video').forEach(v=>v.pause());holder.replaceChildren();
  list.forEach((item,j)=>{
   const card=add(holder,'div','','clip'),label=add(card,'b');
   function info(){label.textContent=(j+1)+'．'+(item.video?'影片 '+mb(item.file.size)+(item.seconds?'・'+Math.round(item.seconds)+' 秒':'')+(item.error?'・此裝置無法播放':''):'照片')}
   info();
   const view=add(card,item.video?'video':'img');
   if(item.video){
    view.controls=true;view.playsInline=true;view.preload='metadata';
    view.onloadedmetadata=()=>{item.seconds=Number.isFinite(view.duration)?view.duration:0;item.error=false;info();usage()};
    view.onerror=()=>{item.error=true;info();usage()};
   }else{view.className='thumb';view.alt=title}
   view.src=item.src;
   const actions=add(card,'div','','actions');
   for(const [txt,step] of [['上移',-1],['下移',1],['移除',0]]){
    const btn=add(actions,'button',txt,'btn alt');btn.disabled=j+step<0||j+step>=list.length;
    btn.onclick=()=>{if(packing)return;list.splice(j,1);if(step)list.splice(j+step,0,item);else release(item);render();changeMedia()}
   }
  })
 }
 renders.push(render);
 file.onchange=async()=>{
  const files=Array.from(file.files);file.value='';if(packing||!files.length)return;
  loading++;file.disabled=true;usage();say('正在整理影音…');
  for(const f of files){
   try{
    if(!f.size)throw Error();
    if(f.type.startsWith('video/')||/\.(mp4|webm|mov|m4v)$/i.test(f.name)){
     list.push({video:true,file:f,src:URL.createObjectURL(f)});continue
    }
    if(!f.type.startsWith('image/'))throw Error();
    const bitmap=await createImageBitmap(f),scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
    list.push({src:canvas.toDataURL('image/jpeg',0.84)});
   }catch{alert('有檔案無法讀取，請改用 JPG、PNG 或 MP4。')}
  }
  loading--;file.disabled=false;render();changeMedia()
 };
});
names.forEach((name,i)=>{group.add(new Option(name,name));field($('reviews'),'review'+i,name,'',individual)});
['回看第五週目標，你達成了什麼？哪個學習方法有幫助？','哪個現場細節和預想不同？它怎麼影響你的看法？','你怎麼判斷 AI 或同儕的說法？下次會再查什麼？','回想《九槍》、走讀與這次料理，你對不同文化背景的人有什麼新理解？下次會怎麼與對方互動？'].forEach((q,i)=>field($('thoughts'),'r'+i,q,'',individual));
let active=saved.group||names[six.group]||five.group||'';
group.value=active;
function bridge(){
 const match=group.value&&five.group===group.value, dish=menu[group.selectedIndex-1];
 $('hint').textContent=(names[six.group]?'第六週最後選擇 '+names[six.group]+'。':'')+(dish?'第五週試排 '+dish+'。':'')+(match?'已找到同組原稿，請核對菜名。':'請選取有第五週草稿的組別，或直接手填。');
 $('old').textContent=match?Object.entries({dishName:'菜名',question:'探究問題',hypothesis:'原先推論',claim:'待查說法',source:'查證來源',revision:'實作前解釋',link:'臺印比較',observe:'觀察重點',ask1:'食材或做法',ask2:'生活或文化'}).map(([k,t])=>t+'｜'+(five[k]||'未填')).join('\n'):'';
 $('bring').disabled=!match;
 names.forEach((n,i)=>$('review'+i).labels[0].textContent=n+(group.value===n?'・本組自評':''));
}
bridge();
let dirty=false;
function changed(){dirty=true;say('文字有變動・尚未儲存')}
group.onchange=()=>{
 if(loading||packing){group.value=active;return}
 if(active&&active!==group.value&&(fields.some(([k])=>$(k).value)||media.some(a=>a.length))){
  if(!confirm('換組將清空畫面中的小組文字與影音，請先下載展示檔。確定換組？')){group.value=active;return}
  fields.forEach(([k])=>$(k).value='');resetMedia();
 }
 active=group.value;bridge();changed();
};
$('bring').onclick=()=>{
 const dish=menu[group.selectedIndex-1];
 if(dish&&five.dishName&&dish!==five.dishName&&!confirm('試排菜名與原稿不同。仍要帶入原稿再自行核對嗎？'))return;
 $('dish').value||=five.dishName||dish||'';$('before').value||=five.hypothesis||five.revision||'';
 $('claim').value||=[five.claim,five.source].filter(Boolean).join('\n');changed();$('work').scrollIntoView();
};
$('mine').onclick=()=>{$('goal').textContent=$('goal').textContent?'':'目標｜'+(five.goal||'未找到')+'\n提問｜'+(five.q||'未找到')};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('prompt').textContent);say('已複製提示詞')}catch{getSelection().selectAllChildren($('prompt'));say('請手動複製選取文字')}};
document.querySelectorAll('textarea').forEach(e=>e.oninput=changed);
window.onbeforeunload=e=>{if(dirty||mediaDirty||packing||loading){e.preventDefault();e.returnValue=''}};
$('save').onclick=()=>{
 try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(['group',...fields.concat(individual).map(([k])=>k)].map(k=>[k,$(k).value]))));dirty=false;say('文字已存本機・不含影音・未繳交')}catch{say('儲存失敗，請分別匯出')}
};
$('clear').onclick=()=>{if(!loading&&!packing&&confirm('清除本機第七週小組、個人草稿和畫面影音？')){
 try{localStorage.removeItem(key);dirty=mediaDirty=false;location.reload()}catch{say('清除失敗')}
}};
function download(name,data,type='text/plain'){
 const a=add(document.body,'a');a.download=name;a.href=URL.createObjectURL(data instanceof Blob?data:new Blob(['\ufeff',data],{type:type+';charset=utf-8'}));a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
for(const [id,list] of [['personal',individual],['teamText',fields]])$(id).onclick=()=>download('week07-'+id+'.txt','行旅文史｜第七週 '+group.value+' '+(id==='personal'?'個人互評與反思':'料理分享')+'\n\n'+list.map(([k,t])=>t+'\n'+$(k).value).join('\n\n'));
// This renderer also travels with the standalone file. Keep it independent of all form state.
function present(root,data){
 let index=0,end=0;
 function make(p,tag,t){const e=document.createElement(tag);e.textContent=t||'';p.append(e);return e}
 root.replaceChildren();
 const head=make(root,'header');make(head,'span',data.name);
 const clock=make(head,'button','開始計時 5:00');
 clock.onclick=()=>{end=end?0:Date.now()+300000;tick()};
 function tick(){const s=Math.max(0,Math.ceil((end-Date.now())/1000));clock.textContent=end?(s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' 重設':'時間到・重設'):'開始計時 5:00'}
 const timer=setInterval(tick,300);
 const body=make(root,'article'),foot=make(root,'footer'),prev=make(foot,'button','← 上一頁'),num=make(foot,'span'),next=make(foot,'button','下一頁 →');
 if(root.requestFullscreen)make(foot,'button','全螢幕').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await (root.tagName==='DIALOG'?document.documentElement:root).requestFullscreen()}catch{}};
 if(root.tagName==='DIALOG'){
  make(foot,'button','結束展示').onclick=()=>root.close();
  root.onclose=()=>{stop();clearInterval(timer);window.removeEventListener('keydown',keys);root.replaceChildren();if(document.fullscreenElement)document.exitFullscreen()}
 }
 function stop(){body.querySelectorAll("video").forEach(v=>v.pause())}
 function draw(){stop();
  const slide=data.slides[index];body.replaceChildren();const col=make(body,'div');make(col,'h2',slide.title);
  slide.rows.forEach(([t,v])=>{if(v){make(col,'b',t);make(col,'p',v)}});
  if(slide.video){
   const player=make(body,'video');player.controls=true;player.playsInline=true;player.preload='metadata';
   player.onerror=()=>make(col,'p','無法播放。請確認已完整解壓縮，或改用支援此影片格式的瀏覽器。');
   player.src=slide.pic
  }else if(slide.pic){const img=make(body,'img');img.src=slide.pic;img.alt=slide.title}
  prev.disabled=index===0;next.disabled=index===data.slides.length-1;num.textContent=(index+1)+' / '+data.slides.length;
  if(root.tagName==='DIALOG')root.scrollTop=0;else window.scrollTo(0,0)
 }
 prev.onclick=()=>{if(index>0){index--;draw()}};next.onclick=()=>{if(index<data.slides.length-1){index++;draw()}};
 function keys(e){if(e.target.tagName==="VIDEO")return;if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()}
 window.addEventListener('keydown',keys);draw()
}
function build(){
 if(loading||packing){alert('請等影音處理完成。');return}
 if(!group.value||!$('dish').value.trim()){alert('請先選組別並填寫菜名。');(group.value?$('dish'):group).focus();return}
 const slides=pages.flatMap(([title,...items],i)=>{
  const rows=items.map(([id,t])=>[t,$(id).value.trim()]);
  if(!media[i].length)return rows.some(r=>r[1])?[{title,rows}]:[];
  return media[i].map((m,j)=>({title:title+(media[i].length>1?' ・ '+(j+1)+'/'+media[i].length:''),rows,pic:m.src,video:!!m.video}))
 });
 return {name:group.value+' ｜ '+$('dish').value,slides}
}
$('play').onclick=()=>{const data=build();if(data){document.querySelectorAll('#slides video').forEach(v=>v.pause());$('stage').showModal();present($('stage'),data)}};
function standalone(data){
 const json=JSON.stringify(data).replace(/</g,'\\u003c');
 return '<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>行旅文史・料理成果</title><style>'+$('stageStyle').textContent+'</style><body id="stage"><script>('+present.toString()+')(document.body,'+json+')</script></body></html>'
}
$('htmlOnly').onclick=()=>{const d=build();if(d&&!d.slides.some(s=>s.video))download('week07-group'+group.selectedIndex+'.html',standalone(d),'text/html')};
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
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(12,33,true);
  l.setUint32(14,~crc,true);l.setUint32(18,blob.size,true);l.setUint32(22,blob.size,true);l.setUint16(26,filename.length,true);
  const header=new Uint8Array(46),c=new DataView(header.buffer);
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);header.set(local.subarray(4),6);c.setUint32(42,offset,true);
  parts.push(local,filename,blob);central.push(header,filename);offset+=30+filename.length+blob.size;centralSize+=46+filename.length;
 }
 const end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);
 end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,centralSize,true);end.setUint32(16,offset,true);
 return new Blob([...parts,...central,end.buffer],{type:'application/zip'})
}
async function packageSlides(data,progress){
 const files=[];
 const slides=data.slides.map((slide,i)=>{
  if(!slide.pic)return slide;
  const item=media.flat().find(m=>m.src===slide.pic);
  let blob,ext;
  if(item.video){
   blob=item.file;ext=blob.name.toLowerCase().match(/\.(mp4|m4v|mov|webm|ogv|avi|mkv|3gp)$/)?.[1]||'mp4';
  }else{
   blob=new Blob([Uint8Array.from(atob(item.src.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'});ext='jpg'
  }
  const name='media/slide-'+(i+1)+'.'+ext;
  files.push({name,blob});return {...slide,pic:name}
 });
 files.push({name:'index.html',blob:new Blob([standalone({...data,slides})],{type:'text/html'})});
 return archive(files,progress)
}
$('download').onclick=async()=>{
 const data=build();if(!data||packing)return;
 if(media.flat().some(m=>m.error)&&!confirm('有影片在此裝置無法播放，仍要打包原檔嗎？'))return;
 packing=true;usage();$('work').inert=true;
 const status=$('zipStatus');
 try{
  const zip=await packageSlides(data,p=>status.textContent='正在打包 '+p+'%，請留在本頁。');
  download('week07-group'+group.selectedIndex+'.zip',zip);mediaDirty=false;
  status.textContent='已啟動下載（'+mb(zip.size)+'）。請確認下載完成，再解壓縮試播。'
 }catch(e){status.textContent=e.message.includes('ZIP')?e.message:'打包失敗，請減少影音或改用原裝置展示。'}
 finally{packing=false;$('work').inert=false;usage()}
};
})();
