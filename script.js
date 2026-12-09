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
  else menuButton.focus();
};

if (menuButton && navigation && backdrop) {
  menuButton.addEventListener('click', () => setDrawer(!navigation.classList.contains('is-open')));
  backdrop.addEventListener('click', () => setDrawer(false));
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawer(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 900) setDrawer(false); });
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


const heroCarousel = document.querySelector('[data-hero-carousel]');
const heroCopy = document.querySelector('[data-hero-copy]');

if (heroCarousel && heroCopy) {
  const heroLead = heroCopy.querySelector('[data-hero-lead]');
  const heroAccent = heroCopy.querySelector('[data-hero-accent]');
  const heroDescription = heroCopy.querySelector('[data-hero-description]');
  const heroEyebrow = heroCopy.querySelector('[data-hero-eyebrow]');
  const heroMainImage = heroCarousel.querySelector('[data-hero-main-image]');
  const heroCardImage = heroCarousel.querySelector('[data-hero-card-image]');
  const heroCardLabel = heroCarousel.querySelector('[data-hero-card-label]');
  const heroButtons = [...heroCarousel.querySelectorAll('[data-hero-slide]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slides = [
    {
      eyebrow: 'Michael Chilufya Sata College',
      lead: 'Quality education for',
      accent: 'care that matters.',
      description: 'Practical, student-focused health sciences education for school leavers, working professionals and lifelong learners across Zambia.',
      main: './assets/health-sciences-team.webp',
      mainAlt: 'MCSCN students and staff in a health sciences learning environment',
      card: './assets/skills-lab.jpg',
      cardAlt: 'Students practising in a skills laboratory',
      cardLabel: 'Learn · Practise · Serve'
    },
    {
      eyebrow: 'Learning that moves with purpose',
      lead: 'Build skills for',
      accent: 'real patient care.',
      description: 'Grow through focused study, clinical practice and community connection in a college built around service.',
      main: './assets/college-campus.webp',
      mainAlt: 'MCSCN college campus in Mpika',
      card: './assets/midwifery.jpg',
      cardAlt: 'Midwifery learning at MCSCN',
      cardLabel: 'Learn · Care · Grow'
    },
    {
      eyebrow: 'Your future in healthcare',
      lead: 'Prepare to serve',
      accent: 'with confidence.',
      description: 'Join a supportive learning community and turn knowledge, judgement and compassion into meaningful professional care.',
      main: './assets/skills-lab.jpg',
      mainAlt: 'MCSCN students practising clinical skills',
      card: './assets/health-sciences-team.webp',
      cardAlt: 'MCSCN health sciences team',
      cardLabel: 'Study · Practise · Serve'
    }
  ];
  let currentSlide = 0;
  let timer;
  let changeTimer;

  slides.forEach((slide) => {
    [slide.main, slide.card].forEach((source) => { const image = new Image(); image.src = source; });
  });

  const stopHeroRotation = () => window.clearInterval(timer);
  const startHeroRotation = () => {
    stopHeroRotation();
    if (!reduceMotion) timer = window.setInterval(() => showHeroSlide(currentSlide + 1), 6000);
  };

  function showHeroSlide(nextSlide) {
    currentSlide = (nextSlide + slides.length) % slides.length;
    const slide = slides[currentSlide];
    window.clearTimeout(changeTimer);
    if (!reduceMotion) {
      heroCarousel.classList.add('is-changing');
      heroCopy.classList.add('is-changing');
    }
    changeTimer = window.setTimeout(() => {
      heroEyebrow.textContent = slide.eyebrow;
      heroLead.textContent = slide.lead;
      heroAccent.textContent = slide.accent;
      heroDescription.textContent = slide.description;
      heroMainImage.src = slide.main;
      heroMainImage.alt = slide.mainAlt;
      heroCardImage.src = slide.card;
      heroCardImage.alt = slide.cardAlt;
      heroCardLabel.textContent = slide.cardLabel;
      heroButtons.forEach((button, index) => button.setAttribute('aria-current', String(index === currentSlide)));
      heroCarousel.classList.remove('is-changing');
      heroCopy.classList.remove('is-changing');
    }, reduceMotion ? 0 : 180);
  }

  heroButtons.forEach((button) => button.addEventListener('click', () => {
    showHeroSlide(Number(button.dataset.heroSlide));
    startHeroRotation();
  }));
  heroCarousel.addEventListener('mouseenter', stopHeroRotation);
  heroCarousel.addEventListener('mouseleave', startHeroRotation);
  heroCarousel.addEventListener('focusin', stopHeroRotation);
  heroCarousel.addEventListener('focusout', (event) => {
    if (!heroCarousel.contains(event.relatedTarget)) startHeroRotation();
  });
  startHeroRotation();
}
