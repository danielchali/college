const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const currentYear = document.querySelector('#current-year');
const header = document.querySelector('[data-header]');

if (currentYear) currentYear.textContent = new Date().getFullYear();

if (menuButton && navigation) {
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    const label = menuButton.querySelector('b');
    if (label) label.textContent = 'Menu';
  };
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    const label = menuButton.querySelector('b');
    if (label) label.textContent = isOpen ? 'Close' : 'Menu';
  });
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 900) closeMenu(); });
}

if (header) {
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

const slides = [...document.querySelectorAll('[data-slide]')];
const slideButtons = [...document.querySelectorAll('[data-slide-button]')];
const slideNumber = document.querySelector('[data-slide-number]');
const slideCaption = document.querySelector('[data-slide-caption]');
const slideLabel = document.querySelector('[data-slide-label]');
const progressBar = document.querySelector('.hero-progress i');
const heroNote = document.querySelector('.hero-image-note');
const slideLabels = ['Nursing programme', 'Midwifery programme', 'Public health nursing', 'Life at MCSCN'];
const slideCaptions = [
  'Knowledge, discipline and compassion — from the classroom to the community.',
  'Learn the care, confidence and judgement that every family deserves.',
  'Develop practical skills for prevention, education and primary care.',
  'A place to learn, belong and serve the wider community.',
];
let activeSlide = 0;
let timer;

const showSlide = (index) => {
  activeSlide = (index + slides.length) % slides.length;
  if (heroNote) {
    heroNote.classList.add('is-changing');
    window.setTimeout(() => heroNote.classList.remove('is-changing'), 180);
  }
  slides.forEach((slide, slideIndex) => slide.classList.toggle('is-active', slideIndex === activeSlide));
  slideButtons.forEach((button, buttonIndex) => {
    const selected = buttonIndex === activeSlide;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  if (slideNumber) slideNumber.textContent = String(activeSlide + 1).padStart(2, '0');
  if (slideLabel) slideLabel.textContent = slideLabels[activeSlide];
  if (slideCaption) slideCaption.textContent = slideCaptions[activeSlide];
  if (progressBar) progressBar.style.setProperty('--progress-duration', '5200ms');
};

const restartCarousel = () => {
  window.clearInterval(timer);
  timer = window.setInterval(() => showSlide(activeSlide + 1), 5200);
};

slideButtons.forEach((button) => {
  button.addEventListener('click', () => {
    showSlide(Number(button.dataset.slideButton));
    restartCarousel();
  });
});

if (slides.length > 1) {
  showSlide(0);
  restartCarousel();
}
