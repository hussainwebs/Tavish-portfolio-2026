/**
 * ANIMATIONS.JS — GSAP & ScrollTrigger unique per-section choreography
 */

window.addEventListener('portfolio:ready', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !window.gsap) return;

  const gsap = window.gsap;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  runHeroEntrance(gsap);

  if (window.ScrollTrigger) {
    initHeroParallax(gsap);
    initSectionHeaders(gsap);
    initPortfolioSection(gsap);
    initAboutSection(gsap);
    initExperienceSection(gsap);
    initProjectsSection(gsap);
    initSoqlSection(gsap);
    initSkillsSection(gsap);
    initApproachSection(gsap);
    initEducationSection(gsap);
    initContactSection(gsap);
    window.ScrollTrigger.refresh();
  }
});

/* 00 // HERO ENTRANCE + SCROLL PARALLAX */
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
    .from('.glass-node, .orbit-pill', {
      y: 18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
    }, '-=0.55');
}

function initHeroParallax(gsap) {
  const stage = document.getElementById('cloud-stage');
  const hero = document.getElementById('home');
  if (!stage || !hero) return;

  gsap.to(stage, {
    y: -55,
    scale: 0.95,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.8,
    },
  });
}

/* SECTION HEADERS — Consistent clean editorial slide */
function initSectionHeaders(gsap) {
  gsap.utils.toArray('.section-header').forEach((header) => {
    gsap.from(header, {
      y: 26,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 86%',
        once: true,
      },
    });
  });
}

/* 01 // MY PORTFOLIO — Curtain Clip-Path Wipe + Side Slide */
function initPortfolioSection(gsap) {
  const card = document.querySelector('.spotlight-card');
  const media = document.querySelector('.spotlight-card__media');
  const content = document.querySelector('.spotlight-card__content');
  if (!card || !media || !content) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: 'top 82%',
      once: true,
    },
  });

  tl.from(media, {
    clipPath: 'inset(100% 0% 0% 0%)',
    opacity: 0,
    duration: 0.9,
    ease: 'power3.inOut',
  }).from(
    content.children,
    {
      x: 34,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out',
    },
    '-=0.45'
  );
}

/* 02 // ABOUT — Opposing Editorial Slide + Pop-In Bento Grid */
function initAboutSection(gsap) {
  const narrative = document.querySelector('.about__narrative');
  const quote = document.querySelector('.philosophy-quote');
  const highlights = document.querySelector('.about__highlights');

  if (narrative) {
    gsap.from(narrative, {
      x: -40,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: narrative,
        start: 'top 82%',
        once: true,
      },
    });
  }

  if (quote) {
    gsap.from(quote, {
      scale: 0.94,
      y: 20,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: quote,
        start: 'top 86%',
        once: true,
      },
    });
  }

  if (highlights) {
    gsap.from('.highlight-card', {
      scale: 0.88,
      y: 24,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: highlights,
        start: 'top 82%',
        once: true,
      },
    });
  }
}

/* 03 // EXPERIENCE — Scrubbed Timeline Rail + Cascading Columns */
function initExperienceSection(gsap) {
  const progressEl = document.getElementById('timeline-progress');
  const timelineEl = document.querySelector('.timeline');
  const card = document.querySelector('.timeline-card');

  if (progressEl && timelineEl) {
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

  if (card) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: 'top 82%',
        once: true,
      },
    });

    tl.from(card, {
      x: 40,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
    }).from(
      '.resp-group',
      {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.14,
        ease: 'power2.out',
      },
      '-=0.35'
    );
  }
}

/* 04 // FEATURED PROJECTS — 3D Perspective Card Unfold */
function initProjectsSection(gsap) {
  const grid = document.querySelector('.projects__grid');
  if (!grid) return;

  gsap.from('.project-card', {
    y: 48,
    rotationX: 10,
    scale: 0.94,
    opacity: 0,
    duration: 0.75,
    stagger: 0.14,
    transformOrigin: 'center top',
    ease: 'power3.out',
    scrollTrigger: {
      trigger: grid,
      start: 'top 82%',
      once: true,
    },
  });
}

/* 05 // TECHNICAL SKILLS — Elastic Chip Wave */
function initSkillsSection(gsap) {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: grid,
      start: 'top 82%',
      once: true,
    },
  });

  tl.from('.skill-group', {
    y: 26,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out',
  }).from(
    '.skill-chip',
    {
      scale: 0.82,
      y: 12,
      opacity: 0,
      duration: 0.45,
      stagger: { amount: 0.5, from: 'start' },
      ease: 'back.out(1.6)',
    },
    '-=0.35'
  );
}

/* 06 // DEVELOPER APPROACH — Connected Pipeline Draw */
function initApproachSection(gsap) {
  const track = document.querySelector('.approach__track');
  const connector = document.querySelector('.approach__connector');
  if (!track) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: track,
      start: 'top 82%',
      once: true,
    },
  });

  if (connector) {
    tl.from(connector, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.85,
      ease: 'power2.inOut',
    });
  }

  tl.from(
    '.approach-step',
    {
      y: -22,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power2.out',
    },
    connector ? '-=0.6' : 0
  ).from(
    '.approach-step__num',
    {
      scale: 0.65,
      rotation: -12,
      duration: 0.45,
      stagger: 0.12,
      ease: 'back.out(2)',
    },
    '-=0.5'
  );
}

/* 07 // EDUCATION — Architectural Clip Reveal + Icon Rotate */
function initEducationSection(gsap) {
  const card = document.querySelector('.edu-card');
  const icon = document.querySelector('.edu-card__icon');
  if (!card) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: 'top 84%',
      once: true,
    },
  });

  tl.from(card, {
    clipPath: 'inset(0% 100% 0% 0%)',
    opacity: 0,
    duration: 0.85,
    ease: 'power3.out',
  });

  if (icon) {
    tl.from(
      icon,
      {
        scale: 0.6,
        rotation: -20,
        opacity: 0,
        duration: 0.55,
        ease: 'back.out(1.8)',
      },
      '-=0.4'
    );
  }
}

/* 08 // CONTACT — Horizon Zoom-In + Ambient Glow Expansion */
function initContactSection(gsap) {
  const card = document.querySelector('.contact-card');
  const glow = document.querySelector('.contact-card__glow');
  if (!card) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: 'top 84%',
      once: true,
    },
  });

  tl.from(card, {
    scale: 0.93,
    y: 36,
    opacity: 0,
    duration: 0.85,
    ease: 'power3.out',
  });

  if (glow) {
    tl.from(
      glow,
      {
        scale: 0.4,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      },
      '-=0.6'
    );
  }
}

/* INTERACTIVE SOQL CONSOLE — Terminal Scale Reveal */
function initSoqlSection(gsap) {
  const win = document.querySelector('.soql-window');
  if (!win) return;

  gsap.from(win, {
    y: 36,
    scale: 0.96,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: win,
      start: 'top 84%',
      once: true,
    },
  });
}
