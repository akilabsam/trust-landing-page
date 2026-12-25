// Plays the quick split demo. Each cue changes part of the state at a moment in time and draw() shows
// the state, so any step can be opened directly by applying every cue before it.
(() => {
  const demo = document.querySelector('.demo');
  const stage = demo.querySelector('.stage');
  const touch = demo.querySelector('.touch');
  const toggle = demo.querySelector('.toggle');
  const steps = [...demo.querySelectorAll('.steps li')];
  const part = (name) => stage.querySelector(`[data-part="${name}"]`);

  const START = {
    front: 'kasun', quick: false, amount: '', title: '', focus: '', picked: ['you'],
    asked: false, paid: false, target: '', down: false,
  };

  // When each step starts, in milliseconds, then the end.
  const TIMES = [0, 4700, 8700, 13000, 17200];
  // The moment that sums each step up, shown instead of the animation when motion is reduced.
  const STILLS = [4600, 7600, 10500, 17000];

  const cues = [];
  const at = (time, change) => cues.push([time, change]);
  /** The finger reaches `target`, presses it, then `change` happens. */
  const tap = (time, target, change) => {
    at(time, { target });
    at(time + 600, { down: true });
    at(time + 780, { down: false, ...change });
  };
  const type = (time, key, text, gap) =>
    [...text].forEach((_, i) => at(time + i * gap, { [key]: text.slice(0, i + 1) }));

  // 1. Enter what you paid
  tap(500, 'tile', { quick: true, focus: 'amount' });
  at(1500, { target: '' });
  type(2000, 'amount', '4500', 170);
  tap(2500, 'title', { focus: 'title' });
  at(3450, { target: '' });
  type(3550, 'title', 'Pizza', 90);
  // 2. Tick who shared it
  at(4700, { focus: '' });
  tap(5000, 'amaya', { picked: ['you', 'amaya'] });
  tap(6200, 'nuwan', { picked: ['you', 'amaya', 'nuwan'] });
  tap(7700, 'request', {});
  // 3. Friends approve: Amaya's phone comes to the front
  at(8700, { front: 'to-amaya', target: '' });
  at(9120, { front: 'amaya', quick: false });
  at(9500, { asked: true });
  tap(10600, 'approve', { asked: false });
  at(11600, { target: '' });
  // 4. Your balance updates
  at(13000, { front: 'to-kasun' });
  at(13420, { front: 'kasun' });
  at(14000, { paid: true });

  const stateAt = (time) => Object.assign({}, START, ...cues.filter(([t]) => t <= time).map(([, change]) => change));
  const format = (cents) => (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2 });

  function field(name, value, placeholder) {
    const el = part(name).querySelector('span');
    el.textContent = value || placeholder;
    el.classList.toggle('empty', !value);
  }

  function draw(s) {
    demo.dataset.front = s.front;
    demo.dataset.focus = s.focus;
    for (const name of ['quick', 'asked', 'paid']) demo.classList.toggle(name, s[name]);
    field('amount', s.amount, '0.00');
    field('title', s.title, 'Item name, e.g. Dinner');

    const total = Number(s.amount) * 100;
    const share = total / s.picked.length;
    for (const id of ['you', 'amaya', 'nuwan', 'dilan']) {
      const picked = s.picked.includes(id);
      part(id).classList.toggle('picked', picked);
      part(id).querySelector('.share').textContent = picked ? format(share) : '';
    }
    const requested = total - share;
    part('request').textContent = requested > 0 ? `Request LKR ${format(requested)}` : 'Request';

    stage.querySelector('.pressed')?.classList.remove('pressed');
    touch.classList.toggle('on', !!s.target);
    touch.classList.toggle('down', s.down);
    if (s.target) {
      const el = part(s.target);
      if (s.down) el.classList.add('pressed');
      // Offsets ignore transforms, so a sheet that is still sliding does not matter.
      let x = el.offsetWidth * (s.target === 'amaya' || s.target === 'nuwan' ? 0.95 : 0.6);
      let y = el.offsetHeight * 0.6;
      for (let node = el; node !== stage; node = node.offsetParent) {
        x += node.offsetLeft + (node === el ? 0 : node.clientLeft);
        y += node.offsetTop + (node === el ? 0 : node.clientTop);
      }
      touch.style.transform = `translate(${x}px, ${y}px)`;
    }
  }

  const stepAt = (time) => TIMES.findLastIndex((t, i) => i < steps.length && t <= time);
  function mark(time) {
    const now = stepAt(time);
    steps.forEach((li, i) => {
      li.classList.toggle('now', i === now);
      const button = li.querySelector('button');
      if (i === now) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      const done = (time - TIMES[i]) / (TIMES[i + 1] - TIMES[i]);
      li.style.setProperty('--p', Math.min(Math.max(done, 0), 1));
    });
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let time = 0;
  let paused = false;
  let visible = false;
  let frame = 0;
  let last = 0;

  function show(next) {
    const crossed = cues.some(([t]) => t > time && t <= next);
    const moved = next < time;
    time = next;
    if (crossed || moved) draw(stateAt(time));
    mark(time);
  }

  function tick(now) {
    // A slow or returning tab continues where it was instead of skipping ahead.
    const next = time + Math.min(now - last, 100);
    last = now;
    show(next >= TIMES.at(-1) ? 0 : next);
    frame = requestAnimationFrame(tick);
  }

  /** Runs only while it is on screen, not paused, and motion is welcome. */
  function update() {
    const run = visible && !paused && !reduced.matches;
    if (run && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    toggle.hidden = reduced.matches;
    toggle.classList.toggle('paused', paused);
    toggle.querySelector('span').textContent = paused ? 'Play' : 'Pause';
  }

  /** Without motion, each step is a still. */
  const still = (step) => {
    draw({ ...stateAt(STILLS[step]), target: '', down: false, focus: '' });
    mark(TIMES[step + 1] - 1);
  };

  steps.forEach((li, i) =>
    li.querySelector('button').addEventListener('click', () => {
      if (reduced.matches) return still(i);
      paused = false;
      time = TIMES[i];
      draw(stateAt(time));
      mark(time);
      update();
    })
  );
  toggle.addEventListener('click', () => {
    paused = !paused;
    update();
  });

  function begin() {
    if (reduced.matches) still(1);
    else {
      time = 0;
      draw(stateAt(0));
      mark(0);
    }
    update();
  }
  reduced.addEventListener('change', begin);
  begin();
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      update();
    },
    { threshold: 0.4 }
  ).observe(stage);
})();
