/**
 * MAIN.JS — Core configuration, Lenis smooth scroll, Lucide icons, and Preloader
 */

const PORTFOLIO_CONFIG = {
  email: 'tavish.hussain@example.com', // Replace with your actual email address
  linkedinUrl: 'https://www.linkedin.com/in/your-profile', // Replace with your LinkedIn URL
  githubUrl: 'https://github.com/your-username', // Replace with your GitHub URL
};

window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initConfigLinks();
  initCurrentYear();
  initSmoothScroll();
  initPreloader();
});

function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function initConfigLinks() {
  const emailHref = `mailto:${PORTFOLIO_CONFIG.email}`;
  const emailTargets = ['contact-email-btn', 'footer-email'];
  emailTargets.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', emailHref);
  });

  const linkedinTargets = ['link-linkedin', 'footer-linkedin'];
  linkedinTargets.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', PORTFOLIO_CONFIG.linkedinUrl);
  });

  const githubTargets = ['link-github', 'footer-github'];
  githubTargets.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', PORTFOLIO_CONFIG.githubUrl);
  });
}

function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || typeof window.Lenis !== 'function') return;

  const lenis = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  window.lenisInstance = lenis;

  if (window.gsap && window.ScrollTrigger) {
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('preloader-progress');
  const percentText = document.getElementById('preloader-percent');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!preloader || prefersReduced) {
    document.body.classList.remove('is-loading');
    window.dispatchEvent(new CustomEvent('portfolio:ready'));
    return;
  }

  document.body.classList.add('is-loading');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 12;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (progressBar) progressBar.style.width = '100%';
      if (percentText) percentText.textContent = '100%';

      setTimeout(() => {
        preloader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        window.dispatchEvent(new CustomEvent('portfolio:ready'));
      }, 220);
    } else {
      if (progressBar) progressBar.style.width = `${progress}%`;
      if (percentText) percentText.textContent = `${progress}%`;
    }
  }, 55);
}

