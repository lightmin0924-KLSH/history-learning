'use strict';
(()=>{
const $=id=>document.getElementById(id);
const key='travel-history:preview:cycle02:week05:v1', menuKey=key+':menu';
const dishes=[
['印尼蔬食涼拌','Gado-Gado（待確認）','花生、辣椒、蔬菜','花生與辣椒從哪裡來？回想哥倫布大交換，什麼證據能說明它們抵達的時間？'],
['南洋咖哩雞','Kari Ayam','雞肉、椰奶、薑黃','不同地方的咖哩為什麼有不同香氣？從香料貿易找線索。'],
['巴東牛肉・仁當','Rendang','牛肉、椰奶、香茅','從西蘇門答臘出發，人在移居時可能帶走哪些料理習慣？'],
['黃金天貝','Tempe Goreng','天貝、麵漿','同樣是黃豆，為什麼各地發展出不同的食物？相似的技術一定來自交流嗎？'],
['蝦醬空心菜','Kangkung Terasi','空心菜、蝦醬、蒜頭','海洋環境會怎麼影響人們保存海產和調味的方式？'],
['印尼椰汁薑黃飯','Nasi Kuning','白米、椰漿、薑黃','食物的色彩與造型如何傳達祝福？比較不同地方的慶典。'],
['燉煮菠蘿蜜','Nangka Muda（食材名）','未成熟的菠蘿蜜','什麼時候水果也能當蔬菜？從環境和物質生活比較不同地方的吃法。']
];
// 當年度確認後才填入依組別排列的五個菜名。試排不修改這份設定。
const published=['','','','',''];
const names=dishes.map(d=>d[0]);
let dirty=false,menuDirty=false;
const say=t=>$('status').textContent=t;
function edited(){dirty=true;say('草稿已變更・尚未儲存')}
function read(k){return JSON.parse(localStorage.getItem(k)||'null')}
let menu=published;
try{const v=read(menuKey);if(Array.isArray(v)&&v.length===5&&v.every(t=>typeof t==='string'))menu=v}
catch{$('menuMsg').textContent='無法載入本機菜單'}
const slots=published.map((_,i)=>{
 const box=document.createElement('div');
 box.className='lesson-grid';
 box.innerHTML='<div class="field"><label for="slot'+i+'">第 '+(i+1)+' 組</label><select id="slot'+i+'"></select></div><div class="field"><label for="new'+i+'">自訂菜名</label><input type="text" maxlength="60" id="new'+i+'"></div>';
 $('slots').append(box);
 const select=$('slot'+i),custom=$('new'+i);
 select.add(new Option('待確認',''));
 names.forEach(n=>select.add(new Option(n,n)));
 select.add(new Option('其他料理','*'));
 select.onchange=()=>{custom.disabled=select.value!=='*';if(custom.disabled)custom.value='';menuDirty=true};
 custom.oninput=()=>menuDirty=true;
 return {select,custom};
});
function render(){
 slots.forEach(({select,custom},i)=>{
 const name=menu[i],other=name&&!names.includes(name);
 select.value=other?'*':name;custom.disabled=!other;custom.value=other?name:'';
 });
 $('schedule').textContent=menu.some(Boolean)?(menu===published?'本次菜單':'本機試排')+'｜'+menu.map((n,i)=>(i+1)+' 組・'+(n||'待確認')).join('　'):'本次五道菜待 MEGA 老闆確認。試填可先選歷年料理。';
 menuDirty=false;match(false);
}
function match(fill){
 const n=menu[$('group').selectedIndex-1];
 if(fill&&n&&!$('dishName').value.trim())$('dishName').value=n;
 $('match').textContent=n&&n!==$('dishName').value?'本組菜單為「'+n+'」。目前內容已保留，如需調整請修改菜名。':'';
}
$('apply').onclick=()=>{
 const list=slots.map(({select,custom})=>select.value==='*'?custom.value.trim():select.value);
 const used=list.filter(Boolean);
 if(slots.some(({select},i)=>select.value==='*'&&!list[i]))return $('menuMsg').textContent='請填寫自訂菜名，或改選待確認。';
 if(new Set(used).size!==used.length)return $('menuMsg').textContent='有重複菜色，請為各組分配不同料理。';
 try{localStorage.setItem(menuKey,JSON.stringify(list));menu=list;render();$('menuMsg').textContent='已在本機試排 '+used.length+' 道。原有探究內容不變。'}
 catch{$('menuMsg').textContent='瀏覽器無法儲存菜單。'}
};
$('resetMenu').onclick=()=>{
 if(!confirm('移除本機菜單設定？探究紀錄會保留。'))return;
 try{localStorage.removeItem(menuKey);menu=published;render();$('menuMsg').textContent='已清除試排。'}catch{$('menuMsg').textContent='清除失敗'}
};
$('group').onchange=()=>match(true);
$('dishName').oninput=()=>match(false);
dishes.forEach(([name,local,food,question],i)=>{
 const card=document.createElement('article');card.className='mini-card';
 card.innerHTML='<small>0'+(i+1)+'　'+local+'</small><h3>'+name+'</h3><p>'+food+'</p><p>'+question+'</p>';
 const btn=document.createElement('button');btn.type='button';btn.className='btn alt';btn.textContent='帶入「'+name+'」';
 btn.onclick=()=>{
 if($('dishName').value&&$('dishName').value!==name&&!confirm('只更換菜名，保留原有探究內容？'))return;
 $('dishName').value=name;$('archive').open=false;match(false);edited();$('dishName').focus();
 };
 card.append(btn);$('cards').append(card);
});
const forms=['notes','team','research'].map($);
const fields=form=>Array.from(form.querySelectorAll('textarea,select,input'));
const data=()=>Object.fromEntries(forms.flatMap(fields).map((f,i)=>[f.id||f.name+'-'+i,f.id?f.value:f.checked]));
forms.forEach(form=>{form.oninput=edited;form.onchange=edited;form.onsubmit=e=>e.preventDefault()});
try{
 const v=read(key);
 if(v){forms.flatMap(fields).forEach((f,i)=>{if(f.id)f.value=v[f.id]||'';else f.checked=!!v[f.name+'-'+i]});say('已還原本機草稿・未繳交')}
}catch{say('無法還原草稿，請匯出文字檔')}
render();
$('save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(data()));dirty=false;say('已儲存草稿・未繳交'+(menuDirty?'・菜單請另存':''))}catch{say('儲存失敗，請匯出文字檔')}};
$('clear').onclick=()=>{
 if(!confirm('清除第五週個人及小組草稿？教師試排菜單會保留。'))return;
 try{localStorage.removeItem(key);forms.forEach(f=>f.reset());dirty=false;match(false);say('已清除第五週草稿')}catch{say('無法清除草稿')}
};
function download(personal){
 const lines=['行旅文史｜第5週・舌尖上的歷史｜'+(personal?'個人':'小組')+'草稿（未繳交）'];
 (personal?[forms[0]]:forms.slice(1)).forEach(form=>{
 form.querySelectorAll('.field').forEach(field=>{
 const title=field.querySelector('legend,label').textContent;
 const value=field.matches('fieldset')?Array.from(field.querySelectorAll(':checked'),f=>f.value).join('、'):field.querySelector('input,select,textarea').value;
 lines.push(title+'\n'+(value||'（未填）'));
 });
 });
 const url=URL.createObjectURL(new Blob(['\ufeff',lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='week05-'+(personal?'personal':'group')+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 say('已啟動下載'+(dirty?'・草稿未儲存':'・未繳交'));
}
$('personal').onclick=()=>download(true);$('shared').onclick=()=>download(false);
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('prompt').textContent);$('copied').textContent='已複製'}catch{$('copied').textContent='請手動選取上方提示詞複製'}};
window.addEventListener('beforeunload',e=>{if(dirty||menuDirty){e.preventDefault();e.returnValue=''}});
})();
