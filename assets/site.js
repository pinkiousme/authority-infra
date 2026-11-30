/* Pipelind site script. No dependencies. The funnel diagram lives in /assets/funnel.js. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function onView(el, cb, th) {
    if (!('IntersectionObserver' in window)) { cb(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { cb(); io.disconnect(); } }); }, { threshold: th || 0.3 });
    io.observe(el);
  }

  /* ---------- Timed sequence helper: shows [data-seq] children in order ---------- */
  function sequence(root, steps, opts) {
    var timers = [], btn = root.querySelector('[data-replay]') || (opts && opts.button);
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function reset() { steps.forEach(function (s) { if (s.el) s.el.classList.remove(s.cls || 'shown'); if (s.dots) s.dots.classList.remove('on'); }); }
    function final() { clear(); steps.forEach(function (s) { if (s.el) s.el.classList.add(s.cls || 'shown'); if (s.dots) s.dots.classList.remove('on'); }); }
    function play() {
      if (reduce) { final(); return; }
      clear(); reset();
      var t = 300;
      steps.forEach(function (s) {
        t += s.wait || 0;
        if (s.dots) {
          (function (d, el, at) { timers.push(setTimeout(function () { if (el && el.parentNode) el.parentNode.insertBefore(d, el); d.classList.add('on'); }, at)); })(s.dots, s.el, t);
          t += s.type || 1000;
        }
        (function (s2, at) { timers.push(setTimeout(function () { if (s2.dots) s2.dots.classList.remove('on'); if (s2.el) s2.el.classList.add(s2.cls || 'shown'); if (s2.fn) s2.fn(); }, at)); })(s, t);
        t += s.gap || 700;
      });
      if (opts && opts.loop) timers.push(setTimeout(play, t + opts.loop));
    }
    if (btn) btn.addEventListener('click', play);
    if (reduce) { final(); return; }
    onView(root, play, 0.3);
  }

  /* ---------- Homepage hero demo ---------- */
  var demo = $('.demo');
  if (demo) {
    var cm = $$('.cmt', demo), ts = $$('.toast', demo);
    sequence(demo, [
      { el: cm[0], cls: 'on', wait: 600 }, { el: cm[1], cls: 'on', gap: 900 },
      { el: ts[0], cls: 'on', gap: 1300 }, { el: ts[1], cls: 'on', gap: 1300 }, { el: ts[2], cls: 'on', gap: 400 }
    ], { loop: 4200 });
  }

  /* ---------- Realistic messaging window ---------- */
  $$('.msgr').forEach(function (m) {
    var dotsThem = $('.typing', m);
    var steps = [];
    $$('[data-seq]', m).forEach(function (el) {
      var who = el.getAttribute('data-seq');
      var read = m.getAttribute('data-pace') === 'read';
      var len = (el.textContent || '').replace(/\s+/g, ' ').trim().length;
      var gap = read ? (who === 'note' ? 900 : Math.max(1800, len * 50)) : parseInt(el.getAttribute('data-gap') || '650', 10);
      steps.push({ el: el, dots: who === 'them' ? dotsThem : null, wait: read && who === 'me' ? 700 : parseInt(el.getAttribute('data-wait') || '0', 10), type: read ? 1700 : 1100, gap: gap });
    });
    var lp = m.getAttribute('data-loop');
    sequence(m, steps, lp ? { loop: +lp } : undefined);
  });

  /* ---------- Reading progress + contents list ---------- */
  var article = $('#article');
  var bar = $('.progress i');
  if (article && bar) {
    var onScroll = function () {
      var r = article.getBoundingClientRect(), h = r.height - window.innerHeight * 0.6;
      var p = Math.max(0, Math.min(1, -r.top / Math.max(1, h)));
      bar.style.width = (p * 100).toFixed(1) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  var toc = $('[data-toc]');
  if (toc && article) {
    var hs = $$('h2[id]', article);
    toc.querySelector('ol').innerHTML = hs.map(function (h) { return '<li><a href="#' + h.id + '">' + esc(h.getAttribute('data-short') || h.textContent) + '</a></li>'; }).join('');
    var links = $$('a', toc.querySelector('ol'));
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { links.forEach(function (a) { a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id); }); }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      hs.forEach(function (h) { io.observe(h); });
    }
  }

  /* ---------- Interactive prompt builder ---------- */
  $$('.pb').forEach(function (pb) {
    var pre = $('pre', pb), tpl = pre.textContent, key = 'pl-pb-' + (pb.getAttribute('data-key') || 'x');
    var fields = $$('[data-field]', pb);
    var saved = {}; try { saved = JSON.parse(store(key) || '{}') || {}; } catch (e) { saved = {}; }
    fields.forEach(function (f) { if (saved[f.getAttribute('data-field')]) f.value = saved[f.getAttribute('data-field')]; });
    var note = $('.saved', pb);
    function render() {
      var out = tpl, data = {};
      fields.forEach(function (f) { data[f.getAttribute('data-field')] = f.value.trim(); });
      var html = esc(tpl).replace(/\{\{(\w+)\|([^}]*)\}\}/g, function (_, k, ph) {
        return data[k] ? '<mark class="filled">' + esc(data[k]) + '</mark>' : '<mark>[' + ph + ']</mark>';
      });
      pre.innerHTML = html;
      pb._text = tpl.replace(/\{\{(\w+)\|([^}]*)\}\}/g, function (_, k, ph) { return data[k] || '[' + ph + ']'; });
      return data;
    }
    var tmr;
    fields.forEach(function (f) {
      f.addEventListener('input', function () {
        var d = render(); store(key, JSON.stringify(d));
        if (note) { note.hidden = false; clearTimeout(tmr); tmr = setTimeout(function () { note.hidden = true; }, 1800); }
      });
    });
    render();
    var more = $('.more', pb);
    if (more) more.addEventListener('click', function () {
      var open = pb.classList.toggle('open');
      more.textContent = open ? 'Collapse' : 'Show the full prompt';
      more.setAttribute('aria-expanded', String(open));
    });
    var clr = $('.clear', pb);
    if (clr) clr.addEventListener('click', function () { fields.forEach(function (f) { f.value = ''; }); store(key, '{}'); render(); });
    var copy = $('.copy', pb);
    if (copy) copy.addEventListener('click', function () {
      var text = pb._text;
      function done() { copy.textContent = 'Copied'; copy.classList.add('done'); setTimeout(function () { copy.textContent = 'Copy the prompt'; copy.classList.remove('done'); }, 2200); }
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done();
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    });
  });

  /* ---------- Mobile sticky CTA: appears after the hero, hides near the final CTA ---------- */
  var mcta = $('.mcta'), heroEl = $('.hero, .r-hero'), finalEl = $('.final');
  if (mcta && heroEl && 'IntersectionObserver' in window) {
    var pastHero = false, atFinal = false;
    var upd = function () { mcta.classList.toggle('show', pastHero && !atFinal); };
    new IntersectionObserver(function (es) { es.forEach(function (e) { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); }); }).observe(heroEl);
    if (finalEl) new IntersectionObserver(function (es) { es.forEach(function (e) { atFinal = e.isIntersecting; upd(); }); }).observe(finalEl);
  }

  /* ---------- Resources: hub, latest card, keep reading ---------- */
  var grid = $('#grid'), latest = $('[data-latest]'), related = $('[data-related]');
  if (!grid && !latest && !related) return;

  function mins(r) { return /audit/i.test(r.format || '') ? ' min to complete' : ' min read'; }
  function link(r) { return r.href || '/resources/' + encodeURIComponent(r.slug); }
  function card(r) {
    return '<a class="card" href="' + esc(link(r)) + '">' +
      '<div class="cv"><span>' + esc(r.format || 'Free resource') + '</span><b>' + esc(r.title) + '</b></div>' +
      '<div class="cb"><span class="meta">' + esc(r.category) + ' &middot; ' + esc(r.minutes) + mins(r) + '</span>' +
      '<h3>' + esc(r.title) + '</h3><p>' + esc(r.summary) + '</p><span class="go">Open the free resource</span></div></a>';
  }
  var METHOD = { slug: null, href: '/methodology', title: 'The 7-step Pipeline Opportunity Method', summary: 'How we find agency clients worth talking to: from your ICP and competitor research to buying signals, personalized messages and outreach.', category: 'Method', minutes: 5, format: 'Guide' };
  function methodCard() {
    return '<a class="card" href="/methodology"><div class="cv"><span>Guide</span><b>' + esc(METHOD.title) + '</b></div><div class="cb"><span class="meta">Method &middot; 5 min read</span><h3>' + esc(METHOD.title) + '</h3><p>' + esc(METHOD.summary) + '</p><span class="go">Read how it works</span></div></a>';
  }

  fetch('/resources/resources.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (all) {
      var live = all.filter(function (r) { return r.status === 'live'; })
        .sort(function (a, b) { return String(b.published || '').localeCompare(String(a.published || '')); });

      if (latest) {
        if (!live.length) { latest.hidden = true; }
        else {
          var r0 = live[0];
          latest.href = link(r0);
          $('[data-l="title"]', latest).textContent = r0.title;
          $('[data-l="summary"]', latest).textContent = r0.summary;
          $('[data-l="meta"]', latest).textContent = 'Newest free resource · ' + r0.minutes + mins(r0);
        }
      }

      if (related) {
        var cur = related.getAttribute('data-related');
        var others = live.filter(function (r) { return r.slug !== cur; }).slice(0, 2);
        related.innerHTML = others.map(card).join('') + methodCard();
      }

      if (!grid) return;
      var q = $('#q'), filters = $('#filters'), active = 'All';
      function draw() {
        var term = (q && q.value || '').trim().toLowerCase();
        var list = live.filter(function (r) {
          var inCat = active === 'All' || r.category === active;
          var hay = (r.title + ' ' + r.summary + ' ' + r.category + ' ' + (r.format || '')).toLowerCase();
          return inCat && (!term || hay.indexOf(term) > -1);
        });
        if (!live.length) {
          grid.innerHTML = '<div class="empty"><h3>The first free resource is on its way.</h3><p>Follow along on LinkedIn to get each one the day it goes live.</p></div>';
        } else if (!list.length) {
          grid.innerHTML = '<div class="empty"><h3>No resources match that search.</h3><p>Try a shorter word, or clear the search to see everything.</p></div>';
        } else {
          grid.innerHTML = list.map(card).join('');
        }
      }
      if (!live.length && q) q.hidden = true;
      if (filters) {
        var cats = [];
        live.forEach(function (r) { if (cats.indexOf(r.category) < 0) cats.push(r.category); });
        cats = ['All'].concat(cats.sort());
        if (cats.length < 3) filters.hidden = true;
        else {
          filters.innerHTML = cats.map(function (c) { return '<button type="button" aria-pressed="' + (c === active) + '">' + esc(c) + '</button>'; }).join('');
          $$('button', filters).forEach(function (b) {
            b.addEventListener('click', function () {
              active = b.textContent;
              $$('button', filters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
              draw();
            });
          });
        }
      }
      draw();
      if (q) q.addEventListener('input', draw);
    })
    .catch(function () {
      if (grid) grid.innerHTML = '<div class="empty"><h3>The resources could not load.</h3><p>Refresh the page to try again.</p></div>';
      if (latest) latest.hidden = true;
      if (related) related.innerHTML = methodCard();
    });
})();
