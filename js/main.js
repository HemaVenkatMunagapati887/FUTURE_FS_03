/**
 * VELORA — Premium Restaurant Website
 * Main JavaScript Module
 */

(function () {
  'use strict';

  // ---- DOM Elements ----
  const loader = document.getElementById('loader');
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav__link');
  const scrollProgress = document.getElementById('scrollProgress');
  const cursorGlow = document.getElementById('cursorGlow');
  const fabReserve = document.getElementById('fabReserve');
  const menuFilters = document.querySelectorAll('.menu__filter');
  const menuCards = document.querySelectorAll('.menu-card');
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  const testimonialDots = document.getElementById('testimonialDots');
  const reservationForm = document.getElementById('reservationForm');
  const newsletterForm = document.getElementById('newsletterForm');
  const dateInput = document.getElementById('date');

  // ---- Loader (shorter on mobile) ----
  const loaderDelay = window.matchMedia('(max-width: 991px)').matches ? 1400 : 2200;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader?.classList.add('hidden');
      document.body.classList.remove('no-scroll');
      initHeroAnimations();
      initAboutOnMobile();
    }, loaderDelay);
  });

  document.body.classList.add('no-scroll');

  // ---- Scroll Progress ----
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  }

  // ---- Header on Scroll ----
  function updateHeader() {
    const scrolled = window.scrollY > 60;
    header?.classList.toggle('scrolled', scrolled);
  }

  window.addEventListener('scroll', () => {
    updateScrollProgress();
    updateHeader();
  }, { passive: true });

  // ---- Cursor Glow ----
  if (cursorGlow && window.matchMedia('(hover: hover)').matches) {
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  // ---- Mobile Navigation ----
  function setNavOpen(open) {
    navMenu?.classList.toggle('open', open);
    navToggle?.classList.toggle('active', open);
    navBackdrop?.classList.toggle('visible', open);
    navToggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
    navBackdrop?.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('no-scroll', open);
  }

  function closeNav() {
    setNavOpen(false);
    navToggle?.setAttribute('aria-label', 'Open menu');
  }

  navToggle?.addEventListener('click', () => {
    const willOpen = !navMenu?.classList.contains('open');
    setNavOpen(willOpen);
    navToggle.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
  });

  navBackdrop?.addEventListener('click', closeNav);

  navLinks.forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  // ---- Active Nav Link on Scroll ----
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 150;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ---- Reveal on Scroll (Intersection Observer) ----
  const isMobileView = window.matchMedia('(max-width: 991px)').matches;

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('stat')) {
            animateCounter(entry.target);
          }
        }
      });
    },
    {
      threshold: isMobileView ? 0.08 : 0.15,
      rootMargin: isMobileView ? '0px 0px -20px 0px' : '0px 0px -50px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // ---- Animated Counters ----
  const animatedStats = new Set();

  function animateCounter(statEl) {
    if (animatedStats.has(statEl)) return;
    animatedStats.add(statEl);

    const numberEl = statEl.querySelector('.stat__number');
    const target = parseInt(numberEl?.dataset.target || '0', 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(eased * target);
      if (numberEl) numberEl.textContent = current;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ---- Hero Text Reveal ----
  function initHeroAnimations() {
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 150);
    });
  }

  function initAboutOnMobile() {
    if (!isMobileView) return;

    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;

    aboutSection.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('visible');
    });

    aboutSection.querySelectorAll('.stat.reveal').forEach((stat) => {
      animateCounter(stat);
    });
  }

  // ---- Menu Filtering ----
  menuFilters.forEach((filter) => {
    filter.addEventListener('click', () => {
      menuFilters.forEach((f) => {
        f.classList.remove('active');
        f.setAttribute('aria-selected', 'false');
      });
      filter.classList.add('active');
      filter.setAttribute('aria-selected', 'true');

      const category = filter.dataset.filter;

      menuCards.forEach((card, index) => {
        const cardCategory = card.dataset.category;
        const show = category === 'all' || cardCategory === category;

        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

        if (show) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, index * 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });

  // ---- Testimonials Slider ----
  const testimonials = document.querySelectorAll('.testimonial-card');
  let currentTestimonial = 0;
  let testimonialInterval;

  function createDots() {
    testimonials.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `testimonials__dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => goToTestimonial(i));
      testimonialDots?.appendChild(dot);
    });
  }

  function goToTestimonial(index) {
    testimonials[currentTestimonial]?.classList.remove('active');
    document.querySelectorAll('.testimonials__dot')[currentTestimonial]?.classList.remove('active');

    currentTestimonial = (index + testimonials.length) % testimonials.length;

    testimonials[currentTestimonial]?.classList.add('active');
    document.querySelectorAll('.testimonials__dot')[currentTestimonial]?.classList.add('active');
  }

  function nextTestimonial() {
    goToTestimonial(currentTestimonial + 1);
  }

  function prevTestimonial() {
    goToTestimonial(currentTestimonial - 1);
  }

  function startTestimonialAutoPlay() {
    testimonialInterval = setInterval(nextTestimonial, 6000);
  }

  function resetTestimonialAutoPlay() {
    clearInterval(testimonialInterval);
    startTestimonialAutoPlay();
  }

  if (testimonials.length) {
    createDots();
    testimonialNext?.addEventListener('click', () => { nextTestimonial(); resetTestimonialAutoPlay(); });
    testimonialPrev?.addEventListener('click', () => { prevTestimonial(); resetTestimonialAutoPlay(); });
    startTestimonialAutoPlay();
  }

  // ---- Reservation Form ----
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  reservationForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(reservationForm);
    const valid = reservationForm.checkValidity();

    if (!valid) {
      reservationForm.reportValidity();
      return;
    }

    const successEl = document.getElementById('formSuccess');
    if (successEl) {
      successEl.hidden = false;
      reservationForm.reset();
      setTimeout(() => { successEl.hidden = true; }, 5000);
    }

    console.log('Reservation submitted:', Object.fromEntries(formData));
  });

  // ---- Newsletter ----
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    if (input?.value) {
      input.value = '';
      input.placeholder = 'Thank you for subscribing!';
      setTimeout(() => { input.placeholder = 'Your email'; }, 3000);
    }
  });

  // ---- Smooth anchor offset fix ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ---- Image fallback (broken Unsplash / network) ----
  const FALLBACK_IMG = 'images/hero.jpg';

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', function handleImageError() {
      if (!this.dataset.fallbackApplied) {
        this.dataset.fallbackApplied = 'true';
        this.src = FALLBACK_IMG;
      }
    });
  });

  // Initial state
  updateScrollProgress();
  updateHeader();
})();
