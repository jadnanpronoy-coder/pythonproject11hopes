/* 11HOPES guided enquiry form — live service guidance and completion feedback. */
(() => {
  'use strict';
  const form = document.querySelector('[data-inquiry-form]');
  if (!form) return;
  const service = form.querySelector('[data-service-select]');
  const message = form.querySelector('[data-project-message]');
  const title = form.querySelector('[data-service-title]');
  const description = form.querySelector('[data-service-description]');
  const promptButton = form.querySelector('[data-fill-prompt]');
  const fill = form.querySelector('[data-progress-fill]');
  const track = form.querySelector('[data-progress-track]');
  const label = form.querySelector('[data-progress-label]');
  const guidance = {
    'business-management-erp': ['Business Management & ERP', 'Which business processes do you want to connect—sales, inventory, HR, finance or reporting?', 'We want to improve our business operations with a connected ERP system. Our current process is… The main challenges are… The outcomes we need are…'],
    'customer-experience-crm': ['Customer Experience & CRM', 'Tell us how you capture leads, manage customer conversations and follow up today.', 'We want to improve our customer experience and CRM process. Our current lead/customer workflow is… We need help with… Our expected outcome is…'],
    'ecommerce-logistics': ['E-commerce & Logistics', 'Describe your store, order volume, delivery process, courier workflow or return requirements.', 'We need an e-commerce and logistics solution for… Our current order and delivery process is… The problems we want to solve are…'],
    'fintech-payment-solutions': ['Fintech & Payment Solutions', 'Tell us which payment methods, gateways, checkout or reconciliation workflows you need to connect.', 'We need payment integration for… Our preferred payment methods/providers are… We want to connect payments with…'],
    'web-app-development': ['Web & App Development', 'What are you building—a corporate website, customer portal, dashboard, web app or mobile app?', 'We want to build a website or application for… The key users are… The main features should include… Our target timeline is…'],
    'software-product-development': ['Software & Product Development', 'Describe your software idea, target users, key features and any integrations or platform requirements.', 'We want to develop a software product for… The target users are… The core features are… We need guidance on…'],
    'digital-marketing-growth': ['Digital Marketing & Growth', 'Share your industry, target audience, channels, campaign goals and current marketing challenges.', 'We want to grow our business through digital marketing. Our products/services are… Our target audience is… Our goals are… Our current channels are…'],
    'marketing-automation-communication': ['Marketing Automation & Communication', 'Which communication channels and follow-up tasks should be automated? Mention consent and current tools if relevant.', 'We want to automate customer communication using… Our current tools are… The messages or workflows to automate are…'],
    'creative-media-production': ['Creative & Media Production', 'Tell us what creative assets you need—brand identity, social media design, product visuals, video or motion graphics.', 'We need creative and media support for… The deliverables we need are… Our brand style/reference is…'],
    'ai-data-business-intelligence': ['AI, Data & Business Intelligence', 'What data do you have, which decisions do you want to improve and what reporting or AI workflow would help?', 'We want to use data or AI to improve… Our available data sources are… The reports, dashboards or workflows we need are…'],
    'it-consulting-digital-transformation': ['IT Consulting & Digital Transformation', 'Describe your current systems, technology decisions, integrations or processes that need a practical roadmap.', 'We need IT consulting or digital transformation support for… Our current systems are… The main concerns are… The outcome we want is…'],
    'not-sure': ['Let’s shape the brief together', 'You do not need to know the exact service. Describe your business and the problem you want to solve.', 'Our business is… The challenge we are facing is… We would like help exploring possible solutions for…']
  };
  const updateGuidance = () => {
    const item = guidance[service?.value] || null;
    if (title) title.textContent = item ? item[0] : 'Not sure where to begin?';
    if (description) description.textContent = item ? item[1] : 'Choose a service area and we’ll show you a few useful prompts to help shape your brief.';
    if (promptButton) promptButton.disabled = !item;
    if (promptButton) promptButton.textContent = item ? 'Use suggested brief' : 'Choose a service first';
    if (form.querySelector('[data-service-guidance]')) form.querySelector('[data-service-guidance]').dataset.selected = service?.value || '';
  };
  const updateProgress = () => {
    const required = [...form.querySelectorAll('[required]')].filter(el => el.type !== 'hidden' && el.name !== 'website');
    const complete = required.filter(el => el.type === 'checkbox' ? el.checked : String(el.value || '').trim().length > 0).length;
    const percent = required.length ? Math.round((complete / required.length) * 100) : 0;
    if (fill) fill.style.width = percent + '%';
    if (label) label.textContent = percent + '% complete';
    if (track) track.setAttribute('aria-valuenow', String(percent));
  };
  service?.addEventListener('change', () => { updateGuidance(); updateProgress(); });
  promptButton?.addEventListener('click', () => {
    const item = guidance[service?.value];
    if (!item || !message) return;
    if (!message.value.trim()) message.value = item[2];
    else message.value = message.value.trim() + '\\n\\n' + item[2];
    message.focus();
    updateProgress();
    message.dispatchEvent(new Event('input', { bubbles: true }));
  });
  form.addEventListener('input', updateProgress);
  form.addEventListener('change', updateProgress);
  updateGuidance();
  updateProgress();
})();