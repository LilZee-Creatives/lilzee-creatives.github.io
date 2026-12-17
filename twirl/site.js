for (const a of document.querySelectorAll('[data-link]')) {
  const url = window.TWIRL[a.dataset.link];
  if (url) a.href = url; else { a.removeAttribute('href'); a.classList.add('soon'); a.textContent += ' (coming soon)'; }
}
for (const a of document.querySelectorAll('[data-email]')) {
  a.textContent = window.TWIRL.email; a.href = 'mailto:' + window.TWIRL.email;
}
