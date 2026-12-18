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


/* V9 expressive motion: typewriter, rotating supporting copy and water-like pointer ripples. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const typewriter = document.querySelector('[data-typewriter]');
  const phrases = ['IDEAS INTO IMPACT', 'IDEAS INTO REALITY', 'WANT TO GROW YOUR BUSINESS? JOIN US NOW'];
  if (typewriter && !reduced) {
    let phraseIndex = 0, charIndex = phrases[0].length, erasing = true;
    const tick = () => {
      const phrase = phrases[phraseIndex];
      if (erasing) {
        charIndex = Math.max(0, charIndex - 1);
        typewriter.textContent = phrase.slice(0, charIndex);
        typewriter.classList.add('is-erasing');
        if (charIndex === 0) {
          erasing = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typewriter.classList.toggle('is-long', phraseIndex === 2);
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 34);
      } else {
        const next = phrases[phraseIndex];
        charIndex = Math.min(next.length, charIndex + 1);
        typewriter.textContent = next.slice(0, charIndex);
        typewriter.classList.remove('is-erasing');
        if (charIndex === next.length) {
          erasing = true;
          window.setTimeout(tick, phraseIndex === 2 ? 2200 : 1650);
          return;
        }
        window.setTimeout(tick, 58);
      }
    };
    window.setTimeout(tick, 2100);
  }
  const rotating = document.querySelector('[data-rotating-copy]');
  if (rotating && !reduced) {
    const lines = [
      'One connected vision for the systems, experiences and technology that move your business forward.',
      'Better workflows. Clearer decisions. Technology built around your business.',
      'From the first idea to the systems that make it real.'
    ];
    let index = 0;
    window.setInterval(() => {
      rotating.classList.add('is-copy-changing');
      window.setTimeout(() => {
        index = (index + 1) % lines.length;
        rotating.textContent = lines[index];
        rotating.classList.remove('is-copy-changing');
      }, 280);
    }, 4300);
  }
  const water = document.querySelector('.pointer-water');
  if (water && !reduced && window.matchMedia('(pointer:fine)').matches) {
    let frame = 0;
    window.addEventListener('pointermove', event => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        water.style.setProperty('--pointer-x', event.clientX + 'px');
        water.style.setProperty('--pointer-y', event.clientY + 'px');
        frame = 0;
      });
    }, { passive: true });
  }
})();
