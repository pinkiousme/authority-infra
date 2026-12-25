/* Pipeline Readiness Check. Nothing is sent until the visitor asks for the plan. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const KEY = '54e4bfc3-4b35-49a5-979f-988a9ac22fa2';
  const ANSWERS = ['Not at all', 'Rarely', 'Sometimes', 'Mostly', 'Always'];

  const AREAS = [
    { name: 'Reach', problem: 'New conversations still depend on who already knows you.',
      detail: 'Referrals are worth keeping, but you have no say in when the next one arrives.',
      fix: 'Build a list that starts outside your network.',
      how: 'Write down the kind of company you help best: size, industry and location. Search for companies that match, whether or not anyone can introduce you.',
      first: 'Name the three clients you would most like to have again, and write down what they had in common.',
      questions: [['New clients come to us from more than one source.', 'Think of your last five.'], ['We start conversations with companies nobody introduced us to.', 'Count the last three months.'], ['When referrals slow down, we still have people to write to.', '']] },
    { name: 'Signal', problem: 'You cannot see which companies have something new going on.',
      detail: 'A company that fits is a good start. A recent change gives you a reason to write this week.',
      fix: 'Watch for dated public changes, and check each one.',
      how: 'Pick the signals that suit your service from the map below. Search once a week, open the source and write down the date. Start with the last 30 days and stop at 90.',
      first: 'Pick one signal from your map and find three companies that had it in the last 30 days.',
      questions: [['We know which companies we could help had a public change in the last 30 days.', 'A hire, a new office, a launch or a new leader.'], ['We open the source and check the date before we mention the news.', ''], ['We know who makes the decision before we write.', 'By name.']] },
    { name: 'Note', problem: 'Your first message could go to almost anyone.',
      detail: 'Buyers get plenty of messages about the sender. One that names what just happened at their company reads differently.',
      fix: 'Write about their change, then ask one easy question.',
      how: 'Name the change and its date in the first line. Follow it with one question they can answer in a line. Leave the link and the request for a call until they reply.',
      first: 'Take the last message you sent to a prospect. Take out their name. If it still works for anyone else, rewrite it.',
      questions: [['Our first message names something that happened at that company.', ''], ['We ask one question the reader could answer in a line.', 'A request for a call does not count.'], ['Our first message would make no sense if we sent it to a different company.', '']] },
    { name: 'Rhythm', problem: 'Finding the next client stops when client work gets busy.',
      detail: 'By the time you have room, the conversations that could have filled it have not started.',
      fix: 'Give it a fixed place in the week, and one owner.',
      how: 'Choose a day. One person brings the list, and you agree who writes to whom. Follow up after a week if it goes quiet.',
      first: 'Put 20 minutes in the calendar for next Monday and decide who brings the list.',
      questions: [['We write to new prospects every week, even when client work is busy.', ''], ['If someone goes quiet, we follow up with something new to say.', ''], ['One named person makes sure it happens.', 'That can be you.']] },
  ];
  const BANDS = [
    [0, 'Waiting for referrals', 'Most new work arrives when someone thinks of you. There is little to act on in between.'],
    [35, 'Some reasons to write', 'You can start conversations, but it depends on the week.'],
    [60, 'Close to a weekly habit', 'Most of it is in place. Your lowest area is the one most likely to cause a quiet week.'],
    [80, 'Ready every week', 'You know who to write to and why. Check again when you add a service or a market.'],
  ];
  const SIGNALS = [
    { name: 'Hiring for the work you do', fits: ['agency', 'it', 'recruitment', 'other'], why: 'An open role shows there is work to be done. Somebody has to cover it until the person starts.', where: 'The company’s careers page, or a job board that shows the posting date.', note: ['Saw [company]’s ad for a [role], posted ', '. Who is covering that work until they start?'] },
    { name: 'A new market or office', fits: ['it', 'consulting', 'recruitment', 'agency'], why: 'A new location means new hires, new suppliers and customers who have never heard of them.', where: 'Company news pages, the founder’s LinkedIn posts and job ads in a new city.', note: ['Saw [company] is opening in [city], announced ', '. What has to be sorted there first?'] },
    { name: 'A new service or product', fits: ['agency', 'consulting'], why: 'A launch needs its first few clients before anyone can refer it.', where: 'Company news pages and launch posts.', note: ['Saw [company] launched [service] on ', '. Who are you hoping buys it first?'] },
    { name: 'A new leader in the team you sell to', fits: ['it', 'consulting', 'recruitment'], why: 'A new head of department looks again at how things run and who helps.', where: 'Company news pages and the person’s own LinkedIn post.', note: ['Saw [company] named you [title] on ', '. What are you looking at first?'] },
    { name: 'A post about a problem you solve', fits: ['agency', 'it', 'consulting', 'recruitment', 'other'], why: 'They have already said it in public, so you can answer what they wrote.', where: 'LinkedIn posts by founders and leaders on your list.', note: ['Read your post about [problem] from ', '. What have you tried so far?'] },
    { name: 'New funding or a new owner', fits: ['it', 'recruitment', 'other'], why: 'New money or a new owner usually comes with a plan somebody has to deliver.', where: 'SEC Form D on EDGAR for US companies. Company or investor news pages elsewhere.', note: ['Saw the news about [company] from ', '. What has to be ready first?'] },
  ];

  const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids); return n; };
  const questions = AREAS.flatMap(area => area.questions.map(([text, help]) => ({ area, text, help })));
  let answers = [], current = 0, kind = '', kindLabel = '', result = null, moving = false;

  const show = name => {
    for (const pane of $$('[data-pane]')) pane.hidden = pane.dataset.pane !== name;
    $('h2', $(`[data-pane="${name}"]`)).focus({ preventScroll: true });
    const top = $('#check').getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * .4) scrollTo({ top: scrollY + top - 24, behavior: calm.matches ? 'auto' : 'smooth' });
  };

  const firm = $('[data-pane="firm"]');
  firm.addEventListener('submit', e => {
    e.preventDefault();
    const picked = $('[name="kind"]:checked');
    $('[data-firm-error]').textContent = picked ? '' : 'Choose the closest one.';
    if (!picked) { $('[name="kind"]').focus(); return; }
    kind = picked.value; kindLabel = picked.nextElementSibling.textContent;
    draw(); show('quiz');
  });
  firm.addEventListener('change', () => { $('[data-firm-error]').textContent = ''; });

  const buttons = ANSWERS.map((label, value) => {
    const b = el('button', 'answer', el('span', '', String(value + 1)), label);
    b.type = 'button';
    b.addEventListener('click', () => choose(value));
    return b;
  });
  $('[data-answers]').append(...buttons);
  const mark = value => buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === value)));
  const draw = () => {
    const { area, text, help } = questions[current];
    $('[data-area]').textContent = area.name;
    $('[data-count]').textContent = `Question ${current + 1} of ${questions.length}`;
    $('[data-progress]').style.transform = `scaleX(${current / questions.length})`;
    $('[data-question]').textContent = text;
    $('[data-help]').textContent = help;
    mark(answers[current]);
  };
  const choose = value => {
    if (moving) return;
    moving = true; answers[current] = value; mark(value);
    setTimeout(() => {
      moving = false;
      if (current === questions.length - 1) { score(); return; }
      current += 1; draw(); $('[data-question]').focus({ preventScroll: true });
    }, 220);
  };
  $('[data-back]').addEventListener('click', () => {
    if (moving) return;
    if (!current) { show('firm'); return; }
    current -= 1; draw(); $('[data-question]').focus({ preventScroll: true });
  });
  document.addEventListener('keydown', e => {
    if ($('[data-pane="quiz"]').hidden || $('[data-landing]').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-5]$/.test(e.key)) choose(Number(e.key) - 1);
  });

  const bars = () => {
    for (const box of $$('[data-bars]')) box.replaceChildren(...result.areas.map(item => {
      const fill = el('span');
      fill.style.transform = `scaleX(${item.score / 100})`;
      const track = el('span', 'track', fill);
      return el('div', item === result.order[0] && item.score < 100 ? 'meter low' : 'meter', el('span', '', item.area.name), track, el('span', '', String(item.score)));
    }));
  };
  const score = () => {
    const areas = AREAS.map((area, i) => {
      const points = answers.slice(i * 3, i * 3 + 3).reduce((a, b) => a + b, 0);
      return { area, points, score: Math.round(points / 12 * 100) };
    });
    const total = Math.round(areas.reduce((a, b) => a + b.points, 0) / 48 * 100);
    // Lowest first. A tie goes to the earlier area, because later ones build on it.
    result = { areas, total, band: [...BANDS].reverse().find(([from]) => total >= from), order: [...areas].sort((a, b) => a.points - b.points) };
    const low = result.order[0];
    $('[data-total]').textContent = total;
    $('[data-band]').textContent = result.band[1];
    $('[data-band-text]').textContent = result.band[2];
    $('[data-first-title]').textContent = low.score === 100 ? 'All four areas scored 100.' : low.score >= 75 ? `${low.area.name} is your lowest area, and it is in good shape.` : `Fix first: ${low.area.name}`;
    $('[data-first-text]').textContent = low.score === 100 ? 'Check again when you add a service or a market.' : low.score >= 75 ? 'This is the area with the most room to improve.' : `${low.area.problem} ${low.area.detail}`;
    bars(); show('score');
  };

  const gate = $('[data-gate]');
  const fail = (input, message) => {
    $(`#${input.id}-error`).textContent = message;
    message ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid');
  };
  gate.addEventListener('input', e => { if (e.target.id) fail(e.target, ''); });
  const send = async fields => {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: KEY, from_name: 'Pipelind website', ...fields }), signal: AbortSignal.timeout(15000),
    });
    const data = await response.json();
    if (!response.ok || data.success !== true) throw new Error('Not saved');
  };
  gate.addEventListener('submit', async e => {
    e.preventDefault();
    const button = $('button[type="submit"]', gate), name = $('#g-name'), email = $('#g-email');
    if (button.getAttribute('aria-disabled') === 'true') return;
    fail(name, name.value.trim() ? '' : 'Add your first name.');
    fail(email, /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email.value.trim()) ? '' : 'Check the email address. It should look like you@yourfirm.com.');
    const wrong = $('[aria-invalid="true"]', gate);
    if (wrong) { wrong.focus(); return; }
    button.setAttribute('aria-disabled', 'true'); button.textContent = 'Opening';
    const query = new URLSearchParams(location.search);
    const fields = {
      subject: `Pipeline check: ${name.value.trim()}, ${result.total}/100, fix ${result.order[0].area.name} first`,
      name: name.value.trim(), email: email.value.trim(), firm_type: kindLabel, score: `${result.total}/100 (${result.band[1]})`,
      areas: result.areas.map(i => `${i.area.name} ${i.score}`).join(', '),
      answers: questions.map((q, i) => `${i + 1}. ${q.text} ${ANSWERS[answers[i]]}`).join('\n'),
      campaign: ['utm_source', 'utm_medium', 'utm_campaign'].map(k => query.get(k)).filter(Boolean).join(' / ') || 'None',
      botcheck: $('[name="botcheck"]', gate).checked,
    };
    // Try twice. If it still fails, they get their plan anyway.
    try { await send(fields); } catch { await send(fields).catch(() => {}); }
    button.removeAttribute('aria-disabled'); button.textContent = 'Show My Plan';
    report(name.value.trim());
  });

  const report = name => {
    $('[data-report-title]').textContent = `${name}, your firm scored ${result.total} out of 100`;
    $('[data-report-text]').textContent = `${result.band[1]}. ${result.band[2]}`;
    $('[data-fixes]').replaceChildren(...result.order.slice(0, 3).map(({ area, score: s }) => el('li', '',
      el('p', '', el('strong', '', area.name), ` ${s} out of 100`),
      el('div', '', el('h3', '', area.fix), el('p', '', area.how), el('p', '', el('strong', '', 'Do this first: '), area.first)))));
    const row = (t, ...c) => el('div', '', el('dt', '', t), el('dd', '', ...c));
    $('[data-map]').replaceChildren(...SIGNALS.filter(s => s.fits.includes(kind)).map(s => el('article', 'map-row', el('h3', '', s.name),
      el('dl', '', row('Why it matters', s.why), row('Where to look', s.where), row('Example note', s.note[0], el('mark', '', '[date]'), s.note[1])))));
    $('.check-hero').hidden = true; $('[data-landing]').hidden = true; $('[data-report]').hidden = false;
    scrollTo({ top: 0, behavior: 'auto' });
    $('[data-report-title]').focus({ preventScroll: true });
  };
  for (const b of $$('[data-retake]')) b.addEventListener('click', () => {
    answers = []; current = 0;
    $('.check-hero').hidden = false; $('[data-landing]').hidden = false; $('[data-report]').hidden = true;
    show('firm');
  });
  $('[data-print]').addEventListener('click', () => print());
})();
