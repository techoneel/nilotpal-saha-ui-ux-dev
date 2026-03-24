/* ============================================================
   NILOTPAL SAHA — Portfolio Script
   ============================================================ */

'use strict';

/* ============================================================
   CUSTOM CURSOR (desktop only)
   ============================================================ */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (cursorDot && cursorRing) {
  let mx = 0, my = 0;   // mouse position
  let rx = 0, ry = 0;   // ring lag position
  let rafId;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursorDot.style.left = mx + 'px';
    cursorDot.style.top  = my + 'px';
  });

  function trackRing() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    rafId = requestAnimationFrame(trackRing);
  }
  trackRing();

  // Expand ring on interactive elements
  const hoverEls = document.querySelectorAll(
    'a, button, .stat-card, .project-card, .skill-tags span, .contact-pill, .contact-email'
  );
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity  = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity  = '1';
    cursorRing.style.opacity = '1';
  });
}

/* ============================================================
   PRELOADER
   ============================================================ */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const letters   = document.querySelectorAll('.preloader-name span');
  const bar       = document.querySelector('.preloader-bar');
  const counter   = document.querySelector('.preloader-count');

  if (!preloader) return;

  // Stagger-animate each letter
  letters.forEach((letter, i) => {
    setTimeout(() => {
      letter.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
      letter.style.opacity    = '1';
      letter.style.transform  = 'translateY(0)';
    }, 100 + i * 70);
  });

  // Progress counter
  let progress  = 0;
  const duration = 1600; // ms
  const interval = 30;
  const increment = (100 / (duration / interval));

  const ticker = setInterval(() => {
    progress = Math.min(progress + increment + Math.random() * 1.5, 100);
    const pct = Math.floor(progress);
    bar.style.width  = pct + '%';
    counter.textContent = pct + '%';

    if (progress >= 100) {
      clearInterval(ticker);
      setTimeout(hidePreloader, 300);
    }
  }, interval);

  function hidePreloader() {
    preloader.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    preloader.style.opacity    = '0';
    preloader.style.transform  = 'translateY(-20px)';
    setTimeout(() => {
      preloader.style.display = 'none';
      animateHero();
    }, 560);
  }
})();

/* ============================================================
   HERO ENTRANCE ANIMATION
   ============================================================ */
function animateHero() {
  const sequence = [
    '.hero-greeting',
    '.hero-name',
    '.hero-title-wrap',
    '.hero-desc',
    '.hero-actions',
    '.hero-social',
  ];

  sequence.forEach((selector, i) => {
    const el = document.querySelector(selector);
    if (!el) return;
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity    = '1';
      el.style.transform  = 'translateY(0)';
    }, i * 130);
  });

  // Scroll indicator — only opacity (transform is controlled by CSS animation)
  setTimeout(() => {
    const scrollEl = document.querySelector('.hero-scroll');
    if (scrollEl) {
      scrollEl.style.transition = 'opacity 0.7s ease';
      scrollEl.style.opacity    = '1';
    }
  }, sequence.length * 130 + 100);
}

/* ============================================================
   NAVBAR — scroll behaviour
   ============================================================ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load
})();

/* ============================================================
   MOBILE HAMBURGER MENU
   ============================================================ */
(function initMobileMenu() {
  const btn    = document.querySelector('.nav-hamburger');
  const menu   = document.querySelector('.nav-mobile');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close on link click
  menu.querySelectorAll('.nav-mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
    });
  });
})();

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('navbar')?.offsetHeight || 80;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   SCROLL REVEAL — IntersectionObserver
   ============================================================ */
(function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    // Stagger siblings within the same parent
    const siblings = Array.from(el.parentElement.querySelectorAll(':scope > .reveal'));
    const idx      = siblings.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${idx * 0.1}s`;
    observer.observe(el);
  });
})();

/* ============================================================
   ACTIVE NAV LINK — highlight current section
   ============================================================ */
(function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const navHeight = () => document.getElementById('navbar')?.offsetHeight || 80;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.style.color = active ? 'var(--accent)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();
