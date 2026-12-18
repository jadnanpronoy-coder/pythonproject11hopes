/* 11HOPES project enquiry: validate, save the full brief and prepare a WhatsApp message. */
(() => {
  'use strict';
  const form = document.querySelector('[data-inquiry-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');
  const fallback = form.querySelector('[data-whatsapp-fallback]');
  const submit = form.querySelector('[type="submit"]');
  const progress = form.querySelector('[data-form-progress]');
  const progressFill = form.querySelector('[data-form-progress-fill]');
  const progressLabel = form.querySelector('[data-form-progress-label]');
  const serviceSelect = form.elements.service;
  const guidance = form.querySelector('[data-service-guidance]');
  const briefButton = form.querySelector('[data-use-suggested-brief]');
  const messageField = form.elements.message;
  const phoneNumber = String(form.dataset.whatsappNumber || '8801935932755').replace(/\D/g, '');

  const value = name => String(form.elements[name]?.value || '').trim();

  const updateProgress = () => {
    const required = [...form.querySelectorAll('[required]')].filter(field => field.name !== 'website');
    const completed = required.filter(field => field.type === 'checkbox' ? field.checked : String(field.value || '').trim().length > 0).length;
    const percent = required.length ? Math.round((completed / required.length) * 100) : 0;
    if (progress) progress.setAttribute('aria-valuenow', String(percent));
    if (progressFill) progressFill.style.width = percent + '%';
    if (progressLabel) progressLabel.textContent = completed + ' of ' + required.length + ' required details complete';
  };

  const updateServiceGuidance = serviceMap => {
    const selected = serviceMap[value('service')];
    if (!guidance) return;
    if (!selected) {
      guidance.textContent = 'Choose a service to see relevant project guidance.';
      if (briefButton) briefButton.hidden = true;
      return;
    }
    const focus = (selected.items || []).slice(0, 4).join(' · ');
    guidance.textContent = selected.desc + (focus ? ' Common project areas: ' + focus + '.' : '');
    if (briefButton) {
      briefButton.hidden = false;
      briefButton.dataset.suggestedBrief = 'I am interested in ' + selected.title + '. Our current challenge is: [describe the challenge]. The outcome we want is: ' + selected.outcome + ' Our preferred timeline is: [add your timeline].';
    }
  };

  let serviceMap = {};
  if (guidance || briefButton) {
    fetch(form.dataset.serviceGuidanceUrl || '/static/js/v4-services.json', {credentials: 'same-origin'})
      .then(response => {
        if (!response.ok) throw new Error('Service guidance is unavailable.');
        return response.json();
      })
      .then(services => {
        serviceMap = Object.fromEntries(services.map(service => [service.slug, service]));
        updateServiceGuidance(serviceMap);
      })
      .catch(() => {
        if (guidance) guidance.textContent = 'Describe the service you are interested in and the challenge you want to solve.';
      });
  }

  serviceSelect?.addEventListener('change', () => updateServiceGuidance(serviceMap));
  briefButton?.addEventListener('click', () => {
    const suggested = briefButton.dataset.suggestedBrief || '';
    if (!suggested || !messageField) return;
    messageField.value = messageField.value.trim() ? messageField.value.trim() + '\n\n' + suggested : suggested;
    messageField.dispatchEvent(new Event('input', {bubbles: true}));
    messageField.focus();
  });

  form.addEventListener('input', updateProgress);
  form.addEventListener('change', updateProgress);
  updateProgress();

  const buildMessage = () => {
    const service = serviceSelect?.selectedOptions?.[0]?.textContent?.trim() || value('service');
    return [
      'Hello 11HOPES, I found you through your website and would like to get in touch about a project.',
      '',
      'Name: ' + value('name'),
      'Phone / WhatsApp: ' + value('phone'),
      'Email: ' + (value('email') || 'Not provided'),
      'Company / Organisation: ' + (value('company') || 'Not provided'),
      'Service Area: ' + service,
      'Budget Range: ' + (value('budget') || 'Not specified'),
      'Preferred Contact Method: ' + (value('contact_method') || 'WhatsApp'),
      'Preferred Contact Time: ' + (value('preferred_time') || 'No preference specified'),
      '',
      'Project Brief:',
      value('message')
    ].join('\n');
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const enquiryMessage = buildMessage();
    const messageUrl = 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(enquiryMessage);
    const popup = window.open('about:blank', '_blank');

    if (submit) {
      submit.disabled = true;
      submit.dataset.originalText = submit.textContent;
      submit.textContent = 'Saving your enquiry…';
    }
    if (status) status.textContent = 'Saving your project details securely…';
    if (fallback) {
      fallback.href = messageUrl;
      fallback.hidden = true;
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        credentials: 'same-origin',
        headers: {'X-Requested-With': 'XMLHttpRequest'}
      });
      const saved = response.ok && response.redirected && /success/.test(response.url);
      if (!saved) throw new Error('The enquiry could not be confirmed by the website.');
      if (status) status.textContent = 'Your enquiry is saved. WhatsApp is ready—review the prepared message and tap Send.';
      if (popup && !popup.closed) popup.location.href = messageUrl;
      else window.location.assign(messageUrl);
    } catch (error) {
      if (popup && !popup.closed) popup.close();
      if (status) status.textContent = 'We could not confirm that your enquiry was saved. Please try again; you can also open the prepared WhatsApp message below.';
      if (fallback) fallback.hidden = false;
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = submit.dataset.originalText || 'Save enquiry & continue with WhatsApp';
      }
    }
  });
})();
