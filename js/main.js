const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');

function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

function closeMenu() {
  setMenuOpen(false);
}

document.querySelector('#year').textContent = new Date().getFullYear();
menu.hidden = false;
menu.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));

document.addEventListener('click', (event) => {
  if (!nav.contains(event.target) || event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

nav.addEventListener('focusout', (event) => {
  if (!nav.contains(event.relatedTarget)) closeMenu();
});

window.matchMedia('(max-width: 790px)').addEventListener('change', closeMenu);
window.addEventListener('pageshow', closeMenu);

document.querySelectorAll('h1 span').forEach((word, index) => {
  word.style.setProperty('--delay', 120 + 40 * index + 'ms');
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section').forEach((section) => observer.observe(section));
}
