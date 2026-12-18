/* ═══════════════════════════════════
   ARNADEEP SAHA — PORTFOLIO SCRIPTS
═══════════════════════════════════ */

/* ── Navbar: scroll state ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

/* ── Hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

/* ── Smooth scroll for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── Scroll reveal ── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--white)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ── Project Modal Data ── */
const projectData = [
  {
    title: 'CampusTrace',
    subtitle: 'Lost & Found Web Platform',
    problem: 'No organized system existed for reporting or recovering lost items on campus, leading to confusion and unrecovered belongings.',
    solution: 'Built a centralized web platform where students can log lost items, search for found ones, and connect to recover their belongings.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Knapsack-Based Ad Budget Optimizer',
    subtitle: 'Algorithm-Driven Marketing Tool',
    problem: 'Limited advertising budgets often get distributed inefficiently across channels, reducing overall campaign ROI.',
    solution: 'Implemented the 0/1 Knapsack dynamic programming algorithm to optimally allocate ad spend across channels for maximum return.',
    tech: ['Python', 'C++'],
  },
  {
    title: 'Water Tank Level Indicator',
    subtitle: 'ESP32 Embedded IoT System',
    problem: 'Manual water tank monitoring is inefficient, often resulting in overflow or running out of water without warning.',
    solution: 'Designed an automated sensor-based system using ESP32 and ultrasonic/float sensors that continuously monitors and reports water levels.',
    tech: ['ESP32', 'Embedded C', 'IoT'],
  },
  {
    title: 'Formula 1 Driver Standings Dashboard',
    subtitle: 'Data Visualization Dashboard',
    problem: 'Formula 1 driver standings across multiple seasons are scattered across different sources, making it hard to compare performance trends at a glance.',
    solution: 'Developed a responsive frontend dashboard that displays Formula 1 driver standings from 2020–2025 in a clean, easy-to-browse interface.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
];

/* ── Open Modal ── */
function openModal(index) {
  const p = projectData[index];
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  content.innerHTML = `
    <div class="modal-content-inner">
      <h2>${p.title}</h2>
      <p class="modal-sub">${p.subtitle}</p>
      <div class="modal-section">
        <h4>Problem</h4>
        <p>${p.problem}</p>
      </div>
      <div class="modal-section">
        <h4>Solution</h4>
        <p>${p.solution}</p>
      </div>
      <div class="modal-section">
        <h4>Tech Stack</h4>
        <div class="modal-tech">
          ${p.tech.map(t => `<span>${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ── Close Modal ── */
function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* Close modal on Escape key */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ── Contact Form ──
   Sends the message via FormSubmit (https://formsubmit.co) — a free
   form-to-email relay that needs no backend. The very first submission
   after this goes live will trigger a one-time confirmation email from
   FormSubmit to sahaarnadeep@gmail.com — that link must be clicked once
   to activate delivery; every submission after that lands straight in
   the inbox. */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/sahaarnadeep@gmail.com';

function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const success = document.getElementById('form-success');
  const errorEl = document.getElementById('form-error');

  btn.textContent = 'Sending…';
  btn.disabled = true;
  success.classList.add('hidden');
  errorEl.classList.add('hidden');

  const formData = new FormData(form);

  fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  })
    .then((res) => {
      if (!res.ok) throw new Error('Request failed');
      success.classList.remove('hidden');
      form.reset();
      setTimeout(() => success.classList.add('hidden'), 5000);
    })
    .catch(() => {
      errorEl.classList.remove('hidden');
      setTimeout(() => errorEl.classList.add('hidden'), 6000);
    })
    .finally(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
    });
}

/* ── Interactive background glow: follows the cursor ── */
const bgGlow = document.getElementById('bgGlow');
if (bgGlow) {
  let glowActive = false;
  window.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    if (!glowActive) {
      bgGlow.classList.add('active');
      glowActive = true;
    }
  });
  // Fade it out again if the cursor leaves the window
  document.addEventListener('mouseleave', () => {
    bgGlow.classList.remove('active');
    glowActive = false;
  });
}

/* ── Projects Carousel ── */
const carouselTrack = document.getElementById('carouselTrack');
const carouselSlides = carouselTrack ? Array.from(carouselTrack.children) : [];
const prevProjectBtn = document.getElementById('prevProject');
const nextProjectBtn = document.getElementById('nextProject');
const carouselDotsWrap = document.getElementById('carouselDots');
let currentProject = 0;

