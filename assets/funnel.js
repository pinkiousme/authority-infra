/*
  Pipelind funnel diagram: ONE shared component for every page.
  Use it anywhere with:   <pl-funnel></pl-funnel>
  Mark where the reader is: <pl-funnel here="resource"></pl-funnel>   (here = "post" | "resource" | "hub")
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
`;

  var ICON = {
    blue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z"/></svg>',
    post: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 8h10M7 12h6"/><rect x="7" y="14.5" width="10" height="3.5" rx="1"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 4v16"/></svg>',
    hub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/></svg>'
  };

  function card(key, cls, icon, title, text, extra) {
    return '<div class="plf-card ' + cls + '" data-n="' + key + '"><span class="plf-ic">' + ICON[icon] + '</span><div><b>' + title + '</b><span class="t">' + text + '</span>' + (extra || '') + '</div></div>';
  }

  function markup() {
    return '' +
      '<div class="plf" role="group" aria-label="The Pipelind system: from LinkedIn post to booked strategy call">' +
      '<svg class="plf-svg" aria-hidden="true"></svg>' +
      '<div class="plf-found c0" data-n="found"><span class="plf-ic">' + ICON.blue + '</span><div><b>Foundation: your blueprint, trained into your engine</b><span class="t">Who you help, the problems they feel, what you want to be known for and how you sound. Your engine learns all of it, so everything it creates sounds like you.</span><span class="plf-own">Runs on your accounts: <i>Claude</i><i>Website</i><i>LinkedIn</i><i>Your tools</i></span></div></div>' +
      '<div class="plf-grid">' +
        '<div class="plf-col" data-stage="1"><div class="plf-h"><i>1</i><div><b>Get noticed</b><span>Attention capture</span></div></div>' +
          card('posts', 'c1', 'post', 'Posts in your voice, every week', 'Your engine drafts researched posts, each with a custom visual. As many as you need, weekly or monthly.', '<div class="plf-mini" aria-hidden="true"><i></i><i></i><i></i><i></i></div>') +
          card('promo', 'c1', 'gift', 'Resource posts', 'Posts that give your free resources away. Readers comment a keyword to get them.') +
        '</div>' +
        '<div class="plf-col" data-stage="2"><div class="plf-h"><i>2</i><div><b>Get trusted</b><span>Trust accumulation</span></div></div>' +
          card('free', 'c2', 'doc', 'Free resources', 'Lead magnets that solve one real problem, each on its own page on your website.') +
          card('practical', 'c2', 'tool', 'A practical companion', 'A worksheet or template that helps them put it to work.') +
          card('hub', 'c2', 'hub', 'Your resource hub', 'One library of your thinking, on your website. Every guide points to the next.') +
        '</div>' +
        '<div class="plf-col" data-stage="3"><div class="plf-h"><i>3</i><div><b>Get the call</b><span>Signal capture</span></div></div>' +
          '<div class="plf-meter" data-n="meter"><div class="plf-tube"><div class="plf-fill"></div><div class="plf-line"></div></div>' +
            '<div class="plf-ml"><div><b>Trust builds</b><span class="t" style="display:block;font-size:12.5px;color:#A9B3C7;margin-top:2px">Every read, comment and reply adds up.</span></div>' +
            '<span class="rt">Ready to talk</span>' +
            '<div class="plf-chips"><span>Comments</span><span>Resource requests</span><span>DMs</span><span>Replies</span><span>Booking clicks</span></div></div></div>' +
          card('call', 'c3 plf-call', 'cal', 'Booked strategy call', 'They book when they&rsquo;re ready. You run the call; they already know how you think.', '<span class="cal">Booked: Thu, 11:00</span>') +
        '</div>' +
      '</div>' +
      '<span class="plf-ret" hidden>They come back for more</span>' +
      '<div class="plf-foot"><div class="plf-legend"><span><i style="background:#60A5FA"></i>New readers</span><span><i style="background:#A78BFA"></i>Learning from you</span><span><i style="background:#FBBF24"></i>Buying signals</span><span><i style="background:#34D399"></i>Booked call</span></div>' +
      '<button class="plf-pause" type="button" aria-pressed="false">Pause animation</button></div>' +
      '<p style="position:relative;z-index:2;margin:12px 0 0;font-size:12.5px;color:#8C97AD">Illustrative. Each dot is a reader. How quickly trust builds depends on your offer, your audience and how consistently you show up.</p>' +
      '</div>';
  }

  var STAGE_COLOR = { posts: '#60A5FA', promo: '#60A5FA', free: '#A78BFA', practical: '#A78BFA', hub: '#A78BFA' };
  var LINKS = [
    ['found', 'posts', 'st'], ['found', 'free', 'st'], ['found', 'meter', 'st'],
    ['posts', 'promo'], ['promo', 'free'], ['free', 'practical'], ['practical', 'hub'], ['hub', 'meter'], ['meter', 'call'], ['hub', 'posts', 'ret']
  ];
  var NS = 'http://www.w3.org/2000/svg';
  var styled = false;

  function Funnel(el) {
    if (!styled) { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); styled = true; }
    el.innerHTML = markup();
    this.el = el;
    this.root = el.querySelector('.plf');
    this.svg = el.querySelector('.plf-svg');
    this.nodes = {};
    var self = this;
    el.querySelectorAll('[data-n]').forEach(function (n) { self.nodes[n.getAttribute('data-n')] = n; });
    var here = el.getAttribute('here');
    var hereMap = { post: 'posts', resource: 'free', hub: 'hub' };
    if (here && hereMap[here]) {
      var b = document.createElement('span'); b.className = 'plf-here'; b.textContent = 'You are here'; self.nodes[hereMap[here]].appendChild(b);
    }
    this.fill = el.querySelector('.plf-fill');
    this.chips = el.querySelectorAll('.plf-chips span');
    this.retLabel = el.querySelector('.plf-ret');
    this.pauseBtn = el.querySelector('.plf-pause');
    this.paths = {};
    this.parts = [];
    this.queue = [];
    this.level = 12; this.booking = false; this.chipI = 0;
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
    if (this.reduce) { this.setLevel(82); this.nodes.call.classList.add('booked'); this.pauseBtn.hidden = true; return; }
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
    var self = this, svg = this.svg;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    this.paths = {};
    var stacked = this.box('free').t > this.box('promo').b - 2;
    LINKS.forEach(function (L) {
      var a = self.box(L[0]), b = self.box(L[1]), kind = L[2] || 'flow', d;
      if (kind === 'st') {
        if (stacked && L[1] !== 'posts') return;
        d = 'M' + b.cx + ',' + a.b + ' L' + b.cx + ',' + (b.t - 2);
        if (L[1] === 'meter') { var hb = self.el.querySelector('[data-stage="3"] .plf-h').getBoundingClientRect(), oo = self.root.getBoundingClientRect(); d = 'M' + b.cx + ',' + a.b + ' L' + b.cx + ',' + (hb.top - oo.top - 4); }
        if (L[1] === 'free') { var hb2 = self.el.querySelector('[data-stage="2"] .plf-h').getBoundingClientRect(), o2 = self.root.getBoundingClientRect(); d = 'M' + b.cx + ',' + a.b + ' L' + b.cx + ',' + (hb2.top - o2.top - 4); }
        if (L[1] === 'posts') { var hb3 = self.el.querySelector('[data-stage="1"] .plf-h').getBoundingClientRect(), o3 = self.root.getBoundingClientRect(); d = 'M' + (stacked ? a.l + 30 : b.cx) + ',' + a.b + ' L' + (stacked ? a.l + 30 : b.cx) + ',' + (hb3.top - o3.top - 4); }
      } else if (kind === 'ret') {
        var gx = Math.min(self.box('posts').l, self.box('hub').l) - (stacked ? 16 : 22), r = 12;
        var y1 = a.cy, y2 = b.cy;
        d = 'M' + a.l + ',' + y1 + ' L' + (gx + r) + ',' + y1 + ' Q' + gx + ',' + y1 + ' ' + gx + ',' + (y1 - r) +
            ' L' + gx + ',' + (y2 + r) + ' Q' + gx + ',' + y2 + ' ' + (gx + r) + ',' + y2 + ' L' + b.l + ',' + y2;
        if (!stacked) {
          // desktop: leave the hub to the left, run along the gap under stage 1, rise up the left gutter
          var bot = Math.max(self.box('promo').b + 26, y1);
          d = 'M' + a.l + ',' + y1 + ' L' + (a.l - 28 + r) + ',' + y1 + ' Q' + (a.l - 28) + ',' + y1 + ' ' + (a.l - 28) + ',' + (y1 + (bot > y1 ? r : 0)) +
              ' L' + (a.l - 28) + ',' + bot + ' L' + (gx + r) + ',' + bot + ' Q' + gx + ',' + bot + ' ' + gx + ',' + (bot - r) +
              ' L' + gx + ',' + (y2 + r) + ' Q' + gx + ',' + y2 + ' ' + (gx + r) + ',' + y2 + ' L' + b.l + ',' + y2;
          self.retPos = { x: (gx + a.l) / 2, y: bot };
        } else {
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
    if (this.retPos && !this.reduce) { this.retLabel.hidden = false; this.retLabel.style.left = this.retPos.x + 'px'; this.retLabel.style.top = this.retPos.y + 'px'; if (stacked) { this.retLabel.style.transform = 'translate(-50%,-50%) rotate(-90deg)'; } else { this.retLabel.style.transform = 'translate(-50%,-50%)'; } }
    this.parts.concat(this.queue).forEach(function (pt) { svg.appendChild(pt.c); });
  };

  Funnel.prototype.setLevel = function (v) { this.level = Math.max(0, Math.min(100, v)); this.fill.style.height = this.level + '%'; };

  Funnel.prototype.flash = function (k) { var n = this.nodes[k]; if (!n) return; n.classList.add('hit'); setTimeout(function () { n.classList.remove('hit'); }, 380); };

  Funnel.prototype.spawn = function (seq, color, onDone) {
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', '4'); c.setAttribute('fill', color); c.style.color = color;
    this.svg.appendChild(c);
    this.queue.push({ c: c, seq: seq, i: 0, t: 0, color: color, done: onDone, laps: 0 });
  };

  Funnel.prototype.newReader = function () {
    this.spawn(['posts>promo', 'promo>free', 'free>practical', 'practical>hub'], '#60A5FA');
  };

  Funnel.prototype.arrive = function (pt, key) {
    var to = key.split('>')[1];
    this.flash(to);
    if (STAGE_COLOR[to]) { pt.c.setAttribute('fill', STAGE_COLOR[to]); pt.c.style.color = STAGE_COLOR[to]; }
    if (to === 'promo' && Math.random() < 0.25) return 'die';
    if (to === 'free' && Math.random() < 0.12) return 'die';
    if (to === 'hub') {
      if (pt.laps < 1 && Math.random() < 0.45) { pt.laps++; pt.seq = pt.seq.concat(['hub>posts', 'posts>promo', 'promo>free', 'free>practical', 'practical>hub']); return 'go'; }
      pt.c.setAttribute('fill', '#FBBF24'); pt.c.style.color = '#FBBF24'; pt.seq = pt.seq.concat(['hub>meter']); return 'go';
    }
    if (to === 'meter') {
      this.chips.forEach(function (c) { c.classList.remove('on'); });
      var chip = this.chips[this.chipI++ % this.chips.length]; chip.classList.add('on');
      if (!this.booking) this.setLevel(this.level + 12);
      if (this.level >= 72 && !this.booking) this.book();
      return 'die';
    }
    if (to === 'call') {
      var self = this, call = this.nodes.call;
      call.classList.add('booked');
      setTimeout(function () { call.classList.remove('booked'); self.setLevel(14); self.booking = false; }, 2600);
      return 'die';
    }
    return 'go';
  };

  Funnel.prototype.book = function () { this.booking = true; this.spawn(['meter>call'], '#34D399'); };

  Funnel.prototype.kick = function () {
    if (this.running || this.reduce) return;
    this.running = true; this.last = performance.now();
    var self = this;
    requestAnimationFrame(function step(now) {
      if (!self.visible || self.paused || document.hidden) { self.running = false; return; }
      var dt = Math.min(64, now - self.last); self.last = now;
      self.spawnT -= dt;
      if (self.spawnT <= 0) { self.newReader(); self.spawnT = 450 + Math.random() * 300; }
      var speed = 0.16; // px per ms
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
