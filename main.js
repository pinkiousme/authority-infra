/* ------------------------------------------------------------------
   Site settings. Change these values; nothing else needs editing.
   The Web3Forms key is public by design: it only lets this form send
   to the inbox the key was created for.
------------------------------------------------------------------- */
var CONFIG = {
  web3formsKey: '54e4bfc3-4b35-49a5-979f-988a9ac22fa2',
  calendlyUrl: 'https://calendly.com/saurabh_zentro/30-min',
  linkedinUrl: 'https://www.linkedin.com/in/saurabh-m15/',
  leadSubject: 'Preview request',          // email subject prefix
  leadFromName: 'pipelind.com',            // sender name shown in the inbox
  showcase: {
    secondsPerLoop: { left: 120, right: 105 }, // lower = faster
    resumeAfterMs: 2500                      // pause after a swipe or tap
  }
};

(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) doc.classList.add('motion');
  var motion = doc.classList.contains('motion');

  /* Funnel: SMIL pulses run only with motion allowed, pause off screen and on request */
  var fnSvgs = document.querySelectorAll('.fn-svg');
  var fnSvg = fnSvgs[0];
  if (fnSvg && fnSvg.pauseAnimations) {
    var fnBox = fnSvg.closest('.funnel');
    var fnBtn = document.getElementById('fn-toggle');
    var fnUser = false;
    if (!motion) {
      fnSvgs.forEach(function (sv) { sv.pauseAnimations(); sv.setCurrentTime(1.3); });
    } else {
      fnBtn.hidden = false;
      var fnSet = function (run) {
        fnSvgs.forEach(function (sv) { if (run) sv.unpauseAnimations(); else sv.pauseAnimations(); });
        fnBox.classList.toggle('is-paused', !run);
      };
      new IntersectionObserver(function (es) {
        if (!fnUser) fnSet(es[0].isIntersecting);
      }).observe(fnBox);
      fnBtn.addEventListener('click', function () {
        fnUser = !fnUser;
        fnBtn.setAttribute('aria-pressed', String(fnUser));
        fnBtn.textContent = fnUser ? 'Play animation' : 'Pause animation';
        fnSet(!fnUser);
      });
    }
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* Calendly links take their URL from CONFIG, tagged by placement */
  document.querySelectorAll('a[data-calendly]').forEach(function (a) {
    a.href = CONFIG.calendlyUrl + '?utm_source=pipelind&utm_medium=site&utm_campaign=' + a.dataset.calendly;
  });

  /* ---------------- Exhibit tray ----------------
     Each lane drifts on its own; visitors can drag or swipe it, and it
     stops on hover, keyboard focus, the Pause button, or off-screen. */
  var lanesEl = document.getElementById('lanes');
  var items = [];
  var lanes = [];
  document.querySelectorAll('.lane').forEach(function (lane) {
    var track = lane.querySelector('.track');
    var originals = Array.prototype.slice.call(track.children);
    originals.forEach(function (li) { items.push(li.querySelector('.ex')); });
    lane.querySelectorAll('img').forEach(function (img) { img.draggable = false; });
    if (!motion) return;
    function addSet() {
      originals.forEach(function (li) {
        var c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        c.dataset.cloneLi = '';
        var b = c.querySelector('button');
        b.tabIndex = -1;
        b.dataset.clone = items.indexOf(li.querySelector('.ex'));
        c.querySelector('img').draggable = false;
        track.appendChild(c);
      });
    }
    addSet();
    var right = lane.dataset.dir === 'right';
    lanes.push({
      lane: lane, track: track, addSet: addSet, dir: right ? -1 : 1,
      secs: right ? CONFIG.showcase.secondsPerLoop.right : CONFIG.showcase.secondsPerLoop.left,
      pos: 0, period: 0, hold: 0, drag: null, suppress: false
    });
  });

  var userPaused = false, hover = false, focused = false, onScreen = true;

  function measure() {
    lanes.forEach(function (s) {
      var first = s.track.children[0];
      var clone = s.track.querySelector('[data-clone-li]');
      var firstRun = !s.period;
      s.period = clone.offsetLeft - first.offsetLeft;
      /* Start with the first exhibit clear of the faded edge */
      if (firstRun && s.period) s.pos = s.period - 64;
      /* One set narrower than the lane would leave bare paper: add copies */
      var guard = 0;
      while (s.period && s.track.scrollWidth < s.period + s.lane.clientWidth + 40 && guard++ < 6) s.addSet();
    });
  }

  if (motion && lanes.length) {
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener('load', measure);

    lanesEl.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
    lanesEl.addEventListener('pointerleave', function () { hover = false; });
    lanesEl.addEventListener('focusin', function () { focused = true; });
    lanesEl.addEventListener('focusout', function (e) { if (!lanesEl.contains(e.relatedTarget)) focused = false; });
    new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; }).observe(lanesEl);

    lanes.forEach(function (s) {
      var lane = s.lane;
      /* Keyboard focus scrolls the clipped lane natively; fold that into pos */
      lane.addEventListener('scroll', function () {
        if (lane.scrollLeft) { s.pos += lane.scrollLeft; lane.scrollLeft = 0; }
      });
      lane.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        s.drag = { x: e.clientX, y: e.clientY, pos: s.pos, id: e.pointerId, moved: false };
      });
      lane.addEventListener('pointermove', function (e) {
        var d = s.drag;
        if (!d || e.pointerId !== d.id) return;
        var dx = e.clientX - d.x;
        if (!d.moved) {
          if (Math.abs(e.clientY - d.y) > Math.abs(dx)) { if (Math.abs(e.clientY - d.y) > 8) s.drag = null; return; }
          if (Math.abs(dx) < 6) return;
          d.moved = true;
          lane.setPointerCapture(e.pointerId);
          lane.classList.add('is-dragging');
        }
        s.pos = d.pos - dx;
      });
      function end() {
        if (!s.drag) return;
        if (s.drag.moved) {
          s.suppress = true;
          setTimeout(function () { s.suppress = false; }, 0);
        }
        s.drag = null;
        s.hold = performance.now() + CONFIG.showcase.resumeAfterMs;
        lane.classList.remove('is-dragging');
      }
      lane.addEventListener('pointerup', end);
      lane.addEventListener('pointercancel', end);
      lane.addEventListener('click', function (e) {
        if (s.suppress) { e.stopPropagation(); e.preventDefault(); }
      }, true);
    });

    var last = 0;
    (function frame(t) {
      var dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
      last = t;
      var running = !userPaused && !hover && !focused && onScreen;
      lanes.forEach(function (s) {
        if (!s.period) return;
        if (running && !s.drag && t > s.hold) s.pos += s.dir * (s.period / s.secs) * dt;
        s.pos = ((s.pos % s.period) + s.period) % s.period;
        s.track.style.transform = 'translate3d(' + (-s.pos).toFixed(2) + 'px,0,0)';
      });
      requestAnimationFrame(frame);
    })(0);
  }

  var toggle = document.getElementById('tray-toggle');
  if (toggle) {
    if (!motion) toggle.hidden = true;
    toggle.addEventListener('click', function () {
      userPaused = !userPaused;
      lanesEl.classList.toggle('is-paused', userPaused);
      toggle.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      toggle.textContent = userPaused ? 'Play' : 'Pause';
    });
  }

  /* ---------------- Viewer ---------------- */
  var viewer = document.getElementById('viewer');
  var vImg = document.getElementById('viewer-img');
  var vCap = document.getElementById('viewer-cap');
  var current = 0, opener = null;
  var vFrame = document.getElementById('viewer-frame');
  var vHint = document.getElementById('viewer-hint');
  function show(i) {
    current = (i + items.length) % items.length;
    var b = items[current], img = b.querySelector('img');
    var wide = b.classList.contains('ex-wide');
    vImg.src = b.dataset.full;
    vImg.alt = img.alt.replace(/ \(still frame; opens animated\)$/, '');
    vImg.dataset.kind = wide ? 'wide' : 'tall';
    vCap.textContent = b.dataset.cap + ' (' + (current + 1) + ' of ' + items.length + ')';
    vFrame.scrollLeft = 0;
    requestAnimationFrame(function () { vHint.hidden = !(vFrame.scrollWidth > vFrame.clientWidth + 4); });
  }
  function open(i, from) {
    opener = from;
    show(i);
    if (typeof viewer.showModal === 'function') viewer.showModal(); else viewer.setAttribute('open', '');
    document.getElementById('v-close').focus();
  }
  lanesEl.addEventListener('click', function (e) {
    var b = e.target.closest('.ex');
    if (!b) return;
    var isClone = b.dataset.clone !== undefined;
    var i = isClone ? +b.dataset.clone : items.indexOf(b);
    open(i, isClone ? items[i] : b);
  });
  document.getElementById('v-prev').addEventListener('click', function () { show(current - 1); });
  document.getElementById('v-next').addEventListener('click', function () { show(current + 1); });
  document.getElementById('v-close').addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
  });
  /* Swipe between exhibits inside the viewer on touch screens */
  var sx = null;
  vImg.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  vImg.addEventListener('pointerup', function (e) {
    if (sx === null) return;
    if (vFrame.scrollWidth > vFrame.clientWidth + 4) { sx = null; return; } /* sideways scroll, not a swipe */
    var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
  });
  viewer.addEventListener('close', function () { if (opener) opener.focus({ preventScroll: true }); });

  /* Links that cite a sample open it in the viewer */
  document.querySelectorAll('a[data-open]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      open(+a.dataset.open, a);
    });
  });

  /* While the form is on screen, the header offers the call instead */
  var barCta = document.getElementById('bar-cta');
  var barBook = document.getElementById('bar-book');
  var sheet = document.getElementById('request');
  if (barCta && barBook && sheet && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var quiet = en[0].isIntersecting;
      barCta.hidden = quiet;
      barBook.hidden = !quiet;
    }, { threshold: 0.35 }).observe(sheet);
  }

  /* ---------------- Number helpers ---------------- */
  function money(v) {
    if (v >= 1e6) return '$' + (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (v >= 1e3) return '$' + Math.round(v / 1e3) + 'k';
    return '$' + Math.round(v);
  }
  function out(key) { return document.querySelector('[data-out="' + key + '"]'); }
  function setText(key, text) { var el = out(key); if (el && el.textContent !== text) el.textContent = text; }
  /* Figures roll to their new value: the console's one motion moment for numbers */
  function roll(key, to, fmt) {
    var el = out(key);
    if (!el) return;
    var from = el._v === undefined ? to : el._v;
    el._v = to;
    if (!motion || from === to) { el.textContent = fmt(to); return; }
    var t0 = performance.now(), dur = 420;
    cancelAnimationFrame(el._raf);
    (function step(t) {
      var k = Math.min((t - t0) / dur, 1);
      k = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * k);
      if (k < 1) el._raf = requestAnimationFrame(step);
    })(t0);
  }
  function bar(key, pct) {
    var el = document.querySelector('[data-bar="' + key + '"]');
    if (el) el.style.setProperty('--w', Math.max(0, Math.min(100, pct)) + '%');
  }
  function fill(r) {
    r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  }
  function showVal(key, text) {
    var el = document.querySelector('[data-show="' + key + '"]');
    if (el) el.textContent = text;
  }

  /* ---------------- Format console ---------------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  var currentTab = 0;
  var tabDesc = document.getElementById('tab-desc');
  function selectTab(i, focus) {
    if (i === currentTab && !panels[i].hidden) { if (focus) tabs[i].focus(); return; }
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    currentTab = i;
    var p = panels[i];
    p.classList.remove('is-entering');
    void p.offsetWidth;
    p.classList.add('is-entering');
    if (focus) tabs[i].focus();
    if (tabDesc) tabDesc.textContent = tabs[i].querySelector('span').textContent;
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(i); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = tabs.length, to = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') to = (i + 1) % n;
      else if (k === 'ArrowUp' || k === 'ArrowLeft') to = (i - 1 + n) % n;
      else if (k === 'Home') to = 0;
      else if (k === 'End') to = n - 1;
      if (to === null) return;
      e.preventDefault();
      selectTab(to, true);
    });
  });
  panels.forEach(function (p) { p.addEventListener('animationend', function (e) { if (e.target === p) p.classList.remove('is-entering'); }); });
  /* Format pills in the hero open their sample in the console */
  document.querySelectorAll('a[data-format]').forEach(function (a) {
    a.addEventListener('click', function () { selectTab(+a.dataset.format); });
  });

  /* Diagnostic */
  var STAGES = ['Fragile', 'Stable', 'Scalable'];
  function diag() {
    var v = +document.querySelector('input[name=dq]:checked').value;
    var score = v * 25;
    var st = score < 40 ? 0 : score < 75 ? 1 : 2;
    roll('d-score', score, function (x) { return String(Math.round(x)); });
    bar('d-bar', score);
    setText('d-stage', STAGES[st]);
    setText('d-pri', v <= 2 ? 'cash collection' : 'pricing, your next-lowest area');
    document.querySelectorAll('[data-stage]').forEach(function (s) { s.classList.toggle('is-on', +s.dataset.stage === st); });
  }
  document.querySelectorAll('input[name=dq]').forEach(function (r) { r.addEventListener('change', diag); });

  /* Scorecard */
  var scBtns = document.querySelectorAll('.sc-list button');
  scBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      scBtns.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      setText('sc-note', b.dataset.note);
    });
  });

  /* Valuation */
  var MULT = [[4, 6], [6, 8.5], [8, 11]];
  var vRev = document.getElementById('v-rev'), vMar = document.getElementById('v-mar');
  function val() {
    var rev = +vRev.value * 1e6, mar = +vMar.value / 100;
    var g = +document.querySelector('input[name=vg]:checked').value;
    var e = rev * mar, m = MULT[g];
    showVal('v-rev', money(rev)); showVal('v-mar', vMar.value + '%');
    fill(vRev); fill(vMar);
    roll('v-low', e * m[0], money);
    roll('v-high', e * m[1], money);
    setText('v-math', 'EBITDA ' + money(e) + ' × ' + m[0].toFixed(1) + ' to ' + m[1].toFixed(1));
  }
  [vRev, vMar].forEach(function (r) { r.addEventListener('input', val); });
  document.querySelectorAll('input[name=vg]').forEach(function (r) { r.addEventListener('change', val); });

  /* ROI */
  var rFee = document.getElementById('r-fee'), rMo = document.getElementById('r-mo'), rGain = document.getElementById('r-gain');
  function roi() {
    var fee = +rFee.value, mo = +rMo.value, gain = +rGain.value;
    var cost = fee * mo, back = gain * mo / 12;
    showVal('r-fee', '$' + fee.toLocaleString('en-US'));
    showVal('r-mo', mo + ' months');
    showVal('r-gain', money(gain));
    [rFee, rMo, rGain].forEach(fill);
    roll('r-roi', (back - cost) / cost * 100, function (x) { return Math.round(x) + '%'; });
    var pay = cost / (gain / 12);
    setText('r-pay', pay > mo ? 'more than ' + mo + ' months' : pay.toFixed(1) + ' months');
  }
  [rFee, rMo, rGain].forEach(function (r) { r.addEventListener('input', roi); });

  /* Readiness */
  var checks = document.querySelectorAll('.checks input');
  function ready() {
    var on = 0, gaps = [];
    checks.forEach(function (c) { if (c.checked) on++; else gaps.push(c.value); });
    var pct = Math.round(on / checks.length * 100);
    roll('q-pct', pct, function (x) { return Math.round(x) + '%'; });
    bar('q-bar', pct);
    setText('q-level', pct < 50 ? 'Not yet' : pct < 100 ? 'Getting there' : 'Ready to raise');
    setText('q-gap', gaps.length ? 'Next: ' + gaps[0].charAt(0).toLowerCase() + gaps[0].slice(1) + '.' : 'Nothing missing on this list.');
  }
  checks.forEach(function (c) { c.addEventListener('change', ready); });

  /* Benchmark */
  var BM = {
    gm: { min: 20, max: 90, band: [55, 72], unit: '%', up: true, def: 61 },
    dso: { min: 10, max: 90, band: [32, 48], unit: ' days', up: false, def: 58 },
    nrr: { min: 70, max: 140, band: [98, 115], unit: '%', up: true, def: 104 }
  };
  var bVal = document.getElementById('b-val');
  var bmEl = function (k) { return document.querySelector('[data-bm="' + k + '"]'); };
  function bench(reset) {
    var m = BM[document.querySelector('input[name=bm]:checked').value];
    if (reset) { bVal.min = m.min; bVal.max = m.max; bVal.value = m.def; }
    var v = +bVal.value, span = m.max - m.min;
    var pos = function (x) { return ((x - m.min) / span * 100) + '%'; };
    fill(bVal);
    showVal('b-val', v + m.unit);
    bmEl('band').style.setProperty('--l', pos(m.band[0]));
    bmEl('band').style.setProperty('--w', ((m.band[1] - m.band[0]) / span * 100) + '%');
    bmEl('you').style.setProperty('--x', pos(v));
    bmEl('youlab').textContent = v + m.unit;
    bmEl('min').textContent = m.min + m.unit;
    bmEl('max').textContent = m.max + m.unit;
    var inside = v >= m.band[0] && v <= m.band[1];
    var better = m.up ? v > m.band[1] : v < m.band[0];
    setText('b-verdict', inside ? 'Inside the peer range.' : better ? 'Better than the peer range. Lead with it.' : 'Outside the peer range. This is the first thing I’d look at.');
    setText('b-peer', 'Peer range ' + m.band[0] + ' to ' + m.band[1] + m.unit + '.');
  }
  bVal.addEventListener('input', function () { bench(false); });
  document.querySelectorAll('input[name=bm]').forEach(function (r) { r.addEventListener('change', function () { bench(true); }); });

  /* Settle every sample to its starting values without motion */
  var wasMotion = motion; motion = false;
  diag(); val(); roi(); ready(); bench(true);
  motion = wasMotion;

  /* "Request this format" carries the choice into the form */
  var fmtSel = document.getElementById('f-format');
  var fmtChange = document.getElementById('f-change');
  /* "Compare" goes back to the console, on the format chosen */
  fmtChange.addEventListener('click', function () {
    tabs.forEach(function (t, i) { if (t.querySelector('b').textContent === fmtSel.value) selectTab(i); });
  });
  document.querySelectorAll('a[data-pick]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      fmtSel.value = a.dataset.pick;
      var f = fmtSel.closest('.field');
      f.classList.add('is-picked');
      fmtChange.hidden = false;
      sheet.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' });
      setTimeout(function () { document.getElementById('f-name').focus({ preventScroll: true }); }, motion ? 600 : 0);
    });
  });
  fmtSel.addEventListener('change', function () { fmtSel.closest('.field').classList.toggle('is-picked', !!fmtSel.value); fmtChange.hidden = !fmtSel.value; });

  /* ---------------- Live framework tie-out ----------------
     As a CFO types a principle, it is set down as a scored question
     under the field. Plain wording rules, no AI. */
  var fwInput = document.getElementById('f-fw');
  var tieCard = document.getElementById('tieout');
  var tieTimer = null, lastTie = '';
  var IMPERATIVE = /^(fix|track|know|build|price|reprice|raise|review|cut|set|get|keep|hold|measure|close|collect|plan|hire|stop|start|protect|invoice|forecast|bill|charge|own|focus|run|reduce|grow|check|test|lead|separate|automate|document|standardise|standardize|prioritise|prioritize|align|match|watch|report|agree|limit|cap|bank|save|spend|invest|delegate|systemise|systemize)\b/i;
  function firstPrinciple(v) {
    v = v.replace(/\s+/g, ' ').trim();
    var m = v.match(/^(.{8,160}?[.!?])(\s|$)/);
    var s = (m ? m[1] : v).trim();
    if (s.length > 140) s = s.slice(0, 137).replace(/\s+\S*$/, '') + '...';
    return s;
  }
  function toQuestion(s) {
    var body = s.replace(/[.!?]+$/, '');
    var m;
    if ((m = body.match(/^(?:you|founders|owners|firms|companies|businesses)\s+(?:should|must|need to|have to|ought to)\s+(.+)$/i))) body = 'We ' + m[1];
    else if ((m = body.match(/^always\s+(.+)$/i))) body = 'We always ' + m[1];
    else if ((m = body.match(/^never\s+(.+)$/i))) body = 'We never ' + m[1];
    else if ((m = body.match(/^(?:don't|don’t|do not)\s+(.+)$/i))) body = 'We don’t ' + m[1];
    else if (IMPERATIVE.test(body)) body = 'We ' + body.charAt(0).toLowerCase() + body.slice(1);
    else return '“' + s.replace(/[.!?]*$/, '.') + '” How true is this for your business today?';
    return '“' + body.replace(/\byour\b/gi, 'our').replace(/\byou\b/gi, 'we') + '.”';
  }
  function looksLikeLink(v) {
    return /^(https?:\/\/|www\.)\S+$/i.test(v) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v);
  }
  function tieOut() {
    var v = fwInput.value.trim();
    if (v.length < 12) { tieCard.hidden = true; lastTie = ''; return; }
    var key, q;
    if (looksLikeLink(v)) {
      var host = v.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0];
      key = 'link:' + host;
      q = 'I’ll read your framework on ' + host + ' and turn each principle into a scored question or input.';
    } else {
      var s = firstPrinciple(v);
      key = s;
      q = toQuestion(s);
    }
    if (key === lastTie) return;
    lastTie = key;
    tieCard.querySelector('[data-tie=q]').textContent = q;
    var isLink = key.indexOf('link:') === 0;
    tieCard.querySelector('.tieout-scale').hidden = isLink;
    tieCard.querySelector('.tieout-h').textContent = isLink ? 'What happens next' : 'Your tool could ask';
    tieCard.hidden = false;
  }
  if (fwInput && tieCard) {
    fwInput.addEventListener('input', function () {
      clearTimeout(tieTimer);
      tieTimer = setTimeout(tieOut, 650);
    });
    /* Never reveal the card while the visitor is pressing Send: it would move the button */
    var sendBtn = document.querySelector('#preview-form button[type=submit]');
    sendBtn.addEventListener('pointerdown', function () { clearTimeout(tieTimer); });
  }

  /* ---------------- Preview request form (Web3Forms) ---------------- */
  var form = document.getElementById('preview-form');
  var err = document.getElementById('form-err');
  var sent = document.getElementById('form-sent');
  /* Each field shows its own message, tied to it with aria-describedby */
  function mark(id, msg) {
    var el = document.getElementById(id);
    var f = el.closest('.field');
    f.classList.toggle('bad', !!msg);
    f.querySelector('.ferr').textContent = msg || '';
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return !msg;
  }
  function normaliseUrl(v) {
    v = v.trim();
    if (v && !/^https?:\/\//i.test(v)) v = 'https://' + v;
    return v;
  }
  form.addEventListener('input', function (e) {
    if (e.target.id && e.target.closest('.field.bad')) mark(e.target.id, '');
    if (!form.querySelector('.field.bad')) err.textContent = '';
  });
  function checkLinkedIn(v) {
    if (!v) return '';
    var u = normaliseUrl(v);
    if (!/^https?:\/\/([\w-]+\.)*linkedin\.com\/\S+/i.test(u)) return 'That doesn\'t look like a LinkedIn profile link. Leave it blank if you prefer.';
    return '';
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.textContent = '';
    var name = form.elements['name'].value.trim();
    var firm = form.elements['firm'].value.trim();
    var liRaw = form.elements['linkedin'].value.trim();
    var li = liRaw ? normaliseUrl(liRaw) : '';
    var email = form.elements['email'].value.trim();
    var fw = form.elements['framework'].value.trim();
    var fmt = form.elements['format'].value || 'Not sure yet';
    var checks = [
      ['f-name', name ? '' : 'Please add your name.'],
      ['f-firm', firm ? '' : 'Please add your firm name.'],
      ['f-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : (email ? 'That email address looks incomplete.' : 'Please add your email, so I can send your preview.')],
      ['f-li', checkLinkedIn(liRaw)],
      ['f-fw', fw ? '' : 'Please add a link or a few lines about your framework.']
    ];
    var firstBad = null, count = 0;
    checks.forEach(function (c) { if (!mark(c[0], c[1])) { count++; if (!firstBad) firstBad = c[0]; } });
    if (firstBad) {
      err.textContent = count === 1 ? 'One field needs a fix.' : count + ' fields need a fix.';
      document.getElementById(firstBad).focus();
      return;
    }
    if (form.elements['botcheck'].checked) return;

    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    var payload = {
      access_key: CONFIG.web3formsKey,
      subject: CONFIG.leadSubject + ': ' + firm + ' (' + name + ')',
      from_name: CONFIG.leadFromName,
      name: name, firm: firm, email: email, linkedin: li, format: fmt, framework: fw,
      page: location.href
    };
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || 'Failed'); });
    }).then(function () {
      document.getElementById('sent-name').textContent = name.split(' ')[0];
      document.getElementById('sent-email').textContent = email;
      form.hidden = true;
      document.getElementById('h-form').textContent = 'Request received';
      var sub = document.querySelector('.request-sub');
      if (sub) sub.hidden = true;
      sent.hidden = false;
      [barCta].concat(Array.prototype.slice.call(document.querySelectorAll('.close-actions .btn-go'))).forEach(function (b) {
        if (!b) return;
        b.textContent = 'Preview requested';
        b.classList.add('is-done');
        b.setAttribute('aria-disabled', 'true');
        b.tabIndex = -1;
      });
      document.getElementById('h-form').focus();
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = 'Send me my free preview';
      err.textContent = 'That didn’t go through. Please try again in a moment, or book 30 minutes below.';
    });
  });
})();
