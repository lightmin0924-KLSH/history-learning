'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const viewer=$('cinema'), screen=$('captions'), file=$('srtFile'),list=$('cueList');
 let player,ready=false,cues=[],index=-1,offset=0,font=0,request=0;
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
  const t=ready?player.getCurrentTime():0;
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
 function shift(s){offset=s;$('delay').textContent=(s>0?'+':'')+s.toFixed(1)+' 秒';paint(true)}
 function load(rows){
  cues=rows;index=-1;list.replaceChildren();
  rows.forEach(c=>{
   const b=document.createElement('button');b.type='button';
   b.textContent=Math.floor(c.start/60)+':'+String(Math.floor(c.start%60)).padStart(2,'0')+'　'+c.body.replace(/\n/g,' ');
   b.onclick=()=>jump(c.start+offset);list.append(b);
  });
  if(!rows.length)list.textContent='載入字幕後可點選句子回看。';
  $('unload').disabled=$('ccToggle').disabled=!rows.length;
  show(true);shift(0);
  status(rows.length?'本機字幕・'+rows.length+' 句｜重新開啟需再選檔。':'已移除本機字幕。');
 }
 $('openSrt').onclick=()=>file.click();
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  const ticket=++request;file.value='';
  try{
   if(f.size>1000000)throw Error();
   const rows=parse(await f.text());
   if(ticket===request)load(rows);
  }catch{if(ticket===request)status('無法讀取，請選擇 1 MB 以內、時間不重疊的 UTF-8 SRT 檔。')}
 };
 $('unload').onclick=()=>{request++;load([])};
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
