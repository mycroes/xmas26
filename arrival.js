/* Arrival: the back of the house, the Alto on the driveway, both Logans pull up, everyone gets out.
   One coordinate system: y=0 is the far edge of the street, the houses stand at negative y.
   drive.js calls Arrival.start() at the end of the trip. index.html#thuis starts here. */
(function () {
  const { bulbs, glow, on, pane, SNOW } = Scenery.kit;
  const stage = document.querySelector('#stage'), body = document.body;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const K = .55, ALTO = [880, -50, .18];
  const light = (name, inner, extra = '') => `<g data-light="${name}" ${extra}>${inner}</g>`;

  /* ---------- scenery, after the photos of the house ---------- */
  const PATTERNS = `<defs>
    <pattern id="h-brick" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H22M0 6H22M5 0V6M16 6V12" stroke="#5d4e40" stroke-width="1" opacity=".5"/></pattern>
    <pattern id="h-tile" width="11" height="10" patternUnits="userSpaceOnUse"><path d="M0 9Q5.500 12 11 9M0 0V9" stroke="#2e2329" stroke-width="1.500" fill="none" opacity=".7"/></pattern>
    <radialGradient id="h-warm"><stop offset="0" stop-color="#ffc978" stop-opacity=".55"/><stop offset="1" stop-color="#ffc978" stop-opacity="0"/></radialGradient>
  </defs>`;
  const brick = (x, y, w, h, c = '#8d7a60') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#h-brick)"/>`;
  const snowRoof = (x, w, y) => `<path d="M${x - 8} ${y + 6}Q${x - 8} ${y - 14} ${x + 20} ${y - 14}Q${x + w / 2} ${y - 22} ${x + w - 20} ${y - 14}Q${x + w + 8} ${y - 14} ${x + w + 8} ${y + 6}Z" fill="${SNOW}"/>`;

  function panels(x, cols, rows, skip = []) {
    let o = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (!skip.includes(r * cols + c)) o += `<path d="M${x + c * 40 - r * 3} ${-520 + r * 28}h37l-3 25h-37z" fill="#1e2740" stroke="#52607f" stroke-width="1.500"/>`;
    return o + `<path d="M${x} -521H${x + cols * 40}" stroke="${SNOW}" stroke-width="5" stroke-linecap="round"/>`;
  }
  function terrace(x, i, ours) {
    const ridge = i % 2 ? -548 : -564, clad = ours ? '#2b2129' : '#c9ccd2';
    return `${brick(x, -427, 228, 317)}<path d="M${x} -427V${ridge}H${x + 228}V-427Z" fill="#54403f"/><path d="M${x} -427V${ridge}H${x + 228}V-427Z" fill="url(#h-tile)"/>
      <path d="M${x} ${ridge}H${x + 228}" stroke="${SNOW}" stroke-width="10" stroke-linecap="round"/>
      ${ours ? panels(x + 30, 4, 3, [6]) + `<rect x="${x + 112}" y="-490" width="34" height="22" fill="#35415c" stroke="#d9dee8" stroke-width="3"/>` : i % 3 ? panels(x + 44, 3, 3) : `<rect x="${x + 60}" y="-505" width="32" height="30" fill="#35415c" stroke="#d9dee8" stroke-width="3"/>`}
      <path d="M${x + 190} ${ridge}v-26h16v26" fill="#6b6570"/><path d="M${x + 188} ${ridge - 28}h20" stroke="${SNOW}" stroke-width="6" stroke-linecap="round"/>
      <rect x="${x + 22}" y="-416" width="188" height="80" fill="${clad}"/><path d="M${x + 22} -400h188M${x + 22} -384h188M${x + 22} -368h188M${x + 22} -352h188" stroke="${ours ? '#171117' : '#a9adb6'}" stroke-width="1.500"/>
      <path d="M${x} -427H${x + 228}" stroke="${SNOW}" stroke-width="10"/><path d="M${x + 1} -420V-110" stroke="#3f3d45" stroke-width="5"/>
      ${light(ours ? 'ours' : 'row' + i, pane(x + 30, -402, 56, 34) + pane(x + 116, -408, 84, 62) + pane(x + 118, -238, 92, 100) + pane(x + 34, -238, 44, 100) + on(glow(x + 120, -340, 130)))}`;
  }

  function scenery() {
    let row = '';
    for (let i = 0; i < 15; i++) row += terrace(942 + (i - 7) * 228, i, i === 7);
    const door = Array.from({ length: 22 }, (_, i) => `M${1066 + i * 13.2} -266V-72`).join('');
    const ivy = Array.from({ length: 150 }, (_, i) => `<circle cx="${(741 + (i * .618034 % 1) * 120).toFixed(1)}" cy="${(-326 + i * 1.18).toFixed(1)}" r="${6 + i % 4}" fill="${['#2d5540', '#36654a', '#28493a'][i % 3]}"/>`).join('');
    let lattice = '';
    for (let i = -3; i < 6; i++) lattice += `M${928 + i * 20} -216L${928 + i * 20 + 78} -294M${928 + i * 20 + 78} -216L${928 + i * 20} -294`;
    return `${PATTERNS}
      <path d="M-900-150V-230Q-840-300-770-240Q-700-330-610-250H2500Q2560-330 2640-250Q2700-300 2800-230V-150Z" fill="#33415f"/>
      ${row}
      <path d="M-900-150H2900V10H-900Z" fill="#d0dbea"/><path d="M-900-34H2900V0H-900Z" fill="#b5c2d6"/>
      <path d="M-900-2H2900V900H-900Z" fill="#363d50"/><path d="M-900-2H2900" stroke="#f2f6fb" stroke-width="11"/>
      <path d="M-900 128H2900M-900 182H2900" stroke="#2a3041" stroke-width="13" opacity=".7"/>
      ${light('pine1', Scenery.pine(340).svg, 'transform="translate(-260 -60)"')}${light('pine2', Scenery.pine(330, '#31564d').svg, 'transform="translate(1800 -60)"')}

      ${brick(240, -345, 416, 245, '#94815f')}<rect x="240" y="-146" width="416" height="46" fill="#5d4e47"/>${snowRoof(240, 416, -345)}
      ${light('left', pane(556, -292, 42, 70) + pane(330, -292, 110, 84) + on(glow(400, -240, 110)))}

      <path d="M664-142V-276H732V-142Z" fill="#15171c"/><path d="M675-142V-276M686-142V-276M697-142V-276M708-142V-276M719-142V-276" stroke="#2c3038" stroke-width="2"/>
      <path d="M640-300Q640-344 690-342Q780-354 850-342Q872-338 868-300V-142H734V-284H640Z" fill="#28493a"/>${ivy}<path d="M634-316Q640-352 690-350Q780-366 852-350Q876-344 872-314Q850-334 800-328Q700-334 634-316Z" fill="${SNOW}"/>
      ${light('hedge', on(bulbs([[648, -304], [740, -318], [862, -302], [742, -272], [860, -250], [744, -222], [860, -200], [746, -172], [858, -156]], 25, 4)))}

      <path d="M870-140V-274H922V-140Z" fill="#6a4a36"/><path d="M883-140V-274M896-140V-274M909-140V-274" stroke="#49321f" stroke-width="2"/><path d="M866-277H924" stroke="${SNOW}" stroke-width="7" stroke-linecap="round"/>
      ${light('gate', `${on('<rect x="924" y="-298" width="88" height="158" fill="#f0b257" opacity=".75"/>' + glow(968, -220, 120))}<svg x="924" y="-298" width="88" height="84" viewBox="924 -298 88 84"><path d="${lattice}" stroke="#8a4231" stroke-width="5"/></svg><path d="M928-140V-300M1008-140V-300M924-214H1012M942-140V-214M956-140V-214M970-140V-214M984-140V-214M997-140V-214" stroke="#8a4231" stroke-width="7"/><path d="M920-304H1012" stroke="${SNOW}" stroke-width="8" stroke-linecap="round"/>`)}

      ${brick(1012, -330, 416, 262, '#97835f')}<rect x="1012" y="-118" width="416" height="50" fill="#5d4e47"/>
      <rect x="1054" y="-322" width="308" height="46" fill="#3c222c"/><path d="M1054-307H1362M1054-292H1362" stroke="#23131a" stroke-width="2"/><rect x="1054" y="-278" width="308" height="11" fill="#dfe3ea"/>
      <rect x="1060" y="-267" width="296" height="199" fill="#4a2932"/><path d="${door}" stroke="#301820" stroke-width="2.500"/><path d="M1190-98h34" stroke="#16090e" stroke-width="5" stroke-linecap="round"/>
      ${brick(1428, -330, 320, 262, '#97835f')}<rect x="1436" y="-322" width="288" height="254" fill="#d5d8de"/><path d="M1436-306H1724M1436-290H1724" stroke="#b3b7c1" stroke-width="2"/>
      ${light('annex', pane(1456, -270, 172, 128) + pane(1652, -270, 54, 196) + on(glow(1560, -200, 170)))}
      ${snowRoof(1012, 736, -330)}
      ${light('garage', `<circle cx="1208" cy="-188" r="33" fill="none" stroke="#2f6b46" stroke-width="17"/><circle cx="1208" cy="-188" r="33" fill="none" stroke="#4a8a5e" stroke-width="5" stroke-dasharray="5 8"/><path d="M1208-154q-24-13-27 5q7 14 27-5q20 19 27 5q-3-18-27-5M1204-153l-11 29M1212-153l11 29" fill="#d23f3c" stroke="#d23f3c" stroke-width="5"/>${on(glow(1208, -188, 130) + bulbs([[1228, -206], [1240, -188], [1228, -164], [1190, -164], [1177, -188], [1190, -210], [1208, -221]], 17, 3.5) + bulbs([[1054, -76], [1054, -330], [1362, -330], [1362, -76]], 24))}`)}
      ${light('roof', `${on(bulbs([[946, -420], [1166, -420]], 20, 4) + bulbs([[948, -542], [1168, -542]], 22, 4))}`)}

      <path d="M668-40L736-138" stroke="#aab8ce" stroke-width="17" stroke-linecap="round"/><path d="M666-46L734-143" stroke="${SNOW}" stroke-width="13" stroke-linecap="round"/><path d="M824-44L815-4M936-44L945-4" stroke="#93a2bb" stroke-width="10"/>
      ${light('lamp', `<path d="M1405-46V-470" stroke="#7a8698" stroke-width="10"/><path d="M1378-500H1432L1418-466H1392Z" fill="#8592a7"/><path d="M1370-500Q1405-526 1440-500Z" fill="${SNOW}"/>${on('<path d="M1392-466H1418L1500-40H1310Z" fill="url(#s-cone)"/>' + glow(1405, -484, 90) + '<path d="M1382-498H1428L1417-467H1393Z" fill="#fff0c4"/>')}`)}
      ${light('street', on('<ellipse cx="960" cy="20" rx="760" ry="170" fill="url(#h-warm)"/>'))}`;
  }

  /* ---------- who stands where for the family picture ---------- */
  const CREW = { // car, door (0: driver, gets out on the far side), place, start, gait
    ruben:     ['grijs', 1, 1058, 6.5, 'run'],
    thomas:    ['blauw', 1, 988, 6.6, 'run'],
    eliza:     ['blauw', 1, 798, 7.3, 'skip'],
    dylan:     ['grijs', 2, 1222, 7.2, 'stroll'],
    stephanie: ['blauw', 0, 640, 7.2, 'walk'],
    michael:   ['grijs', 0, 1138, 7.5, 'walk'],
    meike:     ['grijs', 1, 1302, 7.9, 'walk'],
    jasmijn:   ['blauw', 1, 862, 8, 'skip'],
    nora:      ['blauw', 2, 922, 8.1, 'skip'],
    sophie:    ['blauw', 1, 720, 8.7, 'walk']
  };
  const PACE = { run: 330, skip: 230, walk: 260, stroll: 230 }, DOOR = { 1: 312, 2: 530 };

  let home = null, bg, cast, back, front, cars, actors, cues, clock, last, raf, view, tall;
  const cue = (t, f) => cues.push([t, f]);
  const at = (id, x, y) => [cars[id].x + x * K, cars[id].y + (y - 350) * K];
  const seat = id => cast.querySelector(`.car .person[data-id=${id}]`);
  const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

  function geometry() {
    const aspect = innerWidth / innerHeight;
    tall = aspect < 1;
    const W = tall ? Math.max(900, 1750 * aspect) : Math.max(2050, 1120 * aspect), H = W / aspect;
    const street = tall ? 700 : Math.max(190, 75 + 62 * W / innerWidth); // room for the buttons below the family
    view = {
      close: tall ? { cx: 884, cy: -125, w: 192 } : { cx: 884, cy: -116, w: Math.max(420, 240 * aspect) },
      full: { cx: tall ? 885 : 960, cy: street - H / 2, w: W }, aspect
    };
    const stops = tall ? { grijs: [820, 580], blauw: [442, 335] } : { grijs: [1440, 97], blauw: [10, 97] };
    for (const id in cars) { cars[id].stop = stops[id][0]; cars[id].y = stops[id][1]; cars[id].from = view.full.cx - W / 2 - 620; }
    // On portrait screens the cars stand in front of the family, so everyone gets out on the far side
    for (const a of actors) (tall || !a.door ? back : front).append(a.el);
  }
  function camera(t) {
    const a = view.close, b = view.full, e = ease(Math.max(0, Math.min(1, t))), w = a.w * (b.w / a.w) ** e, m = (w - a.w) / (b.w - a.w);
    const h = w / view.aspect, box = `${a.cx + (b.cx - a.cx) * m - w / 2} ${a.cy + (b.cy - a.cy) * m - h / 2} ${w} ${h}`;
    if (box === camera.box) return;
    camera.box = box;
    bg.setAttribute('viewBox', box);
    cast.setAttribute('viewBox', box);
  }

  function build() {
    home = document.createElement('div');
    home.id = 'home';
    home.innerHTML = `<svg id="home-bg" preserveAspectRatio="none">${scenery()}</svg><svg id="home-cast" preserveAspectRatio="none">
      <g transform="translate(${ALTO[0]} ${ALTO[1]}) scale(${ALTO[2]}) translate(-740 -912)">${Cast.alto()}<path d="M470 206Q494 146 730 138Q966 144 992 204Q960 178 730 170Q500 178 470 206Z" fill="${SNOW}" pointer-events="none"/></g>
      <g id="h-back"></g>${['blauw', 'grijs'].map(id => `<g data-park="${id}">${Cast.logan(id).replaceAll('c-' + id, 'home-' + id)}</g>` /* own ids: clip shapes of the hidden cars do not work here */).join('')}<g id="h-front"></g></svg>`;
    stage.append(home);
    bg = home.querySelector('#home-bg'); cast = home.querySelector('#home-cast');
    back = home.querySelector('#h-back'); front = home.querySelector('#h-front');
    cars = {};
    for (const id of ['blauw', 'grijs']) {
      const el = home.querySelector(`[data-park=${id}]`);
      cars[id] = { el, x: -9999, y: 0, t: 0, wheels: el.querySelectorAll('.wheel') };
    }
    actors = Object.entries(CREW).map(([id, [car, door, place, start, gait]]) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'g'), p = Cast.PEOPLE[id], w = p.name.length * 11 + 22;
      el.setAttribute('class', 'actor');
      el.style.opacity = 0;
      el.innerHTML = `<g transform="scale(${K})">${Cast.standing(id)}</g><g class="label" transform="translate(0 ${-p.H * K - 24})"><rect x="${-w / 2}" y="-15" width="${w}" height="30" rx="15" fill="#fff8e8"/><text y="7" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#22304a">${p.name}</text></g>`;
      return { id, el, car, door, place, start, gait, t0: 0, dur: 0, pos: null };
    });
  }

  function flash(el) {
    clearInterval(el._flash);
    let n = 0;
    el._flash = setInterval(() => { el.classList.toggle('flash-on', n % 2 === 0); if (++n > 5) { clearInterval(el._flash); el.classList.remove('flash-on'); } }, 130);
  }
  const lights = () => [...bg.querySelectorAll('[data-light]:not(.lit)')];
  const lightUp = name => { const g = bg.querySelector(`[data-light="${name}"]`); if (g) g.classList.add('lit'); };

  function start() {
    close();
    build();
    body.classList.add('scene-home');
    stage.classList.add('lights');
    Drive.place();
    cues = []; clock = 0; camera.box = '';
    geometry();

    for (const a of actors) {
      const n = a.door, doors = cars[a.car].el.querySelector(`[data-door="${n}"]`);
      if (n && !tall) { cue(a.start - .3, () => doors.classList.add('open')); cue(a.start + .65, () => doors.classList.remove('open')); }
      cue(a.start, () => {
        a.begin = () => n ? at(a.car, DOOR[n], tall ? 344 : 374) : at(a.car, 560, 338);
        const [x, y] = a.begin();
        a.t0 = clock;
        a.dur = Math.hypot(a.place - x, (tall ? 14 : 62) - y) / PACE[a.gait];
        a.el.style.opacity = 1;
        a.el.classList.add(a.gait);
        seat(a.id).classList.add('out');
      });
    }
    cue(.2, () => { lightUp('lamp'); lightUp('gate'); });
    cue(5.5, () => { home.classList.add('parked'); Drive.horn(330); flash(cars.grijs.el.firstElementChild); });
    ['ours', 'garage', 'roof', 'hedge', 'street', 'annex', 'left', 'pine1', 'pine2'].forEach((name, i) => cue(5.9 + i * .42, () => { if (!bg.querySelector(`[data-light="${name}"].lit`)) { lightUp(name); if (i < 5) Drive.bell(); } }));
    for (let i = 0; i < 15; i++) if (i !== 7) cue(8 + (i * 5 % 15) * .25, () => lightUp('row' + i));
    cue(12, () => Drive.finale());
    cues.sort((a, b) => a[0] - b[0]);

    if (calm) { // no movement: straight to the family picture
      while (cues.length) { const [t, f] = cues.shift(); clock = t; draw(); f(); }
      clock = 30;
      draw();
      return;
    }
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function draw() {
    camera((clock - 2.3) / 2.9);
    for (const [id, t0] of [['grijs', 2.7], ['blauw', 3.1]]) {
      const c = cars[id], t = Math.max(0, Math.min(1, (clock - t0) / 2.6)), x = c.from + (c.stop - c.from) * (1 - (1 - t) ** 2.2);
      if (x === c.x && c.drawn === c.y) continue;
      c.x = x; c.drawn = c.y;
      c.el.setAttribute('transform', `translate(${x} ${c.y - 350 * K}) scale(${K})`);
      c.wheels.forEach(w => { w.style.transform = `rotate(${x / (62 * K)}rad)`; });
    }
    for (const a of actors) {
      if (!a.begin || a.rest) continue;
      const t = Math.min(1, (clock - a.t0) / Math.max(.1, a.dur)), [x, y] = a.begin();
      a.el.setAttribute('transform', `translate(${x + (a.place - x) * t} ${y + ((tall ? 14 : 62) - y) * t})`);
      if (t === 1) { a.rest = true; a.el.classList.remove(a.gait); }
    }
  }
  function tick(now) {
    clock += Math.min(.05, (now - last) / 1000);
    last = now;
    while (cues.length && cues[0][0] <= clock) cues.shift()[1]();
    draw();
    if (cues.length || clock < 14 || actors.some(a => !a.rest)) raf = requestAnimationFrame(tick);
  }
  function close() {
    cancelAnimationFrame(raf);
    body.classList.remove('scene-home');
    if (home) home.remove();
    home = null;
  }

  /* Returns true when the touch hit something */
  function touch(target, swiping) {
    const person = target.closest('.person'), alto = target.closest('.alto'), car = target.closest('.carbody'), spot = target.closest('[data-light]');
    if (person) {
      const a = person.closest('.actor');
      if (swiping && person.classList.contains('wave')) return true;
      Drive.wave(person);
      if (a) { a.classList.add('named'); clearTimeout(a._named); a._named = setTimeout(() => a.classList.remove('named'), 2200); }
    } else if (alto || car) {
      if (swiping) return true;
      const el = alto || car.closest('.car');
      Drive.horn(alto ? 523 : el.dataset.car === 'grijs' ? 330 : 392);
      flash(el);
      if (alto) { alto.classList.remove('bounce'); alto.getBoundingClientRect(); alto.classList.add('bounce'); }
    } else if (spot) {
      if (spot.classList.contains('lit') && swiping) return true;
      if (!spot.classList.contains('lit')) { spot.classList.add('lit'); Drive.bell(); return true; }
      return false;
    } else return false;
    return true;
  }
  addEventListener('resize', () => {
    if (!home) return;
    geometry();
    actors.forEach(a => { a.rest = false; });
    camera.box = '';
    draw();
  });

  window.Arrival = {
    start, close, touch, open: () => !!home,
    lightNext() { const [g] = lights(); if (!g) return false; g.classList.add('lit'); Drive.bell(); return true; }
  };
})();
