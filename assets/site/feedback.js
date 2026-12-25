/* 全平台共用教材問題回報：只在學生頁面提供入口。
 * 由 visit.js 獨立載入，不依賴造訪計數，也不讀取登入或作答資料。 */
(function () {
  'use strict';
  if (window.top !== window || !document.body || document.getElementById('klsh-material-feedback')) return;

  var form = new URL('https://docs.google.com/forms/d/e/1FAIpQLSfSv-ls5iy_ppPqZBMR_CkgQyW-pRqfrPCKxeEV8x5E-ecYHw/viewform');
  form.searchParams.set('usp', 'pp_url');
  // 僅帶入公開教材標題與路徑；刻意排除查詢參數、錨點、班級座號及作答資料。
  form.searchParams.set('entry.2029640123', document.title + '｜' + location.origin + location.pathname);

  var style = document.createElement('style');
  style.textContent = [
    '#klsh-material-feedback{position:fixed;z-index:16;left:max(12px,env(safe-area-inset-left));bottom:calc(12px + env(safe-area-inset-bottom));display:inline-flex;align-items:center;justify-content:center;min-height:44px;max-width:calc(100vw - 24px);padding:10px 15px;box-sizing:border-box;background:#18354b;color:#fff;border:2px solid #fff3d8;border-radius:24px;box-shadow:0 3px 12px #18354b38;font:700 15px/1.35 system-ui,"Microsoft JhengHei",sans-serif;text-decoration:none;white-space:nowrap}',
    '#klsh-material-feedback:hover{background:#274b63;color:#fff;text-decoration:none}',
    '#klsh-material-feedback:focus-visible{outline:3px solid #d1a646;outline-offset:3px}',
    '@media(max-width:360px){#klsh-material-feedback{left:max(8px,env(safe-area-inset-left));padding:8px 11px;font-size:14px}}',
    '@media print{#klsh-material-feedback{display:none!important}}'
  ].join('\n');
  document.head.appendChild(style);

  var link = document.createElement('a');
  link.id = 'klsh-material-feedback';
  link.href = form.toString();
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.referrerPolicy = 'no-referrer';
  link.textContent = '💬 教材問題回報';
  link.setAttribute('aria-label', '教材問題回報（另開分頁，可匿名填寫）');
  link.title = '另開回報表單，不影響目前學習進度';
  document.body.appendChild(link);
})();
