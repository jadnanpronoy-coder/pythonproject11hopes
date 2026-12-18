/* 11HOPES V3 shared interactions — progressive enhancement, no dependencies */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const closeMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open','open');
    toggle.setAttribute('aria-expanded','false');
    document.body.classList.remove('menu-open');
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const opening = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(opening));
      nav.classList.toggle('is-open', opening);
      nav.classList.toggle('open', opening);
      document.body.classList.toggle('menu-open', opening);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (toggle.getAttribute('aria-expanded') === 'true' &&
          !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }
  let ticking = false;
  const updateHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    ticking = false;
  };
  updateHeader();
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(updateHeader); ticking = true; }
  }, {passive:true});
  const revealItems = document.querySelectorAll(
    'main section, main article, .solution-card, .product-card, .portfolio-card, .feature-card, .faq-item'
  );
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('v3-motion-ready');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.08, rootMargin:'0px 0px -36px 0px'});
    revealItems.forEach((element, index) => {
      if (element.closest('.site-header,.site-footer')) return;
      element.classList.add('v3-reveal');
      if (element.matches('section')) element.style.transitionDelay = `${Math.min(index % 4, 3) * 45}ms`;
      observer.observe(element);
    });
  }
  if (!reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.nav ul a, .nav__cta').forEach(item => {
      item.addEventListener('pointermove', event => {
        const rect = item.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
        item.style.setProperty('--v3-pointer-x', `${(x * 2).toFixed(2)}px`);
        item.style.setProperty('--v3-pointer-y', `${(y * 2).toFixed(2)}px`);
      });
      item.addEventListener('pointerleave', () => {
        item.style.removeProperty('--v3-pointer-x');
        item.style.removeProperty('--v3-pointer-y');
      });
    });
  }
  document.documentElement.classList.add('v3-ready');
})();
