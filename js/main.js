/* ═══════════════════════════════════════════
   VENZO — main.js
   ═══════════════════════════════════════════ */

/* ─── SCROLL REVEAL ─── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));


/* TRANSICION ENTRE SECCIONES */
const pageSections = document.querySelectorAll(
  '#caracteristicas, #rendimiento, #performance, #precision, #accesorios, #especificaciones'
);

pageSections.forEach(section => section.classList.add('scroll-run'));

const sectionRunObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    entry.target.classList.toggle('in-view', entry.isIntersecting);
  });
}, {
  threshold: 0.24,
  rootMargin: '-10% 0px -18% 0px'
});

pageSections.forEach(section => sectionRunObserver.observe(section));


/* PRECISION: cards y puntos interactivos */
const precisionControls = document.querySelectorAll('[data-precision]');

const setPrecisionActive = (id) => {
  precisionControls.forEach(control => {
    control.classList.toggle('is-active', control.dataset.precision === id);
  });
};

precisionControls.forEach(control => {
  control.addEventListener('click', () => setPrecisionActive(control.dataset.precision));
  control.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setPrecisionActive(control.dataset.precision);
    }
  });
});


/* DOMINA CADA TRAYECTO: texto escalonado */
const performanceSection = document.querySelector('#performance');

if (performanceSection) {
  const performanceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      performanceSection.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { threshold: 0.35 });

  performanceObserver.observe(performanceSection);
}


/* FICHA TECNICA: detalles laterales */
const specsSection = document.querySelector('#especificaciones');

if (specsSection) {
  const specsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      specsSection.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { threshold: 0.28 });

  specsObserver.observe(specsSection);
}


/* ─── NAV LINK ACTIVO AL HACER SCROLL ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const nav = document.querySelector('nav');
const navToggle = document.querySelector('.nav-toggle');
const backTop = document.querySelector('.back-top');

if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const updateActiveNav = () => {
  let current = '';

  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 130) {
      current = sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();


/* ─── NAVBAR: añadir sombra al hacer scroll ─── */
const updateNavOnScroll = () => {
  if (nav) {
    nav.classList.toggle('nav-scrolled', window.scrollY > 10);
  }

  if (backTop) {
    backTop.classList.toggle('is-visible', window.scrollY > 420);
  }
};

window.addEventListener('scroll', updateNavOnScroll);
updateNavOnScroll();
