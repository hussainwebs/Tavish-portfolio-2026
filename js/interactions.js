/**
 * INTERACTIONS.JS — Cursor, magnetic buttons, hero 3D tilt, navigation,
 * project modal, skills filtering, copy email, and back-to-top.
 */

const PROJECT_DATA = {
  amc: {
    index: 'PROJECT 01',
    title: 'Mahindra FDOne — AMC Management',
    desc: 'Worked on Salesforce functionality for Annual Maintenance Contract (AMC) management, supporting both dealership and head-office operational workflows.',
    areas: [
      'Institutional AMC & Retail AMC workflow support',
      'Dealer-led and Head-Office (HO)-led process handling',
      'Duplicate active AMC validation rules and checks',
      'Job card and proforma-related workflow integrations',
      'Scheme-related business rules and serial number validation',
    ],
    tech: ['Salesforce', 'Apex', 'LWC', 'SOQL', 'Business Logic'],
  },
  dspl: {
    index: 'PROJECT 02',
    title: 'Dealer Service Performance Letter (DSPL / DPL)',
    desc: 'Contributed to a Salesforce-based dealer performance management solution that processes periodic performance letters and KPI-related information.',
    areas: [
      'Quarterly, half-yearly, and annual performance period handling',
      'KPI line-item management and calculation workflows',
      'Automated generation workflows via Batch & Scheduled Apex',
      'PDF generation functionality for formal performance letters',
      'Business rule implementation using Salesforce Metadata',
    ],
    tech: ['Apex', 'Batch Apex', 'Scheduled Apex', 'LWC', 'Salesforce Metadata'],
  },
  store: {
    index: 'PROJECT 03',
    title: 'Store & Bin Master',
    desc: 'Worked on Salesforce master data functionality for managing store and bin-related operational records across dealership inventories.',
    areas: [
      'Structured store and bin master data management',
      'Apex validation and SOQL-driven data retrieval',
      'Interactive Lightning Web Components for master maintenance',
    ],
    tech: ['Salesforce', 'Apex', 'LWC', 'SOQL'],
  },
  service: {
    index: 'PROJECT 04',
    title: 'Dealer Service Operations',
    desc: 'Contributed to multiple Salesforce Service Cloud and dealer-facing modules supporting day-to-day dealership service operations.',
    areas: [
      'Warranty Claim functionality and Order management',
      'Defect Code Master, Labour Master, and Free Service Master',
      'Dealer access and role-based functionality',
      'User and module access management',
    ],
    tech: ['Salesforce Service Cloud', 'Apex', 'LWC', 'SOQL', 'Salesforce Security'],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initAccentCustomizer();
  initCommandPalette();
  initSoqlConsole();
  initCustomCursor();
  initMagneticButtons();
  initHeroTilt();
  initNavbarAndScrollSpy();
  initSmoothAnchorLinks();
  initMobileMenu();
  initProfileModal();
  initProjectModal();
  initSkillsFilter();
  initCopyEmail();
  initBackToTop();
});

function initCustomCursor() {
  const cursor = document.getElementById('cursor');
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (!cursor || isTouch) return;

  const dot = cursor.querySelector('.cursor__dot');
  const ring = cursor.querySelector('.cursor__ring');

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    if (ring) {
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    requestAnimationFrame(animateRing);
  }
  requestAnimationFrame(animateRing);

  const hoverables = document.querySelectorAll('a, button, .project-card, .skill-chip');
  hoverables.forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
  });
}

function initMagneticButtons() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;
  if (prefersReduced || isTouch) return;

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

