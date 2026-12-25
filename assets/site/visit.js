/* 網站使用人數（GoatCounter，代碼 klsh-history）。
   只送出：頁面路徑、網頁標題、從哪個外部網站連來（不含參數）、螢幕大小。
   不送出網址參數、# 後的內容、姓名、班級座號或作答；不載入外部程式，不用 cookie。
   新增頁面：在 <title> 後加一行
   <script defer src="/history-learning/assets/site/visit.js"></script>
   不計自己的瀏覽：在該瀏覽器打開首頁網址後面加 #nocount，恢復計算用 #count。 */
(function () {
  'use strict';
  try {
    if (location.hostname !== 'lightmin0924-klsh.github.io' || window.top !== window) return;
    var KEY = 'klsh-nocount', skip = false;
    try {
      if (location.hash === '#nocount') {
        localStorage.setItem(KEY, '1');
        alert('設定完成：這個瀏覽器之後不計入使用人數。');
      } else if (location.hash === '#count') {
        localStorage.removeItem(KEY);
        alert('設定完成：這個瀏覽器恢復計入使用人數。');
      }
      skip = localStorage.getItem(KEY) === '1';
    } catch (e) {}
    if (skip) return;

    var ref = '';
    try {
      var r = new URL(document.referrer);
      if (r.hostname !== location.hostname) ref = r.origin + r.pathname;
    } catch (e) {}

    /* 全班同時打開時，計數網站可能擋下太密集的紀錄，隔幾秒再試，最多 5 次。 */
    var tries = 0;
    var send = function () {
      var img = new Image();
      img.onerror = function () {
        if (++tries < 5) setTimeout(send, tries * 3000 + Math.random() * 7000);
      };
      img.referrerPolicy = 'no-referrer';
      img.src = 'https://klsh-history.goatcounter.com/count' +
        '?p=' + encodeURIComponent(location.pathname.replace(/index\.html$/, '')) +
        '&t=' + encodeURIComponent(document.title) +
        '&r=' + encodeURIComponent(ref) +
        '&s=' + [screen.width, screen.height, window.devicePixelRatio || 1].join(',') +
        '&rnd=' + Math.random().toString(36).slice(2, 8);
    };
    if (document.visibilityState === 'visible') return send();
    document.addEventListener('visibilitychange', function once() {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', once);
      send();
    });
  } catch (e) {}
})();
