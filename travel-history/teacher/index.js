'use strict';
(()=>{
 const key='travel-history:teacher:lesson-checks:v1';
 const $=id=>document.getElementById(id);
 const boxes=[...document.querySelectorAll('.week input')];
 const status=t=>$('status').textContent=t;
 let memory=false;
 function update(){
  for(const type of ['prep','proof']){
   const n=boxes.filter(el=>el.id.startsWith(type+'-')&&el.checked).length;
   $(type+'-count').textContent=n+'／9';
   $(type+'-bar').value=n;
  }
  const next=boxes.find(b=>b.id.startsWith('prep-')&&!b.checked)||boxes.find(b=>!b.checked);
  const resume=$('resume');
  resume.href=next?'#'+next.closest('.week').id:'#evidence';
  resume.textContent=next?'第 '+next.id.split('-')[1]+' 週・'+(next.id.startsWith('prep')?'待備課':'待檢核'):'回顧成果證據';
 }
 function read(){
  const raw=localStorage.getItem(key);
  const data=raw===null?{}:JSON.parse(raw);
  if(!data||Array.isArray(data)||typeof data!=='object')throw Error();
  return data;
 }
 function load(){
  try{
   const data=read();
   boxes.forEach(el=>el.checked=data[el.id]===true);
   memory=false;
   status('勾選自動保留在這個瀏覽器，與學生草稿分開。');
  }catch{
   memory=true;status('無法讀取本機紀錄，請在離開前匯出檢核表。');
  }
  update();
 }
 boxes.forEach(el=>el.onchange=()=>{
  try{
   const data=read();
   data[el.id]=el.checked;
   localStorage.setItem(key,JSON.stringify(data));
   if(memory)localStorage.setItem(key,JSON.stringify(Object.fromEntries(boxes.map(b=>[b.id,b.checked]))));
   memory=false;status('已儲存本頁勾選，未上傳。');
  }catch{
   memory=true;status('本機無法儲存，勾選暫留本頁。請先匯出檢核表。');
  }
  update();
 });
 $('reset').onclick=()=>{
  if(!confirm('清除這個瀏覽器的教師檢核勾選？各週草稿不受影響。'))return;
  try{localStorage.removeItem(key)}catch{status('無法清除本機紀錄，已保留目前勾選。');return}
  boxes.forEach(el=>el.checked=false);memory=false;update();status('已清除教師檢核勾選。');
 };
 $('print').onclick=()=>window.print();
 $('export').onclick=()=>{
  const lines=['行旅文史｜教師備課與成果證據檢核表',new Date().toLocaleDateString('zh-TW'),'課前準備 '+$('prep-count').textContent+'　課後檢核 '+$('proof-count').textContent,'勾選僅為教師本機紀錄，不代表學生繳交情形。'];
  for(const card of document.querySelectorAll('.week')){
   lines.push('',card.querySelector('h3').textContent.replace(' →',''),card.querySelector('p').textContent);
   for(const el of card.querySelectorAll('input'))lines.push((el.checked?'☑ ':'□ ')+el.parentElement.textContent);
  }
  lines.push('','兩循環成果證據', $('evidence').querySelector('.halves').innerText);
  const a=document.createElement('a');
  const url=URL.createObjectURL(new Blob(['\ufeff',lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  a.download='travel-history-teacher-checklist.txt';a.href=url;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  status('已啟動下載，請確認檔案內容。');
 };
 window.addEventListener('storage',e=>{if(!memory&&(e.key===key||e.key===null))load()});
 window.addEventListener('pageshow',()=>{if(!memory)load()});
})();
