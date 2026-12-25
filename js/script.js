const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');
const links = menu.querySelectorAll('a');

toggle.addEventListener('click', () => {
  const open = !menu.classList.toggle('hidden');
  menu.classList.toggle('flex', open);
  toggle.setAttribute('aria-expanded', open);
});

links.forEach(link => link.addEventListener('click', () => {
  menu.classList.add('hidden');
  menu.classList.remove('flex');
  toggle.setAttribute('aria-expanded', false);
}));

// Highlight menu sesuai section yang sedang dilihat
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(l => l.setAttribute('aria-current', l.hash === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('main section').forEach(s => observer.observe(s));
