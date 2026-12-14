/* Book3 V5: cloud identity stays in memory; free review stays in localStorage. */
(()=>{
const ids=Object.keys(all),freeState=state,localSave=save,baseRefresh=refresh;
let who=null,cloud=null,busy=false,dirty=false,paused=false,seconds=0,delay,lastActivity=Date.now();
const main=document.querySelector('main'),sticky=document.querySelector('.sticky'),gate=document.createElement('div');
gate.id='platform-gate';gate.className='v5gate';
gate.innerHTML='<a class="v5back" href="../../index.html">← 返回平台首頁</a><section><p>第三冊｜第6章｜V5</p><h1></h1><p>請選擇學習模式。</p></section><section><h2>指定自主學習</h2><p>老師指定的學習任務。驗證後恢復雲端作答，完成所有題目再提交 Google 表單。教師可查看班級、座號、作答及學習紀錄；不列正式學業成績。</p><form id="cloudlogin"><label for="cloudclass">班級</label><input id="cloudclass" required inputmode="numeric" pattern="[0-9]{3}" maxlength="3" placeholder="三位數班級"><label for="cloudseat">座號</label><input id="cloudseat" required inputmode="numeric" type="number" min="1" max="100"><label for="cloudcode">班級驗證碼</label><input id="cloudcode" required type="password" autocomplete="off" minlength="8" maxlength="64"><p id="cloudmsg" class="v5notice" role="status"></p><button id="cloudsubmit" type="submit">驗證並開始學習</button></form></section><section><h2>自由複習</h2><p>不限班級，直接閱讀、練習及下載錯題單。紀錄僅留在本機，不傳送教師、不必提交 Google 表單。</p><button id="freebegin" type="button">直接開始複習</button></section>';
gate.querySelector('h1').textContent=DATA.title;
main.before(gate);main.hidden=true;sticky.hidden=true;
const info=document.createElement('div');info.id='cloudinfo';info.className='v5info';info.hidden=true;info.innerHTML='<strong id="cloudmode"></strong><p id="cloudstatus" role="status"></p><button id="cloudsave" type="button">立即同步</button><button id="cloudswitch" type="button">返回模式選擇／登出</button><p>閱讀標記供自我檢核；雲端完成狀態依全部題目作答計算。</p>';main.before(info);

// Presentation only: build the same learning map and responsive table containers as elective I.
const links=[...$('toclinks').querySelectorAll('a')];
links.forEach((link,i)=>{
 link.className='tocitem';
 if(i>=units.length)return;
 const currentStatus=$('unitstatus'+i),num=document.createElement('span'),name=document.createElement('span'),page=document.createElement('small');
 num.className='num';num.textContent=String(i+1).padStart(2,'0');name.textContent=units[i].title;
 page.textContent='P.'+units[i].p;name.append(document.createElement('br'),page);
 currentStatus.className='state';link.replaceChildren(num,name,currentStatus);
});
const map=$('summarybody').querySelector('.flow');if(map)$('details').before(map.cloneNode(true));
main.querySelectorAll('table').forEach(table=>{if(table.parentElement.classList.contains('tablewrap'))return;const wrap=document.createElement('div');wrap.className='tablewrap';table.before(wrap);wrap.append(table)});

const enabled=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(window.HISTORY_API_URL||'');
if(!enabled){$('cloudsubmit').disabled=true;$('cloudmsg').textContent='指定模式尚未開通。'}
const status=t=>$('cloudstatus').textContent=t;
const arr=v=>v===undefined?null:Array.isArray(v)?[...v].sort((a,b)=>a-b):[v];
const answersNow=()=>ids.map(id=>arr(state.first[id]));
function valid(s){return s&&Array.isArray(s.answers)&&Array.isArray(s.first)&&s.answers.length===ids.length&&s.first.length===ids.length&&Number.isInteger(s.revision)&&Number.isInteger(s.seconds)&&s.seconds>=0&&typeof s.completed==='boolean'&&[s.answers,s.first].every(a=>a.every((v,i)=>v===null||Array.isArray(v)&&v.length>0&&(Array.isArray(all[ids[i]].a)||v.length===1)&&v.every((k,j)=>Number.isInteger(k)&&k>=0&&k<all[ids[i]].opts.length&&(j===0||v[j-1]<k))));}
function restore(s){cloud=s;seconds=s.seconds;state=blank();ids.forEach((id,i)=>{let v=s.first[i]??s.answers[i];if(v!==null)state.first[id]=Array.isArray(all[id].a)?v:v[0]});units.forEach((u,i)=>{if(u.qs.every((q,j)=>has(state.first,'u'+i+'q'+j)))state.done[i]=true});}
async function api(action,extra={},identity=who){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),25000);try{const r=await fetch(window.HISTORY_API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action,course:'book3',chapter:DATA.code,version:'V5',...identity,...extra}),signal:ctl.signal,redirect:'follow',credentials:'omit'});if(!r.ok)throw Error('雲端服務無法使用');return await r.json()}finally{clearTimeout(t)}}
function form(){const link=$('formlink');link.hidden=true;link.removeAttribute('href');if(!who){$('formnotice').textContent='自由複習不須提交 Google 表單。';return}if(!cloud?.completed){$('formnotice').textContent='請完成本節全部題目，並確認雲端紀錄成功，才會開放自我檢核。';return}const url=cloud.quizUrl;if(!/^https:\/\/docs\.google\.com\/forms\//.test(url||'')){$('formnotice').textContent='教師尚未設定表單。';return}link.href=url;link.hidden=false;$('formnotice').textContent='請登入 Google 帳號，以相同班級及座號填答；教師端將比對提交紀錄。'}
function render(){ids.forEach(display);refresh();form()}
function show(){gate.hidden=true;main.hidden=false;sticky.hidden=false;info.hidden=false;$('mode').hidden=true;$('cloudmode').textContent=who?'指定自主學習｜'+who.classNo+' 班 '+who.seatNo+' 號':'自由複習｜不傳送紀錄';$('cloudsave').hidden=!who;$('cloudsave').disabled=!!cloud?.completed;document.querySelectorAll('[onclick="resetAll()"]').forEach(x=>x.hidden=!!who);if(who)$('resume').hidden=true;render();window.scrollTo(0,0)}
function queue(){if(!who||paused||cloud?.completed)return;if(JSON.stringify(answersNow())===JSON.stringify(cloud.first)&&seconds<=cloud.seconds)return;dirty=true;status('有尚未同步的作答');clearTimeout(delay);delay=setTimeout(send,650)}
async function send(){if(!who||!cloud||busy||paused||cloud.completed)return;const first=ids.map((id,i)=>cloud.first[i]??arr(state.first[id])),answers=ids.map((id,i)=>cloud.answers[i]??first[i]);if(!dirty&&seconds<=cloud.seconds)return;busy=true;dirty=false;$('cloudsave').disabled=true;status('正在同步…');try{const r=await api('save',{answers,first,seconds:Math.min(86400,Math.max(seconds,cloud.seconds)),revision:cloud.revision});if(!r.success){if(r.conflict){paused=true;status('另一裝置已更新，請登出後重新驗證；尚未同步的作答不列入紀錄。')}else{dirty=true;status(r.message||'同步未成功，請按立即同步。')}return}if(!valid(r.state))throw Error('雲端格式不符');cloud=r.state;seconds=Math.max(seconds,cloud.seconds);if(cloud.completed){restore(cloud);dirty=false;render();status('本節雲端紀錄已完成並鎖定。')}else{status('雲端已儲存 '+cloud.answers.filter(a=>a!==null).length+'/'+ids.length+' 題');form()}}catch(e){dirty=true;status('同步未成功，請確認網路後按立即同步。')}finally{busy=false;$('cloudsave').disabled=paused||!!cloud?.completed;if(!paused&&!cloud?.completed&&JSON.stringify(answersNow())!==JSON.stringify(first))queue()}}
save=function(){if(!who){localSave();return}queue()};
refresh=function(){baseRefresh();if(who)$('completion').textContent=cloud?.completed?'雲端題目紀錄已完成；仍須依教師要求提交表單。':'指定自主學習進行中；完成狀態以雲端為準。'};
const oldReset=resetAll;resetAll=function(){if(who){alert('指定任務首次作答不可清除。請使用錯題重練。');return}oldReset()};
$('freebegin').onclick=()=>{who=null;state=freeState;show();status('本機自由複習')};
$('cloudlogin').onsubmit=async e=>{e.preventDefault();if(!enabled)return;const identity={classNo:$('cloudclass').value.trim(),seatNo:Number($('cloudseat').value),code:$('cloudcode').value.trim()};if(!/^\d{3}$/.test(identity.classNo)||!Number.isInteger(identity.seatNo)||identity.seatNo<1||identity.seatNo>100||!identity.code){$('cloudmsg').textContent='請檢查班級、座號及驗證碼。';return}$('cloudsubmit').disabled=true;$('freebegin').disabled=true;$('cloudmsg').textContent='驗證中…';try{const r=await api('load',{},identity);if(!r.success)throw Error(r.message||'驗證失敗');if(!valid(r.state))throw Error('雲端資料與本節題數或格式不符');who=identity;restore(r.state);$('cloudcode').value='';show();status('已連線｜雲端已儲存 '+cloud.answers.filter(a=>a!==null).length+'/'+ids.length+' 題')}catch(e){$('cloudmsg').textContent=e.message||'驗證未成功'}finally{$('cloudsubmit').disabled=false;$('freebegin').disabled=false}};
$('cloudsave').onclick=()=>{dirty=true;send()};$('cloudswitch').onclick=()=>{if(who&&(dirty||busy)&&!confirm('仍有尚未確認的雲端紀錄，確定離開？'))return;location.reload()};window.addEventListener('beforeunload',e=>{if(who&&(dirty||busy)){e.preventDefault();e.returnValue=''}});
['pointerdown','keydown','scroll','touchstart'].forEach(e=>document.addEventListener(e,()=>lastActivity=Date.now(),{passive:true}));setInterval(()=>{if(who&&!paused&&!cloud?.completed&&!document.hidden&&Date.now()-lastActivity<120000&&seconds<86400)seconds++},1000);form();
})();