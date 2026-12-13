/* Sample briefing page. Needs shared.js. The page reads fine without either. */

/* ---------- Copy buttons ---------- */

const copyStatus = $('[data-copy-status]');
for (const button of $$('[data-copy]')) {
  const label = $('[data-label]', button);
  const original = label.textContent;
  const source = document.getElementById(button.dataset.copy);
  let reset;
  button.hidden = false;
  button.addEventListener('click', async () => {
    let copied = true;
    try {
      await navigator.clipboard.writeText(source.textContent.replaceAll('\u00a0', ' '));
    } catch {
      getSelection().selectAllChildren(source);
      copied = document.execCommand('copy');
    }
    clearTimeout(reset);
    button.classList.toggle('is-copied', copied);
    label.textContent = copied ? 'Copied' : 'Selected, now press copy';
    copyStatus.textContent = copied ? 'Signal DM copied' : 'The note is selected. Press copy on your keyboard.';
    reset = setTimeout(() => {
      button.classList.remove('is-copied');
      label.textContent = original;
      copyStatus.textContent = '';
    }, 2400);
  });
}

/* ---------- Mark the founder being read ---------- */

const leadLinks = $$('.lead-nav a');
const leadSheets = $$('.lead-sheet');
const markCurrent = () => {
  const line = innerHeight * .35;
  let index = leadSheets.findLastIndex((sheet) => sheet.getBoundingClientRect().top <= line);
  if (index < 0) index = 0;
  leadLinks.forEach((link, i) => (i === index ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
};
addEventListener('scroll', markCurrent, { passive: true });
addEventListener('resize', markCurrent);
markCurrent();
