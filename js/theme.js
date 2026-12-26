const root = document.documentElement;

function savedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

if (savedTheme() === 'dark') root.dataset.theme = 'dark';

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('#theme');
  toggle.hidden = false;

  function setTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  setTheme(root.dataset.theme || 'light');
  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      return;
    }
  });

  window.addEventListener('pageshow', (event) => {
    const theme = savedTheme();
    if (event.persisted && theme) setTheme(theme);
  });
});
