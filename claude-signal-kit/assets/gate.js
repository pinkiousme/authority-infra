/* Email gate. Settings come from data attributes on #gate-form, so this file never changes between magnets.
   data-mode="preview" opens the content without sending anything. data-mode="live" sends to Web3Forms. */
(() => {
  const ENDPOINT = 'https://api.web3forms.com/submit';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const form = $('#gate-form');
  const full = $('[data-full]');
  const { mode, key, resource, subject } = form.dataset;
  const STORE = `pipelind:${resource}`;
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  // Storage can be blocked, so every read and write is allowed to fail.
  const read = (area, name) => { try { return JSON.parse(window[area].getItem(name)); } catch { return null; } };
  const write = (area, name, value) => { try { window[area].setItem(name, JSON.stringify(value)); } catch {} };

  /* Campaign tags: the link wins, then whatever this visit started with. */
  const utm = { ...read('sessionStorage', 'pipelind:utm') };
  const query = new URLSearchParams(location.search);
  for (const name of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) if (query.get(name)) utm[name] = query.get(name);
  write('sessionStorage', 'pipelind:utm', utm);
  for (const link of $$('[data-trial-link]')) {
    const url = new URL(link.href);
    url.search = new URLSearchParams({ utm_source: 'resource', utm_medium: 'website', utm_campaign: resource, ...utm });
    link.href = url.href;
  }

  const isEmail = (text) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(text);
  const isSite = (text) => /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([/?#]\S*)?$/i.test(text);

  const showError = (input, message) => {
    $(`#${input.id}-error`).textContent = message;
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };

  const open = (name) => {
    $('[data-gate]').hidden = true;
    full.hidden = false;
    if (name) $('[data-hello]').textContent = `Thanks, ${name}. It’s open.`;
    for (const link of $$('[data-gate-link]')) link.hash = 'full';
    for (const el of $$('[data-when-open]')) el.hidden = false;
    for (const el of $$('[data-when-closed]')) el.hidden = true;
    document.dispatchEvent(new Event('gate:open'));
  };

  const send = async (fields, tries = 2) => {
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Not saved');
    } catch (error) {
      if (tries <= 1) throw error;
      await new Promise((done) => setTimeout(done, 900));
      return send(fields, tries - 1);
    }
  };

  const { first_name: nameInput, email: emailInput, website: siteInput, botcheck } = form.elements;
  // The website field is optional on the page as well as in the form.
  for (const input of [nameInput, emailInput, siteInput].filter(Boolean)) input.addEventListener('input', () => showError(input, ''));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = $('button[type="submit"]', form);
    if (button.getAttribute('aria-disabled') === 'true') return;
    const formError = $('#g-form-error');
    formError.textContent = '';
    if ($('[data-gate-help]')) $('[data-gate-help]').hidden = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const website = siteInput ? siteInput.value.trim() : '';
    showError(nameInput, name ? '' : 'Add your first name.');
    showError(emailInput, isEmail(email) ? '' : 'Check the email address. It should look like you@yourfirm.com.');
    if (siteInput) showError(siteInput, !website || isSite(website) ? '' : 'That doesn’t look like a web address. Try yourfirm.com, or leave it empty.');
    const wrong = $('[aria-invalid="true"]', form);
    if (wrong) { wrong.focus(); return; }

    const label = button.textContent;
    button.setAttribute('aria-disabled', 'true');
    button.textContent = 'Opening';
    try {
      if (mode === 'live') {
        await send({
          access_key: key, from_name: 'Pipelind website', subject: `${subject}: ${name}${website ? `, ${website}` : ''}`,
          resource, first_name: name, email, replyto: email, website, ...utm,
          page: location.origin + location.pathname, botcheck: botcheck.checked,
        });
      } else {
        console.info('Preview build: nothing was sent.');
      }
      write('localStorage', STORE, { name });
      open(name);
      full.scrollIntoView({ behavior: smooth, block: 'start' });
      $('[data-opened]').focus({ preventScroll: true });
    } catch {
      // The content stays closed here. Opening it would hide that the lead was lost.
      formError.textContent = 'We couldn’t save that. Your details are still here, so please try again.';
      if ($('[data-gate-help]')) $('[data-gate-help]').hidden = false;
    } finally {
      button.removeAttribute('aria-disabled');
      button.textContent = label;
    }
  });

  /* A link to a closed module goes to the form. */
  for (const link of $$('.toc a')) {
    link.addEventListener('click', (event) => {
      if (!full.hidden || !full.contains($(link.hash))) return;
      event.preventDefault();
      $('[data-gate]').scrollIntoView({ behavior: smooth });
      nameInput.focus({ preventScroll: true });
    });
  }

  for (const button of $$('[data-copy]')) {
    button.addEventListener('click', async () => {
      const label = button.textContent;
      if (button.classList.contains('is-copied')) return;
      try {
        await navigator.clipboard.writeText($(`#${button.dataset.copy}`).textContent);
        button.textContent = 'Copied';
        button.classList.add('is-copied');
      } catch {
        button.textContent = 'Select the text to copy';
      }
      setTimeout(() => { button.textContent = label; button.classList.remove('is-copied'); }, 1800);
    });
  }

  const saved = read('localStorage', STORE);
  if (saved) open(saved.name);
})();
