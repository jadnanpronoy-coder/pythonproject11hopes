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


/* V14 — user-controlled twin-axis 3D service orbits with compact hover cards. */
(() => {
  'use strict';
  const map = document.querySelector('.orbit-map--six-five');
  if (!map || map.dataset.orbitV14Ready === 'true') return;
  const nodes = Array.from(map.querySelectorAll('.orbit-node'));
  if (nodes.length !== 11) return;
  map.dataset.orbitV14Ready = 'true';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let yaw = -34, pitch = 8, zoom = 1, dragging = false, moved = false, captureTarget = null;
  let startX = 0, startY = 0, lastX = 0, lastY = 0, lastTap = '', lastTapAt = 0;
  let suppressClickUntil = 0;
  map.classList.add('orbit-map--twin-axis');
  map.setAttribute('role', 'group');
  map.setAttribute('aria-roledescription', 'interactive three-dimensional service orbits');
  map.setAttribute('aria-label', 'Eleven service spheres on two intersecting orbits. Drag to rotate. Scroll or use controls to zoom.');
  map.setAttribute('tabindex', '0');
  map.innerHTML = '';

  const universe = document.createElement('div');
  universe.className = 'orbit-universe';
  const orbitX = document.createElement('div');
  orbitX.className = 'orbit-ring orbit-ring--x';
  orbitX.setAttribute('aria-hidden', 'true');
  const orbitY = document.createElement('div');
  orbitY.className = 'orbit-ring orbit-ring--y';
  orbitY.setAttribute('aria-hidden', 'true');
  universe.append(orbitX, orbitY);

  const tooltip = document.createElement('aside');
  tooltip.className = 'orbit-hover-card';
  tooltip.setAttribute('aria-live', 'polite');
  tooltip.setAttribute('aria-hidden', 'true');
  tooltip.innerHTML = '<span class="orbit-hover-card__eyebrow">11HOPES · SERVICE</span><strong class="orbit-hover-card__title"></strong><p class="orbit-hover-card__description"></p><a class="orbit-hover-card__link">Explore service ↗</a>';
  let tooltipPinned = false;
  let hideTimer = 0;

  const sourceCards = new Map(Array.from(document.querySelectorAll('[data-service-card]')).map(card => [card.dataset.serviceCard, card]));
  const makeSphere = (node, index) => {
    node.classList.add('orbit-sphere');
    node.style.setProperty('--sphere-index', String(index));
    node.removeAttribute('aria-pressed');
    universe.appendChild(node);
  };
  nodes.forEach(makeSphere);
  map.append(universe, tooltip);

  const showCard = node => {
    const source = sourceCards.get(node.dataset.service);
    if (!source) return;
    const title = source.querySelector('h3')?.textContent?.trim() || node.querySelector('.orbit-node__name')?.textContent?.trim() || '11HOPES Service';
    const desc = source.querySelector('.service-card__desc')?.textContent?.trim() || 'Explore this 11HOPES capability and discover how it can support your business.';
    const link = tooltip.querySelector('.orbit-hover-card__link');
    tooltip.querySelector('.orbit-hover-card__title').textContent = title;
    tooltip.querySelector('.orbit-hover-card__description').textContent = desc.length > 118 ? desc.slice(0, 115).trimEnd() + '…' : desc;
    link.href = node.href;
    tooltip.classList.add('is-visible');
    tooltip.setAttribute('aria-hidden', 'false');
    nodes.forEach(item => item.classList.toggle('is-focused', item === node));
  };
  const hideCard = () => {
    if (tooltipPinned) return;
    tooltip.classList.remove('is-visible');
    tooltip.setAttribute('aria-hidden', 'true');
    nodes.forEach(item => item.classList.remove('is-focused'));
  };
  const scheduleHide = () => {
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(hideCard, 160);
  };

  nodes.forEach(node => {
    node.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') {
        window.clearTimeout(hideTimer);
        tooltipPinned = false;
        showCard(node);
      }
    });
    node.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch') scheduleHide();
    });
    node.addEventListener('focus', () => { tooltipPinned = false; showCard(node); });
    node.addEventListener('blur', scheduleHide);
    node.addEventListener('click', event => {
      if (Date.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (window.matchMedia('(hover: none)').matches) {
        const key = node.dataset.service;
        const now = Date.now();
        if (lastTap === key && now - lastTapAt < 1700) {
          tooltipPinned = false;
          return;
        }
        event.preventDefault();
        lastTap = key;
        lastTapAt = now;
        tooltipPinned = true;
        showCard(node);
      }
    }, true);
  });
  tooltip.addEventListener('pointerenter', () => window.clearTimeout(hideTimer));
  tooltip.addEventListener('pointerleave', scheduleHide);
  tooltip.querySelector('.orbit-hover-card__link').addEventListener('click', () => { tooltipPinned = false; });

  const render = () => {
    const rect = map.getBoundingClientRect();
    const mobile = rect.width < 680;
    const sphere = mobile ? (rect.width < 390 ? 66 : 72) : 112;
    const rx = Math.max(104, Math.min(rect.width * (mobile ? .365 : .30), 340));
    const ry = Math.max(130, Math.min(rect.height * (mobile ? .335 : .31), 190));
    const depth = Math.max(64, Math.min(rect.width * (mobile ? .17 : .145), 164));
    const centerOffset = mobile ? 16 : 22;

    nodes.forEach((node, index) => {
      const isXOrbit = index >= 6;
      const orbitIndex = isXOrbit ? index - 6 : index;
      const count = isXOrbit ? 5 : 6;
      const angle = (orbitIndex / count) * Math.PI * 2 + (isXOrbit ? .48 : -.12);
      let x, y, z;
      if (isXOrbit) {
        // Five spheres orbit around the X axis (the Y-Z plane).
        x = -centerOffset + Math.sin(angle) * depth * .22;
        y = Math.cos(angle) * ry;
        z = Math.sin(angle) * depth;
      } else {
        // Six spheres orbit around the Y axis (the X-Z plane).
        x = Math.cos(angle) * rx;
        y = centerOffset + Math.sin(angle) * depth * .16;
        z = Math.sin(angle) * depth;
      }
      const depthScale = .88 + ((z + depth) / (2 * depth)) * .14;
      node.style.width = sphere + 'px';
      node.style.height = sphere + 'px';
      node.style.zIndex = String(Math.round(30 + z));
      node.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) scale(' + depthScale.toFixed(3) + ')';
      node.setAttribute('aria-label', 'Service ' + String(index + 1).padStart(2, '0') + ': ' + (node.querySelector('.orbit-node__name')?.textContent || '11HOPES service') + '. Hover or focus for details; select to open.');
    });

    orbitX.style.width = (ry * 2 + 36) + 'px';
    orbitX.style.height = (depth * 2 + 36) + 'px';
    orbitY.style.width = (rx * 2 + 36) + 'px';
    orbitY.style.height = (depth * 2 + 36) + 'px';
    universe.style.transform = 'translate(-50%,-50%) rotateX(' + pitch + 'deg) rotateY(' + yaw + 'deg) scale(' + zoom + ')';
  };

  const rotate = (dx, dy) => {
    yaw += dx * .42;
    pitch = Math.max(-48, Math.min(48, pitch - dy * .34));
    render();
  };
  const begin = event => {
    if (event.target.closest('.orbit-hover-card')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true;
    moved = false;
    startX = lastX = event.clientX;
    startY = lastY = event.clientY;
    map.classList.add('is-dragging');
    captureTarget = event.target.closest('.orbit-node') || map;
    try { captureTarget.setPointerCapture(event.pointerId); } catch (_) {}
  };
  const move = event => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY) > 6) moved = true;
    if (moved) {
      if (event.pointerType === 'touch') event.preventDefault();
      rotate(dx, dy);
    }
    lastX = event.clientX;
    lastY = event.clientY;
  };
  const end = event => {
    if (!dragging) return;
    dragging = false;
    map.classList.remove('is-dragging');
    if (moved) suppressClickUntil = Date.now() + 380;
    try { if (captureTarget?.hasPointerCapture(event.pointerId)) captureTarget.releasePointerCapture(event.pointerId); } catch (_) {}
    captureTarget = null;
  };
  map.addEventListener('pointerdown', begin);
  map.addEventListener('pointermove', move, { passive: false });
  map.addEventListener('pointerup', end);
  map.addEventListener('pointercancel', end);
  map.addEventListener('lostpointercapture', () => { dragging = false; map.classList.remove('is-dragging'); });
  map.addEventListener('wheel', event => {
    event.preventDefault();
    zoom = Math.max(.72, Math.min(1.2, zoom + (event.deltaY < 0 ? .045 : -.045)));
    render();
  }, { passive: false });
  map.addEventListener('keydown', event => {
    const step = event.shiftKey ? 18 : 10;
    if (event.key === 'ArrowLeft') { event.preventDefault(); rotate(step, 0); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); rotate(-step, 0); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); rotate(0, -step); }
    else if (event.key === 'ArrowDown') { event.preventDefault(); rotate(0, step); }
    else if (event.key === '+' || event.key === '=') { event.preventDefault(); zoom = Math.min(1.2, zoom + .05); render(); }
    else if (event.key === '-') { event.preventDefault(); zoom = Math.max(.72, zoom - .05); render(); }
    else if (event.key === 'Escape') { tooltipPinned = false; hideCard(); }
  });

  const controls = document.createElement('div');
  controls.className = 'orbit-3d-controls orbit-3d-controls--compact';
  controls.innerHTML = '<span>DRAG · ROTATE</span><button type="button" data-zoom-out aria-label="Zoom out">−</button><button type="button" data-orbit-reset aria-label="Reset orbit view">RESET</button><button type="button" data-zoom-in aria-label="Zoom in">+</button>';
  map.insertAdjacentElement('afterend', controls);
  controls.querySelector('[data-orbit-reset]').addEventListener('click', () => { yaw = -34; pitch = 8; zoom = 1; render(); });
  controls.querySelector('[data-zoom-in]').addEventListener('click', () => { zoom = Math.min(1.2, zoom + .08); render(); });
  controls.querySelector('[data-zoom-out]').addEventListener('click', () => { zoom = Math.max(.72, zoom - .08); render(); });

  render();
  window.addEventListener('resize', render, { passive: true });
  if (reduced) map.classList.add('motion-reduced');
})();
