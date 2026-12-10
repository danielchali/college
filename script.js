const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const header = document.querySelector('[data-header]');
const year = document.querySelector('#current-year');
const backdrop = document.querySelector('.drawer-backdrop');

if (year) year.textContent = new Date().getFullYear();

const setDrawer = (open) => {
  if (!menuButton || !navigation || !backdrop) return;
  navigation.classList.toggle('is-open', open);
  backdrop.classList.toggle('is-visible', open);
  document.body.classList.toggle('drawer-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  const label = menuButton.querySelector('b');
  if (label) label.textContent = open ? 'Close' : 'Menu';
  if (open) navigation.querySelector('a')?.focus();
  else if (window.innerWidth <= 900) menuButton.focus();
};

if (menuButton && navigation && backdrop) {
  menuButton.addEventListener('click', () => setDrawer(!navigation.classList.contains('is-open')));
  backdrop.addEventListener('click', () => setDrawer(false));
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawer(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && navigation.classList.contains('is-open')) setDrawer(false);
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) setDrawer(false); });
}

if (header) {
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const wasOpen = item.classList.contains('is-open');
    const list = item.closest('.faq-list');
    list.querySelectorAll('.faq-item').forEach((other) => {
      const otherButton = other.querySelector('.faq-question');
      const answer = other.querySelector('.faq-answer');
      other.classList.remove('is-open');
      otherButton.setAttribute('aria-expanded', 'false');
      answer.hidden = true;
    });
    if (!wasOpen) {
      const answer = item.querySelector('.faq-answer');
      item.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      answer.hidden = false;
    }
  });
});

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
