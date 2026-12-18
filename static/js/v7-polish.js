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


/* V12 — responsive service-universe motion and accessible detail explorer. */
(() => {
  'use strict';
  const map = document.querySelector('.orbit-map--six-five');
  if (!map || map.dataset.explorerReady === 'true') return;
  map.dataset.explorerReady = 'true';
  const section = map.closest('.hero-v4') || map.parentElement;
  const cards = new Map(Array.from(document.querySelectorAll('[data-service-card]')).map(card => [card.dataset.serviceCard, card]));
  const stage = document.createElement('section');
  stage.className = 'orbit-detail-stage';
  stage.setAttribute('aria-live', 'polite');
  stage.setAttribute('aria-label', 'Selected service details');
  stage.innerHTML = '<div class="orbit-detail-card"><div class="orbit-detail-card__empty"><span class="orbit-detail-kicker">11HOPES · SERVICE EXPLORER</span><strong>Move across a service circle to explore.</strong><p>Discover what each capability includes, the value it can bring and where to go next.</p></div></div><nav class="orbit-detail-nav" aria-label="Explore all eleven services"></nav>';
  map.insertAdjacentElement('afterend', stage);
  const cardHost = stage.querySelector('.orbit-detail-card');
  const nav = stage.querySelector('.orbit-detail-nav');
  let active = null;
  const nodes = Array.from(map.querySelectorAll('.orbit-node'));
  const make = (tag, cls, value) => { const el = document.createElement(tag); if (cls) el.className = cls; if (value !== undefined) el.textContent = value; return el; };
  const show = (node, focusNav = false) => {
    const key = node.dataset.service, source = cards.get(key);
    if (!source) return;
    active = key;
    nodes.forEach(item => { const on = item === node; item.classList.toggle('is-selected', on); if (on) item.setAttribute('aria-current','true'); else item.removeAttribute('aria-current'); });
    nav.querySelectorAll('a').forEach(link => link.classList.toggle('is-active', link.dataset.service === key));
    const top = source.querySelector('.service-card__top');
    const number = top?.querySelector('.service-card__number')?.textContent || '';
    const icon = top?.querySelector('.service-card__icon')?.textContent || '✳';
    const kicker = source.querySelector('.eyebrow')?.textContent || '11HOPES SOLUTION';
    const title = source.querySelector('h3')?.textContent || node.querySelector('.orbit-node__name')?.textContent || '11HOPES service';
    const desc = source.querySelector('.service-card__desc')?.textContent || '';
    const includes = Array.from(source.querySelectorAll('.service-card__details li')).map(li => li.textContent);
    const outcome = source.querySelector('.service-card__outcome p')?.textContent || '';
    const href = source.querySelector('a.text-link')?.getAttribute('href') || node.getAttribute('href');
    const fragment = document.createDocumentFragment();
    const head = make('div','orbit-detail-card__head');
    head.append(make('span','orbit-detail-kicker', '11HOPES · '+number));
    head.append(make('span','orbit-detail-card__icon',icon));
    const copy = make('div','orbit-detail-card__copy');
    copy.append(make('p','orbit-detail-card__eyebrow',kicker),make('h3','',title),make('p','orbit-detail-card__description',desc));
    const content = make('div','orbit-detail-card__content');
    const listWrap = make('div','orbit-detail-card__includes');
    listWrap.append(make('h4','','WHAT’S INCLUDED'));
    const list = make('ul');
    includes.forEach(item => list.append(make('li','',item)));
    listWrap.append(list);
    const value = make('aside','orbit-detail-card__value');
    value.append(make('span','','THE BUSINESS VALUE'),make('p','',outcome));
    content.append(listWrap,value);
    const link = make('a','orbit-detail-card__cta','Explore full solution ↗');
    link.href = href;
    fragment.append(head,copy,content,link);
    cardHost.replaceChildren(fragment);
    cardHost.classList.remove('is-entering');
    void cardHost.offsetWidth;
    cardHost.classList.add('is-entering');
    stage.classList.add('has-selection');
    if (focusNav) link.focus({preventScroll:true});
  };
  nodes.forEach((node,index) => {
    node.style.setProperty('--node-index',index);
    node.removeAttribute('aria-pressed');
    node.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(node); });
    node.addEventListener('focus', () => show(node));
    node.addEventListener('click', event => {
      if (window.matchMedia('(hover: none)').matches) { event.preventDefault(); show(node); }
    });
    const item = make('a','orbit-detail-nav__item');
    item.href = node.href;
    item.dataset.service = node.dataset.service;
    item.append(make('span','orbit-detail-nav__number',String(index+1).padStart(2,'0')),make('span','orbit-detail-nav__label',node.querySelector('.orbit-node__name')?.textContent || 'Service'));
    item.addEventListener('pointerenter', () => show(node));
    item.addEventListener('focus', () => show(node));
    nav.append(item);
  });
  if (nodes.length) show(nodes[0]);
  if (section) section.classList.add('has-service-explorer');
})();


