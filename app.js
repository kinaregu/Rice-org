/* RISE-CF — interactions: nav, transitions, reveals, counters, form */
(function () {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ---------- Mobile menu ---------- */
  const menuButton = $('.menu-toggle');
  const navigation = $('.primary-nav');
  const backdrop = $('.nav-backdrop');

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('open');
    backdrop?.classList.remove('show');
    document.body.classList.remove('nav-open');
  }

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation?.classList.toggle('open', !isOpen);
    backdrop?.classList.toggle('show', !isOpen);
    document.body.classList.toggle('nav-open', !isOpen);
  });
  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  backdrop?.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', (e) => {
    if (navigation?.classList.contains('open') && !navigation.contains(e.target) && !menuButton.contains(e.target) && !backdrop.contains(e.target)) closeMenu();
  });

  /* ---------- Header state, scroll progress, back-to-top ---------- */
  const header = $('.site-header');
  const progressBar = $('.scroll-progress span');
  const backTop = $('.back-top');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 24);
      backTop?.classList.toggle('show', y > 600);
      if (progressBar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.transform = `scaleX(${h > 0 ? Math.min(y / h, 1) : 0})`;
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Smooth page transitions between internal pages ---------- */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href$=".html"]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const href = link.getAttribute('href').split('#')[0];
    if (!href || href === window.location.pathname.split('/').pop() || href === '' ) return;
    if (reduceMotion) return;
    e.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(() => { window.location.href = href + (link.getAttribute('href').includes('#') ? link.getAttribute('href').slice(link.getAttribute('href').indexOf('#')) : ''); }, 240);
  });

  /* ---------- Scroll reveals (staggered by sibling order) ---------- */
  const revealSelectors = [
    'main h1', '.page-hero-note', '.detail-content', '.detail-heading', '.purpose-card',
    '.motto-band', '.value-card', '.objective-list li', '.org-node', '.org-branches article',
    '.program-detail-card', '.method-row', '.accountability-items > div',
    '.outcome-detail-grid article', '.target-grid article', '.partner-grid article',
    '.home-page-card', '.home-intro-grid > *', '.geography-grid > *', '.contact-directory',
    '.contact-page-form', '.home-quote-inner', '.home-cta-inner', '.page-cta-inner',
    '.program-callout-inner', '.contact-partners-inner', '.hero-stats', '.focus-inner'
  ];
  const revealEls = $$(revealSelectors.join(','));
  revealEls.forEach((el) => {
    if (el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    // Directional variants for a little variety
    if (el.classList.contains('hero-stats') || el.classList.contains('detail-heading')) el.dataset.reveal = 'left';
    if (el.classList.contains('page-hero-note') || el.classList.contains('contact-page-form')) el.dataset.reveal = 'right';
    if (el.classList.contains('home-page-card') || el.classList.contains('program-detail-card') || el.classList.contains('value-card')) el.dataset.reveal = 'zoom';
  });
  // Stagger siblings that share a parent
  const parentGroups = new Map();
  revealEls.forEach((el) => {
    if (!parentGroups.has(el.parentElement)) parentGroups.set(el.parentElement, []);
    parentGroups.get(el.parentElement).push(el);
  });
  parentGroups.forEach((group) => group.forEach((el, i) => { el.style.setProperty('--d', `${Math.min(i, 6) * 85}ms`); }));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    if (Number.isNaN(target) || reduceMotion) { el.textContent = target; return; }
    const dur = 1200, start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  const counters = $$('[data-count]');
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
    }), { threshold: 0.5 });
    counters.forEach((c) => cio.observe(c));
  } else counters.forEach(animateCount);

  /* ---------- Hero image subtle parallax ---------- */
  const heroImg = $('.photo-frame img');
  if (heroImg && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    let raf = null;
    window.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) heroImg.style.translate = `0 ${y * 0.05}px`;
        raf = null;
      });
    }, { passive: true });
  }

  /* ---------- Where page: selectable state list ---------- */
  const stateRows = $$('.large-state-list > div');
  if (stateRows.length) {
    stateRows[0].classList.add('active');
    stateRows.forEach((row) => row.addEventListener('click', () => {
      stateRows.forEach((r) => r.classList.remove('active'));
      row.classList.add('active');
    }));
  }

  /* ---------- Program cards: expandable focus areas (if present) ---------- */
  $$('.card-more').forEach((button) => {
    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isOpen));
      button.innerHTML = `${isOpen ? 'Explore focus areas' : 'Hide focus areas'} <span aria-hidden="true">+</span>`;
      const details = button.closest('.program-card')?.querySelector('.card-details');
      if (details) details.hidden = isOpen;
      button.closest('.program-card')?.classList.toggle('is-open', !isOpen);
    });
  });

  /* ---------- Footer year ---------- */
  $$('.year, #year').forEach((year) => { year.textContent = new Date().getFullYear(); });

  /* ---------- Contact form → email client ---------- */
  const contactForm = $('#contact-form');
  const formStatus = $('#form-status');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const values = new FormData(contactForm);
    const subject = `${values.get('topic')} — ${values.get('name')}`;
    const body = [
      'Hello RISE-CF,', '', String(values.get('message')), '',
      `Name: ${values.get('name')}`, `Reply to: ${values.get('email')}`,
    ].join('\n');
    const mailto = `mailto:info@rise-cfssd.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const submitBtn = contactForm.querySelector('.form-submit');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.firstChild.textContent = 'Opening your email app… '; }
    if (formStatus) formStatus.textContent = 'Your message is ready in your email app. Please review and send it there.';
    setTimeout(() => { window.location.href = mailto; }, 350);
  });
})();
