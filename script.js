const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

navToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle?.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const sectionLinks = [...document.querySelectorAll('#site-nav a[href^="#"]')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

const checklist = document.querySelector('[data-checklist]');
if (checklist) {
  const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const bar = checklist.querySelector('.check-progress span');
  const label = checklist.querySelector('.check-progress b');
  const storageKey = 'luding-roadtrip-checklist-v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { saved = {}; }

  const render = () => {
    const completed = boxes.filter(box => box.checked).length;
    bar.style.width = `${(completed / boxes.length) * 100}%`;
    label.textContent = `${completed} / ${boxes.length}`;
  };

  boxes.forEach(box => {
    box.checked = Boolean(saved[box.value]);
    box.addEventListener('change', () => {
      saved[box.value] = box.checked;
      localStorage.setItem(storageKey, JSON.stringify(saved));
      render();
    });
  });
  render();
}
