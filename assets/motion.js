/* Pipelind motion graphics. Any element with data-viz animates when it scrolls into view.
   data-viz="count"  : numbers in [data-to] count up once
   data-viz="steps"  : children with [data-step] switch on one by one (data-interval ms, data-loop ms to repeat)
   data-viz="run"    : adds .run while visible (CSS loops), counts [data-to] numbers on each pass
   data-viz="engine" : weekly engine output demo with run-mode toggle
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

  var WEEKS = [
    [['post', 'Post: Why most B2B pricing pages lose buyers', 'With a custom visual'], ['vis', 'Carousel: 5 pricing-page checks', 'Designed in your brand'], ['res', 'Free resource: Pricing page checklist', 'Lead magnet and its landing page']],
    [['post', 'Post: The question I ask before any redesign', 'With a custom visual'], ['post', 'Post: What three clients changed first', 'With a custom visual'], ['vis', 'Visual: Before and after pricing table', 'Designed in your brand']],
    [['post', 'Post: Stop discounting your annual plan', 'With a custom visual'], ['res', 'Free resource: Annual plan calculator', 'Practical companion template'], ['vis', 'Visual: How buyers choose a plan', 'Designed in your brand']],
    [['post', 'Post: A live pricing page teardown', 'With a custom visual'], ['post', 'Post: What buyers ask before they book', 'With a custom visual'], ['vis', 'Carousel: 4 objections, answered', 'Designed in your brand']]
  ];

  V.engine = function (el) {
    var list = el.querySelector('.eng-list'), wk = el.querySelector('.eng-week');
    var modeT = el.querySelector('.eng-mode-t');
    el.querySelectorAll('.eng-mode button').forEach(function (b) {
      b.addEventListener('click', function () {
        el.querySelectorAll('.eng-mode button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        modeT.textContent = b.getAttribute('data-text');
      });
    });
    function card(a, ok) {
      return '<div class="asset"><span class="th ' + a[0] + '" aria-hidden="true"></span><div><b>' + a[1] + '</b><small>' + a[2] + '</small></div><span class="st' + (ok ? ' ok' : '') + '">' + (ok ? 'Approved' : 'Ready for review') + '</span></div>';
    }
    if (reduce) { wk.textContent = 'Week 1'; list.innerHTML = WEEKS[0].map(function (a) { return card(a, true); }).join(''); return; }
    wk.textContent = 'Week 1'; list.innerHTML = WEEKS[0].map(function (a) { return card(a, true); }).join('');
    var w = 0, timers = [], on = false;
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function week() {
      wk.textContent = 'Week ' + (w + 1);
      list.innerHTML = '';
      WEEKS[w % WEEKS.length].forEach(function (a, i) {
        timers.push(setTimeout(function () { list.insertAdjacentHTML('beforeend', card(a, false)); }, 300 + i * 450));
        timers.push(setTimeout(function () { var s = list.children[i] && list.children[i].querySelector('.st'); if (s) { s.textContent = 'Approved'; s.classList.add('ok'); } }, 2200 + i * 350));
      });
      timers.push(setTimeout(function () { w++; week(); }, 5200));
    }
    watch(el, function () { if (on) return; on = true; week(); }, function () { on = false; clear(); });
  };

  document.querySelectorAll('[data-viz]').forEach(function (el) { var f = V[el.getAttribute('data-viz')]; if (f) f(el); });
})();