function initHeroTilt() {
  const visual = document.getElementById('hero-visual');
  const stage = document.getElementById('cloud-stage');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!visual || !stage || prefersReduced) return;

  visual.addEventListener('mousemove', (e) => {
    const rect = visual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });

  visual.addEventListener('mouseleave', () => {
    stage.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

function initNavbarAndScrollSpy() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initSmoothAnchorLinks() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (window.lenisInstance) {
        window.lenisInstance.scrollTo(targetEl, { offset: -40 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('mobile-menu-close');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  const links = document.querySelectorAll('.mobile-link, .mobile-cta');

  if (!hamburger || !mobileMenu) return;

  const toggleMenu = (open) => {
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggleMenu(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
  if (backdrop) backdrop.addEventListener('click', () => toggleMenu(false));
  links.forEach((link) => link.addEventListener('click', () => toggleMenu(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const indexEl = document.getElementById('modal-index');
  const titleEl = document.getElementById('modal-title');
  const descEl = document.getElementById('modal-desc');
  const listEl = document.getElementById('modal-list');
  const tagsEl = document.getElementById('modal-tags');

  if (!modal) return;

  const openModal = (key) => {
    const data = PROJECT_DATA[key];
    if (!data) return;

    indexEl.textContent = data.index;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;

    listEl.innerHTML = data.areas.map((item) => `<li>${item}</li>`).join('');
    tagsEl.innerHTML = data.tech.map((tag) => `<span>${tag}</span>`).join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.project);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

function initSkillsFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const groups = document.querySelectorAll('.skill-group');
  if (!buttons.length || !groups.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      groups.forEach((group) => {
        const match = filter === 'all' || group.dataset.category === filter;
        group.classList.toggle('is-hidden', !match);
      });
    });
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const label = document.getElementById('copy-email-label');
  const toast = document.getElementById('toast');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = window.PORTFOLIO_CONFIG?.email || 'tavish.hussain@example.com';
    try {
      await navigator.clipboard.writeText(email);
      if (label) label.textContent = 'Copied!';
      showToast(`Email copied: ${email}`);
      setTimeout(() => {
        if (label) label.textContent = 'Copy Email';
      }, 2200);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    if (window.lenisInstance) {
      window.lenisInstance.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}


function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const mobileToggleBtn = document.getElementById('mobile-theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#06070a');
    }
  };

  const savedTheme = localStorage.getItem('portfolio-theme');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  const handleToggle = () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  };

  if (toggleBtn) toggleBtn.addEventListener('click', handleToggle);
  if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', handleToggle);
}

function initProfileModal() {
  const modal = document.getElementById('profile-modal');
  const trigger = document.getElementById('profile-trigger');
  const btn = document.getElementById('open-profile-modal-btn');
  const closeBtn = document.getElementById('profile-modal-close');
  const backdrop = document.getElementById('profile-modal-backdrop');

  if (!modal) return;

  const open = () => {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (trigger) {
    trigger.addEventListener('click', open);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  }
  if (btn) btn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      close();
    }
  });
}

function initAccentCustomizer() {
  const root = document.documentElement;
  const customizer = document.getElementById('theme-customizer');
  const gearBtn = document.getElementById('gear-toggle');
  const panel = document.getElementById('accent-panel');
  const nameEl = document.getElementById('accent-name');
  const swatches = document.querySelectorAll('.accent-swatch');

  if (!gearBtn || !panel || !swatches.length) return;

  const applyAccent = (accent) => {
    root.setAttribute('data-accent', accent);
    swatches.forEach((btn) => {
      const isActive = btn.dataset.accent === accent;
      btn.classList.toggle('active', isActive);
      if (isActive && nameEl) {
        nameEl.textContent = btn.dataset.label || accent;
      }
    });
  };

  const savedAccent = localStorage.getItem('portfolio-accent') || 'blue';
  applyAccent(savedAccent);

  const togglePanel = (open) => {
    const next = typeof open === 'boolean' ? open : !panel.classList.contains('is-open');
    panel.classList.toggle('is-open', next);
    panel.setAttribute('aria-hidden', String(!next));
    gearBtn.setAttribute('aria-expanded', String(next));
  };

  gearBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePanel();
  });

  swatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      const accent = btn.dataset.accent;
      if (!accent) return;
      applyAccent(accent);
      localStorage.setItem('portfolio-accent', accent);
    });
  });

  document.addEventListener('click', (e) => {
    if (panel.classList.contains('is-open') && customizer && !customizer.contains(e.target)) {
      togglePanel(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      togglePanel(false);
    }
  });
}

