/* Plays the animated scenes. The markup already shows the finished picture, so nothing is lost
   without JavaScript or with reduced motion.
   data-scene="900,1200,..."  how long each step lasts, in ms. The scene loops (data-once stops it at the end).
   data-at="2"                gets .in from step 2 onwards
   data-now="1-2"             gets .now during steps 1 to 2
   data-values="0,1,2"        text for each step
   data-variant / data-pick-variant   several stories in one scene, one per loop */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const all = [];
  for (const scene of document.querySelectorAll('[data-scene]')) {
    const beats = scene.dataset.scene.split(',').map(Number);
    const last = beats.length - 1;
    const once = 'once' in scene.dataset;
    const q = s => [...scene.querySelectorAll(s)];
    const at = q('[data-at]'), now = q('[data-now]'), values = q('[data-values]');
    const variants = q('[data-variant]'), picks = q('[data-pick-variant]');
    const names = [...new Set(variants.map(v => v.dataset.variant))];
    const button = scene.querySelector('[data-pause]');
    let step = last, timer = 0, visible = false, paused = false, ended = false, variant = names[0];

    const draw = () => {
      for (const el of at) el.classList.toggle('in', step >= Number(el.dataset.at));
      for (const el of now) {
        const [a, b = a] = el.dataset.now.split('-').map(Number);
        el.classList.toggle('now', step >= a && step <= b);
      }
      for (const el of values) { const v = el.dataset.values.split(','); el.textContent = v[Math.min(step, v.length - 1)]; }
    };
    const show = () => {
      for (const v of variants) v.classList.toggle('off', v.dataset.variant !== variant);
      for (const p of picks) p.setAttribute('aria-pressed', String(p.dataset.pickVariant === variant));
    };
    const restart = () => {
      step = 0;
      scene.classList.add('snap');
      show(); draw();
      scene.offsetWidth;
      scene.classList.remove('snap');
    };
    const tick = () => {
      timer = setTimeout(() => {
        if (step < last) { step += 1; draw(); }
        else if (once) { ended = true; return; }
        else { if (names.length) variant = names[(names.indexOf(variant) + 1) % names.length]; restart(); }
        tick();
      }, beats[step]);
    };
    const sync = () => {
      clearTimeout(timer);
      scene.classList.toggle('live', !calm.matches);
      if (calm.matches) { step = last; show(); draw(); return; }
      if (visible && !paused && !ended) tick();
    };
    const pause = on => {
      paused = on;
      if (button) { button.textContent = on ? 'Play' : 'Pause'; button.setAttribute('aria-label', `${on ? 'Play' : 'Pause'} the animation`); }
      sync();
    };
    if (button) { button.hidden = calm.matches; button.addEventListener('click', () => pause(!paused)); }
    for (const p of picks) p.addEventListener('click', () => {
      variant = p.dataset.pickVariant;
      if (calm.matches) { show(); return; }
      restart(); pause(false);
    });
    calm.addEventListener('change', () => { if (button) button.hidden = calm.matches; sync(); });

    let started = false;
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !started && !calm.matches) { started = true; restart(); }
      sync();
    }, { threshold: .25 }).observe(scene);
    show();
    all.push(pause);
  }
  const master = document.querySelector('[data-pause-all]');
  if (master) {
    let off = false;
    master.hidden = calm.matches;
    master.addEventListener('click', () => { off = !off; all.forEach(p => p(off)); master.textContent = off ? 'Play the animations' : 'Pause the animations'; });
  }
})();
