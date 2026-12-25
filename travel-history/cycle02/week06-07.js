'use strict';
(()=>{
const $=id=>document.getElementById(id);
const old='travel-history:preview:cycle02:week05:v1',key='travel-history:preview:cycle02:week06-07:v1';
const plans=[
['09:00｜分組就位，確認衛生與安全事項','09:10｜MEGA 老闆介紹五道料理、食材與飲食文化','09:25｜確認食材與器具，分工洗切備料','09:45｜MEGA 老闆娘依烹調時間逐組示範，各組實作、交流與拍攝，由教師與現場示範者指導','11:40｜料理收尾、擺盤與拍照，每組用一分鐘介紹一道菜','12:00｜共享五道菜，交流不同的做法與口味','12:30｜清洗器具，整理環境，恢復場地','12:55｜老師檢查與總結，確認影像已保存，提醒下週分享','13:00'],
['09:50｜就定位、分工與衛生安全提醒','10:00｜MEGA 老闆介紹料理與文化','10:15｜MEGA 老闆娘逐組示範、同步備料與烹調，輪流交流與拍攝','11:50｜擺盤與拍攝','12:00｜每組介紹一道菜，一起用餐','12:35｜清潔與場地復原','13:05｜老師檢查，確認影像已保存','13:10']];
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

const steps=['先確認蔬菜與醬料，再觀察拌醬前後的口感差異。向老闆確認實際菜名。','看香料怎麼爆香、雞肉如何與配料一起燉煮，留意加入椰漿的時機。','確認牛肉是否已預煮，再觀察炒醬、燉煮和收汁時的變化。','觀察天貝切片與裹漿的厚度，油炸操作依現場指導。','將菜梗與葉分開，觀察爆香後先下梗、再下葉的理由。','觀察香料和椰漿如何與米一起蒸煮，再看盛飯時怎麼塑形。','先辨認使用哪個成熟階段的果肉，再比較燉煮前後的質地。'];
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
let state=read(key)||{};
if(typeof state!=='object'||Array.isArray(state))state={};
let group=Number.isInteger(state.group)&&state.group>=0&&state.group<5?state.group:0;
let plan=state.plan===1?1:0;
function save(){try{localStorage.setItem(key,JSON.stringify({...state,group,plan}))}catch{$('msg').textContent='無法儲存，離開頁面後勾選可能遺失。'}}
function el(tag,t){const a=document.createElement(tag);a.textContent=t;return a}
function press(a,on){a.classList.toggle('alt',!on);a.setAttribute('aria-pressed',String(on))}
function time(){
 const p=plans[plan];$('timeline').replaceChildren();
 p.slice(0,-1).forEach((s,i)=>{const row=el('div','');row.className='row';row.append(el('b',s.slice(0,5)+'～'+p[i+1].slice(0,5)),el('span',s.slice(6)));$('timeline').append(row)});
 [...$('times').children].forEach((b,i)=>{press(b,i===plan);b.onclick=()=>{plan=i;time();save()}})
}
let menu;
function dish(){
 const n=menu[group],i=$('recipe').value===''?dishes.findIndex(d=>d[0]===n):Number($('recipe').value);
 const box=$('dish');box.replaceChildren();
 if(i<0){box.append(el('h3',n||'菜色待確認'),el('p','先向老闆確認食材與半成品，再依示範洗切、烹調和擺盤。哪一步最影響這道菜的味道？'));return}
 const [name,local,food,q]=dishes[i];
 box.append(el('h3',name+' · '+local),el('b','歷年食材｜'+food),el('p',steps[i]),el('span','想一想｜'+q))
}
dishes.forEach(([n],i)=>$('recipe').add(new Option(n,i)));
$('recipe').onchange=dish;
const lists={photos:['原始食材、香料或調味料','經同意的示範或交流片段','組員輪流洗切、調味與烹煮','下鍋前後的變化','本組成品與五道菜的餐桌全景'],tasks:['確認爐火、電源及用水已依教室規定關閉','洗淨器具和餐具，依規定歸位','擦拭爐臺、工作臺與水槽','分類處理廚餘、廢油及垃圾','清理地面，帶走私人物品，請老師檢查']};
function count(){const n=$('tasks').querySelectorAll(':checked').length;$('count').textContent='第 '+(group+1)+' 組・清潔 '+n+' / 5'+(n===5?'，請老師確認場地。':'')}
function select(){
 [...$('groups').children].forEach((b,i)=>press(b,i===group));
 $('recipe').value='';dish();$('saved').open=false;
 const d=read(old)||{};
 $('notes').textContent=d.group!=='第 '+(group+1)+' 組'?'這個瀏覽器沒有本組已儲存的草稿。可查看第五週匯出的文字檔，或使用下方追問。':
 (menu[group]&&d.dishName&&menu[group]!==d.dishName?'菜名已變動，請先核對原稿。\n':'')+[['原菜名','dishName'],['分工','roles'],['觀察','observe'],['食材或做法','ask1'],['生活或文化','ask2']].map(([a,b])=>a+'｜'+(d[b]||'未填')).join('\n');
 for(const [id,list] of Object.entries(lists)){
 $(id).replaceChildren();list.forEach((s,i)=>{const k=group+id+i,l=el('label',''),c=el('input','');c.type='checkbox';l.className='tick';c.checked=state[k]===true;c.onchange=()=>{state[k]=c.checked;count();save()};l.append(c,el('span',s));$(id).append(l)})}
 count()
}
function load(){
 const v=read(old+':menu');menu=Array.isArray(v)&&v.length===5&&v.every(t=>typeof t==='string')?v:published;
 $('source').textContent=(menu===published?'菜單待 MEGA 老闆確認。':'第五週本機試排，僅供參考。')+'選擇組別後，會切換分工、拍攝和清潔紀錄。';
 $('groups').replaceChildren();menu.forEach((n,i)=>{const b=el('button','第 '+(i+1)+' 組');b.className='btn';b.append(el('span',n||'待確認'));b.onclick=()=>{group=i;select();save()};$('groups').append(b)});time();select()
}
$('clear').onclick=()=>{if(!confirm('清除這台裝置料理手冊中所有組別的勾選和時程設定？第五週資料會保留。'))return;
 try{localStorage.removeItem(key);state={};group=plan=0;load();$('msg').textContent='已清除本頁紀錄。'}catch{$('msg').textContent='清除失敗。'}}
load();window.addEventListener('pageshow',e=>{if(e.persisted)load()});
})();