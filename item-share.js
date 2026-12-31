'use strict';

const GingerItemShare = (() => {
  const labels = {
    en: {share: 'Share', copied: 'Link copied', unavailable: 'Could not copy the link'},
    ru: {share: 'Поделиться', copied: 'Ссылка скопирована', unavailable: 'Не удалось скопировать ссылку'}
  };
  const copy = () => labels[document.documentElement.lang] || labels.en;
  let status;
  let statusTimer;

  function showStatus(key) {
    status.textContent = copy()[key];
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.textContent = ''; }, 2600);
  }

  async function copyLink(url) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        return true;
      }
    } catch {
      // Try the synchronous fallback if clipboard permission is unavailable.
    }

    const focused = document.activeElement;
    const field = document.createElement('textarea');
    field.className = 'item-share-copy';
    field.value = url;
    field.readOnly = true;
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      field.remove();
      focused?.focus({preventScroll: true});
    }
  }

  async function shareLink(id, title) {
    const url = new URL(location.href);
    url.search = '';
    url.hash = id;
    const data = {title, url: url.href};
    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
        await navigator.share(data);
        return;
      }
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
    showStatus(await copyLink(data.url) ? 'copied' : 'unavailable');
  }

  function addButton(action, id, heading) {
    if (!status) {
      status = document.createElement('div');
      status.className = 'item-share-status';
      status.setAttribute('role', 'status');
      document.body.append(status);
      new MutationObserver(() => {
        document.querySelectorAll('.item-share-button').forEach(labelButton);
        status.textContent = '';
      }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
    }

    const row = document.createElement('div');
    row.className = 'item-share-actions';
    const button = document.createElement('button');
    button.className = 'item-share-button';
    button.type = 'button';
    labelButton(button);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.4 10.6 7.2-4.2m-7.2 7 7.2 4.2"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/></svg>';
    button.addEventListener('click', () => {
      const title = heading.innerText.replace(/\s+/g, ' ').trim();
      shareLink(id, title);
    });
    action.before(row);
    row.append(action, button);
  }

  function labelButton(button) {
    button.setAttribute('aria-label', copy().share);
    button.title = copy().share;
  }

  function bindLinks(links) {
    function followLink(initial = false) {
      const hash = location.hash;
      const target = links.get(hash.slice(1))?.();
      if (!target) return;

      function align() {
        if (location.hash === hash && target.getClientRects().length) {
          target.scrollIntoView({block: 'start', behavior: 'instant'});
        }
      }

      align();
      if (initial && document.readyState !== "complete") {
        // The browser can apply its own fragment scroll during the first load.
        const controller = new AbortController();
        for (const event of ['pointerdown', 'touchstart', 'keydown', 'wheel']) {
          window.addEventListener(event, () => controller.abort(), {passive: true, signal: controller.signal});
        }
        window.addEventListener('load', () => {
          controller.abort();
          align();
          requestAnimationFrame(align);
        }, {once: true, signal: controller.signal});
      }
    }

    window.addEventListener('hashchange', () => followLink());
    followLink(true);
  }

  return {addButton, bindLinks};
})();
