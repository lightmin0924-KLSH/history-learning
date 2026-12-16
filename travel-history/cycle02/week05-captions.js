'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const viewer=$('cinema'), screen=$('captions'), file=$('srtFile'),list=$('cueList');
 let player,ready=false,cues=[],index=-1,offset=0,font=0,request=0;
 const guide=[
 {
  "start": 0.0,
  "end": 9.0,
  "body": "印尼的餐桌上，藏著哪些熟悉的味道？"
 },
 {
  "start": 9.0,
  "end": 22.0,
  "body": "留意影片如何連結印尼飲食與閩南文化。"
 },
 {
  "start": 22.0,
  "end": 32.0,
  "body": "聽到熟悉的發音時，猜猜看是哪道菜。"
 },
 {
  "start": 32.0,
  "end": 44.0,
  "body": "在印尼點餐，哪些詞讓你想到臺語？"
 },
 {
  "start": 44.0,
  "end": 55.0,
  "body": "第一站｜印尼炒飯 Nasi Goreng"
 },
 {
  "start": 55.0,
  "end": 61.0,
  "body": "注意米飯的顏色，找找甜醬油和紅蔥頭。"
 },
 {
  "start": 61.0,
  "end": 65.0,
  "body": "參巴辣椒醬 Sambal 帶來什麼風味？"
 },
 {
  "start": 65.0,
  "end": 73.0,
  "body": "配菜有小黃瓜、蝦餅和蛋。"
 },
 {
  "start": 73.0,
  "end": 81.0,
  "body": "「每餐必備」是旁白的說法，能代表所有家庭嗎？"
 },
 {
  "start": 81.0,
  "end": 87.0,
  "body": "印尼綜合飯 Nasi Campur"
 },
 {
  "start": 87.0,
  "end": 96.0,
  "body": "看看同一盤飯上，有哪些不同的食材。"
 },
 {
  "start": 96.0,
  "end": 104.0,
  "body": "你看到了哪些在地做法與外來影響？"
 },
 {
  "start": 104.0,
  "end": 114.0,
  "body": "試著找出米飯、發酵食品和肉類。"
 },
 {
  "start": 114.0,
  "end": 127.0,
  "body": "一道菜能留下多少文化交流的痕跡？"
 },
 {
  "start": 127.0,
  "end": 136.0,
  "body": "馬都拉島的炸鴨飯"
 },
 {
  "start": 136.0,
  "end": 146.0,
  "body": "留意鴨肉的口感和搭配的辣醬。"
 },
 {
  "start": 146.0,
  "end": 156.0,
  "body": "接下來從食物的名稱尋找線索。"
 },
 {
  "start": 156.0,
  "end": 166.0,
  "body": "影片將飲食交流連結到福建移民的渡海經驗。"
 },
 {
  "start": 166.0,
  "end": 178.0,
  "body": "移民除了帶著食譜，也帶來家鄉的語言。"
 },
 {
  "start": 178.0,
  "end": 190.0,
  "body": "聽聽雅加達街頭的食物名稱。"
 },
 {
  "start": 190.0,
  "end": 196.0,
  "body": "你能用臺語猜出這些食物嗎？"
 },
 {
  "start": 196.0,
  "end": 198.5,
  "body": "Mi 麵・Bakpao 肉包"
 },
 {
  "start": 198.5,
  "end": 200.0,
  "body": "Bihun 米粉・Kwetiau 粿條"
 },
 {
  "start": 200.0,
  "end": 206.0,
  "body": "Lumpia 潤餅"
 },
 {
  "start": 206.0,
  "end": 212.0,
  "body": "發音相近，能告訴我們什麼？"
 },
 {
  "start": 212.0,
  "end": 220.0,
  "body": "米粉 Bihun｜影片如何解釋米粉的傳播？"
 },
 {
  "start": 220.0,
  "end": 231.0,
  "body": "從當地吃米的習慣，思考新食物如何融入日常。"
 },
 {
  "start": 231.0,
  "end": 239.0,
  "body": "主食相似，是否足以解釋米粉的普及？"
 },
 {
  "start": 239.0,
  "end": 248.0,
  "body": "粥 Bubur｜觀察端上桌時的配料。"
 },
 {
  "start": 248.0,
  "end": 261.0,
  "body": "蔥花、醬菜和油條，哪些搭配你也吃過？"
 },
 {
  "start": 261.0,
  "end": 270.0,
  "body": "相似的早餐，可能喚起哪些家鄉記憶？"
 },
 {
  "start": 270.0,
  "end": 276.0,
  "body": "黃豆的兩種樣貌"
 },
 {
  "start": 276.0,
  "end": 285.0,
  "body": "豆腐 Tahu 與天貝 Tempe"
 },
 {
  "start": 285.0,
  "end": 293.0,
  "body": "看看哪一種食物還能看見整顆黃豆。"
 },
 {
  "start": 293.0,
  "end": 300.0,
  "body": "兩種黃豆製品也能出現在同一盤綜合飯裡。"
 },
 {
  "start": 300.0,
  "end": 309.0,
  "body": "飲食在地化｜換了地方，食譜怎麼變？"
 },
 {
  "start": 309.0,
  "end": 315.0,
  "body": "影片談到穆斯林的飲食需求。"
 },
 {
  "start": 315.0,
  "end": 324.0,
  "body": "部分做法以雞肉或牛肉替換豬肉。"
 },
 {
  "start": 324.0,
  "end": 332.0,
  "body": "想想看，替換食材如何影響味道？"
 },
 {
  "start": 332.0,
  "end": 340.0,
  "body": "鳳爪 Ceker｜留意點心的食材與做法。"
 },
 {
  "start": 340.0,
  "end": 354.0,
  "body": "只知道肉類來源，就能判斷是否符合清真規範嗎？"
 },
 {
  "start": 354.0,
  "end": 364.0,
  "body": "Bacang｜聽聽它和臺語「肉粽」的發音。"
 },
 {
  "start": 364.0,
  "end": 373.0,
  "body": "先記下旁白提到的包葉、米和餡料。"
 },
 {
  "start": 373.0,
  "end": 379.0,
  "body": "影片提出一個有待查證的起源說法。"
 },
 {
  "start": 379.0,
  "end": 386.0,
  "body": "Lemper｜比較包葉糯米點心與肉粽。"
 },
 {
  "start": 386.0,
  "end": 395.0,
  "body": "觀察雞肉餡與葉材，找出異同。"
 },
 {
  "start": 395.0,
  "end": 403.0,
  "body": "做法相似，足以證明兩者有傳承關係嗎？"
 },
 {
  "start": 403.0,
  "end": 412.0,
  "body": "香腸 Sosis｜不同地區用哪些肉類？"
 },
 {
  "start": 412.0,
  "end": 419.0,
  "body": "影片舉出牛肉和雞肉口味的例子。"
 },
 {
  "start": 419.0,
  "end": 430.0,
  "body": "峇里島的例子提醒我們留意地區差異。"
 },
 {
  "start": 430.0,
  "end": 441.0,
  "body": "一個國家裡，也會有多種飲食習慣。"
 },
 {
  "start": 441.0,
  "end": 446.0,
  "body": "從食物的歷史，看到現代商品。"
 },
 {
  "start": 446.0,
  "end": 453.0,
  "body": "Indomie｜印尼炒泡麵"
 },
 {
  "start": 453.0,
  "end": 463.0,
  "body": "影片如何連結乾拌麵、在地調味與全球市場？"
 },
 {
  "start": 463.0,
  "end": 474.0,
  "body": "從海鮮到街頭潤餅，挑一個印象深刻的例子。"
 },
 {
  "start": 474.0,
  "end": 487.0,
  "body": "這道菜留下了哪些人口移動或貿易的線索？"
 },
 {
  "start": 487.0,
  "end": 495.0,
  "body": "回想你每天吃的食物。"
 },
 {
  "start": 495.0,
  "end": 505.0,
  "body": "哪道家鄉菜可能也有一段跨海旅行的故事？"
 },
 {
  "start": 505.0,
  "end": 514.0,
  "body": "如果要查證這段歷史，可以先找哪一份資料？"
 },
 {
  "start": 514.0,
  "end": 522,
  "body": "帶著一個問題，回到下方的 WSQ。"
 }
];
 const cacheKey='travel-history:week05:srt:HbaLFDgBSVQ';
 let raw='',saved=false;
 function parse(text){
  let last=0;
  const blocks=text.replace(/^\uFEFF/,'').replace(/\r/g,'').trim().split(/\n[ \t]*\n+/);
  return blocks.map(block=>{
   const lines=block.split('\n');
   if(/^\d+$/.test(lines[0].trim()))lines.shift();
   const m=lines.shift().trim().match(/^(\d{1,2}):([0-5]\d):([0-5]\d)[,.](\d{3})\s*-->\s*(\d{1,2}):([0-5]\d):([0-5]\d)[,.](\d{3})$/);
   const body=lines.join('\n').trim();
   if(!m||!body||body.includes('\uFFFD'))throw Error();
   const time=i=>Number(m[i])*3600+Number(m[i+1])*60+Number(m[i+2])+Number(m[i+3])/1000;
   const start=time(1),end=time(5);
   if(start<last||end<=start)throw Error();
   last=end;return {start,end,body};
  });
 }
 function status(s){$('ccStatus').textContent=s}
 function current(t){
  let lo=0,hi=cues.length;
  while(lo<hi){const mid=(lo+hi)>>1;if(cues[mid].start<=t)lo=mid+1;else hi=mid}
  return lo&&t<cues[lo-1].end?lo-1:-1;
 }
 function paint(force=false){
  const t=ready?Number(player.getCurrentTime())||0:0;
  const i=current(t-offset);
  if(i===index&&!force)return;
  if(index>=0)list.children[index]?.removeAttribute('aria-current');
  index=i;
  screen.textContent=i>=0?cues[i].body:cues.length?(t>0?'':'字幕已就緒，請播放影片。'):'選取本機 SRT 後，字幕會跟著影片播放。';
  $('again').disabled=i<0||!ready;
  if(i>=0)list.children[i].setAttribute('aria-current','true');
 }
 function jump(t){
  if(!ready){status('播放器尚未連線，請先按影片播放鍵。');return}
  player.seekTo(Math.max(0,t),true);player.playVideo();
  $('sync').open=false;
  viewer.scrollIntoView({block:'start'});
  if(viewer.classList.contains('big'))viewer.scrollTop=0;
 }
 function show(v){screen.hidden=!v;$('ccToggle').textContent=v?'隱藏字幕':'顯示字幕'}
 function shift(s){offset=s;$('delay').textContent=(s>0?'+':'')+s.toFixed(1)+' 秒';paint(true);if(saved)persist()}
 function load(rows,text=''){
  raw=text;saved=false;
  $('ccMode').textContent=raw?'本機字幕・'+rows.length+' 句':'教學重點字幕・非逐字稿';
  $('remember').hidden=!raw;
  cues=rows;index=-1;list.replaceChildren();
  rows.forEach(c=>{
   const b=document.createElement('button');b.type='button';
   b.textContent=Math.floor(c.start/60)+':'+String(Math.floor(c.start%60)).padStart(2,'0')+'　'+c.body.replace(/\n/g,' ');
   b.onclick=()=>jump(c.start+offset);list.append(b);
  });
  if(!rows.length)list.textContent='載入字幕後可點選句子回看。';
  $('unload').disabled=!raw;$('ccToggle').disabled=false;
  show(true);shift(0);
  status(raw?'逐字稿只在這台裝置使用。私人裝置可選擇記住字幕，共用電腦請勿儲存。':'教學重點字幕已開啟。請在網頁內播放或使用投影模式。');
 }
 $('openSrt').onclick=()=>file.click();
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  const ticket=++request;file.value='';
  try{
   if(f.size>1000000)throw Error();
   const text=await f.text(),rows=parse(text);
   if(ticket===request){
    load(rows,text);
    try{localStorage.removeItem(cacheKey)}catch{}
   }
  }catch{if(ticket===request)status('無法讀取，請選擇 1 MB 以內、時間不重疊的 UTF-8 SRT 檔。')}
 };
 function persist(){
  try{
   localStorage.setItem(cacheKey,JSON.stringify({raw,offset}));
   saved=true;$('remember').hidden=true;status('已記住這份字幕與校準時間。可展開下方選單清除。');
  }catch{status('無法在瀏覽器儲存，仍可於本次播放使用。')}
 }
 $('remember').onclick=()=>{if(raw)persist()};
 $('unload').onclick=()=>{
  request++;load(guide);
  try{localStorage.removeItem(cacheKey)}catch{status('已切換到教學重點，無法清除瀏覽器儲存。')}
 };
 load(guide);
 try{
  const item=JSON.parse(localStorage.getItem(cacheKey));
  if(item&&item.raw){
   load(parse(item.raw),item.raw);shift(Number(item.offset)||0);saved=true;$('remember').hidden=true;
   status('已載入上次記住的本機字幕。可展開下方選單清除。');
  }
 }catch{}
 $('ccToggle').onclick=()=>show(screen.hidden);
 $('ccFont').onclick=()=>{
  font=(font+1)%3;screen.style.fontSize=['','clamp(24px,3vw,36px)','clamp(28px,4vw,46px)'][font];
  $('ccFont').textContent='字級・'+['一般','放大','特大'][font];
 };
 $('earlier').onclick=()=>shift(offset-.5);$('later').onclick=()=>shift(offset+.5);$('zero').onclick=()=>shift(0);
 $('again').onclick=()=>{if(index>=0)jump(cues[index].start+offset)};
 for(const b of $('chapters').querySelectorAll('button'))b.onclick=()=>jump(Number(b.dataset.time));
 function project(on){
  viewer.classList.toggle('big',on);document.body.classList.toggle('projecting',on);
  $('project').textContent=on?'退出投影':'投影模式';$('project').setAttribute('aria-pressed',String(on));
  if(!on)viewer.scrollIntoView({block:'start'});
 }
 $('project').onclick=()=>project(!viewer.classList.contains('big'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('big'))project(false)});
 window.onYouTubeIframeAPIReady=()=>{
  player=new YT.Player('video',{events:{
   onReady:()=>{ready=true;paint(true);setInterval(()=>paint(),120)},
   onError:()=>{ready=false;status('目前無法嵌入播放，請退出投影並另開原片。網頁字幕只支援站內播放。')}
  }});
 };
 const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';
 script.onerror=()=>status('無法載入 YouTube 同步功能，請檢查網路後重新整理。');
 document.head.append(script);
})();
