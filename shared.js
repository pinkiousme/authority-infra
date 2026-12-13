/* Used by the homepage and the pipeline check. Loads before the page's own script. */

/* ---------- Settings ---------- */

// Web3Forms access key. It's public by design: it only lets a form email you.
const WEB3FORMS_ACCESS_KEY = '54e4bfc3-4b35-49a5-979f-988a9ac22fa2';

// Fewest full days we need to build a first briefing. With 4, a request made
// Monday to Thursday gets the next Monday. Friday to Sunday gets the one after.
const BRIEFING_LEAD_DAYS = 4;

/* ---------- Helpers ---------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const readWebsite = (raw) => {
  const text = raw.trim();
  if (!text) return { error: "Add your firm’s website, like yourfirm.com." };
  const invalid = { error: "That doesn’t look like a web address. Try yourfirm.com." };
  if (/[\s@]/.test(text)) return invalid;
  let url;
  try { url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`); } catch { return invalid; }
  const host = url.hostname.replace(/^www\./, '').replace(/\.$/, '');
  if (!/^([a-z0-9-]+\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(host)) return invalid;
  if (/(^|\.)(linkedin\.com|lnkd\.in)$/.test(host)) {
    return { error: "That’s a LinkedIn page. Add your firm’s own website, so we can see what you sell." };
  }
  return { website: url.href, domain: host };
};

const isEmail = (text) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(text);

const firstMonday = (now = new Date()) => {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let wait = ((8 - day.getDay()) % 7) || 7;
  if (wait < BRIEFING_LEAD_DAYS) wait += 7;
  day.setDate(day.getDate() + wait);
  return day;
};

const longDate = (date) => date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

const sendForm = async (fields) => {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, from_name: 'Pipelind website', ...fields }),
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error('Not saved');
};

const showError = (form, message) => {
  const input = $('.field input', form);
  $('.field-error', form).textContent = message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
};

/* ---------- Mobile menu ---------- */

{
  const button = $('.menu-btn');
  const header = $('.site-header');
  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  $('#site-nav').addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (event) => { if (!header.contains(event.target)) setOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !header.classList.contains('is-open')) return;
    setOpen(false);
    button.focus();
  });
}