function initCommandPalette() {
  const modal = document.getElementById('cmd-palette');
  const backdrop = document.getElementById('cmd-backdrop');
  const trigger = document.getElementById('cmd-trigger');
  const input = document.getElementById('cmd-input');
  const resultsEl = document.getElementById('cmd-results');

  if (!modal || !input || !resultsEl) return;

  const commands = [
    { label: 'Go to Home', group: 'Navigate', action: () => scrollToSection('#home') },
    { label: 'Go to My Portfolio', group: 'Navigate', action: () => scrollToSection('#my-portfolio') },
    { label: 'Go to About', group: 'Navigate', action: () => scrollToSection('#about') },
    { label: 'Go to Experience', group: 'Navigate', action: () => scrollToSection('#experience') },
    { label: 'Go to Featured Projects', group: 'Navigate', action: () => scrollToSection('#projects') },
    { label: 'Go to SOQL Console', group: 'Navigate', action: () => scrollToSection('#soql-console') },
    { label: 'Go to Technical Skills', group: 'Navigate', action: () => scrollToSection('#skills') },
    { label: 'Go to Contact', group: 'Navigate', action: () => scrollToSection('#contact') },
    { label: 'Inspect: Mahindra FDOne — AMC Management', group: 'Project', action: () => openProjectCard('amc') },
    { label: 'Inspect: Dealer Service Performance Letter (DSPL)', group: 'Project', action: () => openProjectCard('dspl') },
    { label: 'Inspect: Store & Bin Master', group: 'Project', action: () => openProjectCard('store') },
    { label: 'Inspect: Dealer Service Operations', group: 'Project', action: () => openProjectCard('service') },
    { label: 'Toggle Light / Dark Mode', group: 'Theme', action: () => document.getElementById('theme-toggle')?.click() },
    { label: 'Accent: Electric Blue', group: 'Color', action: () => selectAccent('blue') },
    { label: 'Accent: Emerald Mint', group: 'Color', action: () => selectAccent('emerald') },
    { label: 'Accent: Royal Violet', group: 'Color', action: () => selectAccent('violet') },
    { label: 'Accent: Sunset Amber', group: 'Color', action: () => selectAccent('amber') },
    { label: 'Accent: Crimson Rose', group: 'Color', action: () => selectAccent('rose') },
    { label: 'Copy Email Address', group: 'Action', action: () => document.getElementById('copy-email-btn')?.click() },
  ];

  let selectedIndex = 0;
  let filtered = [...commands];

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (window.lenisInstance) {
      window.lenisInstance.scrollTo(el, { offset: -40 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openProjectCard = (key) => {
    const card = document.querySelector(`.project-card[data-project="${key}"]`);
    if (card) card.click();
  };

  const selectAccent = (accent) => {
    const swatch = document.querySelector(`.accent-swatch[data-accent="${accent}"]`);
    if (swatch) swatch.click();
  };

  const render = () => {
    if (!filtered.length) {
      resultsEl.innerHTML = `<div class="cmd-item"><span>No matching commands</span></div>`;
      return;
    }

    resultsEl.innerHTML = filtered
      .map(
        (cmd, idx) => `
      <button type="button" class="cmd-item ${idx === selectedIndex ? 'is-selected' : ''}" data-idx="${idx}" role="option" aria-selected="${idx === selectedIndex}">
        <span class="cmd-item__left">${cmd.label}</span>
        <span class="cmd-item__group">${cmd.group}</span>
      </button>`
      )
      .join('');

    resultsEl.querySelectorAll('.cmd-item[data-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        execute(idx);
      });
    });
  };

  const execute = (idx) => {
    const cmd = filtered[idx];
    if (!cmd) return;
    close();
    cmd.action();
  };

  const open = () => {
    input.value = '';
    filtered = [...commands];
    selectedIndex = 0;
    render();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input.focus(), 40);
  };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (trigger) trigger.addEventListener('click', open);
  if (backdrop) backdrop.addEventListener('click', close);

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
    selectedIndex = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % Math.max(filtered.length, 1);
      render();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + filtered.length) % Math.max(filtered.length, 1);
      render();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(selectedIndex);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('is-open')) {
        close();
      } else {
        open();
      }
    } else if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      close();
    }
  });
}

