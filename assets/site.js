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
