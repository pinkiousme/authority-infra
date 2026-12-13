/* Firm Pipeline Readiness Check. Needs shared.js. Nothing is sent until the visitor asks for the plan. */

/* ---------- Content ---------- */

const ANSWERS = ['Not at all', 'Rarely', 'Sometimes', 'Mostly', 'Always'];

const AREAS = [
  {
    name: 'Reach',
    problem: 'New conversations still depend on who you already know.',
    detail: 'Introductions are worth keeping, but nobody can schedule one. A partner who joined this year can’t borrow your contacts.',
    fix: 'Give every partner a list that doesn’t start with your network.',
    how: 'Write down the kind of company each partner helps best: size, industry and location. That description is what you search with, so any partner can use it without an introduction.',
    first: 'Ask each partner to name the three clients they’d most like to have again, and what those companies had in common.',
    questions: [
      ['New clients come to us through more than one person’s network.', 'Think of your last five.'],
      ['Partners other than me start conversations with founders.', 'Count the last three months.'],
      ['When introductions slow down, we still have founders to write to.', ''],
    ],
  },
  {
    name: 'Signal',
    problem: 'Your partners don’t know which founders have something new going on.',
    detail: 'A company that fits is a good start. Without a recent change, the partner has no particular reason to write this week.',
    fix: 'Watch for dated public changes, and check each one.',
    how: 'Pick the changes that suit your disciplines from the signal map below. Search for them once a week, open the source, and write down the date. Start with the last 30 days and stop at 90.',
    first: 'Pick one change from your signal map and find three companies that had it in the last 30 days.',
    questions: [
      ['We know which companies we could help had a public change in the last 30 days.', 'New funding, a new CEO, a deal, a hire or a system change.'],
      ['We open the source and check the date before we mention the news.', ''],
      ['We know who makes the decision before we write.', 'The founder or CEO, by name.'],
    ],
  },
  {
    name: 'Note',
    problem: 'Your first message could go to almost anyone.',
    detail: 'Founders see a lot of messages that open with what the sender offers. One that names what just happened at their company reads differently.',
    fix: 'Write about their change, then ask one easy question.',
    how: 'Name the event and its date in the first line. Follow it with one question they can answer without preparing. Leave out the link, the pitch and the request for a call until they reply.',
    first: 'Take the last message your firm sent to a founder and run it through the five checks below.',
    questions: [
      ['Our first message names something that happened at that company.', ''],
      ['We ask one question a founder could answer in a line.', 'A request for a call doesn’t count.'],
      ['Our first message would make no sense if we sent it to a different founder.', ''],
    ],
  },
  {
    name: 'Rhythm',
    problem: 'Looking for the next client stops when client work gets busy.',
    detail: 'By the time a partner has room, the conversations that could have filled it haven’t started.',
    fix: 'Give it a fixed place in the week, and one owner.',
    how: 'Choose a day. One person brings the list, and you agree which partner takes each founder. Each partner sends from their own account, and follows up after a week if it’s quiet.',
    first: 'Put 20 minutes in the calendar for next Monday and decide who brings the list.',
    questions: [
      ['Our partners write to new founders every week, even when client work is busy.', ''],
      ['If a founder goes quiet, we follow up with something new to say.', ''],
      ['We agree which partner contacts which founder.', 'So two partners never write to the same person.'],
    ],
  },
];

const BANDS = [
  [0, 'Waiting for introductions', 'Most new work arrives when someone thinks of you. Your partners don’t have much to act on in between.'],
  [35, 'Some reasons to write', 'Your partners can start founder conversations, but it depends on the week and the person.'],
  [60, 'Close to a weekly habit', 'Most of it is in place. Your lowest area is the one most likely to cause a quiet week.'],
  [80, 'Ready every Monday', 'Your partners know who to write to and why. Check again when you add a partner or a discipline.'],
];

