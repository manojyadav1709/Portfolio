const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
document.querySelector('#year').textContent = new Date().getFullYear();
menu.hidden = false;

function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget)) setMenu(false);
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section').forEach(section => observer.observe(section));
}

const smoothPointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
const dot = document.createElement('div');
dot.className = 'cursor-dot';
dot.setAttribute('aria-hidden', 'true');
dot.hidden = true;
document.body.append(dot);

function hidePointer() {
  dot.hidden = true;
  document.documentElement.classList.remove('tracking');
}

document.addEventListener('pointermove', event => {
  if (!smoothPointer.matches || event.pointerType !== 'mouse' || event.target.closest('input, textarea, [contenteditable]')) {
    hidePointer();
    return;
  }

  dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
  if (dot.hidden) {
    dot.hidden = false;
    document.documentElement.classList.add('tracking');
  }
});

document.documentElement.addEventListener('pointerleave', hidePointer);
window.addEventListener('blur', hidePointer);
smoothPointer.addEventListener('change', () => {
  if (!smoothPointer.matches) hidePointer();
});
