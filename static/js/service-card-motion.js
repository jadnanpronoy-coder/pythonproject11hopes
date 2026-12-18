/* 11HOPES service-card motion: progressive scroll reveal + subtle pointer depth. */
(() => {
  'use strict';
  const cards = [...document.querySelectorAll('.service-card')];
  if (!cards.length) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    cards.forEach(card => card.classList.add('is-card-visible'));
    return;
  }

  // Cards remain visible by default in CSS. The observer adds motion only;
  // it must never be responsible for making essential content appear.
  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-card-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: '180px 0px 180px 0px' });
  cards.forEach(card => observer.observe(card));

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cards.forEach(card => {
      let frame = 0;
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          card.style.setProperty('--card-pointer-x', (x * 5).toFixed(2) + 'deg');
          card.style.setProperty('--card-pointer-y', (y * -5).toFixed(2) + 'deg');
        });
      });
      card.addEventListener('pointerleave', () => {
        cancelAnimationFrame(frame);
        card.style.removeProperty('--card-pointer-x');
        card.style.removeProperty('--card-pointer-y');
      });
    });
  }
})();
