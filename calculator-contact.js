(() => {
  const copy = {
    ru: {
      title: 'Заявка на консультацию', close: 'Закрыть окно',
      standard: 'Обычная консультация', prepared: 'Подготовленная консультация',
      hourly: 'в час', firstHour: 'за первый час', fee: 'Стоимость',
      budget: 'У меня только бюджет', numbers: 'У меня есть цифры',
      venue: 'Формат заведения', city: 'Город', currency: 'Валюта', mode: 'Режим калькулятора',
      inputs: 'Исходные данные', forecast: 'Прогноз по расчёту',
      beforeTax: 'Прибыль до налога в месяц', afterTax: 'Прибыль после налога в месяц',
      breakEven: 'Безубыточность', guests: 'гостей в день', rooms: 'номеров за ночь',
      unavailable: 'Не достигается', payback: 'Окупаемость', reserve: 'Операционный резерв на 3 месяца', opening: 'Общий бюджет открытия',
      defaults: 'по умолчанию', blank: 'не указано', used: 'в расчёте', yes: 'Да', no: 'Нет',
      name: 'Имя', email: 'Электронная почта', phone: 'Телефон (необязательно)',
      comment: 'Дополнительный комментарий (необязательно)', commentHeading: 'Дополнительный комментарий',
      consent: 'Я соглашаюсь на обработку данных для ответа на мою заявку.',
      consentLabel: 'Согласие на обработку данных', review: 'Посмотреть данные, которые будут отправлены',
      send: 'Отправить заявку', retry: 'Повторить отправку', whatsapp: 'Отправить бриф через WhatsApp',
      error: 'Не удалось отправить заявку. Можно повторить отправку или использовать WhatsApp.',
      invalid: 'Проверьте имя, email, телефон и согласие на обработку данных.',
      length: 'Данные превышают допустимый объём. Сократите комментарий или название города.',
    },
    en: {
      title: 'Consultation enquiry', close: 'Close dialog',
      standard: 'Standard consultation', prepared: 'Prepared consultation',
      hourly: 'per hour', firstHour: 'for the first hour', fee: 'Fee',
      budget: 'I only have a budget', numbers: 'I have numbers',
      venue: 'Venue type', city: 'City', currency: 'Currency', mode: 'Calculator mode',
      inputs: 'Inputs', forecast: 'Calculation forecast',
      beforeTax: 'Monthly profit before tax', afterTax: 'Monthly profit after tax',
      breakEven: 'Break-even', guests: 'guests per day', rooms: 'rooms per night',
      unavailable: 'Not achievable', payback: 'Payback', reserve: 'Three-month operating reserve', opening: 'Total opening budget',
      defaults: 'default', blank: 'not provided', used: 'used in calculation', yes: 'Yes', no: 'No',
      name: 'Name', email: 'Email', phone: 'Phone (optional)',
      comment: 'Additional comment (optional)', commentHeading: 'Additional comment',
      consent: 'I agree to the use of my data to respond to this enquiry.',
      consentLabel: 'Consent to data processing', review: 'View the data that will be sent',
      send: 'Send enquiry', retry: 'Retry sending', whatsapp: 'Send the brief via WhatsApp',
      error: 'The enquiry could not be sent. You can retry or use WhatsApp.',
      invalid: 'Check your name, email, phone and consent.',
      length: 'The enquiry is too long. Shorten the comment or city name.',
    },
  };

  const inputLabels = {
    ru: {
      cv: 'Гостей в день', ck: 'Средний чек на гостя', dy: 'Рабочих дней в месяц',
      cg: 'Себестоимость еды и напитков, % от выручки', pr: 'Фонд оплаты труда в месяц',
      rt: 'Аренда в месяц', ot: 'Прочие расходы в месяц (коммунальные услуги, реклама, лицензии, ремонт)',
      cx: 'Стройка и оборудование, разово', hotelGuests: 'Гостей ресторана в день',
      hotelBill: 'Средний чек в ресторане', pm: 'У меня есть больше данных',
      mk: 'Бюджет на запуск (реклама, мероприятие)', cs: 'Бюджет на консультантов и специалистов',
      pn: 'Месяцев аренды до открытия', cn: 'Резерв на непредвиденные расходы при строительстве, %',
      tp: 'Желаемый срок возврата инвестиций, месяцев', tx: 'Налог на прибыль, %',
      iv: 'В цены меню включён НДС',
    },
    en: {
      cv: 'Guests per day', ck: 'Average bill per guest', dy: 'Days open per month',
      cg: 'Food and drink cost, % of sales', pr: 'Labor cost per month',
      rt: 'Rent per month', ot: 'Everything else per month (utilities, ads, licenses, repairs)',
      cx: 'Build and equipment, one time', hotelGuests: 'Restaurant guests per day',
      hotelBill: 'Average restaurant bill', pm: 'I have more information',
      mk: 'Budget for the launch (ads, opening event)', cs: 'Budget for consultants and specialists',
      pn: 'Months of rent I’ll pay before opening', cn: 'Spare money for build surprises, %',
      tp: 'Desired payback period, months', tx: 'Profit tax, %',
      iv: 'VAT included in menu prices',
    },
  };
  function inputLabel(input, snapshot, language) {
    const labels = inputLabels[language === 'ru' ? 'ru' : 'en'];
    if (input.id === 'cv') return snapshot.forecast?.hotel ? (language === 'ru' ? 'Продано номеров за ночь' : 'Rooms sold per night') : labels.cv;
    if (input.id === 'ck') return snapshot.forecast?.hotel ? (language === 'ru' ? 'Средняя цена номера за ночь' : 'Average room rate') : labels.ck;
    if (input.id === 'dy') return snapshot.forecast?.hotel ? (language === 'ru' ? 'Рабочих ночей в месяц' : 'Nights open per month') : labels.dy;
    return labels[input.id] || input.label.replace(/,\s*[$₫₽฿]$/, '');
  }

  const calculator = document.querySelector("#fullCalculator");
  const main = document.querySelector("main");
  const embedded = window.parent !== window && new URLSearchParams(location.search).has('embedded');
  if (!calculator && typeof window.GV_GET_CONSULTATION !== "function") return;

  function onConsultationClick(open) {
    main.addEventListener("click", event => {
      const trigger = event.target.closest("[data-consultation]");
      if (trigger) open(window.GV_GET_CONSULTATION(trigger.dataset.consultation), document.documentElement.lang);
    });
  }

  // The containing page owns the dialog, including when file URLs have opaque origins.
  if (embedded) {
    onConsultationClick((snapshot, lang) => {
      const parentOrigin = location.protocol === 'file:' ? '*' : location.origin;
      window.parent.postMessage({ type: 'gv-consultation-open', snapshot, lang }, parentOrigin);
    });
    return;
  }

  const style = document.createElement('style');
  style.textContent = `
.gv-consultation {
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
html:has(.gv-consultation:modal) { overflow: hidden; scrollbar-gutter: stable; }
.gv-consultation::backdrop { background: #0009; }
.gv-consultation [hidden] { display: none !important; }
.gv-consultation h2 { margin: 0 40px 12px 0; font: 400 clamp(27px, 5vw, 36px)/1.12 'Lora', Georgia, serif; }
.gv-consultation p { margin: 0 0 10px; overflow-wrap: anywhere; }
.gv-consultation [data-service] { color: var(--dialog-accent); font-weight: 600; }
.gv-consultation [data-close] {
  position: absolute; inset: 10px 10px auto auto; width: 38px; height: 38px;
  padding: 0; border: 0; background: transparent; color: inherit; font-size: 26px; cursor: pointer;
}
.gv-consultation form { margin: 0; }
.gv-consultation .gv-consultation-fields {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 14px 0;
}
.gv-consultation .gv-consultation-fields label { display: grid; gap: 5px; font-size: 14px; }
.gv-consultation .gv-consultation-fields label:last-child { grid-column: 1 / -1; }
.gv-consultation :is(input[type=text], input[type=email], input[type=tel], textarea):not([hidden]) {
  box-sizing: border-box; width: 100%; min-width: 0; height: auto; margin: 0; padding: 8px 10px;
  border: 1px solid #aca499; border-radius: 0; background: #fff; color: var(--dialog-ink); font: inherit; font-size: 16px;
}
.gv-consultation textarea { resize: vertical; }
.gv-consultation .gv-consultation-consent { display: flex; align-items: flex-start; gap: 8px; margin: 12px 0; }
.gv-consultation input[type=checkbox] { accent-color: var(--dialog-accent); margin-top: 4px; }
.gv-consultation details { margin: 12px 0; padding: 8px 0; border-block: 1px solid #c8c0b4; }
.gv-consultation summary, .gv-consultation [data-whatsapp] { color: var(--dialog-accent); cursor: pointer; }
.gv-consultation pre, .gv-consultation [data-results] { white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; margin: 8px 0; }
.gv-consultation [data-results] { background: #e9e3d9; padding: 9px 12px; }
.gv-consultation button[type=submit] {
  padding: 10px 15px; border: 0; background: var(--dialog-accent); color: white;
  font: inherit; font-weight: 600; cursor: pointer;
}
.gv-consultation button:disabled { opacity: .65; cursor: wait; }
.gv-consultation [data-form-status]:not(:empty) { margin-top: 10px; }
.gv-consultation form[data-state=error] [data-form-status] { color: #83331d; }
.gv-consultation :focus-visible { outline: 2px solid var(--dialog-accent); outline-offset: 2px; }
@media (max-width: 700px), (max-height: 520px) {
  .gv-consultation { scroll-padding-top: 44px; }
  .gv-consultation [data-dialog-toolbar] { position: sticky; top: 0; z-index: 1; background: var(--dialog-paper); }
  .gv-consultation [data-dialog-toolbar] button { position: static; display: block; width: 38px; height: 38px; margin-left: auto; }
}
@media(max-width:520px) {
  .gv-consultation .gv-consultation-fields { grid-template-columns: minmax(0, 1fr); }
}
`;
  document.head.append(style);

  const dialog = document.createElement('dialog');
  dialog.className = 'gv-consultation';
  dialog.setAttribute('aria-labelledby', 'gv-consultation-title');
  dialog.innerHTML = String.raw`
<div data-dialog-toolbar><button type="button" data-close autofocus>×</button></div>
<h2 id="gv-consultation-title" data-copy="title"></h2>
<p data-service></p>
<p data-summary></p>
<p data-results hidden></p>
<form data-consultation-form action="/api/contact" method="post" enctype="multipart/form-data" novalidate>
  <div data-enquiry-body>
    <div class="gv-consultation-fields">
      <label><span data-copy="name"></span><input type="text" name="name" maxlength="120" autocomplete="name" required></label>
      <label><span data-copy="email"></span><input type="email" name="email" maxlength="254" autocomplete="email" required></label>
      <label><span data-copy="phone"></span><input type="tel" name="phone" maxlength="50" autocomplete="tel" pattern="(?:[^\d]*\d){5,20}[^\d]*"></label>
      <label><span data-copy="comment"></span><textarea data-comment maxlength="900" rows="2"></textarea></label>
    </div>
    <input type="hidden" name="message">
    <div hidden><input type="text" name="website" autocomplete="off" tabindex="-1" maxlength="254"></div>
    <label class="gv-consultation-consent"><input type="checkbox" name="consent" required><span data-copy="consent"></span></label>
    <details>
      <summary data-copy="review"></summary>
      <pre data-personal-preview></pre>
      <pre data-message-preview></pre>
    </details>
    <button type="submit" data-copy="send"></button>
  </div>
  <p data-form-status role="status" aria-live="polite"></p>
  <a data-whatsapp data-copy="whatsapp" target="_blank" rel="noopener" hidden></a>
</form>
`;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const status = form.querySelector('[data-form-status]');
  const close = dialog.querySelector('[data-close]');
  const commentField = form.querySelector('[data-comment]');
  const submit = form.querySelector('[type="submit"]');
  const fallback = dialog.querySelector('[data-whatsapp]');
  const preview = dialog.querySelector('[data-message-preview]');
  const fields = form.elements;
  let snapshot;
  let language = 'en';
  let labels = copy.en;
  let pagePosition;

  const clearStatus = window.GV_INIT_CONTACT_FORM(form, {
    confirmation: {
      copy: {
        ru: () => ['Спасибо, что поделились данными о вашем проекте!', 'Я ознакомлюсь с ними и свяжусь с вами лично, чтобы согласовать консультацию.'],
        en: () => ['Thank you for sharing your project details!', 'I’ll review them and get in touch personally to arrange your consultation.'],
      },
      hide: [...dialog.querySelectorAll('[data-service], [data-summary], [data-results]')],
    },
    onStatus(state, key) {
      const sending = state === 'sending';
      close.disabled = sending;
      for (const field of [fields.name, fields.email, fields.phone, fields.consent, commentField]) {
        field.disabled = sending;
      }
      const mayRetry = state === 'error' && ['error', 'rateLimited', 'invalid'].includes(key) && form.dataset.attempted === 'true';
      fallback.hidden = !mayRetry;
      submit.textContent = mayRetry ? labels.retry : labels.send;
      if (key === 'error') status.textContent = labels.error;
      if (key === 'invalid') status.textContent = labels.invalid;
      if (key === 'success') delete form.dataset.attempted;
    },
  });

  function formatNumber(value) {
    return value.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US', { maximumFractionDigits: 12 });
  }

  const line = (label, value) => label + ': ' + value;
  function buildBrief() {
    const { kind, mode, fee, usdFee, currency, venue, city, fields: inputs, forecast } = snapshot;
    const marked = (value, isDefault) => value + (isDefault ? ' (' + labels.defaults + ')' : '');
    const inputText = input => {
      if (typeof input.value === 'boolean') return marked(input.value ? labels.yes : labels.no, input.defaulted);
      const units = input.usd !== null ? ' ' + currency : ['cg', 'cn', 'tx'].includes(input.id) ? '%' : '';
      const amount = formatNumber(input.value) + units;
      const equivalent = input.usd !== null && currency !== 'USD' ? ' [' + labels.used + ': ' + formatNumber(input.usd) + ' USD]' : '';
      const shown = input.empty ? labels.blank + ' (' + labels.used + ': ' + amount + ')' : amount;
      return marked(shown + equivalent, input.defaulted && !input.empty);
    };
    const pricing = fee + (currency === 'USD' ? '' : ' (' + usdFee + ' USD)') + ' ' + labels[kind === 'standard' ? 'hourly' : 'firstHour'];
    const header = [labels[kind], line(labels.fee, pricing), line(labels.mode, labels[mode === 'bud' ? 'budget' : 'numbers'])];
    const assumptions = [
      line(labels.venue, marked(venue, snapshot.venueDefault)),
      line(labels.city, city ? marked(city, snapshot.cityDefault) : labels.blank),
      line(labels.currency, marked(currency, snapshot.currencyDefault)),
      ...inputs.map(input => line(inputLabel(input, snapshot, language), inputText(input))),
    ];
    const results = [];
    if (forecast) {
      results.push(line(labels.beforeTax, forecast.beforeTax + ' (' + currency + ')'));
      if (forecast.pro) results.push(line(labels.afterTax, forecast.afterTax + ' (' + currency + ')'));
      results.push(line(labels.breakEven, forecast.breakEven === null
        ? labels.unavailable : formatNumber(forecast.breakEven) + ' ' + labels[forecast.hotel ? 'rooms' : 'guests']));
      results.push(line(labels.payback, forecast.payback ?? labels.unavailable));
      if (forecast.reserve !== undefined) results.push(line(labels.reserve, forecast.reserve + ' (' + currency + ')'));
      if (forecast.opening !== null) results.push(line(labels.opening, forecast.opening + ' (' + currency + ')'));
      if (forecast.warning) results.push(forecast.warning);
    }
    const brief = [header.join('\n'), [labels.inputs, ...assumptions].join('\n')];
    if (results.length) brief.push([labels.forecast, ...results].join('\n'));
    const comment = commentField.value.trim();
    if (comment) brief.push(labels.commentHeading + '\n' + comment);
    return {
      message: brief.join('\n\n'),
      service: labels[kind] + ' · ' + pricing,
      summary: [venue, city || labels.blank, currency, ...(mode === 'bud' ? [inputText(inputs[0])] : [])].join(' · '),
      results,
    };
  }

  function updatePreview() {
    const brief = buildBrief();
    dialog.querySelector('[data-service]').textContent = brief.service;
    dialog.querySelector('[data-summary]').textContent = brief.summary;
    const results = dialog.querySelector('[data-results]');
    results.hidden = !brief.results.length;
    results.textContent = brief.results.length ? [labels.forecast, ...brief.results].join('\n') : '';
    const personal = [
      line(labels.name, fields.name.value.trim() || labels.blank),
      line(labels.email, fields.email.value.trim() || labels.blank),
      line(labels.phone.replace(/\s*\([^)]*\)$/, ''), fields.phone.value.trim() || labels.blank),
      line(labels.consentLabel, fields.consent.checked ? labels.yes : labels.no),
    ];
    dialog.querySelector('[data-personal-preview]').textContent = personal.join('\n');
    preview.textContent = brief.message;
    fields.message.value = brief.message;
    commentField.setCustomValidity(brief.message.length > 4000 ? labels.length : '');
    fallback.href = 'https://wa.me/84799496200?text=' + encodeURIComponent(brief.message.toWellFormed());
  }

  form.addEventListener('input', () => {
    if (snapshot) updatePreview();
  });
  form.addEventListener('submit', event => {
    if (submit.disabled) return;
    updatePreview();
    if (form.checkValidity() && fields.name.value.trim() && fields.message.value.trim()) {
      form.dataset.attempted = 'true';
    } else {
      delete form.dataset.attempted;
    }
  }, true);

  function open(brief, lang) {
    if (dialog.open) return;
    snapshot = brief;
    language = lang === 'ru' ? 'ru' : 'en';
    labels = copy[language];
    dialog.lang = language;
    dialog.querySelectorAll('[data-copy]').forEach(element => {
      element.textContent = labels[element.dataset.copy];
    });
    dialog.querySelector('[data-close]').setAttribute('aria-label', labels.close);
    dialog.querySelector('details').open = false;
    if (!submit.disabled) {
      delete form.dataset.attempted;
      clearStatus();
      updatePreview();
    }
    pagePosition = { left: window.scrollX, top: window.scrollY };
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', event => {
    if (submit.disabled) event.preventDefault();
  });
  dialog.addEventListener('close', () => {
    if (pagePosition && !dialog.open) {
      window.scrollTo({ ...pagePosition, behavior: 'instant' });
      pagePosition = null;
    }
  });

  if (calculator) {
    const isolated = calculator.hasAttribute("sandbox") && !calculator.sandbox.contains("allow-same-origin");
    const calculatorOrigin = isolated || location.protocol === 'file:' ? 'null' : location.origin;
    window.addEventListener('message', event => {
      if (event.source !== calculator.contentWindow || event.origin !== calculatorOrigin) return;
      const { type, snapshot, lang } = event.data || {};
      if (type === 'gv-consultation-open' && Array.isArray(snapshot?.fields)) open(snapshot, lang);
    });
  } else {
    onConsultationClick(open);
  }
})();
