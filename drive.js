/* The drive home. Distances are in scene units; `u` converts units to pixels.
   An item at position p passes the middle of the screen when the cars have driven p.
   opening.js decides when the drive starts. */
(function () {
  const $ = s => document.querySelector(s), S = Scenery, stage = $('#stage');
  const LENGTH = 18500, SPEED = 410, HORIZON = 190, TREES = 400;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  document.body.insertAdjacentHTML('afterbegin', Cast.DEFS + S.DEFS);
  for (const id of ['blauw', 'grijs']) $('#' + id).innerHTML = `<svg viewBox="0 -90 910 462">${Cast.logan(id)}</svg>`;
  $('#star').innerHTML = `<svg width="1" height="1"><circle r="120" fill="url(#s-glow)"/><path d="M0-62L7-9L40 0L7 9L0 104L-7 9L-40 0L-7-9Z" fill="#fff4cf"/><path d="M0-22L4-4L22 0L4 4L0 22L-4 4L-22 0L-4-4Z" fill="#fff" transform="rotate(45)"/></svg>`;

  let seed = 26;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /* ---------- what stands where ---------- */
  const LAYERS = {
    far: { f: .12, base: -HORIZON + 4, k: .55 },
    mid: { f: .5, base: -118, k: .68 },
    near: { f: 1, base: -34, k: 1 }
  };
  const PLAN = {
    near: [
      [-620, S.lamp()], [-250, S.pine(400)], [350, S.snowman()], [800, S.lamp()], [1250, S.pine(330)], [1650, S.pine(390, '#33604a')], [2100, S.lamp()], [2600, S.sign('Thuis', '48 km')], [3150, S.pine(360, '#33604a')], [3600, S.sign('Thuis', '31 km')], [4050, S.lamp()], [4550, S.willow()], [5150, S.pine(420)], [5650, S.lamp()],
      [6300, S.sheep()], [6950, S.willow()], [7350, S.willow()], [7950, S.snowman()], [8600, S.sheep()], [9200, S.pine(390)], [9750, S.willow()], [10350, S.sign('Thuis', '9 km')], [10950, S.willow()], [11500, S.sheep()], [12050, S.pine(430)], [12450, S.lamp()],
      [13050, S.sign('Oud-Beijerland')], [13750, S.rowA()], [14250, S.lamp()], [14700, S.stall()], [15300, S.rowB()], [15750, S.lamp()], [16250, S.pine(460)], [16850, S.rowC()], [17350, S.lamp()],
      // The optional third value is the position on portrait screens
      [17990, S.nativity(), 18390], [18610, S.pine(290), 18800], [20150, S.rowA()]
    ],
    mid: [
      [-1500, S.pine(420)], [-700, S.farm()], [150, S.pine(400, '#31564d')], [900, S.willow()], [1700, S.farm()], [2500, S.pine(440)], [3150, S.pine(380, '#31564d')], [4000, S.farm()], [4900, S.willow()],
      [5750, S.mill()], [6900, S.farm()], [7900, S.mill()], [8900, S.willow()], [9700, S.mill()], [10800, S.farm()], [11900, S.pine(430)],
      [12900, S.rowB()], [14000, S.rowC()], [15100, S.rowA()], [16200, S.rowB()], [17250, S.rowC()], [18250, S.pine(270, '#31564d')], [18900, S.pine(250)], [19510, S.church(), 18960], [20900, S.rowB()]
    ],
    far: [[-5200, S.skyline()], [-2200, S.turbine()], [-600, S.turbine()], [1000, S.turbine()], [4200, S.skyline()], [7800, S.turbine()], [9300, S.turbine()], [12500, S.mill()], [15500, S.turbine()], [18000, S.skyline()], [22500, S.turbine()]]
  };
  const items = [];
  for (const name of ['far', 'mid', 'near']) for (const [p, art, tallP] of PLAN[name]) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    el.setAttribute('class', 'item');
    el.setAttribute('viewBox', `0 ${-art.h} ${art.w} ${art.h}`);
    el.innerHTML = `<g class="pop">${art.svg}</g>`;
    $('#' + name).append(el);
    el.style.setProperty('--turn', -rnd() * 14 + 's');
    const it = { p, wideP: p, tallP: tallP || p, el, w: art.w, h: art.h, layer: LAYERS[name], lit: false, shown: true, auto: rnd() < .5 || p > 17500 ? .1 + rnd() * .35 : 0 };
    el._item = it;
    items.push(it);
  }

  /* ---------- layout ---------- */
  let W, H, u, VW, VH, roadY, cars;
  const fx = $('#fx'), ctx = fx.getContext('2d');
  function layout() {
    VW = innerWidth; VH = innerHeight;
    const aspect = VW / VH, tall = aspect < 1;
    W = tall ? 730 : Math.max(1480, 760 * aspect);
    u = VW / W; H = VH / u;
    const road = tall ? 402 : 178;
    roadY = VH - road * u;
    cars = tall
      ? { blauw: { x: 24, y: 34, k: .62 }, grijs: { x: 128, y: 296, k: .62 } }
      : { blauw: { x: (W - 1330) / 2 - 10, y: 78, k: .65 }, grijs: { x: (W - 1330) / 2 + 730, y: 78, k: .65 } };
    for (const id in cars) {
      const c = cars[id], box = $('#' + id);
      box.style.cssText = `left:${c.x * u}px;top:${roadY + (c.y - 440 * c.k) * u}px;width:${910 * c.k * u}px`;
    }
    $('#ground').style.height = VH - roadY + HORIZON * u + 'px';
    $('#road').style.height = VH - roadY + 'px';
    const dash = $('#dashes').style;
    dash.setProperty('--on', 90 * u + 'px');
    dash.setProperty('--period', 220 * u + 'px');
    dash.top = (tall ? 168 : 112) * u + 'px';
    dash.height = 8 * u + 'px';
    dash.width = VW + 220 * u + 'px';
    const n = Math.ceil(W / TREES) + 1;
    let d = 'M0 60V40';
    for (let i = 0; i < n; i++) d += 'q22-30 50-8q26-34 62-2q20-18 44 0q40-46 78 2q24-24 52-4q34-38 70 4q20-14 44 8';
    $('#trees').innerHTML = `<svg width="${n * TREES * u}" height="${60 * u}" viewBox="0 0 ${n * TREES} 60"><path d="${d}V60Z" fill="#46557d"/></svg>`;
    $('#trees').style.top = roadY - (HORIZON + 56) * u + 'px';
    for (const it of items) {
      it.p = tall ? it.tallP : it.wideP;
      it.el.style.width = it.w * it.layer.k * u + 'px';
      it.el.style.height = it.h * it.layer.k * u + 'px';
      it.y = roadY + (it.layer.base - it.h * it.layer.k) * u;
    }
    const dpr = Math.min(devicePixelRatio || 1, 1.5), sky = $('#stars'), g = sky.getContext('2d');
    for (const c of [fx, sky]) { c.width = VW * dpr; c.height = VH * dpr; c.style.width = VW + 'px'; c.style.height = VH + 'px'; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#fff';
    for (let i = 0; i < 170; i++) { g.globalAlpha = .25 + Math.random() * .7; g.beginPath(); g.arc(Math.random() * VW, Math.random() * roadY * .85, .5 + Math.random() * 1.2, 0, 7); g.fill(); }
  }

  /* ---------- lights ---------- */
  const litCount = () => items.reduce((n, i) => n + i.lit, 0);
  function light(it, byHand) {
    if (byHand) {
      const r = it.el.getBoundingClientRect();
      burst(r.x + r.width / 2, r.y + r.height * .4, it.lit ? 8 : 18);
      it.el.classList.remove('hop');
      it.el.getBoundingClientRect();
      it.el.classList.add('hop');
      bell();
    }
    if (it.lit) return;
    it.lit = true;
    it.el.classList.add('lit');
    $('#warm').style.opacity = .12 + .75 * litCount() / items.length;
  }
  function nearest(x, y, count, reach) {
    return items.filter(i => i.shown && !i.lit).map(i => {
      const r = i.el.getBoundingClientRect();
      const dx = Math.max(r.x - x, 0, x - r.right), dy = Math.max(r.y - y, 0, y - r.bottom);
      const visible = r.right > 10 && r.x < VW - 10;
      return [visible ? Math.hypot(dx, dy) * 1000 + Math.abs(r.x + r.width / 2 - x) : 1e9, i];
    }).filter(a => a[0] < (reach + 1) * 1000).sort((a, b) => a[0] - b[0]).slice(0, count).map(a => a[1]);
  }

  /* ---------- sound ---------- */
  let audio, sound = true, note = 2;
  function ready() {
    if (!sound) return null;
    audio = audio || new AudioContext();
    audio.resume();
    return audio;
  }
  function tone(type, freq, start, len, peak, attack) {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + start;
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + len);
  }
  function bell() { // random walk over a pentatonic scale
    if (!ready()) return;
    const scale = [523, 587, 659, 784, 880, 1047, 1175, 1319];
    note = Math.max(0, Math.min(7, note + Math.round(Math.random() * 4 - 2)));
    tone('sine', scale[note], 0, 1.3, .09, .006);
    tone('sine', scale[note] * 2.76, 0, .5, .025, .004);
  }
  function horn(freq) {
    if (!unlocked()) return;
    for (const [a, len] of [[0, .16], [.2, .34]]) for (const r of [1, 1.26]) tone('square', freq * r, a, len, .035, .015);
  }

  /* ---------- snow, sparks, shooting stars, rising lights ---------- */
  const flakes = Array.from({ length: calm ? 40 : 130 }, () => ({ x: Math.random(), y: Math.random(), z: .35 + Math.random() * .65, a: Math.random() * 6 }));
  let sparks = [], meteors = [], risers = [], wind = 0;
  const glow = document.createElement('canvas');
  glow.width = glow.height = 64;
  { const g = glow.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fffbe6'); r.addColorStop(.2, '#ffdf8acc'); r.addColorStop(1, '#ffc95a00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }
  function burst(x, y, n, color = '#ffdf8a') {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 40 + Math.random() * 170; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, t: 1, color }); }
    if (sparks.length > 400) sparks.splice(0, sparks.length - 400);
  }
  function drawFx(dt, speed, time) {
    ctx.clearRect(0, 0, VW, VH);
    wind *= Math.exp(-dt * 1.4);
    for (const r of risers) {
      r.t += dt;
      const t = Math.max(0, Math.min(1, (r.t - r.wait) / 3.2)), e = 1 - (1 - t) ** 3;
      if (!t) continue;
      const size = (15 + r.z * 17) * (.85 + .15 * Math.sin(time * 2 + r.z * 40));
      ctx.globalAlpha = Math.min(1, t * 3) * .95;
      ctx.drawImage(glow, r.x * VW + (r.tx - r.x) * VW * e - size / 2, roadY + (r.ty * roadY - roadY) * e - size / 2, size, size);
    }
    ctx.lineCap = 'round';
    meteors = meteors.filter(m => (m.t -= dt * 1.1) > 0);
    for (const m of meteors) {
      m.x += m.vx * dt; m.y += m.vy * dt;
      const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * .22, m.y - m.vy * .22);
      g.addColorStop(0, '#fffbe6'); g.addColorStop(1, '#fffbe600');
      ctx.globalAlpha = Math.min(1, m.t * 2); ctx.strokeStyle = g; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * .22, m.y - m.vy * .22); ctx.stroke();
    }
    ctx.fillStyle = '#fff';
    for (const f of flakes) {
      f.x += dt * (-speed * .00042 + wind * .5 + Math.sin(time + f.a) * .012) * f.z;
      f.y += dt * .13 * f.z;
      if (f.y > 1.02) f.y = -.02;
      f.x = ((f.x % 1) + 1) % 1;
      ctx.globalAlpha = f.z * .85;
      ctx.beginPath(); ctx.arc(f.x * VW, f.y * VH, 1 + f.z * 2.3, 0, 7); ctx.fill();
    }
    sparks = sparks.filter(s => (s.t -= dt * 1.3) > 0);
    for (const s of sparks) {
      s.vy += 190 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      ctx.globalAlpha = s.t; ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(s.x, s.y, 1 + s.t * 2.6, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- people and cars ---------- */
  function nameTag(p) {
    const svg = p.ownerSVGElement, name = Cast.PEOPLE[p.dataset.id].name, w = name.length * 17 + 34;
    svg.querySelectorAll('.tag').forEach(x => x.remove());
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'tag');
    g.setAttribute('transform', `translate(${Math.max(p.dataset.x, w / 2)} 190)`);
    g.innerHTML = `<path d="M-10-22L0-38L10-22Z" fill="#fff8e8"/><rect x="${-w / 2}" y="-24" width="${w}" height="48" rx="24" fill="#fff8e8"/><text y="11" text-anchor="middle" font-family="Georgia,serif" font-size="32" fill="#22304a">${name}</text>`;
    svg.append(g);
    setTimeout(() => g.remove(), 2300);
  }
  function wave(p, quiet) {
    p.classList.remove('wave');
    p.getBoundingClientRect();
    p.classList.add('wave');
    clearTimeout(p._wave);
    p._wave = setTimeout(() => p.classList.remove('wave'), 2000);
    if (!quiet) { if (p.closest('.carbox')) nameTag(p); bell(); }
  }
  function honk(id, answer) {
    const car = $(`[data-car=${id}]`);
    horn(id === 'grijs' ? 330 : 392);
    clearInterval(car._flash);
    let n = 0;
    car._flash = setInterval(() => {
      car.classList.toggle('flash-off', n % 2 === 0);
      if (++n > 5) { clearInterval(car._flash); car.classList.remove('flash-off'); }
    }, 120);
    if (answer) return;
    const r = car.getBoundingClientRect();
    nearest(r.x + r.width / 2, r.y, 3, VW).forEach((it, i) => setTimeout(() => light(it, true), 200 + i * 220));
    setTimeout(() => honk(id === 'grijs' ? 'blauw' : 'grijs', true), 750);
  }

  /* ---------- input ---------- */
  let down = null, boost = 1;
  function touch(x, y, target, swiping) {
    if (Arrival.open()) {
      if (target && Arrival.touch(target, swiping)) return;
      if (!swiping) { if (y < VH * .4) meteor(x, y); else burst(x, y, 22, '#ffffff'); }
      return;
    }
    const p = target && target.closest('.person'), c = target && target.closest('.carbody'), hit = target && target.closest('.item');
    if (target && target.closest('[data-tap]')) { if (!swiping) bell(); return; }
    if (p) { if (!swiping || !p.classList.contains('wave')) wave(p); return; }
    if (c) { if (!swiping) honk(c.closest('.car').dataset.car); return; }
    if (hit) { if (!swiping || !hit._item.lit) light(hit._item, true); return; }
    if (swiping) return;
    const [near] = nearest(x, y, 1, 45);
    if (near) light(near, true);
    else if (y < roadY - HORIZON * u) meteor(x, y);
    else burst(x, y, 22, '#ffffff');
  }
  function meteor(x, y) { meteors.push({ x, y, vx: VW * .45 + 160, vy: VH * .2 + 60, t: 1 }); bell(); }
  stage.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; touch(e.clientX, e.clientY, e.target, false); });
  stage.addEventListener('pointermove', e => {
    look(e.clientX, e.clientY);
    if (!down) return;
    const dx = (e.clientX - down.x) / VW;
    wind = Math.max(-2, Math.min(2, wind + dx * 2.2));
    boost = Math.max(.45, Math.min(2.2, boost + dx * 1.3));
    down = { x: e.clientX, y: e.clientY };
    sparks.push({ x: e.clientX, y: e.clientY, vx: 0, vy: 0, t: .7, color: '#ffe9b0' });
    touch(e.clientX, e.clientY, document.elementFromPoint(e.clientX, e.clientY), true);
  });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { down = null; });
  addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') boost = Math.min(2.2, boost + .3);
    else if (e.key === 'ArrowLeft') boost = Math.max(.45, boost - .3);
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('#stage')) { e.preventDefault(); touch(0, 0, e.target, false); }
  });
  let looking = 0;
  function look(x, y) {
    if (looking) return;
    looking = requestAnimationFrame(() => {
      looking = 0;
      const eyes = [...document.querySelectorAll('.look')], boxes = eyes.map(l => l.getBoundingClientRect());
      eyes.forEach((l, i) => {
        const dx = x - boxes[i].x, dy = y - boxes[i].y, d = Math.hypot(dx, dy) || 1, k = 1.8 * Math.min(1, d / 120) / d;
        l.setAttribute('transform', `translate(${dx * k} ${dy * k})`);
      });
    });
  }

  let paused = calm, held = true;
  function setPaused(v) {
    paused = v;
    $('#pause').textContent = v ? 'Rijden' : 'Pauze';
    stage.classList.toggle('driving', !v && !held);
  }
  $('#pause').onclick = () => setPaused(!paused);
  $('#light').onclick = () => {
    if (Arrival.open()) { if (!Arrival.lightNext()) meteor(VW * Math.random() * .6, VH * .12); return; }
    const [it] = nearest(VW / 2, roadY - HORIZON * u, 1, VW);
    if (it) light(it, true);
    else meteor(VW * Math.random() * .6, VH * .12);
  };
  $('#sound').onclick = e => {
    sound = !sound;
    e.target.textContent = sound ? 'Geluid aan' : 'Geluid uit';
    e.target.setAttribute('aria-pressed', sound);
    Music.mute(!sound);
    if (sound) bell();
  };

  /* ---------- the trip ---------- */
  let dist = 0, done = false, speed = 0, waveTimer = 0;
  const wheels = [...document.querySelectorAll('.wheel')];
  function restart(at, hold) {
    Arrival.close(); dist = Math.min(LENGTH, at); done = false; speed = 0; boost = 1; risers = [];
    for (const it of items) { it.lit = false; it.el.classList.remove('lit', 'hop'); }
    $('#warm').style.opacity = 0;
    document.body.classList.remove('done');
    clearTimeout(go.timer);
    if (hold) { held = true; setPaused(false); } else go();
  }
  function go() {
    held = false;
    $('#intro h1').textContent = 'Onderweg naar huis';
    $('#hint').textContent = calm ? 'Druk op Rijden om te vertrekken. Tik op wat je ziet, dan gaan de lichtjes aan.' : 'Tik of veeg over wat je ziet, dan gaan de lichtjes aan.';
    $('#intro').classList.remove('gone');
    go.timer = setTimeout(() => $('#intro').classList.add('gone'), 6500);
    setPaused(calm);
  }
  function arrive() {
    done = true;
    stage.classList.remove('driving');
    $('#intro').classList.add('gone');
    Arrival.start();
  }
  function finale() { // greeting; every light lit on the way rises and becomes a star
    document.body.classList.add('done');
    risers = items.filter(i => i.lit).map((_, i) => ({ x: Math.random(), tx: .03 + Math.random() * .94, ty: .03 + Math.random() * .5, z: Math.random(), wait: .3 + i * .07, t: 0 }));
  }
  function place() {
    for (const it of items) {
      const w = it.w * it.layer.k, x = W / 2 + (it.p - dist) * it.layer.f - w / 2, show = x < W + 40 && x + w > -40;
      if (show !== it.shown) { it.shown = show; it.el.style.display = show ? '' : 'none'; }
      if (show) it.el.style.transform = `translate3d(${(x * u).toFixed(1)}px,${it.y.toFixed(1)}px,0)`;
      if (show && it.auto && !it.lit && x + w / 2 < W * (1 - it.auto)) light(it, false);
    }
    const t = dist / LENGTH, night = Math.min(1, Math.max(0, (t - .06) / .45));
    $('#night').style.opacity = night;
    $('#stars').style.opacity = night;
    $('#dashes').style.transform = `translate3d(${-(dist % 220) * u}px,0,0)`;
    $('#trees').style.transform = `translate3d(${-(dist * .07 % TREES) * u}px,0,0)`;
    const [sx, sy] = Arrival.open() ? (W < 1000 ? [.2, .1] : [.13, .2]) : [.86 - .36 * t, .1 + .02 * Math.cos(t * 6)];
    $('#star').style.transform = `translate3d(${VW * sx}px,${VH * sy}px,0) scale(${u * (.35 + .35 * t + .55 * litCount() / items.length)})`;
    $('#star').style.opacity = .25 + .75 * night;
    for (const w of wheels) w.style.transform = `rotate(${dist / (62 * .64)}rad)`;
  }
  let last = 0;
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0), time = now / 1000;
    last = now;
    boost += (1 - boost) * dt * .5;
    if (!done) {
      const target = paused || held ? 0 : SPEED * boost * 1;
      speed += (target - speed) * Math.min(1, dt * 2.2);
      dist = Math.min(LENGTH, dist + speed * dt);
      place();
      const away = Math.max(0, 1 - (LENGTH - dist) / 1000) ** 2 * (W + 80); // the cars leave the picture at the end
      for (const [id, s] of [['blauw', 0], ['grijs', 2]]) $('#' + id).style.transform = `translate3d(${(Math.sin(time * .5 + s) * 11 * Math.min(1, speed / SPEED) + away) * u}px,0,0)`;
      if (dist >= LENGTH - 1) { speed = 0; arrive(); }
    } else if (!calm && document.body.classList.contains('done') && (waveTimer += dt) > 1.3) {
      waveTimer = 0;
      const all = document.querySelectorAll('#home .actor .person');
      if (all.length) wave(all[Math.floor(Math.random() * all.length)], true);
    }
    drawFx(dt, speed, time);
    requestAnimationFrame(frame);
  }

  addEventListener('resize', () => { layout(); place(); });
  layout();
  place();
  requestAnimationFrame(frame);

  // Used by opening.js. Sound may only start after the visitor has touched the page.
  window.Drive = {
    place, finale, wave, horn, restart, go, hold: () => restart(0, true), honk, bell: () => { if (unlocked()) bell(); }, tone, unlocked,
    cars: () => cars, unit: () => u, road: () => roadY, width: () => W
  };
  function unlocked() { return !!(navigator.userActivation && navigator.userActivation.hasBeenActive && ready()); }
})();