/* V13 — touch-first 3D service planet: drag X/Y, wheel/pinch Z, select to explore. */
(() => {
  'use strict';
  const map = document.querySelector('.orbit-map--six-five');
  if (!map || map.dataset.orbit3dReady === 'true') return;
  map.dataset.orbit3dReady = 'true';
  const nodes = Array.from(map.querySelectorAll('.orbit-node'));
  if (!nodes.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer:fine)').matches;
  let yaw = -90, pitch = -7, zoom = 1, dragging = false, moved = false;
  let startX = 0, startY = 0, lastX = 0, lastY = 0, lastTap = '', lastTapAt = 0;
  let autoFrame = 0, lastFrame = 0, suppressClickUntil = 0;
  map.classList.add('orbit-map--3d');
  map.setAttribute('role', 'group');
  map.setAttribute('aria-roledescription', 'interactive three-dimensional service orbit');
  map.setAttribute('aria-label', 'Drag to rotate the eleven service spheres. Use arrow keys to rotate and the mouse wheel to zoom.');
  map.setAttribute('tabindex', '0');
  map.style.touchAction = 'none';
  const render = () => {
    const rect = map.getBoundingClientRect();
    const radiusX = Math.max(110, Math.min(rect.width * (rect.width < 760 ? .42 : .405), 520));
    const radiusY = Math.max(100, Math.min(rect.height * (rect.width < 760 ? .40 : .34), 190));
    const depth = Math.min(radiusX * .42, 175);
    nodes.forEach((node, index) => {
      const angle = (index / nodes.length) * Math.PI * 2 + yaw * Math.PI / 180;
      const x = Math.cos(angle) * radiusX;
      const y = Math.sin(angle) * radiusY;
      const z = Math.sin(angle) * depth;
      const scale = .84 + ((z + depth) / (2 * depth)) * .2;
      const tilt = Math.cos(angle) * 7;
      node.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateY(${tilt}deg) scale(${scale})`;
      node.style.zIndex = String(Math.round(20 + z));
      node.style.setProperty('--sphere-depth', String(scale));
      node.setAttribute('aria-label', `Service ${String(index+1).padStart(2,'0')}: ${node.querySelector('.orbit-node__name')?.textContent || '11HOPES service'}. Select to open details.`);
    });
    map.style.setProperty('--orbit-pitch', pitch + 'deg');
    map.style.setProperty('--orbit-zoom', zoom);
  };
  const rotate = (dx, dy) => {
    yaw += dx * .42;
    pitch = Math.max(-32, Math.min(32, pitch + dy * .34));
    render();
  };
  const stopAuto = () => { if (autoFrame) cancelAnimationFrame(autoFrame); autoFrame = 0; };
  const auto = timestamp => {
    if (!lastFrame) lastFrame = timestamp;
    const delta = Math.min(40, timestamp - lastFrame);
    lastFrame = timestamp;
    if (!dragging && !document.hidden && !map.matches(':hover') && !map.contains(document.activeElement)) {
      yaw += delta * .0028;
      render();
    }
    autoFrame = requestAnimationFrame(auto);
  };
  const begin = event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true; moved = false; startX = lastX = event.clientX; startY = lastY = event.clientY;
    map.classList.add('is-dragging');
    stopAuto();
    try { map.setPointerCapture(event.pointerId); } catch (_) {}
  };
  const move = event => {
    if (!dragging) return;
    const dx = event.clientX - lastX, dy = event.clientY - lastY;
    if (Math.abs(event.clientX-startX) + Math.abs(event.clientY-startY) > 7) moved = true;
    if (moved) {
      if (event.pointerType === 'touch') event.preventDefault();
      rotate(dx, dy);
    }
    lastX = event.clientX; lastY = event.clientY;
  };
  const end = event => {
    if (!dragging) return;
    dragging = false;
    map.classList.remove('is-dragging');
    if (moved) suppressClickUntil = Date.now() + 420;
    try { if (map.hasPointerCapture(event.pointerId)) map.releasePointerCapture(event.pointerId); } catch (_) {}
    if (!reduce) { lastFrame = 0; autoFrame = requestAnimationFrame(auto); }
  };
  map.addEventListener('pointerdown', begin);
  map.addEventListener('pointermove', move, {passive:false});
  map.addEventListener('pointerup', end);
  map.addEventListener('pointercancel', end);
  map.addEventListener('lostpointercapture', () => { dragging = false; map.classList.remove('is-dragging'); });
  map.addEventListener('wheel', event => {
    event.preventDefault();
    zoom = Math.max(.78, Math.min(1.24, zoom + (event.deltaY < 0 ? .045 : -.045)));
    render();
  }, {passive:false});
  map.addEventListener('keydown', event => {
    const amount = event.shiftKey ? 18 : 9;
    if (event.key === 'ArrowLeft') { event.preventDefault(); rotate(amount,0); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); rotate(-amount,0); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); rotate(0,-amount); }
    else if (event.key === 'ArrowDown') { event.preventDefault(); rotate(0,amount); }
    else if (event.key === '+' || event.key === '=') { event.preventDefault(); zoom=Math.min(1.24,zoom+.05);render(); }
    else if (event.key === '-') { event.preventDefault(); zoom=Math.max(.78,zoom-.05);render(); }
  });
  nodes.forEach(node => {
    node.addEventListener('click', event => {
      if (Date.now() < suppressClickUntil) { event.preventDefault(); event.stopImmediatePropagation(); return; }
      if (event.pointerType === 'touch' || !finePointer) {
        const key = node.dataset.service, now = Date.now();
        if (lastTap === key && now - lastTapAt < 1800) { lastTap=''; return; }
        event.preventDefault();
        lastTap = key; lastTapAt = now;
        node.dispatchEvent(new CustomEvent('service:reveal', {bubbles:true}));
      }
    }, true);
    node.addEventListener('service:reveal', () => {
      const stage = map.parentElement?.querySelector('.orbit-detail-stage');
      stage?.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'});
    });
  });
  const reset = document.createElement('div');
  reset.className = 'orbit-3d-controls';
  reset.innerHTML = '<span>DRAG TO ROTATE</span><button type="button" data-orbit-reset aria-label="Reset service orbit">Reset view ↺</button><span>SCROLL TO ZOOM</span>';
  map.insertAdjacentElement('afterend', reset);
  reset.querySelector('[data-orbit-reset]').addEventListener('click', () => {yaw=-90;pitch=-7;zoom=1;render();});
  render();
  window.addEventListener('resize', render, {passive:true});
  if (!reduce) autoFrame = requestAnimationFrame(auto);
})();
