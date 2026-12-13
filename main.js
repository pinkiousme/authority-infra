/* Pipelind landing page. Needs shared.js, which holds the form key and helpers. */

/* ---------- Trial form: website first, then work email ---------- */

{
  const trials = $$('[data-trial]');
  const state = { step: 'url', website: '', domain: '', email: '', monday: null };

  // Both forms on the page share one state, so finishing one finishes the other.
  const render = (active) => {
    for (const trial of trials) {
      for (const step of $$('[data-step]', trial)) step.hidden = step.dataset.step !== state.step;
      for (const el of $$('[data-domain]', trial)) el.textContent = state.domain;
      for (const el of $$('[data-email]', trial)) el.textContent = state.email;
      for (const el of $$('[data-date]', trial)) el.textContent = state.monday ? longDate(state.monday) : '';
    }
    const step = $(`[data-step="${state.step}"]`, active);
    (state.step === 'url' ? $('input', step) : $('[tabindex="-1"]', step)).focus();
  };

  for (const trial of trials) {
    const urlForm = $('form[data-step="url"]', trial);
    const emailForm = $('form[data-step="email"]', trial);

    for (const form of [urlForm, emailForm]) {
      form.addEventListener('input', () => showError(form, ''));
    }

    urlForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = readWebsite(urlForm.elements.website.value);
      if (result.error) {
        showError(urlForm, result.error);
        urlForm.elements.website.focus();
        return;
      }
      const isNew = result.website !== state.website;
      Object.assign(state, result, { step: 'email' });
      render(trial);
      // The website alone already counts as a request, so it's saved right away.
      // If this one fails, the email step sends the website again.
      if (isNew) {
        sendForm({ subject: `Trial started: ${state.domain}`, website: state.website, status: 'Website only, email not given yet' }).catch(() => {});
      }
    });

    $('[data-change]', trial).addEventListener('click', () => {
      state.step = 'url';
      render(trial);
    });

    emailForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = $('button[type="submit"]', emailForm);
      if (button.getAttribute('aria-disabled') === 'true') return;
      const input = emailForm.elements.email;
      const email = input.value.trim();
      if (!isEmail(email)) {
        showError(emailForm, 'Check the email address. It should look like you@yourfirm.com.');
        input.focus();
        return;
      }
      showError(emailForm, '');
      const label = button.textContent;
      button.setAttribute('aria-disabled', 'true');
      button.textContent = 'Sending';
      const monday = firstMonday();
      try {
        await sendForm({
          subject: `Trial request: ${state.domain}`,
          website: state.website,
          email,
          first_briefing: `Monday, ${longDate(monday)}, ${monday.getFullYear()}`,
          status: 'Complete',
          botcheck: emailForm.elements.botcheck.checked,
        });
        Object.assign(state, { step: 'done', email, monday });
        render(trial);
      } catch {
        showError(emailForm, "We couldn’t save that. Your details are still here, so please try again.");
        input.removeAttribute('aria-invalid');
      } finally {
        button.removeAttribute('aria-disabled');
        button.textContent = label;
      }
    });
  }

  // Guides and kits already downloaded link to the old form address.
  if (location.hash === '#request') document.getElementById('start').scrollIntoView({ block: 'center' });

  // Every trial button goes to the nearest form and puts the cursor in it.
  for (const link of $$('[data-focus-form]')) {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const trial = document.getElementById(link.dataset.focusForm);
      const target = $('[data-step]:not([hidden]) :is(.field input, [tabindex="-1"])', trial);
      trial.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      const field = $('[data-step]:not([hidden]) .field input', trial) || target;
      field.focus({ preventScroll: true });
    });
  }
}

/* ---------- Live Signal Radar ---------- */