const SIGNALS = [
  { name: 'New funding', fits: ['CFO', 'HR'], why: 'New money usually brings investor reporting and a hiring plan.', where: 'Form D filings on SEC EDGAR for US companies. Company news pages everywhere else.', note: ['Saw [company] closed its round on ', '. Congratulations. What’s the first thing you need to sort out now that it’s done?'] },
  { name: 'New CEO', fits: ['CFO', 'COO'], why: 'A new leader reviews the numbers and the team they’ve inherited.', where: 'Company news pages and press release sites.', note: ['Saw you became CEO of [company] on ', '. What are you looking at first?'] },
  { name: 'Private equity deal', fits: ['CFO', 'CRO'], why: 'New owners often want tighter reporting and a plan for growth.', where: 'The news pages of private equity firms that invest in your industries.', note: ['Saw the investment in [company] announced on ', '. What’s changed most for you since then?'] },
  { name: 'Finance hire', fits: ['CFO'], why: 'The company is adding a controller or similar role, and may need someone senior to lead finance.', where: 'The company’s own careers page. Check the role is still open.', note: ['Saw [company] posted a controller role on ', '. What do you want that person to take over first?'] },
  { name: 'System migration', fits: ['COO', 'CTO'], why: 'Replacing an ERP affects finance, operations and IT all at once.', where: 'Job posts that name the project, company news and software vendors’ customer stories.', note: ['Saw [company]’s job post about the new ERP, from ', '. What are you being most careful about?'] },
  { name: 'A sales, marketing, tech or people role opens', fits: ['CRO', 'CMO', 'CTO', 'HR'], why: 'The company is building a team that may not have a senior leader yet.', where: 'The company’s own careers page. Skip it if they’ve just hired the full-time version of your role.', note: ['Saw [company] is hiring for [role], posted on ', '. What do you need that person to sort out first?'] },
];

/* ---------- State ---------- */

const questions = AREAS.flatMap((area) => area.questions.map(([text, help]) => ({ area, text, help })));
let answers = [];
let current = 0;
let disciplines = [];
let result = null;
let lead = { name: '', email: '' };

const landing = $('[data-landing]');
const report = $('[data-report]');
const hero = $('.check-hero');

const el = (tag, className, ...children) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
};

const showPane = (name) => {
  for (const pane of $$('[data-pane]')) pane.hidden = pane.dataset.pane !== name;
  $('h2', $(`[data-pane="${name}"]`)).focus({ preventScroll: true });
  // Keep the card in view when its height changes.
  const top = $('#check').getBoundingClientRect().top;
  if (top < 72 || top > innerHeight * 0.3) {
    scrollTo({ top: scrollY + top - 88, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }
};

/* ---------- Questions ---------- */

const firmForm = $('[data-pane="firm"]');
firmForm.addEventListener('submit', (event) => {
  event.preventDefault();
  disciplines = $$('[name="discipline"]:checked').map((box) => box.value);
  $('[data-firm-error]').textContent = disciplines.length ? '' : 'Choose at least one discipline.';
  if (!disciplines.length) { $('[name="discipline"]').focus(); return; }
  drawQuestion();
  showPane('quiz');
});
firmForm.addEventListener('change', () => { $('[data-firm-error]').textContent = ''; });

const answerButtons = ANSWERS.map((label, value) => {
  const button = el('button', 'answer', el('span', 'answer-key', String(value + 1)), label);
  button.type = 'button';
  button.addEventListener('click', () => choose(value));
  return button;
});
$('[data-answers]').append(...answerButtons);

const drawQuestion = () => {
  const { area, text, help } = questions[current];
  $('[data-area]').textContent = area.name;
  $('[data-count]').textContent = `Question ${current + 1} of ${questions.length}`;
  $('[data-progress]').style.transform = `scaleX(${current / questions.length})`;
  $('[data-question]').textContent = text;
  $('[data-help]').textContent = help;
  answerButtons.forEach((button, value) => button.setAttribute('aria-pressed', String(answers[current] === value)));
};

let moving = false;
const choose = (value) => {
  if (moving) return;
  moving = true;
  answers[current] = value;
  answerButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === value)));
  setTimeout(() => {
    moving = false;
    if (current === questions.length - 1) { showScore(); return; }
    current += 1;
    drawQuestion();
    $('[data-question]').focus({ preventScroll: true });
  }, 220);
};

$('[data-back]').addEventListener('click', () => {
  if (moving) return;
  if (current === 0) { showPane('firm'); return; }
  current -= 1;
  drawQuestion();
  $('[data-question]').focus({ preventScroll: true });
});

document.addEventListener('keydown', (event) => {
  if ($('[data-pane="quiz"]').hidden || event.ctrlKey || event.metaKey || event.altKey) return;
  if (/^[1-5]$/.test(event.key)) choose(Number(event.key) - 1);
});

/* ---------- Score ---------- */

const getResult = () => {
  const areas = AREAS.map((area, i) => {
    const size = area.questions.length;
    const points = answers.slice(i * size, (i + 1) * size).reduce((sum, value) => sum + value, 0);
    return { area, points, score: Math.round((points / (size * 4)) * 100) };
  });
  const total = Math.round((areas.reduce((sum, item) => sum + item.points, 0) / (questions.length * 4)) * 100);
  const band = [...BANDS].reverse().find(([from]) => total >= from);
  // Lowest first. A tie goes to the earlier area, because later ones build on it.
  const order = [...areas].sort((a, b) => a.points - b.points);
  return { areas, total, band, order };
};

