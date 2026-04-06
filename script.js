/* ============================================
   ALEX RAVEN — PORTFOLIO JS
   Designer Portfolio · 2025
   ============================================ */

'use strict';

// ---- LOADER ----
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
const loaderPercent = document.getElementById('loaderPercent');

let progress = 0;
const interval = setInterval(() => {
  progress += Math.random() * 18 + 4;
  if (progress >= 100) {
    progress = 100;
    clearInterval(interval);
    setTimeout(() => {
      loader.classList.add('done');
      document.body.style.overflow = '';
      animateStats();
    }, 300);
  }
  loaderFill.style.width = progress + '%';
  loaderPercent.textContent = Math.round(progress) + '%';
}, 80);

document.body.style.overflow = 'hidden';

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateCursor() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
const hoverTargets = document.querySelectorAll('a, button, .project-card, .service-card, .badge');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorFollower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorFollower.classList.remove('hover');
  });
});

// ---- NAVIGATION SCROLL ----
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  }
});

// ---- SMOOTH SCROLL FOR NAV LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- INTERSECTION OBSERVER FOR ANIMATIONS ----
const revealElements = document.querySelectorAll('.reveal-up');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ---- SKILL BARS ANIMATION ----
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const width = target.getAttribute('data-width');
      setTimeout(() => {
        target.style.width = width + '%';
      }, 300);
      skillObserver.unobserve(target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ---- COUNTER ANIMATION ----
function animateStats() {
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let current = 0;
    const step = target / 40;
    const counter = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(counter);
      }
      el.textContent = Math.floor(current);
    }, 30);
  });
}

// Also trigger on scroll into view
const statsSection = document.querySelector('.hero-stats');
let statsAnimated = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    animateStats();
  }
}, { threshold: 0.5 });
if (statsSection) statsObserver.observe(statsSection);

// ---- TESTIMONIAL SLIDER ----
const testiTrack = document.getElementById('testiTrack');
const testiDotsContainer = document.getElementById('testiDots');
const testiPrev = document.getElementById('testiPrev');
const testiNext = document.getElementById('testiNext');

const cards = document.querySelectorAll('.testi-card');
let currentSlide = 0;
const totalSlides = cards.length;

// Create dots
cards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('testi-dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  testiDotsContainer.appendChild(dot);
});

function goToSlide(index) {
  currentSlide = (index + totalSlides) % totalSlides;
  testiTrack.style.transform = `translateX(calc(-${currentSlide * 100}% - ${currentSlide * 24}px))`;
  document.querySelectorAll('.testi-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

testiNext.addEventListener('click', () => goToSlide(currentSlide + 1));
testiPrev.addEventListener('click', () => goToSlide(currentSlide - 1));

// Auto-play
let testiAuto = setInterval(() => goToSlide(currentSlide + 1), 5000);

const testiSlider = document.getElementById('testiSlider');
testiSlider.addEventListener('mouseenter', () => clearInterval(testiAuto));
testiSlider.addEventListener('mouseleave', () => {
  testiAuto = setInterval(() => goToSlide(currentSlide + 1), 5000);
});

// Touch swipe support
let touchStartX = 0;
testiSlider.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });
testiSlider.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
  }
});

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input) {
  input.classList.add('error');
  input.addEventListener('input', () => input.classList.remove('error'), { once: true });
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameEl = contactForm.querySelector('#name');
  const emailEl = contactForm.querySelector('#email');
  const subjectEl = contactForm.querySelector('#subject');
  const messageEl = contactForm.querySelector('#message');

  let valid = true;

  if (!nameEl.value.trim()) { showError(nameEl); valid = false; }
  if (!validateEmail(emailEl.value)) { showError(emailEl); valid = false; }
  if (!subjectEl.value.trim()) { showError(subjectEl); valid = false; }
  if (!messageEl.value.trim()) { showError(messageEl); valid = false; }

  if (!valid) return;

  // Simulate form submission
  const btn = contactForm.querySelector('.form-submit');
  const btnSpan = btn.querySelector('span');
  btn.disabled = true;
  btnSpan.textContent = 'Sending...';
  btn.style.opacity = '0.7';

  setTimeout(() => {
    contactForm.reset();
    btn.style.display = 'none';
    formSuccess.classList.add('show');
    setTimeout(() => {
      btn.style.display = '';
      btn.disabled = false;
      btnSpan.textContent = 'Send Message';
      btn.style.opacity = '';
      formSuccess.classList.remove('show');
    }, 5000);
  }, 1500);
});

// ---- PROJECT CARDS TILT EFFECT ----
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.15s ease, box-shadow 0.4s';
  });
});

// ---- PARALLAX HERO ORBS ----
let ticking = false;
const orbs = document.querySelectorAll('.hero-orb');

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = 0.15 + i * 0.08;
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }
});

// ---- ACTIVE NAV LINK HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--accent)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));

// ---- MARQUEE PAUSE ON HOVER ----
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}

// ---- BADGE SPARKLE EFFECT ----
const badges = document.querySelectorAll('.badge');
badges.forEach(badge => {
  badge.addEventListener('mouseenter', () => {
    badge.style.boxShadow = '0 0 16px rgba(232,197,71,0.3)';
  });
  badge.addEventListener('mouseleave', () => {
    badge.style.boxShadow = '';
  });
});

// ---- KEYBOARD NAVIGATION ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
  if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  }
});

// ---- STAGGER REVEAL FOR SERVICES GRID ----
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, i) => {
  card.style.setProperty('--delay', `${i * 0.1}s`);
});

// ---- LOG ----
console.log('%c AR Portfolio · 2025 ', 'background:#E8C547;color:#000;font-size:14px;font-weight:bold;padding:6px 12px;border-radius:4px;');
console.log('%c Built with ♥ by Alex Raven ', 'color:#E8C547;font-size:12px;');