const T = window.TWIRL || {};
for (const a of document.querySelectorAll('[data-link]')) {
  const url = T[a.dataset.link];
  if (url) a.href = url;
  else if (a.classList.contains('small')) a.href = '#pro';
  else { a.removeAttribute('href'); a.classList.add('soon'); a.textContent += ' (coming soon)'; }
}
for (const a of document.querySelectorAll('[data-email]')) {
  if (!T.email) { a.remove(); continue; }
  a.href = 'mailto:' + T.email;
  if (!a.textContent.trim()) a.textContent = T.email;
}
// The live snail: the app's own engine, loaded once the page is ready.
const spin = document.getElementById('spin'), frame = document.getElementById('engine');
if (spin && frame) {
  addEventListener('message', e => { if (e.data === 'twirl-spin-ready') setTimeout(() => spin.classList.add('live'), 250); });
  const start = () => { frame.src = 'spin/'; };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
}
