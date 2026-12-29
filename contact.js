
window.GV_INIT_CONTACT_FORM = function initContactForm(form, { onStatus, requireEmail = false, prefill = true } = {}) {
  const consultation = form.hasAttribute('data-consultation-form');

  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  const { name, email, phone, message } = form.elements;
  const messages = {
    ru: {
      sending: 'Отправляем сообщение…',
      success: 'Сообщение отправлено. Я свяжусь с вами.',
      error: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите на pauline@gingerconcept.com.',
      contact: 'Укажите электронную почту или телефон.',
      email: 'Укажите электронную почту.',
      invalid: 'Проверьте имя, контактные данные, описание проекта и согласие на обработку данных.',
      rateLimited: 'Слишком много попыток. Попробуйте снова через минуту.',
    },
    en: {
      sending: 'Sending your message…',
      success: 'Your message has been sent. I will be in touch.',
      error: 'The message could not be sent. Please try again or email pauline@gingerconcept.com.',
      contact: 'Enter an email address or phone number.',
      email: 'Enter your email address.',
      invalid: 'Check your name, contact details, project description and consent.',
      rateLimited: 'Too many attempts. Please try again in a minute.',
    },
  };
  const languageRoot = form.closest('[lang]') || document.documentElement;
  const language = () => languageRoot.lang === 'ru' ? 'ru' : 'en';
  let messageKey;

  function show(state, key) {
    form.dataset.state = state;
    status.dataset.state = state;
    messageKey = key;
    status.textContent = key ? messages[language()][key] : '';
    if (onStatus) onStatus(state, key);
  }

  try {
    const raw = consultation || !prefill ? null : sessionStorage.getItem('gv-contact-prefill');
    if (raw) {
      const prefill = JSON.parse(raw);
      if (prefill.name) name.value = prefill.name;
      if (prefill.message) message.value = prefill.message;
      sessionStorage.removeItem('gv-contact-prefill');
    }
  } catch {
    // The form still works when storage is disabled.
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;

    const missingContact = !email.value.trim() && (requireEmail || !phone.value.trim());
    email.setCustomValidity(missingContact ? messages[language()][requireEmail ? 'email' : 'contact'] : '');
    if (!form.reportValidity() || !name.value.trim() || !message.value.trim()) {
      show('error', missingContact ? 'contact' : 'invalid');
      return;
    }

    const data = new FormData(form);
    if (consultation) {
      for (const field of ['name', 'email', 'phone']) data.set(field, data.get(field).trim());
    }
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    show('sending', 'sending');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 429) {
        show('error', 'rateLimited');
      } else if (response.status === 400) {
        show('error', 'invalid');
      } else if (!response.ok || (await response.json()).ok !== true) {
        show('error', 'error');
      } else {
        form.reset();
        show('success', 'success');
      }
    } catch {
      show('error', 'error');
    } finally {
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });

  for (const field of [email, phone]) {
    field.addEventListener('input', () => email.setCustomValidity(''));
  }
  new MutationObserver(() => {
    if (messageKey) show(form.dataset.state, messageKey);
  }).observe(languageRoot, { attributes: true, attributeFilter: ['lang'] });
  return () => show('', undefined);
};

(() => {
  const form = document.querySelector('[data-contact-form]');
  if (form) window.GV_INIT_CONTACT_FORM(form);
})();
