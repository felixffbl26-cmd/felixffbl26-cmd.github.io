// Menu movil
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Fondo de la barra al hacer scroll
const nav = document.getElementById('nav');
const onScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Filtro de proyectos
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.project, .mini');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const f = btn.dataset.filter;
  items.forEach(el => {
    const cats = (el.dataset.cat || '').split(' ');
    el.classList.toggle('is-hidden', f !== 'todos' && !cats.includes(f));
  });
  // Oculta el titulo "Mas proyectos" si no queda ninguno visible
  const grid = document.querySelector('.mini-grid');
  const anyMini = grid && grid.querySelector('.mini:not(.is-hidden)');
  if (grid) grid.previousElementSibling.classList.toggle('is-hidden', !anyMini);
}));

// Aparicion suave al entrar en pantalla
const revealables = document.querySelectorAll('.section__title, .project, .mini, .timeline > li, .card, .skills > div, .gallery figure');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  revealables.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Año actual
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