const drawBars = () => {
  const lowest = result.order[0];
  for (const box of $$('[data-bars]')) {
    box.replaceChildren(...result.areas.map((item) => {
      const first = item === lowest && item.score < 100;
      const fill = el('span');
      fill.style.transform = `scaleX(${item.score / 100})`;
      const name = el('p', 'bar-name', el('strong', '', item.area.name));
      if (first) name.append(el('span', 'bar-tag', 'Start here'));
      const track = el('div', 'bar-track', fill);
      track.setAttribute('aria-hidden', 'true');
      return el('div', first ? 'bar is-first' : 'bar', name, track, el('p', 'bar-score', String(item.score)));
    }));
  }
};

const firstFix = () => {
  const { area, score } = result.order[0];
  if (score === 100) return ['All four areas scored 100.', 'There’s no gap to fix today. Check again when you add a partner or a discipline.'];
  if (score >= 75) return [`${area.name} is your lowest area, and it’s in good shape.`, 'There’s no urgent gap. This is the area with the most room to improve.'];
  return [area.problem, area.detail];
};

const showScore = () => {
  result = getResult();
  const [title, text] = firstFix();
  $('[data-total]').textContent = result.total;
  $('[data-band]').textContent = result.band[1];
  $('[data-band-text]').textContent = result.band[2];
  $('[data-first-title]').textContent = title;
  $('[data-first-text]').textContent = text;
  drawBars();
  showPane('score');
};

/* ---------- Email, then the plan ---------- */

const gate = $('[data-gate]');

const setFieldError = (input, message) => {
  $(`#${input.id}-error`).textContent = message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
};
gate.addEventListener('input', (event) => { if (event.target.id) setFieldError(event.target, ''); });

const campaign = () => {
  const query = new URLSearchParams(location.search);
  return ['utm_source', 'utm_medium', 'utm_campaign'].map((key) => query.get(key)).filter(Boolean).join(' / ') || 'None';
};

// A work email usually carries the firm's website. Shared mailbox providers don't.
const guessWebsite = (email) => {
  const domain = email.split('@')[1].toLowerCase();
  return /^(gmail|googlemail|outlook|hotmail|live|msn|yahoo|ymail|icloud|me|mac|aol|proton|protonmail|gmx|zoho)\./.test(domain) ? '' : domain;
};

gate.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = $('button[type="submit"]', gate);
  if (button.getAttribute('aria-disabled') === 'true') return;
  const name = $('#g-name');
  const email = $('#g-email');
  lead = { name: name.value.trim(), email: email.value.trim() };
  setFieldError(name, lead.name ? '' : 'Add your first name.');
  setFieldError(email, isEmail(lead.email) ? '' : 'Check the email address. It should look like you@yourfirm.com.');
  const invalid = $('[aria-invalid="true"]', gate);
  if (invalid) { invalid.focus(); return; }

  button.setAttribute('aria-disabled', 'true');
  button.textContent = 'Opening';
  const fields = {
    subject: `Pipeline check: ${lead.name}, ${result.total}/100, fix ${result.order[0].area.name} first`,
    name: lead.name,
    email: lead.email,
    disciplines: disciplines.join(', '),
    score: `${result.total}/100 (${result.band[1]})`,
    areas: result.areas.map((item) => `${item.area.name} ${item.score}`).join(', '),
    answers: questions.map((question, i) => `${i + 1}. ${question.text} ${ANSWERS[answers[i]]}`).join('\n'),
    campaign: campaign(),
    botcheck: $('[name="botcheck"]', gate).checked,
  };
  // Try twice. If it still fails, they get their plan anyway.
  try { await sendForm(fields); } catch { await sendForm(fields).catch(() => {}); }
  button.removeAttribute('aria-disabled');
  button.textContent = 'Show my plan';
  showReport();
});

