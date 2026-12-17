/* Opening: 1. dashboard with radio, then navigation; 2. everyone gets in; then Drive.go().
   For testing: index.html#instappen starts at getting in, index.html#12000 starts in the drive,
   index.html#thuis starts at home. */
(function () {
  const $ = s => document.querySelector(s), body = document.body, stage = $('#stage');
  const ADDRESS = 'Hammepad, Oud-Beijerland';
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const scene = name => { body.classList.remove('scene-dash', 'scene-board', 'scene-drive'); body.classList.add('scene-' + name); };
  let timers = [];
  const later = (ms, f) => timers.push(setTimeout(f, ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; };

  /* ---------- 1. dashboard ---------- */
  let phase = '', typed = 0;
  $('#keys').innerHTML = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm,-'].map(r => `<div>${[...r].map(k => `<b data-k="${k}">${k}</b>`).join('')}</div>`).join('') + '<div><b data-k=" " class="space">spatie</b></div>';

  function dashboard() {
    scene('dash');
    phase = 'radio';
    Music.init($('#slot'));
    later(calm ? 20000 : 11000, navigation);
  }
  function navigation() {
    if (phase !== 'radio') return;
    phase = 'typing';
    clear();
    $('#unit').classList.add('nav');
    Music.dock();
    later(1100, autoType);
  }
  function autoType() { type(); if (phase === 'typing') later(105 + Math.random() * 90, autoType); }
  function type() {
    if (phase !== 'typing') return;
    const c = ADDRESS[typed++];
    $('#typed').textContent = ADDRESS.slice(0, typed);
    const key = $(`#keys [data-k="${c.toLowerCase()}"]`);
    if (key) { key.classList.add('hit'); setTimeout(() => key.classList.remove('hit'), 150); }
    if (Drive.unlocked()) Drive.tone('sine', 900 + typed % 3 * 60, 0, .05, .018, .003);
    if (typed === ADDRESS.length) { phase = 'route'; clear(); later(450, route); }
  }
  function route() {
    $('#unit').classList.add('route');
    later(4200, depart);
  }
  function depart() {
    if (phase !== 'route') return;
    phase = '';
    clear();
    if (calm) { leaveDash(); Drive.go(); scene('drive'); } else boarding();
  }
  function leaveDash() { $('#dash').classList.add('away'); setTimeout(() => { $('#dash').hidden = true; }, 900); }

  $('#dash').addEventListener('click', e => {
    if (e.target.closest('#face-play')) { Music.play(); return; }
    if (e.target.closest('#no-music')) { navigation(); return; }
    if (e.target.closest('#start')) { depart(); return; }
    if (e.target.closest('#charm')) { const c = $('#charm'); c.classList.remove('swing'); c.getBoundingClientRect(); c.classList.add('swing'); Drive.bell(); return; }
    if (phase === 'typing') type();
  });
  addEventListener('keydown', e => { if (phase === 'typing' && e.key.length === 1 && !e.ctrlKey && !e.metaKey) { e.preventDefault(); type(); } });
  Music.onPlay(() => { if (phase === 'radio') { clear(); later(1800, navigation); } });

  /* ---------- 2. getting in ---------- */
  const GROUND = 374, DOOR = { 1: 312, 2: 530 };
  let walkers = [], clock = -1, raf = 0, cues = [];
  const at = (car, x, y = GROUND) => () => { const c = Drive.cars()[car]; return [c.x + x * c.k, c.y + (y - 350) * c.k]; };
  const side = (car, s, y = GROUND) => () => [s < 0 ? -70 : Drive.width() + 70, at(car, 0, y)()[1]];

  function walker(id, car, behind) {
    const p = Cast.PEOPLE[id], el = document.createElement('div');
    el.className = 'walker no-toy';
    el.style.zIndex = behind ? (car === 'blauw' ? 9 : 11) : (car === 'blauw' ? 11 : 13);
    el.innerHTML = `<svg viewBox="-80 ${-p.H - 20} 160 ${p.H + 30}">${Cast.standing(id)}</svg><span>${p.name}</span>`;
    stage.append(el);
    const w = { id, car, el, p, pos: null, from: null, to: null, t0: 0, dur: 0, fade: 0 };
    walkers.push(w);
    return w;
  }
  const seat = id => document.querySelector(`.carbox .person[data-id=${id}]`);
  const door = (car, n, open) => $(`[data-car=${car}] [data-door="${n}"]`).classList.toggle('open', open);

  function move(w, from, to, dur, gait) {
    Object.assign(w, { from, to, t0: clock, dur, fade: 0 });
    w.el.classList.remove('walk', 'run', 'stroll', 'skip');
    w.el.classList.add(gait);
    w.el.style.opacity = 1;
  }
  function thud(car) {
    if (Drive.unlocked()) { Drive.tone('triangle', 95, 0, .16, .22, .004); Drive.tone('square', 60, 0, .07, .05, .003); }
    const c = $(`[data-car=${car}]`);
    c.classList.remove('dip'); c.getBoundingClientRect(); c.classList.add('dip');
  }
  const cue = (t, f) => cues.push([t, f]);
  function getIn(w, n, t) { // n: door number
    cue(t - .35, () => door(w.car, n, true));
    cue(t, () => { const x = DOOR[n]; move(w, at(w.car, x), at(w.car, x, 322), .34, 'skip'); w.fade = 1; });
    cue(t + .3, () => { w.fade = 0; w.el.style.opacity = 0; seat(w.id).classList.remove('out'); });
    cue(t + .55, () => { door(w.car, n, false); });
    cue(t + .8, () => thud(w.car));
  }
  function arriveAt(id, car, from, n, start, dur, gait) {
    const w = walker(id, car);
    cue(start, () => move(w, side(car, from), at(car, DOOR[n]), dur, gait));
    getIn(w, n, start + dur);
    return w;
  }

  function bunnyOnGround() {
    const el = document.createElement('div');
    el.className = 'walker lost';
    el.style.zIndex = 12;
    el.innerHTML = `<svg viewBox="-40 -60 80 70"><g data-tap="bunny" tabindex="0" role="button" aria-label="Knuffelkonijn"><g transform="translate(0 -44)">${Cast.bunny()}</g></g></svg>`;
    stage.append(el);
    const spot = at('blauw', 96, GROUND + 6), w = { el, p: { H: 40 }, box: [80, 70, 60], car: 'blauw', from: spot, to: spot, t0: 0, dur: 1 };
    walkers.push(w);
    return w;
  }

  function boarding() {
    clear();
    phase = 'board';
    endBoarding();
    scene('board');
    leaveDash();
    Music.dock();
    Drive.hold();
    document.querySelectorAll('.carbox .person').forEach(p => p.classList.add('out'));
    $('#intro h1').textContent = 'Iedereen instappen!';
    $('#hint').textContent = '';
    $('#intro').classList.remove('gone');
    cues = [];

    arriveAt('eliza', 'blauw', -1, 1, .7, 2.1, 'skip');
    arriveAt('ruben', 'grijs', 1, 1, 1, 1.9, 'run');
    // Thomas drops his bunny on the way in
    const thomas = arriveAt('thomas', 'blauw', -1, 1, 2.2, 2.3, 'run');
    cue(2.2, () => thomas.el.classList.remove('no-toy'));
    let bunny;
    cue(3.15, () => { thomas.el.classList.add('no-toy'); seat('thomas').classList.add('no-toy'); bunny = bunnyOnGround(); });
    arriveAt('meike', 'grijs', 1, 1, 2.6, 2.4, 'walk');
    arriveAt('sophie', 'blauw', -1, 1, 3.9, 2.5, 'walk');
    arriveAt('dylan', 'grijs', 1, 2, 4.2, 3.2, 'stroll');
    arriveAt('jasmijn', 'blauw', -1, 1, 5, 2.9, 'skip');

    // Michael carries Nora to the blue car, then goes round the grey one
    const michael = walker('michael', 'blauw'), nora = walker('nora', 'blauw');
    cue(5.6, () => {
      move(michael, side('blauw', -1), at('blauw', DOOR[2] - 28), 3.3, 'walk');
      michael.el.classList.add('carry');
      nora.carrier = michael;
      nora.el.classList.add('carried');
      nora.el.style.opacity = 1;
    });
    cue(8.9, () => { nora.carrier = null; nora.el.classList.remove('carried'); michael.el.classList.remove('carry', 'walk'); });
    getIn(nora, 2, 8.95);
    cue(9.9, () => move(michael, at('blauw', DOOR[2] - 28), at('grijs', 560, 338), 2.7, 'walk'));
    cue(12.6, () => { michael.el.style.opacity = 0; seat('michael').classList.remove('out'); thud('grijs'); });

    const stephanie = walker('stephanie', 'blauw', true);
    cue(7.2, () => move(stephanie, side('blauw', -1, 338), at('blauw', 570, 338), 3.3, 'walk'));
    cue(10.5, () => { stephanie.el.style.opacity = 0; seat('stephanie').classList.remove('out'); thud('blauw'); });

    // "My bunny!"
    cue(10.5, () => door('blauw', 1, true));
    cue(10.8, () => {
      seat('thomas').classList.add('out');
      thomas.el.querySelector('span').textContent = 'Mijn konijn!';
      move(thomas, at('blauw', DOOR[1]), at('blauw', 128), 1.2, 'run');
    });
    cue(12, () => { thomas.el.classList.remove('no-toy', 'run'); thomas.el.classList.add('cheer'); seat('thomas').classList.remove('no-toy'); bunny.el.remove(); Drive.bell(); });
    cue(12.8, () => { move(thomas, at('blauw', 128), at('blauw', DOOR[1]), 1.2, 'run'); });
    getIn(thomas, 1, 14);

    cue(15.1, () => { stage.classList.add('lights'); Drive.honk('grijs'); });
    cue(16.4, finish);
    cues.sort((a, b) => a[0] - b[0]);
    clock = 0;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  let last = 0;
  function tick(now) {
    clock += Math.min(.05, (now - last) / 1000);
    last = now;
    while (cues.length && cues[0][0] <= clock) cues.shift()[1]();
    if (phase !== 'board') return;
    const u = Drive.unit(), road = Drive.road(), all = Drive.cars();
    for (const w of walkers) {
      if (w.carrier) {
        const c = w.carrier.pos, k = all[w.car].k;
        if (!c) continue;
        w.pos = [c[0] + 8 * k, c[1] - 150 * k];
        w.el.style.zIndex = 12;
      } else if (w.from) {
        const t = Math.max(0, Math.min(1, (clock - w.t0) / w.dur)), a = w.from(), b = w.to();
        w.pos = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - (w.fade ? Math.sin(t * Math.PI) * 26 : 0)];
        if (w.fade) w.el.style.opacity = 1 - t * .6;
        if (t === 1) w.el.classList.remove('walk', 'run', 'stroll', 'skip');
      }
      if (!w.pos) continue;
      const k = all[w.car].k * u, [bw, bh, up] = w.box || [160, w.p.H + 30, w.p.H + 20];
      w.el.style.width = bw * k + 'px';
      w.el.style.height = bh * k + 'px';
      w.el.style.transform = `translate3d(${w.pos[0] * u - bw / 2 * k}px,${road + w.pos[1] * u - up * k}px,0)`;
    }
    raf = requestAnimationFrame(tick);
  }
  function endBoarding() {
    cancelAnimationFrame(raf);
    walkers.forEach(w => w.el.remove());
    walkers = [];
    cues = [];
    document.querySelectorAll('.carbox .out').forEach(p => p.classList.remove('out'));
    seat('thomas').classList.remove('no-toy');
    document.querySelectorAll('.door.open').forEach(d => d.classList.remove('open'));
    stage.classList.remove('lights');
  }
  function finish() {
    phase = '';
    endBoarding();
    stage.classList.add('lights');
    scene('drive');
    Drive.go();
  }

  stage.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-tap=bunny]');
    if (b) { b.classList.remove('jump'); b.getBoundingClientRect(); b.classList.add('jump'); }
  });
  $('#skip').onclick = () => {
    if (phase === 'board') finish();
    else { clear(); phase = 'route'; $('#unit').classList.add('nav', 'route'); Music.dock(); depart(); }
  };
  $('#music').onclick = () => Music.play();
  $('#again').onclick = () => { if (calm) Drive.restart(0); else boarding(); };

  const hash = location.hash.slice(1);
  if (hash) {
    $('#dash').hidden = true;
    Music.init($('#slot'));
    Music.dock();
  }
  if (hash === 'instappen') boarding();
  else if (hash) { scene('drive'); Drive.restart(hash === 'thuis' ? 1e9 : Math.max(0, parseInt(hash, 10) || 0)); }
  else { Drive.hold(); dashboard(); }
})();
