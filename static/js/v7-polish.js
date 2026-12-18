/* 11HOPES V7 motion layer: restrained scroll reveals and brand micro-interaction. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const logo = document.querySelector('.brand img');
  if (!reduce && logo) {
    const dance = () => {
      logo.classList.remove('is-dancing');
      void logo.offsetWidth;
      logo.classList.add('is-dancing');
    };
    document.addEventListener('click', event => {
      if (event.target.closest('button, .nav-dropdown-trigger, .header-cta, .button, .brand')) dance();
    });
    logo.addEventListener('animationend', () => logo.classList.remove('is-dancing'));
  }
  if (reduce || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.page-shell > section, .page-shell > article, .page-shell .service-topline, .page-shell .closing-cta');
  if (!targets.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
  targets.forEach((element, index) => {
    element.dataset.reveal = 'true';
    element.style.transitionDelay = Math.min(index * 70, 280) + 'ms';
    observer.observe(element);
  });
})();