const showReport = () => {
  $('[data-report-title]').textContent = `${lead.name}, your firm scored ${result.total} out of 100`;
  $('[data-report-text]').textContent = `${result.band[1]}. ${result.band[2]}`;
  $('[data-report-date]').textContent = `Pipelind Firm Pipeline Readiness Check, ${longDate(new Date())}, ${new Date().getFullYear()}`;

  $('#plan-title').textContent = result.total === 100 ? 'What to keep doing' : 'What to fix, in order';
  $('[data-fixes]').replaceChildren(...result.order.slice(0, 3).map(({ area, score }) => el('li', '',
    el('div', 'fix-area', el('strong', '', area.name), el('span', '', `${score} out of 100`)),
    el('div', '',
      el('h3', '', area.fix),
      el('p', '', area.how),
      el('p', 'fix-first', el('strong', '', 'Do this first: '), area.first)))));

  const matches = SIGNALS.filter((signal) => signal.fits.some((fit) => disciplines.includes(fit)));
  const list = new Intl.ListFormat('en-US').format(disciplines);
  $('[data-map-text]').textContent = matches.length === 1
    ? `The public change most likely to suit ${list} partners.`
    : `The public changes most likely to suit ${list} partners.`;
  const row = (title, className, ...content) => el('div', '', el('dt', '', title), el('dd', className, ...content));
  $('[data-map]').replaceChildren(...matches.map((signal) => el('article', 'map-row',
    el('div', '', el('h3', '', signal.name), el('p', 'fits', 'Often a fit for ', el('strong', '', signal.fits.join(', ')))),
    el('dl', '',
      row('Why it matters', '', signal.why),
      row('Where to look', '', signal.where),
      row('Example note', 'map-note', signal.note[0], el('mark', '', '[date]'), signal.note[1])))));

  for (const node of $$('[data-email]', report)) node.textContent = lead.email;
  const site = $('#t-url');
  if (!site.value) site.value = guessWebsite(lead.email);

  hero.hidden = true;
  landing.hidden = true;
  report.hidden = false;
  scrollTo(0, 0);
  $('[data-report-title]').focus({ preventScroll: true });
};

/* ---------- Tools in the plan ---------- */

$('[data-ticks]').addEventListener('change', () => {
  const ticked = $$('[data-ticks] input:checked').length;
  $('[data-tick-count]').textContent = ticked === 5 ? '5 of 5. Ready to send.' : `${ticked} of 5`;
});

const drawHours = () => {
  const founders = Number($('#h-founders').value);
  const minutes = Number($('#h-minutes').value);
  const hours = Math.round((founders * minutes * 52) / 12 / 60);
  $('[data-founders]').textContent = founders;
  $('[data-minutes]').textContent = minutes;
  $('[data-hours]').textContent = hours < 1 ? 'Under 1 hour' : `About ${hours} ${hours === 1 ? 'hour' : 'hours'}`;
};
$('#h-founders').addEventListener('input', drawHours);
$('#h-minutes').addEventListener('input', drawHours);
drawHours();

$('[data-print]').addEventListener('click', () => print());

for (const button of $$('[data-retake]')) {
  button.addEventListener('click', () => {
    answers = [];
    current = 0;
    hero.hidden = false;
    landing.hidden = false;
    report.hidden = true;
    showPane('firm');
  });
}

/* ---------- Trial request from the plan ---------- */

const trialForm = $('[data-trial-box] form');
const trialDone = $('[data-trial-box] .trial-done');
trialForm.addEventListener('input', () => showError(trialForm, ''));

trialForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = $('button[type="submit"]', trialForm);
  if (button.getAttribute('aria-disabled') === 'true') return;
  const input = $('#t-url');
  const site = readWebsite(input.value);
  if (site.error) {
    showError(trialForm, site.error);
    input.focus();
    return;
  }
  const label = button.textContent;
  button.setAttribute('aria-disabled', 'true');
  button.textContent = 'Sending';
  const monday = firstMonday();
  try {
    await sendForm({
      subject: `Trial request: ${site.domain}`,
      website: site.website,
      name: lead.name,
      email: lead.email,
      first_briefing: `Monday, ${longDate(monday)}, ${monday.getFullYear()}`,
      came_from: `Pipeline check, ${result.total}/100, fix ${result.order[0].area.name} first`,
      disciplines: disciplines.join(', '),
      status: 'Complete',
    });
    $('[data-domain]', trialDone).textContent = site.domain;
    $('[data-date]', trialDone).textContent = longDate(monday);
    trialForm.hidden = true;
    trialDone.hidden = false;
    $('h3', trialDone).focus();
  } catch {
    showError(trialForm, 'We couldn’t save that. Your details are still here, so please try again.');
    input.removeAttribute('aria-invalid');
  } finally {
    button.removeAttribute('aria-disabled');
    button.textContent = label;
  }
});

// Once the plan is open, the header button goes to the form that already has their email.
$('[data-trial-link]').addEventListener('click', (event) => {
  if (report.hidden) return;
  event.preventDefault();
  $('[data-trial-box]').scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  (trialForm.hidden ? $('h3', trialDone) : $('#t-url')).focus({ preventScroll: true });
});
