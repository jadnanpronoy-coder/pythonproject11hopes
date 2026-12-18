/* 11HOPES site-wide Bengali translation layer. English is the server-rendered default. */
(() => {
  'use strict';
  const isBangla = document.documentElement.lang.toLowerCase().startsWith('bn');
  if (!isBangla) return;
  const normalize = value => String(value || '').replace(/\\s+/g, ' ').trim();
  const excluded = 'script,style,noscript,svg,code,pre,textarea,input,select,option,.brand,.footer-brand img,.intro-logo';
  const translate = (root, dictionary) => {
    const blockSelector = 'h1,h2,h3,h4,p,li,summary,label';
    const blocks = [];
    if (root.nodeType === Node.ELEMENT_NODE && root.matches(blockSelector)) blocks.push(root);
    if (root.querySelectorAll) blocks.push(...root.querySelectorAll(blockSelector));
    blocks.forEach(el => {
      if (el.closest(excluded) || el.querySelector('img,svg,input,textarea,select,a,button')) return;
      const translated = dictionary[normalize(el.textContent)];
      if (translated) el.textContent = translated;
    });
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest(excluded)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const original = normalize(node.nodeValue);
      const translated = dictionary[original];
      if (!translated) return;
      const leading = (node.nodeValue.match(/^\\s*/) || [''])[0];
      const trailing = (node.nodeValue.match(/\\s*$/) || [''])[0];
      node.nodeValue = leading + translated + trailing;
    });
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
      ['placeholder','aria-label','title'].forEach(attr => {
        const value = el.getAttribute(attr);
        if (value && dictionary[normalize(value)]) el.setAttribute(attr, dictionary[normalize(value)]);
      });
    });
    root.querySelectorAll('input[type="submit"],input[type="button"]').forEach(el => {
      if (dictionary[normalize(el.value)]) el.value = dictionary[normalize(el.value)];
    });
  };
  fetch('/static/i18n/bn.json', { cache: 'force-cache' })
    .then(response => { if (!response.ok) throw new Error('Bengali dictionary unavailable'); return response.json(); })
    .then(dictionary => {
      translate(document.body, dictionary);
      if (dictionary[normalize(document.title)]) document.title = dictionary[normalize(document.title)];
      const observer = new MutationObserver(records => records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) {
            const value = normalize(node.nodeValue);
            if (dictionary[value] && node.parentElement && !node.parentElement.closest(excluded)) node.nodeValue = dictionary[value];
          } else if (node.nodeType === Node.ELEMENT_NODE) translate(node, dictionary);
        });
      }));
      observer.observe(document.body, { childList: true, subtree: true });
    })
    .catch(error => console.warn('11HOPES translation could not be loaded:', error));
})();