function initSoqlConsole() {
  const presets = document.querySelectorAll('.soql-preset');
  const queryText = document.getElementById('soql-query-text');
  const runBtn = document.getElementById('soql-run-btn');
  const output = document.getElementById('soql-output');
  const statusEl = document.getElementById('soql-status');

  if (!presets.length || !queryText || !output) return;

  const SOQL_DATA = {
    developer: {
      query: 'SELECT Name, Role__c, Company__c, Location__c FROM Developer__c WHERE Active__c = true',
      columns: ['Name', 'Role__c', 'Company__c', 'Location__c'],
      rows: [
        ['Tavish Hussain', 'Salesforce Developer', 'CRM Landing Software Pvt. Ltd.', 'Ajmer, Rajasthan, India'],
      ],
    },
    projects: {
      query: 'SELECT Module__c, Focus__c, Stack__c FROM Enterprise_Work__c ORDER BY Priority__c',
      columns: ['Module__c', 'Focus__c', 'Stack__c'],
      rows: [
        ['Mahindra FDOne — AMC', 'Retail & Institutional AMC, Serial Validation', 'Apex, LWC, SOQL'],
        ['DSPL / DPL', 'Periodic KPI Letters, Scheduled PDF Gen', 'Batch Apex, Scheduled Apex, LWC'],
        ['Store & Bin Master', 'Dealership Store & Bin Master Data', 'Salesforce, Apex, LWC, SOQL'],
        ['Dealer Service Ops', 'Warranty Claims, Masters & Role Access', 'Service Cloud, Apex, Security'],
      ],
    },
    skills: {
      query: 'SELECT Category__c, Capabilities__c FROM Tech_Stack__c',
      columns: ['Category__c', 'Capabilities__c'],
      rows: [
        ['Salesforce Dev', 'Apex, LWC, Aura, SOQL, SOSL, Triggers, Batch/Scheduled Apex, Flows, APIs'],
        ['Platform', 'Service Cloud, Experience Cloud, Custom Objects, Custom Metadata, Security'],
        ['Frontend & Tools', 'HTML5, CSS3, JavaScript (ES6+), VS Code, Salesforce CLI, Git, Copado, Postman'],
      ],
    },
    approach: {
      query: 'SELECT Stage__c, Principle__c FROM Methodology__c ORDER BY Step__c ASC',
      columns: ['Stage__c', 'Principle__c'],
      rows: [
        ['01 — Understand', 'Identify the real business requirement and operational edge cases'],
        ['02 — Architect', 'Design maintainable, governor-limit-safe Salesforce data models'],
        ['03 — Develop', 'Build with clean Apex, LWC, Flows, and native platform features'],
        ['04 — Deliver', 'Test thoroughly with QA, deploy cleanly, and iterate'],
      ],
    },
  };

  let activeKey = 'developer';

  const renderResult = (key) => {
    const data = SOQL_DATA[key];
    if (!data) return;

    const head = data.columns.map((col) => `<th>${col}</th>`).join('');
    const body = data.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
      .join('');

    output.innerHTML = `
      <table class="soql-table">
        <thead><tr>${head}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    `;

    if (statusEl) {
      const ms = Math.floor(Math.random() * 12) + 8;
      statusEl.textContent = `${data.rows.length} row(s) • ${ms}ms`;
    }
  };

  presets.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeKey = btn.dataset.query;
      presets.forEach((b) => b.classList.toggle('active', b === btn));
      if (SOQL_DATA[activeKey]) {
        queryText.textContent = SOQL_DATA[activeKey].query;
        renderResult(activeKey);
      }
    });
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => renderResult(activeKey));
  }

  renderResult(activeKey);
}
