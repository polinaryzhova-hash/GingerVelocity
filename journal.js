(() => {
  const $ = selector => document.querySelector(selector);
  const labels = [...document.querySelectorAll('[data-i]')].map(node => [node, node.textContent]);
  const en = {
    title: document.title, description: $('meta[name=description]').content,
    permalink: 'Direct link', published: 'Published', effective: 'Effective', unknown: 'Not specified',
    impact: 'What this means for HoReCa', source: 'Official source',
    empty: 'No updates yet.', menu: 'Menu', country: 'Country', home: 'Ginger Velocity home'
  };
  const ru = {
    title: 'Журнал | Ginger Velocity · HoReCa в Юго-Восточной Азии',
    description: 'Заметки о рынке HoReCa во Вьетнаме и Юго-Восточной Азии и важные изменения законодательства Вьетнама и Таиланда для отелей, ресторанов и кафе.',
    navAbout: 'Обо мне', navServices: 'Услуги', navConcepts: 'Готовые концепции',
    navCalc: 'Калькулятор', navProjects: 'Проекты', navJournal: 'Журнал',
    footerLocation: '© Ginger Velocity · Дананг – Хошимин, Вьетнам',
    quy: 'Куинён – следующий Нячанг?', storyDate: '30 октября 2026 года', readStory: 'Читать статью →', market: 'Рынок и инвестиции', operations: 'Операционное управление',
    food: 'Еда и напитки', legal: 'Правовые новости', permalink: 'Прямая ссылка',
    notes: 'Заметки', notesIntro: 'Авторские статьи Полины Рыжовой о рынке HoReCa во Вьетнаме и других странах Юго-Восточной Азии.',
    first: 'Куинён всё чаще называют следующим Нячангом. Я решила съездить туда на разведку и посмотреть, как обстоят дела на месте.',
    watch: 'Правовые новости', watchIntro: 'Важные изменения законодательства Вьетнама и Таиланда и их значение для бизнеса в сфере HoReCa.',
    all: 'Все страны', VN: 'Вьетнам', TH: 'Таиланд', country: 'Страна',
    published: 'Дата публикации', effective: 'Вступление в силу', unknown: 'Не указано',
    impact: 'Что это значит для HoReCa', source: 'Первоисточник',
    empty: 'Пока нет новостей.', menu: 'Меню', home: 'Ginger Velocity – на главную'
  };
  const story = $('.story');
  if (story) {
    ru.title = 'Куинён – следующий Нячанг? | Ginger Velocity Journal';
    ru.description = 'Полина Рыжова о ресторанах Куинёна, туристах и том, сколько она готова инвестировать в собственное заведение на побережье Вьетнама.';
  }
  let lang = 'en';
  try { if (localStorage.getItem('gv-language') === 'ru') lang = 'ru'; } catch {}
  let country = 'all';
  const buttons = [...document.querySelectorAll('[data-country]')];
  const opened = new Set();
  const items = story ? [] : [...legalWatch].sort((a,b) =>
    b.published.localeCompare(a.published) || a.id.localeCompare(b.id));

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function card(item, ui, format) {
    const copy = item[lang];
    const article = document.createElement('article');
    article.id = 'legal-' + item.id;
    const name = buttons.find(button => button.dataset.country === item.country).textContent;
    const details = document.createElement('details');
    details.open = opened.has(item.id);
    details.addEventListener('toggle', () => {
      if (!details.isConnected) return;
      if (details.open) opened.add(item.id);
      else opened.delete(item.id);
    });
    const summary = document.createElement('summary');
    const date = value => {
      if (!value) return ui.unknown;
      const time = element('time', format.format(new Date(value)));
      time.dateTime = value;
      return time;
    };
    const stamp = element('span', '', 'stamp');
    stamp.append(element('span', name), date(item.published));
    summary.append(stamp, element('span', copy.title, 'headline'));
    const dates = element('p', ui.effective + ': ', 'dates');
    dates.append(date(item.effective));
    const impact = document.createElement('p');
    impact.append(element('strong', ui.impact + ': '), copy.impact);
    const references = element('div', '', 'references');
    const sources = item.sources || [item.source];
    sources.forEach((url, i) => {
      if (!/^https?:\/\//i.test(url)) return;
      const label = copy.sourceLabels?.[i] || ui.source + (sources.length > 1 ? ' ' + (i+1) : '');
      const source = element('a', label + ' ↗', 'source');
      source.href = url;
      source.target = '_blank';
      source.rel = 'noopener';
      references.append(source);
    });
    const link = element('a', ui.permalink);
    link.href = '#' + article.id;
    references.append(link);
    details.append(summary, element('p', copy.topic + ' · ' + copy.status, 'meta'),
      dates, element('p', copy.summary), impact, references);
    article.append(details);
    return article;
  }

  function render() {
    const ui = lang === 'ru' ? ru : en;
    buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.country === country));
    const format = new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-GB',
      {dateStyle: 'medium', timeZone: 'UTC'});
    const visible = items.filter(item => country === 'all' || item.country === country);
    $('#feed').replaceChildren(...visible.map(item => card(item, ui, format)));
    if (!visible.length) $('#feed').append(element('p', ui.empty, 'caption'));
  }

  function setLanguage() {
    const russian = lang === 'ru';
    const ui = russian ? ru : en;
    document.documentElement.lang = lang;
    document.title = ui.title;
    $('meta[name=description]').content = ui.description;
    $('#lang').textContent = russian ? 'RU / EN' : 'EN / RU';
    $('#mobileMenu').setAttribute('aria-label', ui.menu);
    $('.filters')?.setAttribute('aria-label', ui.country);
    document.querySelectorAll('.brand').forEach(node => node.setAttribute('aria-label', ui.home));
    labels.forEach(([node, english]) => node.textContent = russian ? ru[node.dataset.i] : english);
    if (!story) render();
  }

  function reveal() {
    if (!items.some(item => '#legal-' + item.id === location.hash)) return;
    if (!document.getElementById(location.hash.slice(1))) {
      country = 'all';
      render();
    }
    const target = document.getElementById(location.hash.slice(1));
    target.querySelector('details').open = true;
    target.scrollIntoView();
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    country = button.dataset.country;
    if (location.hash.startsWith('#legal-')) history.replaceState(null, '', location.pathname + location.search);
    render();
  }));
  $('#lang').addEventListener('click', () => {
    lang = lang === 'ru' ? 'en' : 'ru';
    try { localStorage.setItem('gv-language', lang); } catch {}
    setLanguage();
    reveal();
  });
  window.addEventListener('hashchange', reveal);
  setLanguage();
  reveal();
})();