function renderCarouselDots() {
  if (!carouselDotsWrap) return;
  carouselDotsWrap.innerHTML = carouselSlides
    .map((_, i) => `<span class="carousel-dot${i === currentProject ? ' active' : ''}" data-dot="${i}"></span>`)
    .join('');
  carouselDotsWrap.querySelectorAll('.carousel-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      currentProject = parseInt(dot.getAttribute('data-dot'), 10);
      updateCarousel();
    });
  });
}

function updateCarousel() {
  if (!carouselTrack) return;
  carouselTrack.style.transform = `translateX(-${currentProject * 100}%)`;
  renderCarouselDots();
}

if (carouselTrack && carouselSlides.length && prevProjectBtn && nextProjectBtn) {
  nextProjectBtn.addEventListener('click', () => {
    currentProject = (currentProject + 1) % carouselSlides.length;
    updateCarousel();
  });

  prevProjectBtn.addEventListener('click', () => {
    currentProject = (currentProject - 1 + carouselSlides.length) % carouselSlides.length;
    updateCarousel();
  });

  // Swipe support for touch devices
  let touchStartX = 0;
  carouselTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  });
  carouselTrack.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextProjectBtn.click() : prevProjectBtn.click();
    }
  });

  updateCarousel();
}

/* ── Scroll-through-projects (scroll hijacking) ──
   Scrolling while the pointer/touch is over the project card steps
   through slides instead of scrolling the page. Once the last/first
   slide is reached, the same scroll gesture continues past the section
   as normal — it only hijacks scrolls that happen inside the card.
   The lock stays engaged for the whole gesture (not just a fixed delay)
   so one big/fast scroll or fling only ever advances one card. */
const projectsCarouselEl = document.querySelector('.projects-carousel');

if (carouselTrack && carouselSlides.length && projectsCarouselEl) {
  let scrollLocked = false;
  let wheelEndTimer = null;
  const WHEEL_GESTURE_GAP = 180; // ms of silence that marks the fling/scroll as finished

  function stepProject(direction) {
    const atLast = currentProject === carouselSlides.length - 1;
    const atFirst = currentProject === 0;
    if ((direction > 0 && atLast) || (direction < 0 && atFirst)) return false;
    currentProject += direction;
    updateCarousel();
    return true;
  }

  projectsCarouselEl.addEventListener('wheel', (e) => {
    const direction = e.deltaY > 0 ? 1 : -1;
    const atLast = currentProject === carouselSlides.length - 1;
    const atFirst = currentProject === 0;
    if ((direction > 0 && atLast) || (direction < 0 && atFirst)) return; // let the page scroll past the section

    e.preventDefault();

    // Every wheel tick in this gesture pushes the unlock further out —
    // so the lock only releases once the scroll/fling truly stops.
    clearTimeout(wheelEndTimer);
    wheelEndTimer = setTimeout(() => { scrollLocked = false; }, WHEEL_GESTURE_GAP);

    if (scrollLocked) return;
    scrollLocked = true;
    stepProject(direction);
  }, { passive: false });

  // Touch equivalent — only active while the touch starts on the card,
  // and locked for the whole finger-drag gesture (unlocks on release)
  // so one big swipe only ever advances one card.
  let touchStartY = 0;
  projectsCarouselEl.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  projectsCarouselEl.addEventListener('touchmove', (e) => {
    if (scrollLocked) return;
    const touchY = e.touches[0].clientY;
    const deltaY = touchStartY - touchY;
    if (Math.abs(deltaY) < 40) return;
    const direction = deltaY > 0 ? 1 : -1;
    const atLast = currentProject === carouselSlides.length - 1;
    const atFirst = currentProject === 0;
    if ((direction > 0 && atLast) || (direction < 0 && atFirst)) return;

    e.preventDefault();
    scrollLocked = true;
    stepProject(direction);
  }, { passive: false });

  projectsCarouselEl.addEventListener('touchend', () => {
    scrollLocked = false;
  }, { passive: true });
}

/* ── Staggered skill card animation ── */
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.05}s`;
});

/* ── Console Easter egg ── */
console.log(
  '%c Arnadeep Saha ',
  'background:#e8b84b;color:#0c0c0c;font-size:18px;font-weight:bold;padding:6px 12px;border-radius:4px;',
);
console.log('%c CSE Student · VIT Vellore · DSA-Focused Developer', 'color:#e8b84b;font-size:11px;');