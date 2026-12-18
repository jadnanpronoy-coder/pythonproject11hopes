/* 11HOPES REV6 — Floating contact hub and live world clocks. */
(() => {
  'use strict';
  const hub = document.querySelector('#contact-hub');
  const toggle = hub?.querySelector('.contact-hub-toggle');
  const panel = hub?.querySelector('#contact-hub-panel');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setOpen = (open) => {
    if (!hub || !toggle || !panel) return;
    hub.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close contact options' : 'Open contact options');
    panel.setAttribute('aria-hidden', String(!open));
    panel.inert = !open;
    if (open) {
      const firstLink = panel.querySelector('a');
      window.setTimeout(() => firstLink?.focus({ preventScroll: true }), reducedMotion ? 0 : 120);
    } else {
      toggle.focus({ preventScroll: true });
    }
  };

  toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('pointerdown', (event) => {
    if (hub?.classList.contains('is-open') && !hub.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && hub?.classList.contains('is-open')) setOpen(false);
  });
  panel?.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const links = [...panel.querySelectorAll('a[href]')];
    if (!links.length) return;
    const first = links[0], last = links[links.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });

  // Real-time London and Bangladesh clocks; each uses its own daylight-saving rules.
  const clocks = [...document.querySelectorAll('[data-world-clock]')];
  const formatters = clocks.map(el => new Intl.DateTimeFormat('en-GB', {
    timeZone: el.dataset.worldClock,
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hourCycle: 'h23'
  }));
  const updateClocks = () => {
    const now = new Date();
    clocks.forEach((el, index) => { el.textContent = formatters[index].format(now); });
  };
  if (clocks.length) {
    updateClocks();
    window.setInterval(updateClocks, 1000);
  }
})();
