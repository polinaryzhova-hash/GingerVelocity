
(() => {
  const form = document.querySelector('[data-contact-form]');
  const status = form?.querySelector('[data-form-status]');
  const submit = form?.querySelector('[type="submit"]');
  const fields = form?.elements;
  const name = fields?.namedItem('name');
  const email = fields?.namedItem('email');
  const phone = fields?.namedItem('phone');
  const message = fields?.namedItem('message');
  const prefillKey = 'gv-contact-prefill';
  const messages = {
    ru: {
      sending: 'Отправляем сообщение…',
      success: 'Сообщение отправлено. Я свяжусь с вами.',
      error: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите на pauline@gingerconcept.com.',
      contact: 'Укажите электронную почту или телефон.',
      invalid: 'Проверьте имя, контактные данные, описание проекта и согласие на обработку данных.',
      rateLimited: 'Слишком много попыток. Попробуйте снова через минуту.',
    },
    en: {
      sending: 'Sending your message…',
      success: 'Your message has been sent. I will be in touch.',
      error: 'The message could not be sent. Please try again or email pauline@gingerconcept.com.',
      contact: 'Enter an email address or phone number.',
      invalid: 'Check your name, contact details, project description and consent.',
      rateLimited: 'Too many attempts. Please try again in a minute.',
    },
  };
  const language = () => document.documentElement.lang === 'ru' ? 'ru' : 'en';
  let messageKey;

  function openContact(prefill = {}) {
    const payload = {
      name: typeof prefill.name === 'string' ? prefill.name : '',
      subject: typeof prefill.subject === 'string' ? prefill.subject.trim() : '',
      message: typeof prefill.message === 'string' ? prefill.message.trim() : '',
      lang: prefill.lang === 'ru' ? 'ru' : 'en',
    };
    if (!form) {
      try { sessionStorage.setItem(prefillKey, JSON.stringify(payload)); } catch {}
      window.location.href = 'index.html#contact';
      return;
    }

    if (payload.name) name.value = payload.name;
    if (payload.subject || payload.message) {
      message.value = [payload.subject, payload.message].filter(Boolean).join('\n\n');
    }
    form.dataset.prefilled = 'true';
    requestAnimationFrame(() => {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!window.matchMedia('(max-width: 700px)').matches) message.focus({ preventScroll: true });
    });
  }

  window.GV_OPEN_CONTACT = openContact;
  window.addEventListener('message', event => {
    const frame = document.getElementById('fullCalculator');
    if (event.origin !== window.location.origin || event.source !== frame?.contentWindow) return;
    if (event.data?.type === 'gv-open-contact') openContact(event.data);
  });

  function addOrderButtons() {
    document.querySelectorAll('.service-expanded-wide, .concept-expanded-wide').forEach(panel => {
      const isConcept = panel.classList.contains('concept-expanded-wide');
      const existing = panel.querySelector('.contact-order-cta');
      if (existing) {
        existing.textContent = isConcept
          ? (language() === 'ru' ? 'Обсудить концепцию' : 'Discuss this concept')
          : (language() === 'ru' ? 'Обсудить услугу' : 'Discuss this service');
        return;
      }
      if (panel.querySelector('[data-concept-lead], [data-project-type]')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn contact-order-cta';
      button.textContent = isConcept
        ? (language() === 'ru' ? 'Обсудить концепцию' : 'Discuss this concept')
        : (language() === 'ru' ? 'Обсудить услугу' : 'Discuss this service');
      button.addEventListener('click', () => {
        const card = panel.parentElement?.querySelector('.service.is-expanded, .concept-card.is-expanded');
        const title = card?.querySelector('h3')?.textContent.trim()
          || panel.querySelector('h4')?.textContent.trim()
          || (isConcept ? (language() === 'ru' ? 'концепция' : 'concept') : (language() === 'ru' ? 'услуга' : 'service'));
        const ru = language() === 'ru';
        const subject = ru ? `Заявка – ${title}` : `Enquiry – ${title}`;
        const page = document.body.dataset.page === 'concepts' ? (ru ? 'готовые концепции' : 'ready-made concepts')
          : document.body.dataset.page === 'services' ? (ru ? 'услуги' : 'services')
            : (ru ? 'главная страница' : 'home page');
        const message = ru
          ? `Здравствуйте, я заинтересован в ${isConcept ? 'концепции' : 'услуге'} «${title}».\nСтраница: ${page}.`
          : `Hello, I’m interested in ${isConcept ? 'the concept' : 'the service'} “${title}”.\nPage: ${page}.`;
        openContact({ subject, message, lang: language() });
      });
      const collapse = panel.querySelector('.service-collapse');
      if (collapse) panel.insertBefore(button, collapse);
      else panel.append(button);
    });
  }

  if (document.body) {
    addOrderButtons();
    new MutationObserver(addOrderButtons).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(addOrderButtons).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  const pageContactLink = document.getElementById('contactWa');
  if (pageContactLink && !form) {
    pageContactLink.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      const ru = language() === 'ru';
      const isConcept = document.body.dataset.page === 'concepts';
      const type = isConcept ? (ru ? 'концепции' : 'concept') : (ru ? 'услуге' : 'service');
      openContact({
        subject: ru ? `Заявка – ${type}` : `Enquiry – ${type}`,
        message: ru ? `Здравствуйте, я хочу обсудить ${type}.\nСтраница: ${isConcept ? 'готовые концепции' : 'услуги'}.` : `Hello, I would like to discuss a ${type}.\nPage: ${isConcept ? 'ready-made concepts' : 'services'}.`,
        lang: language(),
      });
    }, true);
  }

  if (!form) return;

  function show(state, key) {
    form.dataset.state = state;
    status.dataset.state = state;
    messageKey = key;
    status.textContent = key ? messages[language()][key] : '';
  }

  try {
    const raw = sessionStorage.getItem(prefillKey);
    if (raw) {
      const prefill = JSON.parse(raw);
      openContact(prefill);
      sessionStorage.removeItem(prefillKey);
    }
  } catch {
    // The form still works when storage is disabled.
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;

    const missingContact = !email.value.trim() && !phone.value.trim();
    email.setCustomValidity(missingContact ? messages[language()].contact : '');
    if (!form.reportValidity() || !name.value.trim() || !message.value.trim()) {
      show('error', missingContact ? 'contact' : 'invalid');
      return;
    }

    const data = new FormData(form);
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
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
