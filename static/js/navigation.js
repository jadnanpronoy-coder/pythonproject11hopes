/* 11HOPES primary navigation: hover, keyboard focus, click/touch and Escape support. */
(() => {
  'use strict';
  const nav = document.querySelector('#primary-navigation');
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const groups = [...document.querySelectorAll('.nav-mega-wrap')];
  const mobile = () => window.matchMedia('(max-width: 820px)').matches;
  const closeGroups = (except = null) => groups.forEach(group => {
    if (group === except) return;
    group.classList.remove('is-open');
    group.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  });
  groups.forEach(group => {
    let closeTimer = null;
    const trigger = group.querySelector('.nav-dropdown-trigger');
    const panel = group.querySelector('.nav-mega');
    if (!trigger || !panel) return;
    // Keep the panel open while the pointer travels from the pill into the floating panel.
    group.addEventListener('pointerenter', () => {
      if (mobile()) return;
      if (closeTimer) window.clearTimeout(closeTimer);
      closeGroups(group);
      group.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    });
    group.addEventListener('pointerleave', () => {
      if (mobile()) return;
      closeTimer = window.setTimeout(() => {
        group.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }, 360);
    });
    panel.addEventListener('pointerenter', () => {
      if (closeTimer) window.clearTimeout(closeTimer);
    });
    trigger.addEventListener('click', event => {
      if (!mobile()) return;
      event.preventDefault();
      const open = !group.classList.contains('is-open');
      closeGroups(group);
      group.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    });
    group.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        group.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });
  });
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
    menuToggle.querySelector('.sr-only')?.replaceChildren(document.createTextNode(open ? 'Close menu' : 'Open menu'));
    if (!open) closeGroups();
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    if (!mobile()) return;
    nav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    closeGroups();
  }));
  document.addEventListener('click', event => {
    if (!event.target.closest('.nav-mega-wrap')) closeGroups();
    if (mobile() && nav && !nav.contains(event.target) && !menuToggle?.contains(event.target)) {
      nav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    }
  });
  window.addEventListener('resize', () => { if (!mobile()) { nav?.classList.remove('is-open'); menuToggle?.setAttribute('aria-expanded', 'false'); closeGroups(); } });
})();
