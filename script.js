/* =============================================
   script.js — Navigation & Scroll Interactions
   ============================================= */

// ── Custom cursor ─────────────────────────────
document.addEventListener('mousemove', (e) => {
  document.body.style.setProperty('--cx', e.clientX + 'px');
  document.body.style.setProperty('--cy', e.clientY + 'px');
});

// ── DOM references ────────────────────────────
const navbar        = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const hamburger     = document.getElementById('hamburger');
const mobileMenu    = document.getElementById('mobileMenu');
const navItems      = document.querySelectorAll('.nav-item');
const mobileLinks   = document.querySelectorAll('.mobile-link');
const sections      = document.querySelectorAll('.section');
const revealEls     = document.querySelectorAll(
  '.about-grid, .projects-grid, .services-list, .section-title, .section-tag, .hero-counter'
);

// ── Scroll handler ────────────────────────────
function onScroll() {
  const scrollY   = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress  = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

  // Scrolled state on nav
  navbar.classList.toggle('scrolled', scrollY > 40);

  // Update progress bar
  scrollProgress.style.width = progress + '%';

  // Active nav item based on visible section
  let current = '';
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (scrollY >= top) current = sec.getAttribute('id');
  });

  navItems.forEach((item) => {
    const href = item.getAttribute('href')?.replace('#', '');
    item.classList.toggle('active', href === current);
  });

  // Reveal on scroll
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.88) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // Run once on load

// ── Add reveal class to targets ───────────────
revealEls.forEach((el) => el.classList.add('reveal'));

// ── Mobile menu toggle ────────────────────────
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu on link click
mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Smooth section offset for anchor clicks ───
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── Project card tilt effect ──────────────────
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width - 0.5;
    const y      = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)';
    card.style.transition = 'transform 0.5s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

// ── Nav hover sound feedback (subtle visual) ──
navItems.forEach((item) => {
  item.addEventListener('mouseenter', () => {
    item.style.letterSpacing = '0.14em';
    setTimeout(() => (item.style.letterSpacing = ''), 180);
  });
});