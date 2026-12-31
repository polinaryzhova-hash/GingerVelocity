(() => {
  const inline = document.querySelector('[data-general-contact]');
  const opener = document.querySelector('[data-open-general-contact]');
  if (!inline && !opener) return;

  const copy = {
    ru: {
      title: 'Связаться со мной',
      close: 'Закрыть окно',
      name: 'Имя',
      email: 'Электронная почта',
      phone: 'Телефон (необязательно)',
      message: 'Сообщение',
      consent: 'Я соглашаюсь с политикой конфиденциальности',
      privacyTitle: 'Политика конфиденциальности',
      privacyCopy: 'Контактные данные и сообщение используются только для ответа на ваше обращение.',
      send: 'Отправить',
      retry: 'Повторить отправку',
      whatsapp: 'Написать в WhatsApp',
      error: 'Не удалось отправить сообщение. Попробуйте ещё раз или напишите в WhatsApp.',
    },
    en: {
      title: 'Get in touch',
      close: 'Close dialog',
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      message: 'Message',
      consent: 'I agree to the privacy policy',
      privacyTitle: 'Privacy policy',
      privacyCopy: 'Your contact details and message are used only to reply to your enquiry.',
      send: 'Send',
      retry: 'Retry sending',
      whatsapp: 'Message me on WhatsApp',
      error: 'Your message could not be sent. Try again or contact me on WhatsApp.',
    },
  };

  const dialog = opener ? document.createElement('dialog') : null;
  if (dialog) {
    dialog.id = 'gv-contact-dialog';
    dialog.setAttribute('aria-labelledby', 'gv-contact-title');
    dialog.innerHTML = '<div data-dialog-toolbar><button type="button" data-close autofocus>×</button></div><h2 id="gv-contact-title" data-contact-copy="title"></h2>';
    document.body.append(dialog);
  }

  const container = dialog || inline;
  const form = document.createElement('form');
  form.className = 'contact-form';
  form.setAttribute('data-contact-form', '');
  form.action = '/api/contact';
  form.method = 'post';
  form.enctype = 'multipart/form-data';
  form.noValidate = true;
  form.innerHTML = String.raw`
    <div hidden><input name="website" type="text" autocomplete="off" tabindex="-1" maxlength="254"></div>
    <div class="contact-field">
      <label for="contactName" data-contact-copy="name"></label>
      <input id="contactName" name="name" maxlength="120" autocomplete="name" required>
    </div>
    <div class="contact-field">
      <label for="contactEmail" data-contact-copy="email"></label>
      <input id="contactEmail" name="email" maxlength="254" type="email" autocomplete="email" required>
    </div>
    <div class="contact-field">
      <label for="contactPhone" data-contact-copy="phone"></label>
      <input id="contactPhone" name="phone" maxlength="50" type="tel" autocomplete="tel" pattern="(?:[^\d]*\d){5,20}[^\d]*">
    </div>
    <div class="contact-field contact-field-wide">
      <label for="contactMessage" data-contact-copy="message"></label>
      <textarea id="contactMessage" name="message" maxlength="4000" rows="5" required></textarea>
    </div>
    <label class="contact-consent contact-field-wide">
      <input name="consent" type="checkbox" required>
      <span data-contact-copy="consent"></span>
    </label>
    <details class="contact-privacy contact-field-wide" id="privacy-notice">
      <summary data-contact-copy="privacyTitle"></summary>
      <p data-contact-copy="privacyCopy"></p>
    </details>
    <button class="btn contact-submit contact-field-wide" type="submit"><span data-send-label></span></button>
  `;

  const editable = [...form.querySelectorAll('.contact-field input, textarea, [name="consent"]')];
  const submit = form.querySelector('[type="submit"]');
  const submitLabel = submit.querySelector('[data-send-label]');
  if (dialog) {
    const body = document.createElement('div');
    body.className = 'gv-contact-fields';
    body.append(...form.childNodes);
    form.append(body);
  } else {
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    submit.append(arrow);
  }
  form.insertAdjacentHTML('beforeend', `
    <p class="contact-form-status contact-field-wide" data-form-status role="status" aria-live="polite"></p>
    <a class="contact-whatsapp contact-field-wide" data-contact-copy="whatsapp" href="https://wa.me/84799496200"
      target="_blank" rel="noopener" hidden></a>
  `);
  container.append(form);

  const close = dialog?.querySelector('[data-close]');
  const status = form.querySelector('[data-form-status]');
  const fallback = form.querySelector('.contact-whatsapp');
  const language = () => copy[document.documentElement.lang === 'ru' ? 'ru' : 'en'];
  let state;
  let failed = false;

  function localize() {
    const labels = language();
    container.querySelectorAll('[data-contact-copy]').forEach(element => {
      element.textContent = labels[element.dataset.contactCopy];
    });
    submitLabel.textContent = failed ? labels.retry : labels.send;
    if (close) close.setAttribute('aria-label', labels.close);
  }
  localize();
  new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const clearStatus = window.GV_INIT_CONTACT_FORM(form, {
    requireEmail: true,
    prefill: !dialog,
    confirmation: {
      copy: {
        ru: () => ['Спасибо, что рассказали о вашем проекте!', 'Я прочитаю ваше сообщение и скоро свяжусь с вами лично.'],
        en: () => ['Thank you for telling me about your project!', 'I’ll read your message and get in touch personally.'],
      },
      hide: [inline?.closest('#contact')?.querySelector('.contact-intro')],
    },
    onStatus(next, key) {
      if (state === 'sending' && next === 'error') failed = true;
      if (next === 'success') failed = false;
      state = next;
      const sending = state === 'sending';
      for (const field of editable) field.disabled = sending;
      if (close) close.disabled = sending;
      fallback.hidden = !failed || sending;
      submitLabel.textContent = failed ? language().retry : language().send;
      if (key === 'error') status.textContent = language().error;
    },
  });

  if (!dialog) return;
  const style = document.createElement('style');
  style.textContent = `
    #gv-contact-dialog {
      --dialog-paper: #f3f0e9;
      --dialog-ink: #25221d;
      --dialog-accent: #963f21;
      position: fixed;
      inset: 0;
      box-sizing: border-box;
      width: min(100% - 24px, 620px);
      max-height: calc(100dvh - 24px);
      padding: clamp(18px, 5vw, 34px);
      border: 1px solid #c8c0b4;
      margin: auto;
      background: var(--dialog-paper);
      color: var(--dialog-ink);
      color-scheme: light;
      font: 15px/1.5 'IBM Plex Sans', Arial, sans-serif;
      overflow-x: hidden;
      overflow-y: auto;
      overscroll-behavior-y: contain;
    }
    html:has(#gv-contact-dialog:modal) { overflow: hidden; scrollbar-gutter: stable; }
    #gv-contact-dialog::backdrop { background: #0009; }
    #gv-contact-dialog h2 { margin: 0 40px 12px 0; font: 400 clamp(27px, 5vw, 36px)/1.12 'Lora', Georgia, serif; }
    #gv-contact-dialog [data-close] {
      position: absolute; inset: 10px 10px auto auto; width: 38px; height: 38px;
      padding: 0; border: 0; background: transparent; color: inherit; font-size: 26px; cursor: pointer;
    }
    #gv-contact-dialog .gv-contact-fields {
      display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 14px 0;
    }
    #gv-contact-dialog .contact-field { display: grid; gap: 5px; font-size: 14px; }
    #gv-contact-dialog .contact-field-wide { grid-column: 1 / -1; }
    #gv-contact-dialog :is(.contact-field input, textarea) {
      box-sizing: border-box; width: 100%; min-width: 0; height: auto; margin: 0; padding: 8px 10px;
      border: 1px solid #aca499; border-radius: 0; background: #fff; color: var(--dialog-ink); font: inherit; font-size: 16px;
    }
    #gv-contact-dialog textarea { resize: vertical; }
    #gv-contact-dialog .contact-consent { display: flex; align-items: flex-start; gap: 8px; }
    #gv-contact-dialog input[type=checkbox] { accent-color: var(--dialog-accent); margin-top: 4px; }
    #gv-contact-dialog details { padding: 8px 0; border-block: 1px solid #c8c0b4; }
    #gv-contact-dialog details p { margin: 8px 0 0; }
    #gv-contact-dialog summary, #gv-contact-dialog .contact-whatsapp { color: var(--dialog-accent); cursor: pointer; }
    #gv-contact-dialog button[type=submit] {
      justify-self: start; width: auto; margin: 0; padding: 10px 15px; border: 0;
      background: var(--dialog-accent); color: white; font: inherit; font-weight: 600; cursor: pointer;
    }
    #gv-contact-dialog button:disabled { opacity: .65; cursor: wait; }
    #gv-contact-dialog [data-form-status] { margin: 0; }
    #gv-contact-dialog [data-form-status]:not(:empty) { margin: 10px 0; }
    #gv-contact-dialog form[data-state=error] [data-form-status] { color: #83331d; }
    #gv-contact-dialog :focus-visible { outline: 2px solid var(--dialog-accent); outline-offset: 2px; }
    @media (max-width: 700px), (max-height: 520px) {
      #gv-contact-dialog { scroll-padding-top: 44px; }
      #gv-contact-dialog [data-dialog-toolbar] { position: sticky; top: 0; z-index: 1; background: var(--dialog-paper); }
      #gv-contact-dialog [data-dialog-toolbar] button { position: static; display: block; width: 38px; height: 38px; margin-left: auto; }
    }
    @media(max-width:520px) {
      #gv-contact-dialog .gv-contact-fields { grid-template-columns: minmax(0, 1fr); }
    }
  `;
  document.head.append(style);

  let pagePosition;
  opener.addEventListener('click', () => {
    if (dialog.open) return;
    if (state === 'success') clearStatus();
    pagePosition = { left: window.scrollX, top: window.scrollY };
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', event => {
    if (submit.disabled) event.preventDefault();
  });
  dialog.addEventListener('close', () => {
    if (pagePosition && !dialog.open) {
      window.scrollTo({ ...pagePosition, behavior: 'instant' });
      pagePosition = null;
    }
  });
})();

