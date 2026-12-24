// Only fixed teaching prompts leave the panel, via an explicit clipboard action.
(() => {
  'use strict';
  const script = document.currentScript;
  const page = script.dataset.week;
  if (!/^[02-9]$/.test(page) || document.querySelector('lumi-guide')) return;
  const tasks = {
    2: ['閱讀與訪談練習',
      ['找出誰在說話','我讀完指定段落了。請從我選的一句話開始，陪我分辨受訪者自述、作者解讀和我的推測。'],
      ['核對報導中的統計','我想查報導轉引的數字。請引導我找到原始調查，核對年份、題目、回答者與分母，不要猜測調查情境。'],
      ['模擬訪談','請扮演正在忙碌的虛構店員，讓我練習開場、追問和面對拒訪。先標示模擬不可作田野資料，等我開口。收到「結束訪談」再回饋。']],
    3: ['走進基隆',
      ['把觀察和推測分開','我已在安全處停下，想用一個公開可見的細節練習區分觀察與推測。請不要推定他人的身分。'],
      ['遇到拒訪','我已尊重對方意願並離開。請引導我回想接觸經過、調整方式和替代觀察，不猜拒訪原因，不替我補寫紀錄。'],
      ['找歷史線索','請從我觀察的一項商品或招牌，引導我回想人口移動的歷史，找出還需要查證的連結。']],
    4: ['走讀成果與反思',
      ['誰在看誰？','我想討論選擇照片或決定不拍的經驗。請先問我做過的一個決定，再引導我想想當事人的意願。'],
      ['檢查證據','請從我自己整理的一個結論，陪我分辨現場觀察、他人說法、公開資料和推論，不把網路評論或模擬當實訪。'],
      ['安排小組分享','快速模式。請依每組至少五分鐘、提問填表換組另計，檢查我提供的分享架構與缺項，不代寫講稿或互評。']],
    5: ['小組飲食探究',
      ['檢驗初步推論','小組已有料理和初步推論。請先聽我們的說法，帶我們辨認原料、加工方式和歷史傳播各需要什麼證據。'],
      ['查回原始資料','請從我找到的一段原文開始，陪我判斷它能支持用途、起源還是其他主張，讓我自己判斷支持程度。'],
      ['準備文化交流','請先聽我們想請教的問題，引導我改成不預設身分、宗教或口味的開放式提問。']],
    6: ['料理實作與文化交流',
      ['整理實作觀察','我已停止操作並離開爐具。請引導我區分接手前的準備、親手做的步驟、MEGA 老闆的講解和老闆娘的示範，不提供火候指令。'],
      ['尊重不同做法','我注意到課堂和食譜有差異。請從我看到的細節引導我提問，不先評斷道地與否。'],
      ['確認影音授權','請依我描述的同意範圍，分開確認拍攝、剪輯、展示、雲端分享與 AI 處理。不要求我上傳影音。']],
    7: ['料理成果分享',
      ['追蹤推論變化','請先問我第五週的推論，陪我用第六週現場觀察與資料判斷保留或修正的理由。'],
      ['檢查五分鐘展示','快速模式。請依每組五分鐘含影片，檢查我的五個展示主題、素材授權與試播準備。未提到的項目列待確認。'],
      ['連結兩次經驗','請引導我比較走讀時如何選擇畫面，以及料理分享時如何介紹別人的文化。不預設我一定改變，也不代寫反思。']],
    8: ['個人專題創作',
      ['還沒選題','我想從前七週的一個發現開始，請先問我的興趣或素材，再依條件從 A～H 縮小選擇。由我自己決定。'],
      ['檢核我的初稿','我獨立製作專題，請先問我選的代號，依完成標準檢查我提供的初稿，區分確定錯誤、待查證與看不清楚的部分。']],
    9: ['個人成果展',
      ['排練三分鐘發表','快速模式。請依每人三分鐘含最後十五秒換場，檢查我自己的時間安排，保留六十秒展示與一則 AI 查證，不代寫講稿。'],
      ['說明我的判斷','請從我核對過的一則 AI 說法開始，陪我對照原文，說明保留、修改或捨棄的理由。不刻意找錯。'],
      ['確認紙本評量','快速模式。請提醒我二十人班紙本自評互評的項目、數量與繳交時間。不要代評、代寫或要求上傳表單。']]
  };
  const hints = {
    2:'先讀原文。模擬訪談只供練習，不能當作田野證據。',
    3:'請停在安全處再操作。走散或不適先聯絡帶隊老師。',
    4:'從自己留下的證據出發，互評與反思由本人完成。',
    5:'個人規劃、觀影及 WSQ（含補寫）須獨立完成。',
    6:'操作中請先放下手機。實作依現場示範，有狀況直接通知老師。',
    7:'每組 5 分鐘包含影片。互評與個人反思自己完成。',
    8:'每人一件，先自己想，再請小旅協助。保留初稿與查證理由。',
    9:'全員各 3 分鐘含換場。紙本 19 筆互評與 1 筆自評，下課前交。'
  };
  if (page === '8') {
    for (const option of document.querySelectorAll('#project option')) {
      const prompt = document.getElementById('short-' + option.value);
      if (option.value && prompt) tasks[8].push([option.textContent, prompt.defaultValue, option.value]);
    }
  }
  const host = document.createElement('lumi-guide');
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `
<style>
:host{--sea:#176b63;--paper:#fff6e8;--ink:#233f3c;font:inherit;color:var(--ink)}
*{box-sizing:border-box}
button,select,textarea,a{font:inherit;color:inherit}
button,a,select{cursor:pointer;min-height:44px}
button,a{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;font-weight:700;border:1px solid var(--sea);border-radius:14px;background:white;color:var(--sea);padding:9px 13px}
.primary,button:hover,a:hover{background:var(--sea);color:white}
:focus-visible{outline:3px solid #b44d22;outline-offset:3px}
#launch{position:fixed;z-index:18;right:max(14px,env(safe-area-inset-right));bottom:calc(16px + var(--dock,0px) + env(safe-area-inset-bottom));border-radius:40px;padding:3px 17px 3px 3px;gap:8px;box-shadow:0 4px 16px #193f3940;border:2px solid white;font-size:17px;line-height:1.35}
img{width:48px;height:48px;object-fit:contain;background:var(--paper);border-radius:50%}
dialog{color:var(--ink);background:#fffdf8;width:min(396px,calc(100% - 24px));max-height:calc(100vh - 36px);max-height:calc(100dvh - 36px);overscroll-behavior:contain;margin:auto max(12px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) auto;border:0;border-radius:22px;padding:0;box-shadow:0 12px 55px #17393540;font-size:16px;line-height:1.55}
dialog::backdrop{background:#193b3938}
header{display:flex;align-items:center;gap:10px;background:var(--paper);padding:14px 16px;border-bottom:1px solid #eadfce}
strong{color:var(--sea);font-size:20px}
#close{margin-left:auto;width:44px;font-size:26px;border:0;border-radius:50%}
main{padding:16px 19px 18px}
p{margin:0 0 12px}small{display:block;font-size:14px;color:#48605b}
select,textarea{display:block;background:white;width:100%;border:1px solid #90b8ae;padding:9px;border-radius:10px;margin:5px 0 12px}
textarea{resize:vertical;background:#edf7f2;line-height:1.55}
#account-note{margin:0 0 12px;padding:8px 12px;background:var(--paper);border-left:4px solid #F2B544;border-radius:8px;color:var(--sea)}
.actions{display:flex;gap:8px;flex-wrap:wrap}.actions>*{flex:auto}
label{font-weight:700}#gate{display:flex;align-items:flex-start;padding:12px;background:#fff0ce;border-radius:10px;gap:8px;cursor:pointer}
input{width:20px;height:20px;flex:none;accent-color:var(--sea)}
#status{font-size:14px;color:#185a51;min-height:23px;margin-top:5px}
[hidden]{display:none!important}
@media(max-width:640px){#launch{font-size:15px;padding-right:10px;gap:4px}#launch img{width:38px;height:38px}}
@media print{ :host{display:none!important} }
</style>
<button type="button" class="primary" id="launch" aria-haspopup="dialog" aria-label="開啟小旅 Lumi 提問提示"><img alt="">問小旅</button>
<dialog aria-labelledby="title">
<header><img alt=""><div><strong id="title">小旅 Lumi</strong><small>行旅文史・跨文化探究學伴</small></div><button id="close" aria-label="關閉小旅" autofocus>×</button></header>
<main>
<label for="week">學習任務</label><select id="week"></select>
<p id="hint"></p>
<label id="gate"><input type="checkbox">我已獨立完成規劃、觀影與 WSQ，並與組員分享、選定料理、形成初步推論。</label>
<section hidden>
<label for="topic">想從哪裡開始？</label><select id="topic"></select>
<textarea readonly aria-label="可複製的提問提示" rows="5"></textarea>
<small id="account-note"><b>帳號提醒</b>　若已登入多個 Google 帳號，請先在 Gemini 右上角確認使用的是上課用的帳號，再貼上提問。</small>
<div class="actions"><button id="copy">複製提示詞</button><a class="primary" aria-describedby="account-note" target="_blank" rel="noopener noreferrer" href="https://gemini.google.com/gem/14V98iAJZz1JjNOBwrjNTl-qutXPx9CSF?usp=sharing">開啟小旅 ↗</a></div>
<div id="status" role="status"></div>
<small>請自行貼到新分頁的 Gemini。需有使用權限，無法開啟請詢問老師。本站不會自動傳送資料。</small>
</section>
<small>第一週及補寫 WSQR 不用 AI。勿貼個資、私人訪談或未授權影音。重要說法請回查原文。</small>
</main></dialog>`;
  const $ = selector => root.querySelector(selector);
  const dialog = $('dialog'), week = $('#week'), topic = $('#topic'), out = $('textarea');
  root.querySelectorAll('img').forEach(img => img.src = new URL('lumi.webp',script.src));
  if (page === '0') week.add(new Option('請選第 2～9 週',''));
  for (const [n,[title]] of Object.entries(tasks)) {
    if (page === '0' || page === n) week.add(new Option('第 '+n+' 週｜'+title,n));
  }
  if (page !== '0') {
    const label = $('label[for=week]');
    label.textContent = week.options[0].textContent;
    label.removeAttribute('for');
    week.hidden = true;
  }
  function fitText() {
    if (!dialog.open || $('section').hidden) return;
    out.style.height = 'auto';
    out.style.height = Math.min(out.scrollHeight + 3, Math.max(144, innerHeight * .34)) + 'px';
    out.scrollTop = 0;
  }
  function showPrompt() {
    $('#status').textContent = '';
    const n = week.value;
    const ready = !!n && (n !== '5' || $('input').checked);
    $('section').hidden = !ready;
    if (!ready) { out.value = ''; return; }
    const [,question,project] = tasks[n][topic.selectedIndex+1];
    out.value = '我是行旅文史第'+n+'週的學生。'+question+
      (project || question.startsWith('快速模式') ? '' : '一次只問一個問題，200 字內，等我回覆。不代寫、不虛構。');
    fitText();
  }
  function refresh() {
    const n = week.value;
    $('#hint').textContent = hints[n] || '先選本週任務，再複製一段提問。';
    $('#gate').hidden = n !== '5';
    topic.replaceChildren();
    if (n) tasks[n].slice(1).forEach(([label],i) => topic.add(new Option(label,i)));
    showPrompt();
  }
  if (page === '5') {
    const check = document.getElementById('lumi-ready');
    const sync = ready => {
      check.setAttribute('aria-expanded', String(ready));
      check.textContent = ready ? '收起查證工具' : '我已完成上述步驟，開始小組查證';
      $('input').checked = ready;
      document.getElementById('lumi-check-tools').hidden = !ready;
      showPrompt();
    };
    check.onclick = () => sync(!$('input').checked);
    $('input').addEventListener('change', () => sync($('input').checked));
    document.getElementById('research').addEventListener('reset', () => sync(false));
    sync(false);
  }
  week.onchange = refresh;
  topic.onchange = $('input').onchange = showPrompt;
  $('#copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(out.value);
      $('#status').textContent = '已複製，開啟小旅後貼上即可。';
    } catch {
      out.focus(); out.select();
      $('#status').textContent = '請長按選取文字或按 Ctrl／⌘＋C 複製。';
    }
  };
  function open(project) {
    if (project && page === '8') {
      const i = tasks[8].findIndex(item => item[2] === project);
      if (i > 0) { topic.selectedIndex = i-1; showPrompt(); }
    }
    $('#status').textContent = '';
    dialog.showModal();
    fitText();
    dialog.scrollTop = 0;
  }
  $('#launch').onclick = () => open(page === '8' ? document.getElementById('project').value : '');
  $('#close').onclick = () => dialog.close();
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  };
  document.querySelectorAll('[data-open-lumi]').forEach(b => {
    b.hidden = false;
    b.onclick = () => open(b.dataset.openLumi);
  });
  const dock = document.querySelector('.dock');
  if (dock) {
    const place = () => {
      const rect = dock.getBoundingClientRect();
      const margin = Math.max(0, innerHeight - rect.top);
      host.style.setProperty('--dock', (rect.bottom > innerHeight - 105 ? margin : 0) + 'px');
    };
    new ResizeObserver(place).observe(dock);
    window.addEventListener('scroll', place, {passive:true});
    window.addEventListener('resize', place);
    place();
  }
  if (page === '9') {
    const clock = document.getElementById('toggle');
    const hideDuringTalk = () => { $('#launch').hidden = clock.textContent === '暫停'; };
    new MutationObserver(hideDuringTalk).observe(clock,{childList:true,subtree:true,characterData:true});
    hideDuringTalk();
  }
  refresh();
  document.body.append(host);
})();
