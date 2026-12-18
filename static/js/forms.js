/* 11HOPES quick enquiry: validate, save the lead and prepare a WhatsApp message. */
(() => {
  'use strict';
  const form = document.querySelector('[data-inquiry-form]');
  if (!form) return;
  const status = form.querySelector('[data-form-status]');
  const fallback = form.querySelector('[data-whatsapp-fallback]');
  const submit = form.querySelector('[type="submit"]');
  const phoneNumber = '8801935932755';
  const value = name => String(form.elements[name]?.value || '').trim();
  const buildMessage = () => {
    const serviceSelect = form.elements.service;
    const service = serviceSelect?.selectedOptions?.[0]?.textContent?.trim() || value('service');
    const lines = [
      'Hello 11HOPES, I would like to start a conversation.',
      '',
      'Name: ' + value('name'),
      'Phone / WhatsApp: ' + value('phone'),
      'Email: ' + (value('email') || 'Not provided'),
      'Company / Organisation: ' + (value('company') || 'Not provided'),
      'Service Area: ' + service,
      'Budget Range: ' + (value('budget') || 'Not specified'),
      '',
      'Please contact me to discuss the next steps.'
    ];
    return lines.join('\n');
  };
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const enquiryMessage = buildMessage();
    if (form.elements.message) form.elements.message.value = enquiryMessage;
    const messageUrl = 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(enquiryMessage);
    const popup = window.open('about:blank', '_blank');
    if (fallback) {
      fallback.href = messageUrl;
      fallback.hidden = false;
    }
    if (submit) {
      submit.disabled = true;
      submit.dataset.originalText = submit.textContent;
      submit.textContent = 'Preparing your enquiry…';
    }
    if (status) status.textContent = 'Saving your details securely and preparing WhatsApp…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        credentials: 'same-origin',
        headers: {'X-Requested-With': 'XMLHttpRequest'}
      });
      const saved = response.ok && response.redirected && /success/.test(response.url);
      if (!saved) throw new Error('The enquiry could not be confirmed by the website.');
      if (status) status.textContent = 'Your enquiry is saved. WhatsApp is ready—review the message and tap Send.';
    } catch (error) {
      if (status) status.textContent = 'WhatsApp is ready. If your enquiry was not saved, please try again or contact us directly.';
    } finally {
      if (popup && !popup.closed) popup.location.href = messageUrl;
      else window.location.assign(messageUrl);
      if (submit) {
        submit.disabled = false;
        submit.textContent = submit.dataset.originalText || 'Continue with WhatsApp';
      }
    }
  });
})();