{
  const radar = $('[data-radar]');
  const sweep = $('[data-sweep]', radar);
  const toggle = $('[data-radar-toggle]', radar);
  const blips = $$('.blip', radar);
  const cards = $$('.trigger', radar);
  const HOLD = 3600;
  const ARRIVE = 620;

  let current = 0;
  let rotation = Number(blips[0].dataset.angle);
  let paused = reducedMotion.matches;
  let visible = false;
  let timer;

  const place = (index, leaving) => {
    cards.forEach((card, i) => {
      const distance = (i - index + cards.length) % cards.length;
      card.dataset.pos = i === leaving ? 'out' : distance < 3 ? distance : 'back';
    });
    blips.forEach((blip, i) => blip.classList.toggle('is-active', i === index));
  };

  const next = () => {
    const leaving = current;
    current = (current + 1) % cards.length;
    const from = Number(blips[leaving].dataset.angle);
    const to = Number(blips[current].dataset.angle);
    rotation += (to - from + 360) % 360;
    sweep.style.transform = `rotate(${rotation}deg)`;
    setTimeout(() => place(current, leaving), ARRIVE);
    setTimeout(() => { if (cards[leaving].dataset.pos === 'out') cards[leaving].dataset.pos = 'back'; }, ARRIVE + 500);
  };

  // Runs only while it's on screen, in the front tab and not paused.
  const update = () => {
    const running = visible && !paused && !document.hidden;
    clearInterval(timer);
    if (running) timer = setInterval(next, HOLD);
    radar.classList.toggle('is-running', running);
    toggle.classList.toggle('is-paused', paused);
    $('[data-label]', toggle).textContent = paused ? 'Play the radar' : 'Pause the radar';
  };

  sweep.style.transform = `rotate(${rotation}deg)`;
  place(0);
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    if (!paused) next();
    update();
  });
  reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; update(); });
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.15 }).observe(radar);
}

/* ---------- Marker stroke on the dated fact ---------- */

{
  const mark = $('[data-draw]');
  if (!reducedMotion.matches) {
    mark.classList.add('is-waiting');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      mark.classList.remove('is-waiting');
      observer.disconnect();
    }, { rootMargin: '0px 0px -20% 0px' });
    observer.observe(mark);
  }
}

/* ---------- Briefing preview: tabs and copy ---------- */

{
  const brief = $('[data-tabs]');
  const tabs = $$('[role="tab"]', brief);
  const status = $('[data-copy-status]', brief);

  const select = (tab) => {
    for (const item of tabs) {
      const on = item === tab;
      const view = document.getElementById(item.getAttribute('aria-controls'));
      item.setAttribute('aria-selected', String(on));
      item.tabIndex = on ? 0 : -1;
      view.classList.toggle('is-active', on);
      view.inert = !on;
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      const target = tabs[(to + tabs.length) % tabs.length];
      select(target);
      target.focus();
    });
  });
  select(tabs[0]);

  const copyText = async (source) => {
    try {
      await navigator.clipboard.writeText(source.textContent.replaceAll('\u00a0', ' '));
      return true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      return document.execCommand('copy');
    }
  };

  for (const button of $$('[data-copy]', brief)) {
    const label = $('[data-label]', button);
    const original = label.textContent;
    let reset;
    button.addEventListener('click', async () => {
      const copied = await copyText(document.getElementById(button.dataset.copy));
      clearTimeout(reset);
      button.classList.toggle('is-copied', copied);
      label.textContent = copied ? 'Copied' : 'Selected, now press copy';
      status.textContent = copied ? 'Signal DM copied' : 'The note is selected. Press copy on your keyboard.';
      reset = setTimeout(() => {
        button.classList.remove('is-copied');
        label.textContent = original;
        status.textContent = '';
      }, 2400);
    });
  }
}

/* ---------- Weekly cadence ---------- */

// Each step plays once when it comes into view. Side by side they run in turn
// (the delays are in the CSS). Stacked on a phone, each one waits for you.
{
  const week = $('[data-cadence]');
  const replay = $('[data-replay]', week);
  const steps = $$('.step', week);
  if (!reducedMotion.matches) {
    week.classList.add('is-armed');
    replay.hidden = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-playing');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.4 });
    const start = () => steps.forEach((step) => observer.observe(step));
    start();
    replay.addEventListener('click', () => {
      week.classList.remove('is-armed');
      steps.forEach((step) => { observer.unobserve(step); step.classList.remove('is-playing'); });
      void week.offsetWidth; // restart the CSS animations
      week.classList.add('is-armed');
      start();
    });
  }
}
