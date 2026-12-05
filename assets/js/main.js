// Modo claro / oscuro
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const paintThemeBtn = () => {
  if (themeBtn) themeBtn.textContent = root.getAttribute('data-theme') === 'light' ? 'Modo oscuro' : 'Modo claro';
};
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('tema', next);
    paintThemeBtn();
  });
}
paintThemeBtn();

// Seccion activa en el menu lateral y en la barra del celular
const navLinks = document.querySelectorAll('.toc a, .dock a');
const sections = [...document.querySelectorAll('main .sec')];
const setActive = id => navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => spy.observe(s));
}

// Pestanas de X-BLAST
document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(t => {
    const on = t === tab;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', on);
    document.getElementById('tab-' + t.dataset.tab).hidden = !on;
  });
}));

// Filtro de proyectos
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.feature, .card, .mini');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.toggle('is-active', b === btn));
  const f = btn.dataset.filter;
  items.forEach(el => {
    const cats = (el.dataset.cat || '').split(' ');
    el.classList.toggle('is-hidden', f !== 'todos' && !cats.includes(f));
  });
}));

// Visor de imagenes
const box = document.getElementById('lightbox');
if (box && box.showModal) {
  const img = box.querySelector('img');
  const cap = box.querySelector('.lightbox__cap');
  document.querySelectorAll('img[data-zoom]').forEach(el => el.addEventListener('click', () => {
    img.src = el.dataset.full || el.src;
    img.alt = el.alt;
    const fc = el.closest('figure') && el.closest('figure').querySelector('figcaption');
    cap.textContent = fc ? fc.innerText.replace(/\s*·?\s*Verificar\s*$/, '') : el.alt;
    box.showModal();
  }));
  box.querySelector('.lightbox__close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
}

// Aparicion suave
const revealables = document.querySelectorAll('.sec__title, .stats div, .offer article, .xp > li, .shot, .card, .mini, .cert, .edu article, .lead-grid article, .gallery figure');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.06 });
  revealables.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
