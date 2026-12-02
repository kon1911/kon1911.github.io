const themeButton = document.querySelector('#theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let selectedTheme;
try { selectedTheme = localStorage.getItem('portfolio-theme'); } catch {}
function applyTheme() {
  const theme = ['light', 'dark'].includes(selectedTheme)
    ? selectedTheme : systemTheme.matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  themeButton.textContent = theme === 'dark' ? '☾ 다크 모드' : '☀ 다크 모드';
}
themeButton.addEventListener('click', () => {
  selectedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', selectedTheme); } catch {}
  applyTheme();
});
systemTheme.addEventListener('change', applyTheme);
applyTheme();
themeButton.hidden = false;
for (const details of document.querySelectorAll('details')) {
  const syncState = () => details.querySelector('summary').setAttribute('aria-expanded', String(details.open));
  syncState();
  details.addEventListener('toggle', syncState);
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }
  });
  for (const card of document.querySelectorAll('article')) {
    if (card.getBoundingClientRect().top > innerHeight) observer.observe(card);
  }
}
