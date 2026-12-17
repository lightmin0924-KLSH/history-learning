'use strict';
(()=>{
 const $=id=>document.getElementById(id),v=$('video'),box=$('cinema'),list=$('cueList'),chapters=[...$('chapters').children];
 const cues=[[0.0, "哈囉！國立基隆高中的高三同學們，大家好啊！"], [3.15, "歡迎來到我們今天的《行旅文史》"], [4.8, "跨文化探究解析"], [7.45, "我是你們的導遊"], [8.86, "今天呢，我們不看那種枯燥乏味的歷史年表"], [12.55, "而是要一起踏上一段香氣四溢的歷史旅程"], [16.25, "我們要來聊一個超級有趣的問題"], [19.02, "你覺得，食物也會旅行嗎？"], [22.11, "你想想看喔，當人們跨越海洋"], [24.75, "那些屬於家鄉的熟悉味道"], [26.7, "是會跟著他們一起流浪"], [28.74, "還是會在全新的土地上落地生根"], [31.12, "長出完全不一樣的樣貌呢？"], [33.28, "準備好了嗎？"], [34.27, "好，那我們就直接出發囉！"], [36.24, "第一部分，舌尖上的歷史"], [39.03, "想像一段離開家鄉的旅程"], [41.71, "其實啊，歷史真的就在我們的日常生活裡面"], [45.3, "你看，這是我們的好旅伴小旅"], [48.21, "而它背後的風景"], [49.64, "就是大家再熟悉不過的基隆港啦！"], [52.28, "仔細看，桌上擺著兩種看起來滿像的"], [55.63, "卻又各自散發不同魅力的春捲"], [58.09, "這不禁讓我們想問今天最核心的問題"], [61.11, "食物到底會不會旅行啊？"], [63.66, "這可不是隨便問問的喔"], [65.46, "因為當食物移動的時候"], [67.34, "它背後牽動的，往往是超乎我們想像的"], [70.4, "龐大人口移動，還有文化的交融"], [73.63, "我們來做個超有臨場感的思想實驗吧！"], [76.76, "想像一下，如果今天你打包好行李"], [80.0, "準備要離開基隆，到另一個國家生活整整三年"], [84.02, "哇，三年耶！"], [85.41, "那你第一個想帶走的家鄉味會是什麼？"], [87.9, "那如果你只能帶一張食譜出國"], [91.31, "結果到了當地，滿心期待要煮的時候"], [94.38, "卻發現根本買不到其中一樣最關鍵的材料"], [98.03, "那你會怎麼辦？"], [99.21000000000001, "你會先換掉哪一樣食材？"], [101.03999999999999, "又有哪一個料理步驟，是你不管怎樣"], [103.53, "打死都要保留下來的？"], [105.64, "從這個很日常的生活經驗出發"], [108.05, "其實我們就已經默默觸碰到人口移動"], [110.6, "跟文化認同的歷史核心囉！"], [113.06, "接著，我們進入第二部分"], [115.25999999999999, "潤餅與 Lumpia"], [116.75999999999999, "來尋找它們的相似與差異"], [119.21000000000001, "剛剛的假設是不是很有畫面感？"], [121.73, "現在你看桌上"], [122.9, "有兩份用薄餅皮捲起來的食物"], [125.53, "左邊是臺灣的潤餅"], [126.9, "右邊呢，是印尼三寶壟的 Lumpia"], [129.57, "先來聽聽看名字喔！"], [131.25, "臺灣台語的潤餅"], [132.71, "其中一個念法的前兩個音節是 lūn-piánn"], [135.81, "那你再念念看印尼文 Lumpia"], [138.38, "有沒有覺得，哇！"], [139.87, "它們的發音真的是驚人地像"], [142.11, "接著，我們把餅皮打開來看看"], [144.39, "如果我問大家，光憑剖面來猜"], [147.04, "哪一份餅裡面有筍絲？"], [149.15, "很多人可能猜是印尼那份，或者臺灣這份"], [152.04, "但答案揭曉！"], [153.56, "兩邊都可能有喔！"], [155.42000000000002, "根據臺灣的辭典"], [156.64, "潤餅常常會捲進筍絲跟紅蘿蔔絲"], [159.35, "而印尼文化遺產指南裡面介紹的三寶壟 Lumpia"], [162.6, "也特別強調了竹筍"], [164.27, "而且還會搭配微甜的濃醬跟小黃瓜一起吃"], [167.55, "所以啦，真正值得我們觀察的"], [169.6, "不是誰加了竹筍"], [171.26, "而是哪一種材料在當地特別受歡迎"], [174.32999999999998, "吃的時候又發展出什麼樣超有創意的在地搭配"], [178.16, "所以，這裡最關鍵、也最有趣的一點來了"], [182.21, "名字究竟是跟著誰移動的？"], [185.19, "當我們仔細去翻查印尼官方指南"], [187.95, "發現他們把 Lumpia 這個名字"], [190.0, "跟福建閩南語連在一起的時候"], [192.47, "這就給了我們一個非常強烈的語言接觸線索"], [196.35, "當我們把時間推回二十世紀後半"], [198.98, "歷史學者發現"], [200.13, "這道原本跟當地土生華人社群有關的食物"], [203.4, "慢慢地被其他社群接受了"], [205.68, "甚至變成三寶壟這座城市的代表味道"], [208.8, "這告訴我們什麼呢？"], [210.56, "這代表人們在移居的時候"], [212.7, "不只帶著形容食物的語言"], [214.94, "也帶著包餡的手藝"], [217.04, "不同背景的人生活在一起"], [218.84, "這種薄皮捲餡的技術到了新地方"], [221.57, "因為在地的環境和物產"], [223.46, "就發展出了全新的搭配"], [225.84, "不過，這邊要請大家特別注意"], [228.13, "我們在做歷史探究的時候"], [229.77, "一定要區分什麼是合理推論"], [231.81, "什麼是歷史證據"], [233.43, "這些線索確實支持我們去討論"], [235.7, "閩南語彙、華人移民跟地方飲食的關係"], [239.13, "但絕對不等於證明了印尼的 Lumpia"], [243.12, "是由臺灣潤餅直接傳過去的喔"], [245.49, "也不代表某種餡料就一定比較早出現"], [248.61, "這就是歷史探究最需要嚴謹的地方了"], [251.61, "了解了做法是怎麼傳播之後"], [254.2, "我們來看看食材本身"], [256.16, "第三部分，豆腐與天貝"], [258.59, "相同食材的不同發展"], [260.67, "來看這兩塊白色的豆製品"], [262.97, "左邊是我們超熟悉的豆腐"], [265.25, "右邊則是印尼很常見的天貝"], [267.71, "它們的老祖宗其實都是同一個東西"], [270.32, "就是黃豆"], [271.16, "不過，切開板豆腐，你會發現切面很均勻"], [274.90999999999997, "但切開天貝，你還能清清楚楚看到"], [277.07, "一顆顆完整的豆子"], [278.67, "那我考考大家"], [279.83, "哪一塊要先把豆子磨成豆漿？"], [282.09000000000003, "沒錯，就是豆腐"], [283.77, "豆腐是把豆漿加入凝固劑之後成形的"], [286.68, "那你想知道天貝是怎麼做的嗎？"], [288.73, "它是把去皮、煮熟的黃豆"], [291.07, "加上根黴菌去發酵"], [292.71, "讓白色的菌絲把豆子緊緊連接成一整塊"], [296.09000000000003, "這其實帶出了一個超級重要的觀念"], [298.7, "一模一樣的食材，到了不同的文化裡"], [301.37, "完全可以發展出截然不同的加工技術跟飲食軌跡"], [305.07, "所以啊，如果有人跟你說"], [306.5, "天貝一定是由豆腐演變而來的"], [308.77, "唉，這在歷史上可是站不住腳的喔！"], [310.96, "因為單看最後的成品跟製作過程"], [313.19, "我們其實是缺乏歷史證據來證明這種直線性的演變"], [317.26, "接下來，我們要大開眼界"], [319.31, "把視野從廚房一口氣擴大到全球"], [322.8, "第四部分，香料走向世界"], [325.21, "大航海時代與全球貿易"], [328.1, "大家還記得歷史課學過的大航海時代嗎？"], [331.8, "在十七世紀的時候"], [333.15999999999997, "荷蘭東印度公司為了想要獨占丁香、肉豆蔻"], [336.47, "這些超珍貴香料的貿易利益"], [339.01, "就在班達群島強行推行肉豆蔻的種植制度"], [342.44, "這段貿易史"], [343.6, "可以說是非常生動地展現了商品"], [345.94, "到底是怎麼在全世界流通的"], [348.33, "但是，我們腦海裡必須要有一個很清晰的概念"], [351.85, "一艘大船可以載滿香料到處跑"], [354.55, "但這充其量只代表了食材的移動"], [357.19, "港口的貨物紀錄，確實能證明香料被運去了哪裡"], [360.75, "但我們不能直接把它當作"], [362.36, "某一道特定料理起源的證明喔！"], [364.97, "你要傳播煮菜的方法跟靈魂"], [367.4, "往往還是需要具體的人去傳遞的"], [370.17, "這就順理成章帶我們來到第五部分"], [372.98, "仁當與遠行"], [374.29, "來看看人口移動跟飲食文化之間"], [376.78, "到底有著多麼深刻的關聯"], [379.32, "哇，這道光看就讓人食指大動的料理"], [383.03, "叫做仁當牛肉"], [384.85, "它的做法是把牛肉、椰奶"], [387.05, "還有大把大把的辛香料放在一起"], [389.33, "花時間慢慢熬煮"], [390.85, "一直煮到水分完全收乾為止"], [393.13, "印尼官方的觀光資料"], [394.75, "把這道菜跟西蘇門答臘米南加保人的遠行"], [398.19, "還有移居經驗緊緊連結在一起"], [400.85, "你想想，以前要長途跋涉"], [402.85, "這種水分少又容易保存的料理方式"], [405.86, "理所當然就成了把家鄉味帶走的首選啦！"], [409.08, "這個說法真的非常引人入勝"], [411.54, "為什麼？因為它提供了一種"], [413.48, "為何會發明這種料理方式的絕佳歷史解釋"], [416.79, "人的移動，為飲食文化的成形提供了最棒的理由"], [420.77, "不過老話一句，我們在探究時還是要保持謹慎"], [424.07, "米南加保人的經驗雖然很特別"], [426.43, "但我們不能把單一道料理"], [428.37, "直接概括為所有印尼人的生活樣貌喔！"], [431.47, "聊了這麼多精彩的歷史"], [433.81, "最後，讓我們把焦點拉回"], [435.95, "你們即將要進行的實作課吧！"], [438.13, "第六部分，帶著問題提問"], [440.56, "走進廚房前的思考"], [443.33, "下次大家跟著料理老師"], [445.02, "一起動手做印尼料理的時候"], [446.78, "請記得，帶著問題走進廚房"], [449.34, "千萬不要只是按表操課喔！"], [451.4, "你可以試著從一個小動作開始提問，像是"], [454.4, "欸，這一步，你以前在老家也都是這樣做嗎？"], [457.61, "為什麼這個步驟非得保留不可呢？"], [460.26, "在我們結束這次的解析之前"], [462.53, "我想用三個關鍵字"], [463.94, "留下三個問題給大家動動腦"], [466.31, "首先，W"], [467.85, "回想一下我們今天的內容"], [469.57, "哪個細節讓你聯想到自己熟悉的食物？"], [472.69, "再來，S"], [473.78, "這次的解析，是怎麼解釋印尼飲食"], [476.1, "跟閩南文化之間的關係的？"], [478.26, "在移動的過程中，哪些做法被保留了下來？"], [481.28, "哪些又被改變了呢？"], [483.07, "最後，Q"], [484.21, "剛剛討論到的這麼多說法當中"], [486.41, "哪一個最讓你心動，想馬上進一步查證？"], [489.58, "從歷史理解當代"], [491.49, "從在地走向世界"], [493.13, "我們下次見囉！"], [495.65, "請回到第五週「觀影與 WSQ」，先自己寫，暫時不使用 AI"]];
 const stamp=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
 function project(on){
  box.classList.toggle('big',on);document.body.classList.toggle('projecting',on);
  $('project').textContent=on?'退出投影':'投影模式';$('project').setAttribute('aria-pressed',String(on));
  if(!on)box.scrollIntoView({block:'start'});
 }
 $('project').onclick=()=>project(!box.classList.contains('big'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('big'))project(false)});
 $('toWsq').onclick=()=>{pending=null;v.pause();if(box.classList.contains('big'))project(false)};
 let pending=null,loaded=false,loading=false;
 const parts=new Array(44), expected='f5bfab69fdff8bca3d6bc78f381c88c3da7a6e4a4898bc6dc1768a42b393ba3f';
 async function loadVideo(){
  if(loading||loaded)return;
  loading=true;$('retry').hidden=true;
  const queue=Array.from(parts.keys()).filter(i=>!parts[i]);
  let count=44-queue.length;
  function progress(){
   $('amount').value=count;
   $('progressText').textContent='影片載入中 '+Math.floor(count/44*100)+'%';
  }
  progress();
  async function worker(){
   while(queue.length){
    const i=queue.shift();
    for(let attempt=0;attempt<3;attempt++){
     try{
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
      try{
       const r=await fetch('w05-media/part-'+String(i).padStart(2,'0'),{signal:controller.signal,cache:attempt?'reload':'default'});
       if(!r.ok)throw Error();
       const bytes=await r.arrayBuffer();
       if(bytes.byteLength!==(i===43?349108:750000))throw Error();
       parts[i]=bytes;count++;progress();break;
      }finally{clearTimeout(timer)}
     }catch{await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)))}
    }
   }
  }
  try{
   await Promise.all(Array.from({length:5},worker));
   if(count!==44)throw Error();
   const file=new Blob(parts,{type:'video/mp4'});
   if(window.crypto?.subtle){
    const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
    if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==expected){parts.fill(null);throw Error()}
   }
   const url=URL.createObjectURL(file);
   parts.fill(null);loaded=true;
   $('openVideo').href=url;$('openVideo').hidden=false;$('loading').hidden=true;
   v.onloadedmetadata=()=>{if(pending!==null){const target=pending;pending=null;seek(target)}};
   v.controls=true;v.src=url;
  }catch{
   $('progressText').textContent='連線中斷，請重新載入影片。';
   $('retry').hidden=false;
  }finally{loading=false}
 }
 $('retry').onclick=loadVideo;
 v.controls=false;
 v.addEventListener('click',()=>{if(!loaded){pending=0;loadVideo();$('ccStatus').textContent='載入後會從頭播放。'}});
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();loadVideo()}},{rootMargin:'650px'});
  observer.observe(v);
 }else loadVideo();
 function seek(t){
  if(!loaded){pending=t;loadVideo();$('ccStatus').textContent='載入完成後將從 '+stamp(t)+' 播放。';box.scrollIntoView({block:'start'});return}

  v.currentTime=t;
  v.play().catch(e=>{if(e.name!=='AbortError')$('ccStatus').textContent='請按播放，或使用下方「另開影片」。'});
  if(!box.classList.contains('big'))box.scrollIntoView({block:'start'});
 }
 chapters.forEach(b=>b.onclick=()=>seek(Number(b.dataset.time)));
 cues.forEach(([t,s])=>{const b=document.createElement('button');b.type='button';b.textContent=stamp(t)+'　'+s;b.onclick=()=>seek(t);list.append(b)});
 const current=()=>Math.max(0,cues.findLastIndex(([t])=>t<=v.currentTime+.001));
 $('again').onclick=()=>seek(cues[current()][0]);
 function highlight(){
  const active=chapters.filter(b=>Number(b.dataset.time)<=v.currentTime+.001).pop();
  for(const b of chapters)if(b===active)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
  const row=list.children[current()];
  if(!row.hasAttribute('aria-current')){list.querySelector('[aria-current]')?.removeAttribute('aria-current');row.setAttribute('aria-current','true')}
 }
 v.ontimeupdate=highlight;highlight();
 v.onplaying=()=>{$('ccStatus').textContent=''};
 v.onended=()=>{$('ccStatus').textContent='影片已結束，請點「填寫 WSQ」開始個人自學。'};
 v.onerror=()=>{$('ccStatus').textContent='影片未載入，請另開影片或稍後重試。'};
})();
