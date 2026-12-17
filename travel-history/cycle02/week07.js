'use strict';
(()=>{
const $=id=>document.getElementById(id), prefix='travel-history:preview:cycle02:week', key=prefix+'07:v1';
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const five=read(prefix+'05:v1'),six=read(prefix+'06-07:v1'),menu=read(prefix+'05:v1:menu'),saved=read(key);
const pages=[
 ['一道料理的故事',['dish','菜名','中文與印尼文名稱，未確認可先留中文'],['before','原先的想法','第五週提出什麼推論？為什麼？']],
 ['廚房裡的發現',['seen','親眼觀察','選一個食材或步驟，說明你們實際看到什麼。'],['heard','交流所得','MEGA 老闆怎麼說？沒問到可寫待查，別代替對方回答。']],
 ['一起動手做',['team','合作與調整','怎麼分工？遇到什麼困難？如果再做一次會怎麼改？']],
 ['從味道看交流',['taste','餐桌上的比較','從味道、做法或食材跟臺灣料理比較。沒試吃可談觀察。'],['history','延續與改變','移居後哪些做法可能保留或改變？有什麼證據？也可以留下問題。']],
 ['我們現在怎麼想？',['claim','AI 或同儕說法與查證來源','摘錄一個說法，附資料來源。沒用 AI 可寫討論結果。'],['after','保留、修正或待查','用現場證據說明理由。一次實作能說明什麼？還缺哪些資料？']]
];
const names=Array.from({length:5},(_,i)=>'第 '+(i+1)+' 組'),pics=[],group=$('group'),fields=[],individual=[];
const say=t=>$('status').textContent=t;
function add(parent,tag,t='',cls=''){const e=document.createElement(tag);e.textContent=t;e.className=cls;parent.append(e);return e}
function field(parent,id,title,tip,list){
 const box=add(parent,'div','','field');add(box,'label',title).htmlFor=id;
 if(tip)add(box,'small',tip);
 const input=add(box,'textarea');input.rows=2;input.id=id;input.value=saved[id]||'';list.push([id,title]);
}
let loading=0;
pages.forEach(([title,...items],i)=>{
 const box=add($('slides'),'section');add(box,'h3',(i+1)+' / 5　'+title);
 items.forEach(args=>field(box,...args,fields));
 const row=add(box,'div','','actions'),file=add(row,'input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.setAttribute('aria-label',title+'選照片');
 const img=add(box,'img','','thumb');img.alt='';
 const remove=add(row,'button','移除照片','btn alt');
 remove.onclick=()=>{file.value='';pics[i]='';img.removeAttribute('src')};
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  loading++;file.disabled=remove.disabled=true;
  try{
   const bitmap=await createImageBitmap(f),scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));
   const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
   const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
   pics[i]=img.src=canvas.toDataURL('image/jpeg',0.84);say('照片已加入，請下載展示檔保存');
  }catch{remove.onclick();alert('照片無法讀取，請改用 JPG 或 PNG。')}
  finally{loading--;file.disabled=remove.disabled=false}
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
 if(loading){group.value=active;return}
 if(active&&active!==group.value&&(fields.some(([k])=>$(k).value)||pics.some(Boolean))){
  if(!confirm('換組將清空畫面中的小組文字與照片，請先下載展示檔。確定換組？')){group.value=active;return}
  fields.forEach(([k])=>$(k).value='');document.querySelectorAll('#slides button').forEach(b=>b.click());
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
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=''}};
$('save').onclick=()=>{
 try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(['group',...fields.concat(individual).map(([k])=>k)].map(k=>[k,$(k).value]))));dirty=false;say('文字已存本機・不含照片・未繳交')}catch{say('儲存失敗，請分別匯出')}
};
$('clear').onclick=()=>{if(!loading&&confirm('清除本機第七週小組、個人草稿和畫面照片？')){
 try{localStorage.removeItem(key);dirty=false;location.reload()}catch{say('清除失敗')}
}};
function download(name,data,type='text/plain'){
 const a=add(document.body,'a');a.download=name;a.href=URL.createObjectURL(new Blob(['\ufeff',data],{type:type+';charset=utf-8'}));a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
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
  root.onclose=()=>{clearInterval(timer);window.removeEventListener('keydown',keys);root.replaceChildren();if(document.fullscreenElement)document.exitFullscreen()}
 }
 function draw(){
  const slide=data.slides[index];body.replaceChildren();const col=make(body,'div');make(col,'h2',slide.title);
  slide.rows.forEach(([t,v])=>{if(v){make(col,'b',t);make(col,'p',v)}});
  if(slide.pic){const img=make(body,'img');img.src=slide.pic;img.alt=slide.title}
  prev.disabled=index===0;next.disabled=index===data.slides.length-1;num.textContent=(index+1)+' / '+data.slides.length;
  if(root.tagName==='DIALOG')root.scrollTop=0;else window.scrollTo(0,0)
 }
 prev.onclick=()=>{if(index>0){index--;draw()}};next.onclick=()=>{if(index<data.slides.length-1){index++;draw()}};
 function keys(e){if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()}
 window.addEventListener('keydown',keys);draw()
}
function build(){
 if(loading){alert('請等照片處理完成。');return}
 if(!group.value||!$('dish').value.trim()){alert('請先選組別並填寫菜名。');(group.value?$('dish'):group).focus();return}
 const slides=pages.map(([title,...items],i)=>({title,pic:pics[i],rows:items.map(([id,t])=>[t,$(id).value.trim()])})).filter(s=>s.pic||s.rows.some(r=>r[1]));
 return {name:group.value+' ｜ '+$('dish').value,slides}
}
$('play').onclick=()=>{const data=build();if(data){$('stage').showModal();present($('stage'),data)}};
$('download').onclick=()=>{
 const data=build();if(!data)return;
 const json=JSON.stringify(data).replace(/</g,'\\u003c');
 download('week07-group'+group.selectedIndex+'.html','<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>行旅文史・料理成果</title><style>'+$('stageStyle').textContent+'</style><body id="stage"><script>('+present.toString()+')(document.body,'+json+')</script></body></html>','text/html')
};
})();
