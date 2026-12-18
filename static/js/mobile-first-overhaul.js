/* 11HOPES mobile-first navigation and content safety layer. */
(() => {
  'use strict';
  const header = document.querySelector('.global-header');
  const nav = document.querySelector('#primary-navigation');
  const toggle = document.querySelector('.mobile-menu-toggle');
  if (!header || !nav || !toggle) return;

  const mobile = () => window.matchMedia('(max-width: 820px)').matches;
  const groups = [...nav.querySelectorAll('.nav-mega-wrap')];
  const closeGroups = (except = null) => groups.forEach(group => {
    if (group === except) return;
    group.classList.remove('is-open');
    group.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
  });
  const setMenu = (open, {returnFocus = false} = {}) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    nav.classList.toggle('is-open', open && mobile());
    nav.setAttribute('aria-hidden', String(!open && mobile()));
    document.body.classList.toggle('mobile-navigation-open', open && mobile());
    if (!open) closeGroups();
    if (returnFocus) toggle.focus({preventScroll: true});
  };

  // Keep the primary action reachable inside the mobile panel.
  if (!nav.querySelector('.mobile-nav-cta')) {
    const source = header.querySelector('.header-cta');
    if (source) {
      const cta = source.cloneNode(true);
      cta.className = 'mobile-nav-cta';
      cta.innerHTML = 'Start a conversation <span aria-hidden="true">↗</span>';
      cta.removeAttribute('aria-label');
      nav.appendChild(cta);
    }
  }

  toggle.addEventListener('click', event => {
    event.preventDefault();
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  groups.forEach(group => {
    const trigger = group.querySelector('.nav-dropdown-trigger');
    const panel = group.querySelector('.nav-mega');
    if (!trigger || !panel) return;
    let closeTimer;
    group.addEventListener('pointerenter', () => {
      if (mobile()) return;
      clearTimeout(closeTimer);
      closeGroups(group);
      group.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    });
    group.addEventListener('pointerleave', () => {
      if (mobile()) return;
      closeTimer = window.setTimeout(() => {
        group.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }, 160);
    });
    panel.addEventListener('pointerenter', () => clearTimeout(closeTimer));
    trigger.addEventListener('click', event => {
      if (!mobile()) return;
      event.preventDefault();
      const open = !group.classList.contains('is-open');
      closeGroups(group);
      group.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    });
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    if (mobile() && !link.classList.contains('nav-dropdown-trigger')) setMenu(false);
  }));

  document.addEventListener('pointerdown', event => {
    if (!mobile() || !nav.classList.contains('is-open')) return;
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openGroup = nav.querySelector('.nav-mega-wrap.is-open');
    if (openGroup) {
      closeGroups();
      openGroup.querySelector('.nav-dropdown-trigger')?.focus({preventScroll: true});
    } else if (nav.classList.contains('is-open')) {
      setMenu(false, {returnFocus: true});
    }
  });
  window.addEventListener('resize', () => {
    if (!mobile()) {
      nav.classList.remove('is-open');
      nav.removeAttribute('aria-hidden');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      document.body.classList.remove('mobile-navigation-open');
      closeGroups();
    } else {
      nav.setAttribute('aria-hidden', String(toggle.getAttribute('aria-expanded') !== 'true'));
    }
  }, {passive: true});

  // Essential homepage content is never gated behind WebGL or a reveal observer.
  const makeContentSafe = () => {
    document.querySelectorAll('.service-card').forEach(card => {
      card.classList.add('is-card-visible', 'is-in-view', 'is-visible');
      card.style.removeProperty('opacity');
      card.style.removeProperty('visibility');
    });
    if (mobile()) {
      document.querySelectorAll('.page-shell [data-reveal], .page-shell .reveal').forEach(node => {
        node.classList.add('is-visible', 'is-in-view');
      });
    }
  };
  makeContentSafe();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', makeContentSafe, {once: true});
  }
})();
