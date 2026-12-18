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
    nodes.forEach(item => { const on = item === node; item.classList.toggle('is-selected', on); item.setAttribute('aria-pressed', String(on)); });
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
    node.setAttribute('aria-pressed','false');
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
