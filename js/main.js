/* ─── AOS ─── */
AOS.init({ duration: 820, easing: 'ease-out-quart', once: true, offset: 70 });

/* ─── NAVBAR ─── */
const navbar    = document.querySelector('.navbar');
const isHome    = document.body.classList.contains('page-home');

function updateNav() {
  if (isHome) {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
}
if (!isHome) navbar.classList.add('solid');
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

/* ─── HERO IMAGE REVEAL ─── */
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  if (document.readyState === 'complete') {
    heroBg.classList.add('loaded');
  } else {
    window.addEventListener('load', () => heroBg.classList.add('loaded'));
  }
}

/* ─── MOBILE NAV ─── */
const hamburger   = document.querySelector('.nav-hamburger');
const mobileNav   = document.querySelector('.nav-mobile');
const navOverlay  = document.querySelector('.nav-overlay');
const navClose    = document.querySelector('.nav-mobile-close');

function openNav()  {
  mobileNav.classList.add('open');
  navOverlay.classList.add('open');
  hamburger.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeNav() {
  mobileNav.classList.remove('open');
  navOverlay.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}
hamburger?.addEventListener('click', openNav);
navClose?.addEventListener('click', closeNav);
navOverlay?.addEventListener('click', closeNav);

/* ─── ACTIVE NAV LINK ─── */
const currentFile = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile-links a').forEach(a => {
  const href = a.getAttribute('href') || '';
  if (href === currentFile || (currentFile === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

/* ─── COUNTER ANIMATION ─── */
function animateCount(el) {
  const target   = parseFloat(el.dataset.target);
  const suffix   = el.dataset.suffix  || '';
  const prefix   = el.dataset.prefix  || '';
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
  const duration = 2000;
  const steps    = 60;
  const inc      = target / steps;
  let current    = 0;
  let frame      = 0;

  const tick = () => {
    frame++;
    current = Math.min(current + inc, target);
    el.textContent = prefix + current.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
    if (frame < steps) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const counters = document.querySelectorAll('[data-target]');
if (counters.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

/* ─── SWIPER REVIEWS ─── */
if (document.querySelector('.reviews-swiper')) {
  new Swiper('.reviews-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: { delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      640:  { slidesPerView: 2, spaceBetween: 20 },
      1024: { slidesPerView: 3, spaceBetween: 24 },
    },
  });
}

/* ─── SMOOTH ANCHOR SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: 'smooth' });
    closeNav();
  });
});

/* ─── INSURANCE TICKER: pause on hover ─── */
const ticker = document.querySelector('.insurance-ticker');
ticker?.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
ticker?.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
