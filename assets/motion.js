/* Pipelind motion graphics. Any element with data-viz animates when it scrolls into view.
   data-viz="count"  : numbers in [data-to] count up once
   data-viz="steps"  : children with [data-step] switch on one by one (data-interval ms, data-loop ms to repeat)
   data-viz="run"    : adds .run while visible (CSS loops), counts [data-to] numbers on each pass
   data-viz="record" : prospect record demo with a "who sends" toggle
   Reduced motion: everything is shown in its finished state. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function watch(el, onIn, onOut, th) {
    if (!('IntersectionObserver' in window)) { onIn(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) onIn(); else if (onOut) onOut(); });
    }, { threshold: th || 0.3 }).observe(el);
  }
  function countTo(n, to, ms) {
    if (reduce) { n.textContent = to; return; }
    var t0 = performance.now();
    (function f(t) { var p = Math.min(1, (t - t0) / ms); n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  var V = {};

  V.count = function (el) {
    var done = false;
    watch(el, function () { if (done) return; done = true; el.querySelectorAll('[data-to]').forEach(function (n) { countTo(n, +n.getAttribute('data-to'), 1600); }); });
  };

  V.steps = function (el) {
    var items = Array.prototype.slice.call(el.querySelectorAll('[data-step]'));
    var gap = +(el.getAttribute('data-interval') || 500), loop = +(el.getAttribute('data-loop') || 0);
    var timers = [], running = false;
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function finish() { el.classList.add('on'); items.forEach(function (i) { i.classList.add('on'); }); }
    function play() {
      clear(); running = true;
      el.classList.remove('on'); items.forEach(function (i) { i.classList.remove('on'); });
      timers.push(setTimeout(function () { el.classList.add('on'); }, 60));
      items.forEach(function (it, k) { timers.push(setTimeout(function () { it.classList.add('on'); }, 200 + k * gap)); });
      if (loop) timers.push(setTimeout(play, 200 + items.length * gap + loop));
    }
    if (reduce) { finish(); return; }
    var started = false;
    watch(el, function () { if (!started || (loop && !running)) { started = true; play(); } }, function () { if (loop && running) { clear(); running = false; finish(); } });
  };

  V.run = function (el) {
    if (reduce) { el.querySelectorAll('[data-to]').forEach(function (n) { n.textContent = n.getAttribute('data-to'); }); return; }
    var tm = null;
    function tick() { el.querySelectorAll('[data-to]').forEach(function (n) { countTo(n, +n.getAttribute('data-to'), 4000); }); }
    watch(el, function () { if (el.classList.contains('run')) return; el.classList.add('run'); tick(); tm = setInterval(tick, 5000); },
      function () { el.classList.remove('run'); clearInterval(tm); });
  };

  /* Prospect record demo: three made-up prospects, fields fill in one by one */
  var RECORDS = [
    { co: 'Northvale', fields: [
      ['', 'Company', 'Northvale &middot; B2B SaaS &middot; 80 staff &middot; Austin'],
      ['', 'Decision-maker', 'Daniel Ortiz, VP Marketing'],
      ['sig', 'Signal', 'Hiring a Head of Growth (job post, 2 days ago)'],
      ['', 'Competitor context', 'Engages with two rival SEO agencies&rsquo; posts on content ROI'],
      ['grade', 'ICP match', '<i>A</i> Size, market and need all fit'],
      ['', 'Angle', 'Keep organic growing while the new hire ramps up'],
      ['msg', 'First message', '&ldquo;Hi Daniel, saw Northvale is hiring a Head of Growth. While that seat is open, is organic search staying in-house?&rdquo;']] },
    { co: 'Harlow Health', fields: [
      ['', 'Company', 'Harlow Health &middot; Healthtech &middot; 140 staff &middot; London'],
      ['', 'Decision-maker', 'Priya Shah, Marketing Director'],
      ['sig', 'Signal', 'Announced a Series A last month'],
      ['', 'Competitor context', 'Follows a rival PPC agency; commented on rising ad costs'],
      ['grade', 'ICP match', '<i>A</i> Budget just grew, team still small'],
      ['', 'Angle', 'Scaling paid search without burning the new budget'],
      ['msg', 'First message', '&ldquo;Hi Priya, congrats on the Series A. Are you scaling paid search with the in-house team, or bringing in help?&rdquo;']] },
    { co: 'Corvin Logistics', fields: [
      ['', 'Company', 'Corvin Logistics &middot; Logistics software &middot; 60 staff &middot; Toronto'],
      ['', 'Decision-maker', 'Marc Dubois, CEO'],
      ['sig', 'Signal', 'Launched a new product line this week'],
      ['', 'Competitor context', 'Commented on a rival agencyRecently stopped working with a competing agency (public post)rsquo;s launch-page teardown'],
      ['grade', 'ICP match', '<i>B</i> Good fit, smaller budget'],
      ['', 'Angle', 'Launch pages that turn demo traffic into calls'],
      ['msg', 'First message', '&ldquo;Hi Marc, saw the new product line go live. Is the launch traffic landing on a dedicated page yet?&rdquo;']] }
  ];

  V.record = function (el) {
    var list = el.querySelector('.rec-list'), wk = el.querySelector('.eng-week'), modeT = el.querySelector('.eng-mode-t');
    function mode() { var b = el.querySelector('.eng-mode button[aria-pressed="true"]'); return b ? b.getAttribute('data-st') : 'Ready'; }
    el.querySelectorAll('.eng-mode button').forEach(function (b) {
      b.addEventListener('click', function () {
        el.querySelectorAll('.eng-mode button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        modeT.textContent = b.getAttribute('data-text');
        var st = list.querySelector('.rec-st span.ok'); if (st) st.textContent = mode();
      });
    });
    function row(f) { return '<div class="rec' + (f[0] ? ' ' + f[0] : '') + '"><small>' + f[1] + '</small><b>' + f[2] + '</b></div>'; }
    function full(k) { return RECORDS[k].fields.map(row).join('') + '<div class="rec-st"><span class="ok">' + mode() + '</span></div>'; }
    wk.textContent = '1 of ' + RECORDS.length; list.innerHTML = full(0);
    if (reduce) return;
    var k = 0, timers = [], on = false;
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function show() {
      var r = RECORDS[k % RECORDS.length];
      wk.textContent = (k % RECORDS.length + 1) + ' of ' + RECORDS.length;
      list.innerHTML = '';
      r.fields.forEach(function (f, i) { timers.push(setTimeout(function () { list.insertAdjacentHTML('beforeend', row(f)); }, 250 + i * 420)); });
      var t = 250 + r.fields.length * 420;
      timers.push(setTimeout(function () { list.insertAdjacentHTML('beforeend', '<div class="rec-st"><span>Researched</span></div>'); }, t));
      timers.push(setTimeout(function () { var s = list.querySelector('.rec-st span'); if (s) { s.textContent = mode(); s.classList.add('ok'); } }, t + 900));
      timers.push(setTimeout(function () { k++; show(); }, t + 4200));
    }
    watch(el, function () { if (on) return; on = true; show(); }, function () { on = false; clear(); });
  };

  document.querySelectorAll('[data-viz]').forEach(function (el) { var f = V[el.getAttribute('data-viz')]; if (f) f(el); });
})();
