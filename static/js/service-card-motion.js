/* 11HOPES service-card motion: scroll reveal + subtle pointer depth. */
(() => {
  'use strict';
  const cards = [...document.querySelectorAll('.service-card')];
  if (!cards.length) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    cards.forEach(card => card.classList.add('is-card-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, io) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      card.classList.add('is-card-visible');
      io.unobserve(card);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  cards.forEach(card => observer.observe(card));

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cards.forEach(card => {
      let frame = 0;
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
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
