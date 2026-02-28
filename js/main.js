/**
 * Ananda Spa — Main JavaScript
 * Motion system, navigation, scroll behavior
 * Vanilla JS · Intersection Observer · No dependencies
 */

(function () {
  'use strict';

  // ─── Scroll Progress ─────────────────────────────
  const scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      scrollProgress.style.transform = `scaleX(${progress / 100})`;
      scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // ─── Navigation Scroll Behavior ──────────────────
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (nav) {
    let lastScrollY = 0;
    const scrollThreshold = 80;

    const handleNavScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > scrollThreshold) {
        nav.classList.add('is-scrolled');
      } else {
        nav.classList.remove('is-scrolled');
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  }

  // Mobile menu toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click (mobile)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ─── Intersection Observer — Reveal Animations ───
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion) {
    const revealElements = document.querySelectorAll('.reveal');
    const heroWords = document.querySelectorAll('.hero-word');
    const imgReveals = document.querySelectorAll('.img-reveal');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1,
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // Hero word stagger
    if (heroWords.length) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              heroWords.forEach((word, i) => {
                const delay = parseInt(word.dataset.delay || 0, 10) * 150;
                setTimeout(() => word.classList.add('is-visible'), delay);
              });
            }
          });
        },
        { threshold: 0.2 }
      );
      heroObserver.observe(document.getElementById('hero'));
    }
  } else {
    document.querySelectorAll('.reveal, .hero-word').forEach((el) => el.classList.add('is-visible'));
  }

  // ─── Smooth Scroll for Anchor Links ──────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── Parallax (optional, lightweight) ────────────
  const parallaxImg = document.querySelector('.hero__bg img');
  if (parallaxImg && !reducedMotion) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.3;
      parallaxImg.style.transform = `translate3d(0, ${rate * 0.5}px, 0)`;
    }, { passive: true });
  }

  // ─── Form Submit (placeholder) ───────────────────
  const bookingForm = document.querySelector('.booking__form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Placeholder — integrate with backend
      console.log('Reservation request submitted');
    });
  }
})();
