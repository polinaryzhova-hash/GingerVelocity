
(() => {
function createConfirmation(form, { copy, hide = [] }) {
  const dialog = form.closest('dialog');
  const originalTitle = dialog?.getAttribute('aria-labelledby');
  const hiddenOnSuccess = [form, document.getElementById(originalTitle), ...hide].filter(Boolean);

  if (!document.getElementById('gv-contact-confirmation-style')) {
    const style = document.createElement('style');
    style.id = 'gv-contact-confirmation-style';
    style.textContent = `
.gv-confirmation-hidden, .gv-contact-confirmation[hidden] { display: none !important; }
.contact-form-wrap:has(.gv-contact-confirmation:not([hidden])) { grid-column: 1 / -1; }
.gv-contact-confirmation {
  max-width: 38rem;
  font: 400 16px/1.55 'IBM Plex Sans', Arial, sans-serif;
  overflow-wrap: anywhere;
}
.gv-contact-confirmation h2, #contact .gv-contact-confirmation h2 {
  margin: 0 0 14px;
  font: 400 clamp(24px, 4.5vw, 34px)/1.17 'Lora', Georgia, serif;
}
.gv-contact-confirmation p, #contact .gv-contact-confirmation p {
  margin: 0 0 12px;
  color: inherit;
  font: inherit;
}
.gv-contact-confirmation [data-confirmation-signature] { font-weight: 600; }
.gv-contact-confirmation h2:focus { outline: none !important; }
.gv-confirmation-actions { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; margin-top: 20px; }
.gv-confirmation-actions button { font: inherit; cursor: pointer; }
.gv-confirmation-actions [data-confirmation-return] { padding: 9px 14px; border: 0; background: #963f21; color: #fff; }
.gv-confirmation-actions [data-confirmation-language] { border: 0; padding: 8px 0; background: none; color: #963f21; text-decoration: underline; }
`;
    document.head.append(style);
  }

  const panel = document.createElement('section');
  panel.className = 'gv-contact-confirmation';
  panel.hidden = true;
  panel.innerHTML = `
    <h2 tabindex="-1"></h2>
    <p data-confirmation-letter></p>
    <p><span data-confirmation-wish></span><br><span data-confirmation-signature></span></p>
  `;
  const heading = panel.querySelector('h2');
  heading.id = originalTitle ? originalTitle + '-confirmation' : 'gv-inline-contact-confirmation';
  const letter = panel.querySelector('[data-confirmation-letter]');
  const wish = panel.querySelector('[data-confirmation-wish]');
  const signature = panel.querySelector('[data-confirmation-signature]');
  let back;
  let languageButton;
  if (dialog) {
    const actions = document.createElement('div');
    actions.className = 'gv-confirmation-actions';
    actions.innerHTML = '<button type="button" data-confirmation-return></button>';
    back = actions.firstElementChild;
    back.addEventListener('click', () => dialog.close());
    if (!dialog.querySelector('[data-lead-language]')) {
      languageButton = document.createElement('button');
      languageButton.type = 'button';
      languageButton.dataset.confirmationLanguage = '';
      languageButton.addEventListener('click', () => document.querySelector('#lang, #calculatorLang').click());
      actions.append(languageButton);
    }
    panel.append(actions);
  }
  form.after(panel);

  return function renderConfirmation(success) {
    const changed = panel.hidden === success;
    if (changed) {
      panel.hidden = !success;
      hiddenOnSuccess.forEach(node => node.classList.toggle('gv-confirmation-hidden', success));
      if (dialog) dialog.setAttribute('aria-labelledby', success ? heading.id : originalTitle);
    }
    if (!success) return;

    const lang = document.documentElement.lang === 'ru' ? 'ru' : 'en';
    const ru = lang === 'ru';
    panel.lang = lang;
    [heading.textContent, letter.textContent] = copy[lang]();
    wish.textContent = ru ? 'Желаю вам хорошего дня!' : 'Have a lovely day!';
    signature.textContent = ru ? 'Полина' : 'Pauline';
    if (back) back.textContent = ru ? 'Вернуться на сайт' : 'Back to the website';
    if (languageButton) {
      languageButton.lang = ru ? 'en' : 'ru';
      languageButton.textContent = ru ? 'English' : 'Русский';
    }
    if (changed) {
      if (dialog) dialog.scrollTop = 0;
      heading.focus({ preventScroll: true });
    }
  };
}

window.GV_INIT_CONTACT_FORM = function initContactForm(form, { onStatus, requireEmail = false, prefill = true, confirmation } = {}) {
  const consultation = form.hasAttribute('data-consultation-form');

  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('[type="submit"]');
  const { name, email, phone, message } = form.elements;
  const messages = {
    ru: {
      sending: 'Отправляем сообщение…',
      error: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите на pauline@gingerconcept.com.',
      contact: 'Укажите электронную почту или телефон.',
      email: 'Укажите электронную почту.',
      invalid: 'Проверьте имя, контактные данные, описание проекта и согласие на обработку данных.',
      rateLimited: 'Слишком много попыток. Попробуйте снова через минуту.',
    },
    en: {
      sending: 'Sending your message…',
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
  const renderConfirmation = confirmation ? createConfirmation(form, confirmation) : null;

  function show(state, key) {
    form.dataset.state = state;
    status.dataset.state = state;
    messageKey = key;
    status.textContent = messages[language()][key] || '';
    if (onStatus) onStatus(state, key);
    renderConfirmation?.(state === 'success');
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
})();

(() => {
  const form = document.querySelector('[data-contact-form]');
  if (form) window.GV_INIT_CONTACT_FORM(form);
})();
