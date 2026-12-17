/* Everything along the road, as SVG. Each item: { w, h, svg }, origin bottom left, y up is negative.
   Parts inside class "on" stay hidden until the item is lit. */
(function () {
  const BULBS = ['#ff6a55', '#ffd257', '#6fdc8c', '#6cc0ff', '#ff97d6'];
  const WARM = '#ffd27a', SNOW = '#e9eff7';

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <radialGradient id="s-glow"><stop offset="0" stop-color="#ffdf95" stop-opacity=".75"/><stop offset="1" stop-color="#ffdf95" stop-opacity="0"/></radialGradient>
    <linearGradient id="s-cone" x2="0" y2="1"><stop offset="0" stop-color="#ffe7ac" stop-opacity=".6"/><stop offset="1" stop-color="#ffe7ac" stop-opacity="0"/></linearGradient>
  </defs></svg>`;

  const glow = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#s-glow)"/>`;
  const on = inner => `<g class="on">${inner}</g>`;

  function bulbs(points, gap = 24, r = 4.5) {
    let out = '', n = 0, carry = 0;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1], [x1, y1] = points[i], len = Math.hypot(x1 - x0, y1 - y0);
      let t = carry;
      for (; t < len; t += gap) {
        const x = x0 + (x1 - x0) * t / len, y = y0 + (y1 - y0) * t / len, c = BULBS[n % 5];
        out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r * 2.3}" fill="${c}" opacity=".25"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;
        n++;
      }
      carry = t - len;
    }
    return out;
  }
  const star = (x, y, r, fill = '#ffe9a8') => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .42 : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }
    return `<path d="${d}Z" fill="${fill}"/>`;
  };
  const pane = (x, y, w, h, frame = '#e8e3d8') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#26314a"/>${on(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${WARM}"/>`)}<path d="M${x} ${y}h${w}v${h}h${-w}zM${x + w / 2} ${y}v${h}M${x} ${y + h * .38}h${w}" fill="none" stroke="${frame}" stroke-width="4"/><path d="M${x - 4} ${y + h + 3}h${w + 8}" stroke="${SNOW}" stroke-width="5" stroke-linecap="round"/>`;
  const item = (w, h, svg) => ({ w, h, svg });

  function lamp() {
    return item(220, 430, `<path d="M110 0V-395" stroke="#59657a" stroke-width="9"/><path d="M84-395H136L122-358H98Z" fill="#74829a"/><path d="M78-396Q110-420 142-396Z" fill="${SNOW}"/>${on(`<path d="M98-360H122L210 0H10Z" fill="url(#s-cone)"/>${glow(110, -376, 90)}<path d="M88-392H132L121-360H99Z" fill="#fff0c4"/>`)}`);
  }

  function pine(h = 380, tone = '#2c5a48') {
    const w = h * .62, c = w / 2;
    let body = '', pts = [];
    for (let i = 0; i < 4; i++) {
      const top = -h * (.95 - i * .2), bot = top + h * .33, half = w * (.2 + i * .095);
      body += `<path d="M${c} ${top}L${c + half} ${bot}Q${c} ${bot + 16} ${c - half} ${bot}Z" fill="${tone}"/><path d="M${c} ${top}L${c + half * .6} ${top + (bot - top) * .6}Q${c + 4} ${top + (bot - top) * .48} ${c - half * .5} ${top + (bot - top) * .5}Z" fill="${SNOW}" opacity=".8"/>`;
      pts.push([c - half * .82, bot - 8], [c + half * .78, bot - 26]);
    }
    return item(w, h * 1.02, `<rect x="${c - 10}" y="${-h * .13}" width="20" height="${h * .13}" fill="#4f3b30"/>${body}${on(glow(c, -h * .95, 70) + bulbs(pts, 22) + star(c, -h * .95, 19))}`);
  }

  function willow() { // knotwilg
    let twigs = '', tips = [];
    for (let i = 0; i < 11; i++) {
      const a = Math.PI * (1.08 + i * .084), len = 150 + (i * 47 % 60), x = 150 + Math.cos(a) * len, y = -190 + Math.sin(a) * len;
      twigs += `<path d="M${150 + (i - 5) * 6}-190Q${150 + Math.cos(a) * len * .4} ${-200 + Math.sin(a) * len * .6} ${x.toFixed(0)} ${y.toFixed(0)}"/>`;
      tips.push([150 + Math.cos(a) * len * .55, -193 + Math.sin(a) * len * .62], [x, y]);
    }
    return item(310, 400, `<g stroke="#5a4c4b" stroke-width="6" fill="none" stroke-linecap="round">${twigs}</g><path d="M122 0Q132-90 112-176Q150-222 190-176Q170-90 180 0Z" fill="#5f504d"/><path d="M112-178Q150-226 190-178Q150-200 112-178Z" fill="${SNOW}"/><path d="M140-20Q146-90 138-150" stroke="#4b3f3f" stroke-width="4" fill="none"/>${on(tips.map(([x, y], i) => bulbs([[x, y], [x + 1, y]], 5, 5).replaceAll(BULBS[0], BULBS[i % 5])).join(''))}`);
  }

  function house(x, w, h, wall, roof, type) {
    const c = x + w / 2, y = -h;
    let pts, d;
    if (type === 'step') {
      const s = w / 8;
      pts = [[x, y], [x, y - 34], [x + s, y - 34], [x + s, y - 72], [x + 2 * s, y - 72], [x + 2 * s, y - 110], [x + 3 * s, y - 110], [x + 3 * s, y - 142], [x + 5 * s, y - 142], [x + 5 * s, y - 110], [x + 6 * s, y - 110], [x + 6 * s, y - 72], [x + 7 * s, y - 72], [x + 7 * s, y - 34], [x + w, y - 34], [x + w, y]];
    } else if (type === 'side') pts = [[x - 8, y], [x + 16, y - 104], [x + w - 16, y - 104], [x + w + 8, y]];
    else pts = [[x - 8, y], [c, y - 138], [x + w + 8, y]];
    d = 'M' + pts.map(p => p.join(' ')).join('L');
    const cols = w > 190 ? 3 : 2, gap = w / cols, ww = gap * .56;
    let windows = '';
    for (let k = 0; k < cols; k++) {
      windows += pane(x + gap * k + (gap - ww) / 2, y + 24, ww, 74);
      if (k) windows += pane(x + gap * k + (gap - ww) / 2, -h * .44, ww, 84);
    }
    const dx = x + (gap - 44) / 2;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/><path d="${d}Z" fill="${type === 'side' ? roof : wall}"/>
      ${type === 'side' ? `<path d="M${x + w * .72} ${y - 90}v-52h26v52z" fill="${wall}"/><path d="M${x + w * .72 - 4} ${y - 142}h34" stroke="${SNOW}" stroke-width="9" stroke-linecap="round"/>` : `<circle cx="${c}" cy="${y - 42}" r="15" fill="#26314a" stroke="#e8e3d8" stroke-width="4"/>${on(`<circle cx="${c}" cy="${y - 42}" r="13" fill="${WARM}"/>`)}`}
      <path d="${d}" fill="none" stroke="${SNOW}" stroke-width="9" stroke-linejoin="round"/>${windows}
      <rect x="${dx}" y="-104" width="44" height="104" fill="${roof}" stroke="#e8e3d8" stroke-width="4"/><circle cx="${dx + 22}" cy="-74" r="12" fill="none" stroke="#3f7a55" stroke-width="7"/><circle cx="${dx + 22}" cy="-61" r="4" fill="#d8473f"/>
      ${on(glow(c, -h * .5, w * .6) + bulbs(pts.map(([px, py]) => [px, py + 9]), 25))}`;
  }
  const row = list => {
    let x = 12, svg = '', top = 0;
    for (const [w, h, wall, roof, type] of list) { svg += house(x, w, h, wall, roof, type); x += w; top = Math.max(top, h + 160); }
    return item(x + 12, top, svg);
  };
  const rowA = () => row([[180, 300, '#7d4a45', '#2f4b58', 'step'], [220, 262, '#8b7567', '#503f4b', 'side'], [170, 320, '#5c6479', '#7b3c3a', 'point']]);
  const rowB = () => row([[230, 270, '#94806c', '#5c3f42', 'side'], [230, 270, '#84705f', '#5c3f42', 'side']]);
  const rowC = () => row([[170, 330, '#a08a74', '#374f46', 'point'], [190, 296, '#6d4350', '#2b3c58', 'step'], [200, 270, '#7f6d66', '#4a3a48', 'side']]);

  function farm() {
    return item(520, 330, `<path d="M20 0V-110H330V0Z" fill="#7a4a42"/><path d="M0-104L64-262H290L350-104Z" fill="#4c414b"/><path d="M64-262H290L306-220Q180-244 48-222Z" fill="${SNOW}"/><path d="M350 0V-150L430-214L510-150V0Z" fill="#3b4d4a"/><path d="M340-146L430-218L520-146" stroke="${SNOW}" stroke-width="11" fill="none" stroke-linejoin="round"/><path d="M386 0V-104H474V0M386-104L474 0M474-104L386 0" stroke="#dfe3dc" stroke-width="5" fill="none"/>${pane(48, -88, 52, 54)}${pane(122, -88, 52, 54)}${pane(258, -88, 52, 54)}<rect x="196" y="-84" width="42" height="84" fill="#2f5c4a" stroke="#e8e3d8" stroke-width="4"/>${on(glow(180, -60, 200) + bulbs([[4, -100], [64, -258], [290, -258], [346, -100]], 27) + star(430, -172, 22))}`);
  }

  function mill() {
    let sail = '';
    for (let i = 0; i < 4; i++) sail += `<g transform="rotate(${i * 90 + 22})"><path d="M0 0V-215" stroke="#d9d2c6" stroke-width="9"/><path d="M4-50H42V-212H4M4-82H42M4-114H42M4-146H42M4-178H42M23-50V-212" stroke="#c9c0b2" stroke-width="3" fill="none"/>${on(bulbs([[0, -28], [0, -215]], 23, 5))}</g>`;
    return item(450, 640, `<path d="M128 0L150-170H300L322 0Z" fill="#7b5147"/><path d="M152-178L184-392H266L298-178Z" fill="#54484a"/><path d="M170-300L184-392H266L270-362Q220-340 170-300Z" fill="${SNOW}" opacity=".55"/><path d="M176-390Q180-448 225-450Q270-448 274-390Z" fill="#3d5348"/><path d="M180-410Q190-448 225-450Q260-448 270-410Q225-432 180-410Z" fill="${SNOW}"/><path d="M104-174H346M112-174V-208H338V-174M150-174V-208M188-174V-208M225-174V-208M262-174V-208M300-174V-208" stroke="#dcd6cb" stroke-width="5" fill="none"/>${pane(206, -270, 38, 48)}${pane(168, -120, 38, 46)}<path d="M234 0V-84Q256-104 278-84V0Z" fill="#2f5c4a" stroke="#e8e3d8" stroke-width="4"/>${on(glow(225, -200, 180))}<g transform="translate(225 -408)"><g class="sails">${sail}</g><circle r="13" fill="#a8473c"/></g>`);
  }

  function church() {
    const arch = (x, y, w, h) => { const d = `M${x} ${y + h}V${y + w / 2}Q${x} ${y} ${x + w / 2} ${y - 12}Q${x + w} ${y} ${x + w} ${y + w / 2}V${y + h}Z`; return `<path d="${d}" fill="#26314a"/>${on(`<path d="${d}" fill="${WARM}"/><path d="M${x} ${y + h * .55}h${w}v${h * .18}h${-w}z" fill="#e0724f" opacity=".7"/><path d="M${x} ${y + h * .25}h${w}v${h * .16}h${-w}z" fill="#5f9bd0" opacity=".7"/>`)}<path d="${d}M${x + w / 2} ${y - 12}V${y + h}" fill="none" stroke="#d9d2c6" stroke-width="4"/>`; };
    return item(560, 760, `<path d="M180 0V-210H540V0Z" fill="#77605a"/><path d="M180-206L214-350H508L552-206Z" fill="#424a5e"/><path d="M214-350H508L522-304Q360-332 203-300Z" fill="${SNOW}"/><path d="M40 0V-400H190V0Z" fill="#846a61"/><path d="M28-396H202L115-690Z" fill="#424a5e"/><path d="M76-562L115-690L152-566Q116-590 76-562Z" fill="${SNOW}"/><path d="M28-398H202" stroke="${SNOW}" stroke-width="12" stroke-linecap="round"/><path d="M115-688V-742M98-724H132" stroke="#e6c877" stroke-width="6"/><circle cx="115" cy="-340" r="30" fill="#ece5d6" stroke="#3a3f52" stroke-width="5"/><path d="M115-340V-360M115-340L129-332" stroke="#3a3f52" stroke-width="5" stroke-linecap="round"/>${arch(94, -260, 42, 92)}${arch(226, -156, 48, 104)}${arch(316, -156, 48, 104)}${arch(406, -156, 48, 104)}<path d="M84 0V-82Q115-124 146-82V0Z" fill="#5a3c34" stroke="#d9d2c6" stroke-width="5"/>${on(glow(115, -720, 100) + glow(340, -100, 210) + bulbs([[34, -392], [115, -672], [196, -392]], 29, 5))}`);
  }

  function turbine() {
    const blade = [0, 120, 240].map(a => `<path d="M-6 0Q-12-70 0-190Q9-80 6 0Z" transform="rotate(${a})"/>`).join('');
    return item(400, 560, `<path d="M194 0L197-360H203L206 0Z" fill="#8f9cb5"/><g transform="translate(200 -360)" fill="#a9b5cb"><g class="sails slow">${blade}</g><circle r="9"/></g>${on(`<circle cx="200" cy="-374" r="30" fill="#ff5a4a" opacity=".3"/><circle cx="200" cy="-374" r="9" fill="#ff7363"/>`)}`);
  }

  function skyline() {
    let o = '', lit = '', x = 0;
    [[60, 150], [44, 230], [70, 120], [50, 290], [80, 170], [40, 250], [64, 140], [72, 200], [50, 110]].forEach(([w, h], k) => {
      o += `<rect x="${x}" y="${-h}" width="${w}" height="${h}" fill="${k % 2 ? '#4a5576' : '#414c6c'}"/>`;
      for (let r = 0; r < h / 26 - 1; r++) for (let c = 0; c < w / 17 - 1; c++) if ((r * 7 + c * 5 + k * 3) % 4 < 2) lit += `<rect x="${x + 8 + c * 17}" y="${-h + 12 + r * 26}" width="8" height="11" fill="${WARM}"/>`;
      x += w + 4;
    });
    return item(x, 300, o + on(lit));
  }

  function sign(text, sub) {
    return item(470, 440, `<path d="M90 0V-400M380 0V-400" stroke="#7d8798" stroke-width="12"/><rect x="20" y="-408" width="430" height="150" rx="14" fill="#1d52a3" stroke="#f1f4f8" stroke-width="6"/><path d="M22-412Q120-432 235-418Q340-434 448-412Z" fill="${SNOW}"/><text x="235" y="${sub ? -336 : -314}" font-family="Arial,sans-serif" font-weight="700" font-size="52" fill="#fff" text-anchor="middle">${text}</text>${sub ? `<text x="235" y="-282" font-family="Arial,sans-serif" font-size="38" fill="#fff" text-anchor="middle">${sub}</text>` : ''}${on(bulbs([[20, -408], [450, -408], [450, -258], [20, -258], [20, -408]], 26))}`);
  }

  const DIKE = w => `<path d="M0 0Q${w * .12}-190 ${w * .3}-196H${w * .7}Q${w * .88}-190 ${w} 0Z" fill="#d3deec"/><path d="M${w * .08}-120Q${w * .16}-190 ${w * .3}-196H${w * .7}Q${w * .84}-190 ${w * .92}-120Q${w * .78}-172 ${w * .5}-172Q${w * .22}-172 ${w * .08}-120Z" fill="${SNOW}"/>`;

  function sheep() {
    const one = (x, s, flip) => `<g transform="translate(${x} -194) scale(${flip ? -s : s} ${s})"><path d="M-22 0V-24M-8 0V-24M14 0V-24M26 0V-24" stroke="#3a3742" stroke-width="7"/><path d="M-38-38Q-46-60-24-66Q-12-82 6-72Q26-80 34-62Q48-52 38-34Q26-16 4-22Q-22-14-38-38Z" fill="#f3efe6"/><ellipse cx="44" cy="-62" rx="15" ry="19" fill="#4a4550" transform="rotate(-18 44 -62)"/><circle cx="48" cy="-65" r="3" fill="#fff"/>${on(`<path d="M30-76Q36-106 62-104L58-72Q44-82 30-76Z" fill="#d8393f"/><circle cx="63" cy="-103" r="7" fill="#fff"/><path d="M28-74Q44-84 60-71" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>`)}</g>`;
    return item(560, 320, DIKE(560) + one(190, 1, false) + one(290, .85, true) + one(385, 1.1, false) + on(glow(290, -230, 150)));
  }

  function snowman() {
    return item(260, 400, `<circle cx="130" cy="-84" r="90" fill="#dfe8f3"/><circle cx="130" cy="-212" r="64" fill="#e8eff8"/><circle cx="130" cy="-304" r="46" fill="#f1f5fb"/><path d="M72-228L14-284M22-276L10-262M188-228L246-290M236-280L252-272" stroke="#5f4a3d" stroke-width="7" stroke-linecap="round"/><path d="M88-268Q130-246 172-268L170-248Q130-228 90-248Z" fill="#c23b3f"/><path d="M146-250L168-180L148-174L132-246Z" fill="#a82f34"/><path d="M88-338H172M102-340V-392H158V-340Z" stroke="#262b3a" stroke-width="9" fill="#262b3a"/><g fill="#262b3a"><circle cx="114" cy="-312" r="5"/><circle cx="144" cy="-312" r="5"/><circle cx="130" cy="-216" r="5"/><circle cx="130" cy="-192" r="5"/></g><path d="M130-304L168-294L130-292Z" fill="#ee8a3a"/><path d="M112-282Q130-270 148-282" stroke="#262b3a" stroke-width="4" fill="none" stroke-linecap="round"/>${on(glow(130, -210, 130) + bulbs([[70, -196], [130, -170], [190, -196]], 21, 5) + bulbs([[58, -70], [130, -40], [202, -70]], 22, 5))}`);
  }

  function stall() {
    let stripes = '';
    for (let i = 0; i < 8; i++) stripes += `<path d="M${20 + i * 50}-300h50v40q-25 24-50 0z" fill="${i % 2 ? '#f4ece0' : '#c8443f'}"/>`;
    return item(440, 420, `<rect x="36" y="-290" width="368" height="290" fill="#7c4e3d"/><rect x="58" y="-246" width="324" height="104" fill="#2b2a38"/>${on(`<rect x="58" y="-246" width="324" height="104" fill="#ffc869"/>`)}<g><circle cx="220" cy="-206" r="20" fill="#f0c4a0"/><path d="M190-142Q192-184 220-184Q248-184 250-142Z" fill="#f1ede4"/><path d="M200-218Q202-246 220-244Q240-246 240-218Z" fill="#fff"/></g><g fill="#b87333"><circle cx="90" cy="-152" r="13"/><circle cx="112" cy="-152" r="13"/><circle cx="101" cy="-168" r="13"/><circle cx="320" cy="-152" r="13"/><circle cx="342" cy="-152" r="13"/><circle cx="331" cy="-168" r="13"/></g><rect x="26" y="-142" width="388" height="16" fill="#d9c7a8"/>${stripes}<path d="M16-300Q220-332 424-300Z" fill="${SNOW}"/><rect x="90" y="-392" width="260" height="62" rx="8" fill="#22304a" stroke="#e6c877" stroke-width="4"/><text x="220" y="-349" font-family="Georgia,serif" font-size="38" fill="#ffe9b5" text-anchor="middle">Oliebollen</text>${on(glow(220, -190, 220) + bulbs([[90, -392], [350, -392], [350, -330], [90, -330], [90, -392]], 22))}`);
  }

  function nativity() {
    return item(600, 520, `${DIKE(600)}<g transform="translate(0 -194)"><path d="M180 0V-150H420V0Z" fill="#33292b"/>${on('<path d="M180 0V-150H420V0Z" fill="#f2b65c"/>' + glow(300, -50, 130))}<path d="M176 0V-156M424 0V-156" stroke="#73533d" stroke-width="14"/><path d="M150-140L300-236L450-140" stroke="#73533d" stroke-width="18" fill="none" stroke-linejoin="round"/><path d="M150-152L300-248L450-152" stroke="${SNOW}" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M210 0Q206-70 232-92Q258-70 262 0Z" fill="#35619b"/><circle cx="236" cy="-86" r="15" fill="#eec09c"/><path d="M217-78Q216-110 238-108Q258-106 254-80Q248-98 236-98Q224-98 217-78Z" fill="#4d7dba"/>
      <path d="M340 0Q340-84 366-104Q392-84 394 0Z" fill="#7a5440"/><circle cx="364" cy="-104" r="15" fill="#e6b48f"/><path d="M349-102Q348-124 366-122Q382-120 380-102Q364-114 349-102ZM352-98Q354-78 366-80Q376-82 377-98Q364-90 352-98Z" fill="#54392c"/><path d="M334 0V-122" stroke="#a37a52" stroke-width="5" stroke-linecap="round"/>
      <path d="M272-34H330L320-12H282ZM284-12L276 0M318-12L326 0" fill="#8d6844" stroke="#8d6844" stroke-width="5"/><path d="M270-34Q300-52 332-34Z" fill="#ecd08a"/><circle cx="288" cy="-46" r="8" fill="#f0c7a5"/><path d="M294-40Q312-56 324-38Z" fill="#fff"/>
      <path d="M300-236V-262" stroke="#73533d" stroke-width="5"/>${star(300, -280, 24, '#8d8f9f')}${on(glow(300, -280, 110) + star(300, -280, 28))}</g>`);
  }

  window.Scenery = { kit: { bulbs, glow, on, star, pane, SNOW }, DEFS, lamp, pine, willow, rowA, rowB, rowC, farm, mill, church, turbine, skyline, sign, sheep, snowman, stall, nativity };
})();
