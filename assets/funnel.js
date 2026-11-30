/*
  Pipelind funnel diagram: ONE shared component for every page.
  Use it anywhere with:   <pl-funnel></pl-funnel>
  Mark where the reader is: <pl-funnel here="step6"></pl-funnel>   (here = "step1" ... "step7"; "resource" = step 6)
  The funnel carries its own booking button. Its tracking tag is the page path; override with cta="my-tag".
  Edit the text or motion in this file only; every page updates.
*/
(function () {
  if (window.customElements && customElements.get('pl-funnel')) return;

  var CSS = `
pl-funnel{display:block}
.plf{position:relative;border-radius:24px;padding:30px 30px 28px 52px;background:
  radial-gradient(900px 420px at 85% -10%,rgba(124,58,237,.28),transparent 60%),
  radial-gradient(700px 380px at -10% 110%,rgba(37,99,235,.25),transparent 60%),#0B1020;
  color:#E5E9F2;overflow:hidden;font-family:inherit;box-shadow:0 30px 80px -30px rgba(11,16,32,.55)}
.plf::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:22px 22px;mask-image:linear-gradient(#000,transparent 85%);-webkit-mask-image:linear-gradient(#000,transparent 85%);pointer-events:none}
.plf-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible}
.plf-svg path{fill:none;stroke:rgba(255,255,255,.16);stroke-width:1.5;stroke-dasharray:4 6}
.plf-svg path.ret{stroke:rgba(96,165,250,.35)}
.plf-svg path.st{stroke:rgba(255,255,255,.10)}
.plf-svg path.flow{animation:plf-dash 1.6s linear infinite}
@keyframes plf-dash{to{stroke-dashoffset:-20}}
.plf-svg circle{filter:drop-shadow(0 0 6px currentColor)}
.plf-found{position:relative;z-index:2;display:flex;gap:14px;align-items:center;margin:0 0 34px;padding:14px 18px;border-radius:16px;
  background:linear-gradient(90deg,rgba(255,255,255,.07),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.12)}
.plf-found b{color:#fff;font-size:15px}
.plf-found span.t{display:block;font-size:13.5px;color:#A9B3C7;line-height:1.45}
.plf-own{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;font-size:12px;color:#8C97AD}
.plf-own i{font-style:normal;padding:2px 8px;border-radius:20px;border:1px solid rgba(52,211,153,.4);color:#A7F3D0}
.plf-grid{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr 1.05fr;gap:56px}
.plf-col{display:flex;flex-direction:column;gap:16px}
.plf-h{display:flex;gap:10px;align-items:center;margin-bottom:2px}
.plf-h i{font-style:normal;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font-weight:800;font-size:13px;color:#0B1020}
.plf-h b{display:block;color:#fff;font-size:16px;line-height:1.1}
.plf-h span{font-size:12.5px;color:#8C97AD}
.plf-col[data-stage="1"] .plf-h i{background:#60A5FA}
.plf-col[data-stage="2"] .plf-h i{background:#A78BFA}
.plf-col[data-stage="3"] .plf-h i{background:#FBBF24}
.plf-card{position:relative;display:flex;gap:12px;align-items:flex-start;padding:14px 15px;border-radius:14px;
  background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.11);backdrop-filter:blur(6px);
  transition:border-color .35s,box-shadow .35s,transform .35s}
.plf-card b{display:block;color:#fff;font-size:14.5px;line-height:1.25;margin-bottom:3px}
.plf-card span.t{display:block;font-size:13px;line-height:1.45;color:#A9B3C7}
.plf-ic{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center}
.plf-ic svg{width:18px;height:18px}
.c1 .plf-ic{background:rgba(96,165,250,.16);color:#93C5FD}
.c2 .plf-ic{background:rgba(167,139,250,.16);color:#C4B5FD}
.c3 .plf-ic{background:rgba(52,211,153,.16);color:#6EE7B7}
.c0 .plf-ic{background:rgba(255,255,255,.1);color:#fff}
.plf-card.hit{transform:translateY(-1px)}
.c1.hit{border-color:rgba(96,165,250,.6);box-shadow:0 0 0 4px rgba(96,165,250,.10)}
.c2.hit{border-color:rgba(167,139,250,.6);box-shadow:0 0 0 4px rgba(167,139,250,.10)}
.plf-here{position:absolute;top:-10px;right:12px;background:#FF9900;color:#1A1200;font-size:11px;font-weight:800;padding:4px 9px;border-radius:20px;box-shadow:0 4px 14px rgba(255,153,0,.35);z-index:3}
.plf-mini{display:flex;gap:4px;margin-top:8px}
.plf-mini i{display:block;width:30px;height:22px;border-radius:5px;background:linear-gradient(135deg,#3B82F6,#8B5CF6)}
.plf-mini i:nth-child(2){background:linear-gradient(135deg,#F59E0B,#EF4444)}
.plf-mini i:nth-child(3){background:linear-gradient(135deg,#10B981,#3B82F6)}
.plf-mini i:nth-child(4){background:linear-gradient(135deg,#EC4899,#8B5CF6)}
.plf-meter{position:relative;display:flex;gap:16px;align-items:stretch;padding:16px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(251,191,36,.25)}
.plf-tube{position:relative;flex:none;width:46px;height:150px;border-radius:12px;border:1.5px solid rgba(255,255,255,.35);background:rgba(0,0,0,.25);overflow:hidden}
.plf-fill{position:absolute;left:0;right:0;bottom:0;height:12%;background:linear-gradient(180deg,#FDE68A,#F59E0B);transition:height .6s cubic-bezier(.3,.7,.2,1)}
.plf-fill::before{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:rgba(255,255,255,.55);filter:blur(2px)}
.plf-line{position:absolute;left:-4px;right:-4px;top:28%;border-top:2px solid #fff}
.plf-ml{display:flex;flex-direction:column;justify-content:space-between;min-width:0}
.plf-ml b{color:#fff;font-size:14.5px}
.plf-ml .rt{font-size:12px;color:#fff;font-weight:700;display:flex;align-items:center;gap:6px}
.plf-ml .rt::before{content:"";width:14px;border-top:2px solid #fff}
.plf-chips{display:flex;flex-wrap:wrap;gap:6px}
.plf-chips span{font-size:11.5px;padding:4px 8px;border-radius:20px;border:1px solid rgba(255,255,255,.14);color:#C9D1E0;transition:background .3s,border-color .3s,color .3s}
.plf-chips span.on{background:rgba(251,191,36,.18);border-color:rgba(251,191,36,.6);color:#FDE68A}
.plf-call{border-color:rgba(52,211,153,.25)}
.plf-call .cal{display:none;margin-top:8px;font-size:12px;font-weight:700;color:#052E1C;background:#6EE7B7;border-radius:8px;padding:5px 9px;width:max-content}
.plf-call.booked{border-color:rgba(52,211,153,.8);box-shadow:0 0 0 5px rgba(52,211,153,.12),0 10px 40px -10px rgba(52,211,153,.5)}
.plf-call.booked .cal{display:block;animation:plf-pop .35s ease-out}
@keyframes plf-pop{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
.plf-ret{position:absolute;z-index:2;font-size:11.5px;color:#93C5FD;background:#0B1020;padding:2px 8px;border-radius:20px;border:1px solid rgba(96,165,250,.35);white-space:nowrap;transform:translate(-50%,-50%)}
.plf-foot{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:26px;flex-wrap:wrap}
.plf-foot p{margin:0;font-size:12.5px;color:#8C97AD;max-width:70ch}
.plf-pause{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.2);color:#E5E9F2;font-family:inherit;font-weight:600;font-size:13px;padding:8px 14px;border-radius:10px;cursor:pointer;min-height:36px}
.plf-pause:hover{background:rgba(255,255,255,.12)}
.plf-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:#A9B3C7}
.plf-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:middle}
@media(max-width:900px){
  .plf{padding:20px 18px 20px 34px}
  .plf-grid{grid-template-columns:1fr;gap:30px}
  .plf-found{margin-bottom:26px}
  .plf-tube{height:120px}
}
@media(prefers-reduced-motion:reduce){.plf-svg path.flow{animation:none}.plf-fill{transition:none}}

.plf-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.plf-tags span{font-size:11.5px;padding:3px 8px;border-radius:20px;border:1px solid rgba(255,255,255,.14);color:#C9D1E0;transition:background .3s,border-color .3s,color .3s}
.plf-tags span.on{background:rgba(251,191,36,.18);border-color:rgba(251,191,36,.6);color:#FDE68A}
.plf-tags.g span.on{background:rgba(167,139,250,.2);border-color:rgba(167,139,250,.65);color:#DDD6FE}
.c4 .plf-ic{background:rgba(251,191,36,.16);color:#FCD34D}
.c4.hit{border-color:rgba(251,191,36,.6);box-shadow:0 0 0 4px rgba(251,191,36,.10)}
.plf-drop{position:absolute;z-index:2;font-size:11px;color:#FCA5A5;pointer-events:none;opacity:0;transition:opacity .25s,transform .6s;transform:translate(-50%,-50%)}
.plf-drop.on{opacity:1;transform:translate(-50%,-140%)}
.plf-cta{display:inline-flex;align-items:center;gap:8px;background:#FF9900;color:#1A1200;font-weight:800;font-size:15px;padding:13px 20px;border-radius:12px;text-decoration:none;box-shadow:0 14px 28px -14px rgba(255,140,0,.8)}
.plf-cta:hover{background:#FFA41F}
.plf-cta:focus-visible{outline:3px solid #fff;outline-offset:3px}
.plf-ctarow{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin-top:22px;padding-top:20px;border-top:1px solid rgba(255,255,255,.1)}
.plf-ctarow span{font-size:13px;color:#A9B3C7}
@media(min-width:901px){.plf-grid{padding-bottom:34px}}
`;

  var ICON = {
    blue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 12L19 5"/><path d="M20.5 12A8.5 8.5 0 1 1 12 3.5"/><path d="M16 12a4 4 0 1 1-4-4"/></svg>',
    signal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>',
    rank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/></svg>'
  };

  var CAL = 'https://calendly.com/saurabh_zentro/30-min?utm_source=pipelind-site&utm_medium=cta&utm_campaign=';

  function card(key, cls, icon, title, text, extra) {
    return '<div class="plf-card ' + cls + '" data-n="' + key + '"><span class="plf-ic">' + ICON[icon] + '</span><div><b>' + title + '</b><span class="t">' + text + '</span>' + (extra || '') + '</div></div>';
  }

  function markup(tag) {
    return '' +
      '<div class="plf" role="group" aria-label="The Pipeline Opportunity System: from your ideal customer profile to a booked strategy call">' +
      '<svg class="plf-svg" aria-hidden="true"></svg>' +
      '<div class="plf-found c0" data-n="found"><span class="plf-ic">' + ICON.blue + '</span><div><b>Step 1 &middot; ICP Blueprint: who to target, and who to skip</b><span class="t">Your services, best clients, industries, company size, locations, decision-makers and disqualifiers. Every step below works from it.</span><span class="plf-own">Agreed with you: <i>Industries</i><i>Company size</i><i>Locations</i><i>Decision-makers</i><i>Exclusions</i></span></div></div>' +
      '<div class="plf-grid">' +
        '<div class="plf-col" data-stage="1"><div class="plf-h"><i>1</i><div><b>Find</b><span>Steps 2 and 3</span></div></div>' +
          card('radar', 'c1', 'radar', 'Competitor Radar', 'Who your competitors target, how they position, and who engages with them. It becomes outreach angles.') +
          card('signal', 'c1', 'signal', 'Signal Hunter', 'Public signs a company may need you now: hiring, funding, launches, new leaders, relevant posts.', '<div class="plf-tags" data-tags="signal"><span>Hiring</span><span>Funding</span><span>Launch</span><span>New leader</span><span>Post</span></div>') +
        '</div>' +
        '<div class="plf-col" data-stage="2"><div class="plf-h"><i>2</i><div><b>Filter</b><span>Steps 4 and 5</span></div></div>' +
          card('filter', 'c2', 'filter', 'Lead Filter', 'Wrong size, wrong market or no real fit? Removed or flagged before anyone writes a word.') +
          card('match', 'c2', 'rank', 'ICP Match &amp; Prioritization', 'Ranked by fit, each with research notes, competitor context and a personalization angle.', '<div class="plf-tags g" data-tags="match"><span>Match A</span><span>Match B</span><span>Match C</span></div>') +
        '</div>' +
        '<div class="plf-col" data-stage="3"><div class="plf-h"><i>3</i><div><b>Start the conversation</b><span>Steps 6 and 7</span></div></div>' +
          card('studio', 'c4', 'msg', 'Personalization Studio', 'A connection request, a first message and follow-ups, written from the research. Never a template.') +
          card('act', 'c4', 'send', 'Pipeline Activation', 'You choose who presses send.', '<div class="plf-tags" data-tags="act"><span>You send</span><span>We run it</span><span>Fractional SDR</span></div>') +
          card('call', 'c3 plf-call', 'cal', 'Pipeline Strategy Call', 'A prospect with a reason to talk books time with you.', '<span class="cal">Booked: Thu, 11:00</span>') +
        '</div>' +
      '</div>' +
      '<span class="plf-ret" hidden>Replies sharpen the targeting</span>' +
      '<div class="plf-foot"><div class="plf-legend"><span><i style="background:#64748B"></i>Companies in your market</span><span><i style="background:#60A5FA"></i>Signal found</span><span><i style="background:#A78BFA"></i>Qualified match</span><span><i style="background:#FBBF24"></i>Message ready</span><span><i style="background:#34D399"></i>Conversation</span></div>' +
      '<button class="plf-pause" type="button" aria-pressed="false">Pause animation</button></div>' +
      '<p style="position:relative;z-index:2;margin:12px 0 0;font-size:12.5px;color:#8C97AD">Illustrative. Each dot is a company. Most are filtered out before anyone gets a message. How many pass each step depends on your market and your ICP.</p>' +
      '<div class="plf-ctarow"><a class="plf-cta" href="' + CAL + tag + '" target="_blank" rel="noopener">Map this onto my agency</a><span>Free 30-minute Pipeline Strategy Call</span></div>' +
      '</div>';
  }

  var STAGE_COLOR = { signal: '#60A5FA', match: '#A78BFA', studio: '#FBBF24', act: '#FBBF24' };
  var LINKS = [
    ['found', 'radar', 'st'], ['found', 'filter', 'st'], ['found', 'studio', 'st'],
    ['radar', 'signal'], ['signal', 'filter'], ['filter', 'match'], ['match', 'studio'], ['studio', 'act'], ['act', 'call'], ['call', 'signal', 'ret']
  ];
  var HERE = { step1: 'found', step2: 'radar', step3: 'signal', step4: 'filter', step5: 'match', step6: 'studio', step7: 'act', resource: 'studio', post: 'studio' };
  var NS = 'http://www.w3.org/2000/svg';
  var styled = false;

  function Funnel(el) {
    if (!styled) { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); styled = true; }
    var page = (location.pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home');
    el.innerHTML = markup(el.getAttribute('cta') || (page + '-funnel'));
    this.el = el;
    this.root = el.querySelector('.plf');
    this.svg = el.querySelector('.plf-svg');
    this.nodes = {};
    var self = this;
    el.querySelectorAll('[data-n]').forEach(function (n) { self.nodes[n.getAttribute('data-n')] = n; });
    var here = el.getAttribute('here');
    if (here && HERE[here]) {
      var b = document.createElement('span'); b.className = 'plf-here'; b.textContent = 'You are here'; self.nodes[HERE[here]].appendChild(b);
    }
    this.tags = {};
    el.querySelectorAll('[data-tags]').forEach(function (t) { self.tags[t.getAttribute('data-tags')] = { el: t, i: 0 }; });
    this.retLabel = el.querySelector('.plf-ret');
    this.pauseBtn = el.querySelector('.plf-pause');
    this.paths = {};
    this.parts = [];
    this.queue = [];
    this.sent = 0; this.booking = false;
    this.reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.visible = false; this.paused = false; this.last = 0; this.spawnT = 0;
    this.layout();
    if (window.ResizeObserver) new ResizeObserver(function () { self.layout(); }).observe(this.root);
    else window.addEventListener('resize', function () { self.layout(); });
    this.pauseBtn.addEventListener('click', function () {
      self.paused = !self.paused;
      self.pauseBtn.textContent = self.paused ? 'Play animation' : 'Pause animation';
      self.pauseBtn.setAttribute('aria-pressed', String(self.paused));
      if (!self.paused) self.kick();
    });
    if (this.reduce) {
      this.nodes.call.classList.add('booked');
      ['signal', 'match', 'act'].forEach(function (k) { var t = self.tags[k]; if (t) t.el.firstChild.classList.add('on'); });
      this.pauseBtn.hidden = true; return;
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { self.visible = e.isIntersecting; if (self.visible) self.kick(); }); }, { threshold: 0.15 }).observe(this.root);
    } else { this.visible = true; this.kick(); }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) self.kick(); });
  }

  Funnel.prototype.box = function (k) {
    var r = this.nodes[k].getBoundingClientRect(), o = this.root.getBoundingClientRect();
    return { l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top, cx: (r.left + r.right) / 2 - o.left, cy: (r.top + r.bottom) / 2 - o.top };
  };

  Funnel.prototype.layout = function () {
    var self = this, svg = this.svg, o = this.root.getBoundingClientRect();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    this.paths = {};
    var stacked = this.box('filter').t > this.box('signal').b - 2;
    LINKS.forEach(function (L) {
      var a = self.box(L[0]), b = self.box(L[1]), kind = L[2] || 'flow', d;
      if (kind === 'st') {
        if (stacked && L[1] !== 'radar') return;
        var hb = self.nodes[L[1]].closest('.plf-col').querySelector('.plf-h').getBoundingClientRect();
        var x = stacked ? a.l + 30 : b.cx;
        d = 'M' + x + ',' + a.b + ' L' + x + ',' + (hb.top - o.top - 4);
      } else if (kind === 'ret') {
        var gx = Math.min(self.box('radar').l, self.box('signal').l) - (stacked ? 16 : 22), r = 12, y2 = b.cy;
        if (!stacked) {
          var bot = Math.max(a.b, self.box('match').b, b.b) + 20;
          d = 'M' + a.cx + ',' + a.b + ' L' + a.cx + ',' + (bot - r) + ' Q' + a.cx + ',' + bot + ' ' + (a.cx - r) + ',' + bot +
              ' L' + (gx + r) + ',' + bot + ' Q' + gx + ',' + bot + ' ' + gx + ',' + (bot - r) +
              ' L' + gx + ',' + (y2 + r) + ' Q' + gx + ',' + y2 + ' ' + (gx + r) + ',' + y2 + ' L' + b.l + ',' + y2;
          self.retPos = { x: (gx + a.cx) / 2, y: bot };
        } else {
          var y1 = a.cy;
          d = 'M' + a.l + ',' + y1 + ' L' + (gx + r) + ',' + y1 + ' Q' + gx + ',' + y1 + ' ' + gx + ',' + (y1 - r) +
              ' L' + gx + ',' + (y2 + r) + ' Q' + gx + ',' + y2 + ' ' + (gx + r) + ',' + y2 + ' L' + b.l + ',' + y2;
          self.retPos = { x: gx, y: (y1 + y2) / 2 };
        }
      } else if (b.l >= a.r - 4) {
        var mx = (a.r + b.l) / 2;
        d = 'M' + a.r + ',' + a.cy + ' C' + mx + ',' + a.cy + ' ' + mx + ',' + b.cy + ' ' + b.l + ',' + b.cy;
      } else {
        d = 'M' + a.cx + ',' + a.b + ' C' + a.cx + ',' + (a.b + 12) + ' ' + b.cx + ',' + (b.t - 12) + ' ' + b.cx + ',' + b.t;
      }
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('class', kind === 'st' ? 'st' : kind === 'ret' ? 'ret flow' : 'flow');
      svg.appendChild(p);
      self.paths[L[0] + '>' + L[1]] = { el: p, len: p.getTotalLength() };
    });
    if (this.retPos && !this.reduce) { this.retLabel.hidden = false; this.retLabel.style.left = this.retPos.x + 'px'; this.retLabel.style.top = this.retPos.y + 'px'; this.retLabel.style.transform = stacked ? 'translate(-50%,-50%) rotate(-90deg)' : 'translate(-50%,-50%)'; }
    this.parts.concat(this.queue).forEach(function (pt) { svg.appendChild(pt.c); });
  };

  Funnel.prototype.flash = function (k) { var n = this.nodes[k]; if (!n) return; n.classList.add('hit'); setTimeout(function () { n.classList.remove('hit'); }, 380); };

  Funnel.prototype.tag = function (k) {
    var t = this.tags[k]; if (!t) return;
    var s = t.el.children; for (var j = 0; j < s.length; j++) s[j].classList.remove('on');
    s[t.i++ % s.length].classList.add('on');
  };

  Funnel.prototype.spawn = function (seq, color) {
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', '4'); c.setAttribute('fill', color); c.style.color = color;
    this.svg.appendChild(c);
    this.queue.push({ c: c, seq: seq, i: 0, t: 0 });
  };

  Funnel.prototype.newCompany = function () {
    this.spawn(['radar>signal', 'signal>filter', 'filter>match', 'match>studio', 'studio>act'], '#64748B');
  };

  Funnel.prototype.color = function (pt, col) { pt.c.setAttribute('fill', col); pt.c.style.color = col; };

  Funnel.prototype.arrive = function (pt, key) {
    var to = key.split('>')[1];
    this.flash(to);
    if (to === 'signal') { if (Math.random() < 0.35) return 'die'; this.color(pt, STAGE_COLOR.signal); this.tag('signal'); return 'go'; }
    if (to === 'filter') { return Math.random() < 0.5 ? 'die' : 'go'; }
    if (to === 'match') { if (Math.random() < 0.2) return 'die'; this.color(pt, STAGE_COLOR.match); this.tag('match'); return 'go'; }
    if (to === 'studio') { this.color(pt, STAGE_COLOR.studio); return 'go'; }
    if (to === 'act') {
      this.tag('act');
      if (++this.sent % 3 === 0 && !this.booking) { this.booking = true; this.spawn(['act>call'], '#34D399'); }
      return 'die';
    }
    if (to === 'call') {
      var self = this, call = this.nodes.call;
      call.classList.add('booked');
      this.spawn(['call>signal'], '#93C5FD');
      setTimeout(function () { call.classList.remove('booked'); self.booking = false; }, 2600);
      return 'die';
    }
    return 'go';
  };

  Funnel.prototype.kick = function () {
    if (this.running || this.reduce) return;
    this.running = true; this.last = performance.now();
    var self = this;
    requestAnimationFrame(function step(now) {
      if (!self.visible || self.paused || document.hidden) { self.running = false; return; }
      var dt = Math.min(64, now - self.last); self.last = now;
      self.spawnT -= dt;
      if (self.spawnT <= 0) { self.newCompany(); self.spawnT = 260 + Math.random() * 220; }
      var speed = 0.16;
      self.parts = self.parts.filter(function (pt) {
        var key = pt.seq[pt.i], path = self.paths[key];
        if (!path) { pt.c.remove(); return false; }
        pt.t += (dt * speed) / Math.max(40, path.len);
        if (pt.t >= 1) {
          var r = self.arrive(pt, key);
          pt.i++; pt.t = 0;
          if (r === 'die' || pt.i >= pt.seq.length) { pt.c.remove(); return false; }
          key = pt.seq[pt.i]; path = self.paths[key];
          if (!path) { pt.c.remove(); return false; }
        }
        var p = path.el.getPointAtLength(pt.t * path.len);
        pt.c.setAttribute('cx', p.x); pt.c.setAttribute('cy', p.y);
        return true;
      }).concat(self.queue);
      self.queue = [];
      requestAnimationFrame(step);
    });
  };

  function define() {
    customElements.define('pl-funnel', class extends HTMLElement {
      connectedCallback() { if (!this._f) this._f = new Funnel(this); }
    });
  }
  if (window.customElements) define();
})();
