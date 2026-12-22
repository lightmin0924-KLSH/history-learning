const langs = document.querySelectorAll('.switch button');
const sections = document.querySelectorAll('article section');
const statusLine = document.querySelector('output');
function changeLanguage(id) {
  const suffix = id ? '#id' : '';
  sections.forEach((section,i) => {
    const active = i === Number(id);
    const track = section.querySelector('audio');
    if (!active) track.pause();
    section.hidden = !active;
    langs[i].setAttribute('aria-pressed',String(active));
    if(active) track.preload = 'metadata';
  });
  document.querySelectorAll('nav a,.links a').forEach(link => {
    if (!link.href.includes('week08')) link.hash = suffix;
  });
  document.querySelector('#copy').textContent = id ? 'Salin tautan' : '複製本站連結';
  const end = document.querySelector('.links a');
  end.textContent = end.href.includes('week08') ? (id ? 'Kembali ke E' : '回到專題 E')+' →' : (id ? 'Berikutnya · ' : '下一站・') + document.querySelector('nav [aria-current]').nextElementSibling.lastChild.textContent+' →';
  statusLine.textContent = '';
}
langs.forEach((btn,i) => btn.onclick = () => {
  history.replaceState(null,'',location.pathname + location.search + (i ? '#id' : ''));
  changeLanguage(Boolean(i));
});
window.addEventListener('hashchange',()=>changeLanguage(location.hash === '#id'));
window.addEventListener('pagehide',()=>document.querySelectorAll('audio').forEach(a=>a.pause()));
document.querySelectorAll('.rew').forEach(btn => btn.onclick = () => {
  const track = btn.closest('section').querySelector('audio');
  track.currentTime = Math.max(0,track.currentTime-10);
});
document.querySelector('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    statusLine.textContent = location.hash === '#id' ? 'Tautan disalin' : '已複製本站連結';
  } catch { statusLine.textContent = location.href; }
};
changeLanguage(location.hash === '#id');
