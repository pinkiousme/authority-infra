/* Interactive previews for campaign pages. Loads before gate.js, which fires "gate:open" when the form has saved. */
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const isOpen = () => $('[data-gate]').hidden;

  const toForm = () => {
    $('[data-gate]').scrollIntoView({ behavior: smooth, block: 'center' });
    $('#g-name').focus({ preventScroll: true });
  };
  for (const el of $$('[data-to-gate]')) el.addEventListener('click', (event) => { event.preventDefault(); toForm(); });

  /* ---------- Pick one of several: leads or replies ---------- */
  const picker = $('[data-picker]');
  if (picker) {
    const picks = $$('[data-pick]', picker);
    const panels = $$('[data-panel]', picker);
    const locked = (pick) => pick.hasAttribute('data-locked') && !isOpen();
    const select = (id, focus) => {
      for (const pick of picks) pick.setAttribute('aria-pressed', String(pick.dataset.pick === id));
      for (const panel of panels) panel.hidden = panel.dataset.panel !== id;
      if (focus) {
        const title = $(`[data-panel="${id}"] [tabindex="-1"]`, picker);
        title.focus({ preventScroll: true });
        if (title.getBoundingClientRect().top < 90 || title.getBoundingClientRect().top > innerHeight * .7) title.scrollIntoView({ behavior: smooth, block: 'center' });
      }
    };
    for (const pick of picks) pick.addEventListener('click', () => (locked(pick) ? toForm() : select(pick.dataset.pick, true)));
    document.addEventListener('gate:open', () => { for (const pick of picks) $('[data-lock]', pick)?.remove(); });
    select(picks[0].dataset.pick);

    /* ---------- Briefing only: mark as done, and a clock ---------- */
    const count = $('[data-count]', picker);
    if (count) {
      const status = $('[data-status]', picker);
      const clock = $('[data-clock]', picker);
      const button = $('[data-clock-button]', picker);
      const done = new Set();
      let spent = 0; let started = 0; let timer;
      const seconds = () => Math.floor((spent + (started ? Date.now() - started : 0)) / 1000);
      const show = () => { const s = seconds(); clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
      const run = (on) => {
        if (on && !started) { started = Date.now(); timer = setInterval(show, 250); }
        if (!on && started) { spent += Date.now() - started; started = 0; clearInterval(timer); show(); }
        button.textContent = on ? 'Pause the clock' : spent ? 'Resume the clock' : 'Start the clock';
      };
      button.addEventListener('click', () => run(!started));

      for (const mark of $$('[data-done]', picker)) {
        mark.addEventListener('click', () => {
          const id = mark.dataset.done;
          done.add(id);
          const pick = picks.find((p) => p.dataset.pick === id);
          pick.classList.add('is-done');
          $('[data-state]', pick).textContent = 'Done';
          count.textContent = `${done.size} of ${picks.length} done`;
          mark.textContent = 'Done';
          const next = picks.find((p) => !done.has(p.dataset.pick) && !locked(p));
          const left = picks.filter((p) => !done.has(p.dataset.pick));
          if (next) { status.textContent = ''; select(next.dataset.pick, true); return; }
          const timed = seconds() ? ` in ${clock.textContent}` : '';
          run(false);
          if (left.length) {
            status.textContent = `You worked through ${done.size} prospects${timed}. `;
            const link = document.createElement('button');
            link.type = 'button'; link.className = 'text-btn'; link.textContent = `Open the other ${left.length}`;
            link.addEventListener('click', toForm);
            status.append(link);
          } else {
            status.textContent = `All five done${timed}. That covers reading and choosing. Sending real notes adds a little time.`;
          }
        });
      }
    }
  }

  /* ---------- Signals only: how old is it? ---------- */
  const age = $('[data-age]');
  if (age) {
    const input = $('input', age);
    const out = $('output', age);
    input.addEventListener('input', () => {
      const [y, m, d] = input.value.split('-').map(Number);
      if (!y || y < 1000) { out.textContent = ''; return; }
      const now = new Date();
      const days = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 864e5);
      const old = `${days} ${days === 1 ? 'day' : 'days'} old. `;
      out.textContent = days < 0 ? 'That date hasn’t happened yet. Check the source again.'
        : days <= 30 ? `${old}Recent enough to write about now.`
          : days <= 90 ? `${old}Still usable. Check that nothing has changed since.`
            : `${old}Leave this one out and look for something newer.`;
    });
  }
})();
