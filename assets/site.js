/* Pipelind site script: journey animation + resource hub. No dependencies. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Journey: post -> resource -> hub -> trust meter -> booked call ---------- */
  function setupJourney(j) {
    var nodes = j.querySelectorAll('.node');
    var rail = j.querySelector('.jrail');
    var meter = j.querySelector('.tube');
    var timers = [];
    var fills = ['12%', '34%', '56%', '82%', '82%'];
    var prog = ['10.7%', '33.5%', '56%', '72.8%', '89.3%'];

    function clear() { timers.forEach(clearTimeout); timers = []; }
    function show(step) {
      nodes.forEach(function (n, i) { n.classList.toggle('on', i <= step); });
      if (meter) meter.style.setProperty('--fill', fills[step]);
      if (rail) rail.style.setProperty('--prog', prog[step]);
    }
    function reset() {
      clear();
      nodes.forEach(function (n) { n.classList.remove('on'); });
      if (meter) meter.style.setProperty('--fill', '6%');
      if (rail) rail.style.setProperty('--prog', '0%');
    }
    function play() {
      if (reduce) { show(4); return; }
      reset();
      [0, 1, 2, 3, 4].forEach(function (s) {
        timers.push(setTimeout(function () { show(s); }, 250 + s * 850));
      });
    }
    var btn = j.querySelector('.replay');
    if (btn) btn.addEventListener('click', play);

    if (reduce || !('IntersectionObserver' in window)) { show(4); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { play(); io.disconnect(); } });
    }, { threshold: 0.45 });
    io.observe(j);
  }
  document.querySelectorAll('.journey').forEach(setupJourney);


  /* ---------- DM thread: messages appear one by one, with typing dots ---------- */
  function setupThread(t) {
    var items = Array.prototype.slice.call(t.querySelectorAll('.msg'));
    var dotsThem = t.querySelector('.typing.them-t');
    var dotsMe = t.querySelector('.typing.me');
    var timers = [];
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function showAll() { items.forEach(function (m) { m.classList.add('in'); }); [dotsThem, dotsMe].forEach(function (d) { if (d) d.classList.remove('on'); }); }
    function play() {
      if (reduce) { showAll(); return; }
      clear();
      items.forEach(function (m) { m.classList.remove('in'); });
      var tm = 300;
      items.forEach(function (m) {
        var who = m.classList.contains('me') ? dotsMe : m.classList.contains('them') ? dotsThem : null;
        var wait = parseInt(m.getAttribute('data-wait') || '0', 10);
        tm += wait;
        if (who) {
          (function (d, at) { timers.push(setTimeout(function () { if (d.parentNode) m.parentNode.insertBefore(d, m); d.classList.add('on'); }, at)); })(who, tm);
          tm += 900;
        }
        (function (msg, d, at) { timers.push(setTimeout(function () { if (d) d.classList.remove('on'); msg.classList.add('in'); }, at)); })(m, who, tm);
        tm += 650;
      });
    }
    var btn = t.querySelector('.replay');
    if (btn) btn.addEventListener('click', play);
    if (reduce || !('IntersectionObserver' in window)) { showAll(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { play(); io.disconnect(); } });
    }, { threshold: 0.35 });
    io.observe(t);
  }
  document.querySelectorAll('.dm').forEach(setupThread);

  /* ---------- Prompt blocks: copy and expand ---------- */
  document.querySelectorAll('.prompt').forEach(function (box) {
    var pre = box.querySelector('pre');
    var copy = box.querySelector('.copy');
    var more = box.querySelector('.more');
    if (more) more.addEventListener('click', function () {
      var open = box.classList.toggle('open');
      more.textContent = open ? 'Collapse' : 'Show the full prompt';
      more.setAttribute('aria-expanded', String(open));
    });
    if (copy) copy.addEventListener('click', function () {
      var text = pre.textContent;
      function done() { copy.textContent = 'Copied'; copy.classList.add('done'); setTimeout(function () { copy.textContent = 'Copy the prompt'; copy.classList.remove('done'); }, 2200); }
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done();
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    });
  });

  /* ---------- Resource hub: reads /resources/resources.json ---------- */
  var grid = document.getElementById('grid');
  if (!grid) return;
  var q = document.getElementById('q');
  var filters = document.getElementById('filters');
  var active = 'All';
  var live = [];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function card(r) {
    return '<a class="card" href="/resources/' + encodeURIComponent(r.slug) + '">' +
      '<span class="meta">' + esc(r.category) + ' &middot; ' + esc(r.minutes) + ' min' + (r.format ? ' &middot; ' + esc(r.format) : '') + '</span>' +
      '<h3>' + esc(r.title) + '</h3><p>' + esc(r.summary) + '</p><span class="go">Open the free resource</span></a>';
  }
  function draw() {
    var term = (q && q.value || '').trim().toLowerCase();
    var list = live.filter(function (r) {
      var inCat = active === 'All' || r.category === active;
      var hay = (r.title + ' ' + r.summary + ' ' + r.category + ' ' + (r.format || '')).toLowerCase();
      return inCat && (!term || hay.indexOf(term) > -1);
    });
    if (!live.length) {
      grid.innerHTML = '<div class="empty"><h3>The first free resource is on its way.</h3>' +
        '<p>New guides, kits and templates for B2B consultants and fractional executives land here. Follow along on LinkedIn to get each one the day it goes live.</p>' +
        '<a class="btn ghost" href="https://www.linkedin.com/in/saurabh-m15/" target="_blank" rel="noopener">Follow Saurabh on LinkedIn</a></div>';
    } else if (!list.length) {
      grid.innerHTML = '<div class="empty"><h3>No resources match that search.</h3><p>Try a shorter word, or clear the search to see everything.</p></div>';
    } else {
      grid.innerHTML = list.map(card).join('');
    }
  }
  function buildFilters() {
    if (!filters) return;
    var cats = ['All'];
    live.forEach(function (r) { if (cats.indexOf(r.category) < 0) cats.push(r.category); });
    cats = ['All'].concat(cats.slice(1).sort());
    if (cats.length < 3) { filters.hidden = true; return; }
    filters.innerHTML = cats.map(function (c) {
      return '<button type="button" aria-pressed="' + (c === active) + '">' + esc(c) + '</button>';
    }).join('');
    filters.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        active = b.textContent;
        filters.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        draw();
      });
    });
  }

  fetch('/resources/resources.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (all) {
      live = all.filter(function (r) { return r.status === 'live'; })
        .sort(function (a, b) { return String(b.published || '').localeCompare(String(a.published || '')); });
      if (!live.length && q) q.hidden = true;
      buildFilters();
      draw();
      if (q) q.addEventListener('input', draw);
    })
    .catch(function () {
      grid.innerHTML = '<div class="empty"><h3>The resources could not load.</h3><p>Refresh the page to try again.</p></div>';
    });
})();
