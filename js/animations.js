/**
 * ANIMATIONS.JS — GSAP & ScrollTrigger motion choreography
 */

window.addEventListener('portfolio:ready', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !window.gsap) return;

  const gsap = window.gsap;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  runHeroEntrance(gsap);
  initScrollReveals(gsap);
  initTimelineProgress(gsap);
});

function runHeroEntrance(gsap) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero__status', {
    y: 16,
    opacity: 0,
    duration: 0.55,
  })
    .from('.hero__greeting', {
      y: 16,
      opacity: 0,
      duration: 0.5,
    }, '-=0.35')
    .from('.hero__headline .line-inner', {
      yPercent: 110,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
    }, '-=0.3')
    .from('.hero__subtitle, .hero__ctas, .hero__meta', {
      y: 20,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
    }, '-=0.4')
    .from('.hero__visual', {
      scale: 0.94,
      opacity: 0,
      duration: 0.85,
    }, '-=0.65')
    .from('.hero-profile', {
      scale: 0.8,
      opacity: 0,
      duration: 0.85,
      ease: 'back.out(1.4)',
    }, '-=0.65')
    .from('.glass-node, .orbit-pill', {
      y: 18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
    }, '-=0.55');
}

function initScrollReveals(gsap) {
  if (!window.ScrollTrigger) return;

  gsap.utils.toArray('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: 32,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
    });
  });

  // Staggered grids
  const staggerContainers = ['.about__highlights', '.projects__grid', '.skills-grid', '.approach__track'];
  staggerContainers.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;
    const items = container.querySelectorAll('.reveal-stagger');
    if (!items.length) return;

    gsap.from(items, {
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 84%',
        once: true,
      },
    });
  });
}

function initTimelineProgress(gsap) {
  const progressEl = document.getElementById('timeline-progress');
  const timelineEl = document.querySelector('.timeline');
  if (!progressEl || !timelineEl || !window.ScrollTrigger) return;

  gsap.to(progressEl, {
    height: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: timelineEl,
      start: 'top 75%',
      end: 'bottom 60%',
      scrub: 0.6,
    },
  });
}

