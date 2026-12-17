/* Cars and characters as SVG strings. Classic script: also works from file://.
   Scale: 1 unit is about 5 mm. Cars face right, ground at y=350. People: origin at the feet. */
(function () {
  const SKIN = '#f3c9a8', SKIN_D = '#dfa582', LINE = '#3b2a26';

  const PEOPLE = {
    michael:   { name: 'Michael',   H: 370, hs: 1,    sw: 40, hw: 31, aw: 19, leg: 168, skin: '#eebf9d', hair: '#4b382d', grey: '#8f8a86', style: 'short', eye: '#5b8fb5', mouth: 'grin', stubble: 1, top: '#22304a', topD: '#18233a', legs: '#39495f', shoe: '#2a2422', brow: 1.3 },
    stephanie: { name: 'Stéphanie', H: 345, hs: .97,  sw: 35, hw: 30, aw: 16, leg: 160, hair: '#a98258', style: 'tail', side: 1, eye: '#6d94a8', mouth: 'smile', lash: 1, lips: '#c8665f', top: 'url(#p-plum)', topD: '#4d2850', legs: '#3d5f8e', shoe: '#d9cfbd' },
    dylan:     { name: 'Dylan',     H: 356, hs: .97,  sw: 36, hw: 28, aw: 18, leg: 172, hair: '#3f2d23', style: 'short', eye: '#6a7f86', mouth: 'smirk', top: '#3c6285', topD: '#2c4a68', zip: '#dfe7ec', hood: 1, legs: '#5b83ad', shoe: '#59616b', brow: 1.2 },
    meike:     { name: 'Meike',     H: 330, hs: .96,  sw: 32, hw: 27, aw: 15, leg: 156, hair: '#5b3d2b', style: 'tail', side: -1, wavy: 1, eye: '#5f7d8c', mouth: 'laugh', lash: 1, top: '#d95c92', topD: '#b64376', legs: '#426794', shoe: '#f0eeea' },
    sophie:    { name: 'Sophie',    H: 296, hs: .95,  sw: 30, hw: 30, aw: 15, leg: 130, hair: '#6b4a34', style: 'tail', side: 1, eye: '#6b6a52', mouth: 'smile', lash: 1, top: 'url(#p-navy)', topD: '#232747', zip: '#151a36', hood: 1, coat: 18, legs: '#7aa6cf', shoe: '#8d6f55' },
    ruben:     { name: 'Ruben',     H: 270, hs: .95,  sw: 30, hw: 26, aw: 15, leg: 118, hair: '#7d6450', style: 'buzz', eye: '#51677a', mouth: 'grin', top: '#2f6474', topD: '#234e5c', print: 'tractor', legs: '#3f5f87', shoe: '#3a3f4a' },
    eliza:     { name: 'Eliza',     H: 234, hs: .93,  sw: 25, hw: 24, aw: 12, leg: 100, hair: '#b08a5c', style: 'braids', eye: '#5f93b8', mouth: 'laugh', lash: 1, top: 'url(#p-rose)', topD: '#d9829a', dress: 1, legs: '#f1ece6', shoe: '#c9455c' },
    thomas:    { name: 'Thomas',    H: 206, hs: .92,  sw: 25, hw: 23, aw: 13, leg: 80,  hair: '#d0ab72', style: 'buzz', eye: '#5d8fb0', mouth: 'smile', top: '#c9b09a', topD: '#ab917b', hood: 1, print: 'flag', legs: '#4c545f', shoe: '#b8423c', toy: 1 },
    jasmijn:   { name: 'Jasmijn',   H: 174, hs: .9,   sw: 22, hw: 22, aw: 12, leg: 62,  hair: '#7a5236', style: 'curls', eye: '#5a4636', mouth: 'laugh', lash: 1, top: '#eeb4b4', topD: '#d99696', dress: 1, legs: '#f3ebe6', shoe: '#b9717c' },
    nora:      { name: 'Nora',      H: 148, hs: .88,  sw: 20, hw: 21, aw: 12, leg: 46,  hair: '#b38d66', style: 'pigtails', eye: '#4f8fc0', mouth: 'dummy', lash: 1, top: 'url(#p-cream)', topD: '#d8c9ae', legs: '#3b3d48', shoe: '#f2efe9' }
  };

  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <pattern id="p-plum" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#5f3163"/><circle cx="4" cy="4" r="2.6" fill="#d7608d"/><circle cx="12" cy="11" r="2.4" fill="#7f8fd0"/><circle cx="4" cy="13" r="1.4" fill="#efc3cf"/><circle cx="12" cy="3" r="1.2" fill="#e58a6d"/></pattern>
    <pattern id="p-navy" width="11" height="11" patternUnits="userSpaceOnUse"><rect width="11" height="11" fill="#2b3058"/><circle cx="3" cy="3" r="1.6" fill="#e9e7f2"/><circle cx="8.4" cy="8" r="1.5" fill="#bdb6e0"/><circle cx="8.6" cy="2.4" r=".8" fill="#9ea7d8"/></pattern>
    <pattern id="p-rose" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#f8dfe0"/><g fill="#e5718d"><circle cx="5" cy="3.4" r="2.2"/><circle cx="7.6" cy="5.6" r="2.2"/><circle cx="6.4" cy="8.4" r="2.2"/><circle cx="3.4" cy="8.4" r="2.2"/><circle cx="2.4" cy="5.6" r="2.2"/></g><circle cx="5" cy="6" r="1.6" fill="#fbe7a7"/><circle cx="14" cy="14" r="2.3" fill="#ee9aac"/><path d="M11 5q3-3 4 0q-2 2-4 0M3 15q3-3 4 0q-2 2-4 0" fill="#6f9e78"/></pattern>
    <pattern id="p-cream" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#f7efdf"/><path d="M3 6q3-4 6 0q-1 3-6 0M12 15q3-4 6 0q-1 3-6 0" fill="#3a3a42"/><circle cx="15" cy="5" r="1.4" fill="#d9684f"/></pattern>
    <radialGradient id="g-cabin" cx=".5" cy=".1" r="1"><stop offset="0" stop-color="#8b6b48"/><stop offset=".6" stop-color="#4b3f3a"/><stop offset="1" stop-color="#2a2829"/></radialGradient>
    <linearGradient id="g-beam"><stop offset="0" stop-color="#fff1b8" stop-opacity=".75"/><stop offset="1" stop-color="#fff1b8" stop-opacity="0"/></linearGradient>
    <linearGradient id="g-glass" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>
  </defs></svg>`;

  /* ---------- head, centred on 0,0 ---------- */
  function hairBack(p) {
    const h = p.hair, d = shade(h, -22);
    switch (p.style) {
      case 'tail': {
        const tip = p.wavy ? '40 10C50 24 36 34 44 52C38 66 24 60 24 46C32 30 20 24 26 8' : '39 14C42 32 40 46 33 60C24 54 25 34 25 14';
        return `<g transform="scale(${p.side || 1} 1)"><path d="M14-26C40-32 46-6 ${tip}C26-2 22-14 12-18Z" fill="${d}"/><path d="M27-14C35 2 32 24 34 44" stroke="${h}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
      }
      case 'braids': {
        let o = '';
        for (const s of [-1, 1]) {
          for (let i = 0; i < 5; i++) o += `<ellipse cx="${s * (29 + (i % 2) * 2)}" cy="${12 + i * 11}" rx="${7.5 - i * .5}" ry="7.5" transform="rotate(${s * (i % 2 ? 22 : -22)} ${s * 29} ${12 + i * 11})" fill="${i % 2 ? h : d}"/>`;
          o += `<path d="M${s * 25} 62h${s * 9}l${s * 2} 12h${s * -12}z" fill="${h}"/><rect x="${s * 30 - 5}" y="59" width="10" height="4.5" rx="2" fill="#d9486a"/>`;
        }
        return o;
      }
      case 'curls': {
        let o = '';
        for (const [x, y, r] of [[-27, 10, 9], [27, 10, 9], [-30, -2, 9], [30, -2, 9], [-24, 21, 8], [24, 21, 8], [-29, -25, 12], [29, -25, 12], [-34, -31, 6], [34, -31, 6]]) o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/>`;
        return o + `<path d="M-33-27q5-6 9 0M24-27q5-6 9 0" stroke="${h}" stroke-width="3" fill="none"/>`;
      }
      case 'pigtails':
        return [-1, 1].map(s => `<g transform="scale(${s} 1)"><path d="M17-27C24-46 42-48 50-36C44-37 48-28 45-21C40-27 35-20 24-18Z" fill="${d}"/><path d="M21-25C29-37 37-38 43-34" stroke="${h}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="21" cy="-24" r="4" fill="#e78aa5"/></g>`).join('');
    }
    return '';
  }

  function hairFront(p) {
    const h = p.hair, l = shade(h, 16);
    switch (p.style) {
      case 'short':
        return `<path d="M-29 1C-34-20-27-37-5-39C14-43 33-31 29 1C26-3 26-10 23-15C14-13 8-20 2-18C-7-14-16-19-22-14C-26-10-25-3-29 1Z" fill="${h}"/>
          ${p.grey ? `<path d="M-29 1C-32-9-31-17-27-22C-23-17-26-8-27-3ZM29 1C32-9 31-17 27-22C23-17 26-8 27-3Z" fill="${p.grey}"/>` : ''}
          <path d="M-16-29Q-4-37 9-31M2-24Q12-30 20-23" stroke="${l}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      case 'buzz':
        return `<path d="M-28-2C-31-22-23-35 0-35.5C23-35 31-22 28-2C25-8 25-14 22-18C12-23-12-23-22-18C-25-14-25-8-28-2Z" fill="${h}"/>
          <g stroke="${l}" stroke-width="1.5" stroke-linecap="round">${[-18, -11, -4, 3, 10, 17].map((x, i) => `<path d="M${x} ${-25 - (i % 2) * 4}l2-4"/>`).join('')}</g>`;
      case 'tail':
        return `<path d="M-28 4C-33-22-24-37 0-37C24-37 33-22 28 4C27-8 22-17 10-23Q0-26-10-23C-22-17-27-8-28 4Z" fill="${h}"/><path d="M-20-19Q-12-31 2-33M19-19Q14-28 6-32" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      case 'braids':
        return `<path d="M0-24C-14-22-25-12-28 12C-34-20-24-37 0-37C24-37 34-20 28 12C25-12 14-22 0-24Z" fill="${h}"/><path d="M0-36V-25" stroke="${shade(h, -30)}" stroke-width="1.6"/><path d="M-8-32Q-20-26-25-10M8-32Q20-26 25-10" stroke="${l}" stroke-width="2" fill="none"/>`;
      case 'curls':
        return `<path d="M-28 4C-34-20-24-37 0-37C24-37 34-20 28 4C26-6 24-12 18-16C13-12 8-19 2-17C-5-12-11-19-17-15C-24-12-26-6-28 4Z" fill="${h}"/><path d="M-17-25q5-7 10-1M1-28q6-6 11 1M14-21q4-5 8 0" stroke="${l}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      case 'pigtails':
        return `<path d="M-28 2C-33-22-22-36 0-36C22-36 33-22 28 2C25-8 22-14 16-19L11-12L6-20L1-11L-5-20L-10-13L-15-19C-22-14-25-8-28 2Z" fill="${h}"/><path d="M-18-25Q-9-32 0-32" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }
  }

  const MOUTHS = {
    smile: c => `<path d="M-9 14Q0 22 9 14" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    smirk: c => `<path d="M-7 16Q2 20 9 13" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    grin: () => `<path d="M-12 12Q0 15 12 12Q9 24 0 24Q-9 24-12 12Z" fill="#8d3b3b"/><path d="M-10.5 12.8Q0 15.5 10.5 12.8L9 17Q0 19-9 17Z" fill="#fff"/>`,
    laugh: () => `<path d="M-10 12Q0 14 10 12Q9 26 0 26Q-9 26-10 12Z" fill="#8d3b3b"/><path d="M-8.5 12.7Q0 14.5 8.5 12.7L7.5 15.5Q0 17-7.5 15.5Z" fill="#fff"/><ellipse cy="22.5" rx="5" ry="3" fill="#e0837f"/>`,
    dummy: () => `<ellipse cy="16" rx="10" ry="6.5" fill="#f4df9a"/><circle cy="16" r="3.3" fill="#e9a35c"/><path d="M-5 18a5.5 5.5 0 0 0 10 0" stroke="#e9c766" stroke-width="2.2" fill="none"/>`
  };

  function eye(p, x) {
    const s = x < 0 ? -1 : 1;
    return `<g transform="translate(${x} -1)"><g class="blink"><ellipse rx="5.6" ry="6.2" fill="#fff"/><g class="look"><circle r="4" fill="${p.eye}"/><circle r="2.1" fill="#221b1b"/><circle cx="1.4" cy="-1.6" r="1.2" fill="#fff"/></g><path d="M-6-2.5Q0-8.5 6-2.5" stroke="${LINE}" stroke-width="${p.lash ? 2.2 : 1.5}" fill="none" stroke-linecap="round"/>${p.lash ? `<path d="M${6 * s}-2.5l${2.5 * s}-2.2" stroke="${LINE}" stroke-width="1.6" stroke-linecap="round"/>` : ''}</g></g>`;
  }

  function head(p) {
    const skin = p.skin || SKIN;
    return `<g class="head">
      ${hairBack(p)}
      <g fill="${skin}"><ellipse cx="-28" cy="3" rx="5.5" ry="7.5"/><ellipse cx="28" cy="3" rx="5.5" ry="7.5"/></g>
      <path d="M-28-6C-28-26-16-34 0-34C16-34 28-26 28-6C28 18 15 33 0 33C-15 33-28 18-28-6Z" fill="${skin}"/>
      ${p.stubble ? `<path d="M-27 6C-21 12-14 8-9 9Q0 6 9 9C14 8 21 12 27 6C24 23 13 33 0 33C-13 33-24 23-27 6Z" fill="#7a6a60" opacity=".24"/>` : ''}
      <g fill="#e8806f" opacity=".36"><ellipse cx="-17" cy="10" rx="6" ry="4"/><ellipse cx="17" cy="10" rx="6" ry="4"/></g>
      ${eye(p, -11)}${eye(p, 11)}
      <g stroke="${shade(p.hair, -18)}" stroke-width="${2 * (p.brow || 1)}" fill="none" stroke-linecap="round"><path d="M-17-11.5Q-11-15-6-12"/><path d="M17-11.5Q11-15 6-12"/></g>
      <path d="M-2.5 7Q0 9.5 3 7" stroke="${SKIN_D}" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${MOUTHS[p.mouth](p.lips || '#a84f47')}
      ${hairFront(p)}
    </g>`;
  }

  /* ---------- body, relative to head centre ---------- */
  function body(p, seated) {
    const s = p.hs, sh = 37 * s, foot = p.H - 34 * s, hip = foot - p.leg, sw = p.sw, hw = p.hw, skin = p.skin || SKIN;
    const hem = hip + (p.dress ? p.leg * .3 : p.coat || 6), hemW = hw + (p.dress ? 13 : p.coat ? 5 : 1);
    const len = seated ? 50 * s : (hip - sh) * .98, aw = p.aw, lw = hw * .78;
    const arm = side => `<g transform="translate(${side * (sw - aw * .42)} ${sh + aw * .6})"><g class="arm ${side > 0 ? 'arm-r' : 'arm-l'}"><circle cx="${side * 5}" cy="${len}" r="${aw * .48}" fill="${skin}"/><path d="M0 0Q${side * 8} ${len * .5} ${side * 5} ${len - aw * .45}" stroke="${p.topD}" stroke-width="${aw}" fill="none" stroke-linecap="round"/>${p.toy && side < 0 && !seated ? bunny(-5, len + 8) : ''}</g></g>`;
    const leg = side => `<g transform="translate(${side * hw * .48} ${hip})"><g class="leg ${side > 0 ? 'leg-r' : 'leg-l'}"><path d="M0 0V${p.leg - 9}" stroke="${p.legs}" stroke-width="${lw}"/><path d="M${-lw * .52} ${p.leg}v-8q0-7 ${lw * .5}-7q${lw * .75} 0 ${lw * .8} 11v4z" fill="${p.shoe}"/></g></g>`;
    const prints = {
      tractor: `<g transform="translate(0 ${sh + 36})" fill="none" stroke="#e39a5f" stroke-width="2"><circle cx="-7" cy="8" r="7"/><circle cx="10" cy="10" r="4.5"/><path d="M-9 1v-10h11v8h11v7"/></g>`,
      flag: `<g transform="translate(-9 ${sh + 28})"><rect width="18" height="12" fill="#f5f1ea"/><path d="M0 0h6v6H0zM12 0h6v6h-6zM6 6h6v6H6z" fill="#34343a"/></g>`
    };
    return `${seated ? '' : leg(-1) + leg(1)}
      <rect x="${-8 * s}" y="${22 * s}" width="${16 * s}" height="${22 * s}" fill="${SKIN_D}"/>
      ${p.hood ? `<ellipse cy="${sh + 2}" rx="${sw * .72}" ry="${11 * s}" fill="${p.topD}"/>` : ''}
      <path d="M${-sw + 9} ${sh}Q${-sw} ${sh + 1} ${-sw} ${sh + 15}L${-hw} ${hip - 6}L${-hemW} ${hem}Q0 ${hem + 6} ${hemW} ${hem}L${hw} ${hip - 6}L${sw} ${sh + 15}Q${sw} ${sh + 1} ${sw - 9} ${sh}Q${10 * s} ${sh - 4} ${9 * s} ${sh - 4}Q0 ${sh + 9} ${-9 * s} ${sh - 4}Z" fill="${p.top}"/>
      ${p.zip ? `<path d="M0 ${sh + 3}V${hem + 1}" stroke="${p.zip}" stroke-width="2"/>` : ''}
      ${prints[p.print] || ''}${arm(-1)}${arm(1)}${p.toy && seated ? bunny(19, 43, .95) : ''}`;
  }

  // Thomas' cuddly bunny: 78 units tall, head centre at 0,0
  function bunny(x = 0, y = 0, k = 1) {
    return `<g class="toy" transform="translate(${x} ${y}) scale(${k})"><g fill="#6f9fd8"><ellipse cx="-7" cy="36" rx="6" ry="9" transform="rotate(14 -7 36)"/><ellipse cx="7" cy="36" rx="6" ry="9" transform="rotate(-14 7 36)"/><ellipse cy="22" rx="12.5" ry="15"/><path d="M-9 13L-17 26M9 13L17 26" stroke="#6f9fd8" stroke-width="7" stroke-linecap="round"/></g><ellipse cy="25" rx="7.5" ry="9" fill="#bcd6f3"/><path d="M-6-8Q-24-14-21 12Q-19 20-14 13Q-13 2-5-3ZM6-8Q24-14 21 12Q19 20 14 13Q13 2 5-3Z" fill="#5585c2"/><circle r="11.5" fill="#7dabdf"/><ellipse cy="4" rx="6" ry="4.5" fill="#d7e7f8"/><circle cx="-4.5" cy="-2" r="1.5" fill="#26314a"/><circle cx="4.5" cy="-2" r="1.5" fill="#26314a"/><path d="M-2 2.500h4l-2 2.500z" fill="#80583f"/><path d="M-9 10Q0 15 9 10L8 15Q0 19-8 15Z" fill="#e2b34c"/></g>`;
  }

  const person = (id, x, y, inner) => `<g class="person" data-id="${id}" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${PEOPLE[id].name}"><g class="bob">${inner}</g></g>`;

  function standing(id, x = 0, y = 0) {
    const p = PEOPLE[id];
    return person(id, x, y, `<ellipse cy="1" rx="${p.sw * 1.15}" ry="6" fill="#1c2940" opacity=".2"/><g transform="translate(0 ${-(p.H - 34 * p.hs)})">${body(p)}<g transform="scale(${p.hs})">${head(p)}</g></g>`);
  }
  function seated(id, x, y, k = 1) {
    const p = PEOPLE[id];
    return person(id, x, y, `<g transform="scale(${k})">${body(p, true)}<g transform="scale(${p.hs})">${head(p)}</g></g>`);
  }

  /* ---------- Dacia Logan MCV, right-hand side ---------- */
  const WIN = [
    'M64 46H205Q212 46 212 53V139Q212 146 205 146H124Q99 146 88 124L58 56Q55 46 64 46Z',
    'M240 45H385Q392 45 392 52V139Q392 146 385 146H240Q233 146 233 139V52Q233 45 240 45Z',
    'M418 45H530Q556 46 572 61L652 136Q656 146 646 146H418Q411 146 411 139V52Q411 45 418 45Z'
  ];
  const SEATS = [[[180, 94], [119, 92]], [[277, 93], [349, 91]], [[455, 91], [532, 86]]]; // [near side, far side]
  const CARS = {
    grijs: { label: 'de grijze Logan', base: '#454a52', hi: '#727984', lo: '#2b2f36', plastic: '#1d1f23', roof: 'tree', seats: { 2: ['dylan', 'michael'], 1: ['meike', 'ruben'] } },
    blauw: { label: 'de blauwe Logan', base: '#1f4c9c', hi: '#4b7fd0', lo: '#143268', plastic: '#23262c', roof: 'bags', seats: { 2: ['nora', 'stephanie'], 1: ['jasmijn', 'sophie'], 0: ['thomas', 'eliza'] } }
  };

  const GIFTS = '<g pointer-events="none"><rect x="92" y="92" width="56" height="60" rx="3" fill="#b8423c"/><path d="M120 92v60M92 118h56" stroke="#f4d589" stroke-width="6"/><path d="M120 92q-20-18-22-3q4 6 22 3q20-18 22-3q-4 6-22 3" fill="#f4d589"/><rect x="152" y="108" width="50" height="44" rx="3" fill="#e9dfcc"/><path d="M177 108v44" stroke="#3f8067" stroke-width="6"/></g>';

  function wheel(x) {
    let sp = '';
    for (let i = 0; i < 7; i++) sp += `<path d="M-6-13L-9-33Q0-38 9-33L6-13Z" transform="rotate(${i * 360 / 7})" fill="#eef1f3" stroke="#8b929a" stroke-width="1.5"/>`;
    return `<g transform="translate(${x} 288)"><circle r="62" fill="#1a1b1e"/><circle r="55" fill="none" stroke="#303237" stroke-width="3"/><g class="wheel"><circle r="43" fill="#9aa1a9"/><circle r="39" fill="#4a4f56"/>${sp}<circle r="14" fill="#dfe3e6" stroke="#8b929a" stroke-width="1.5"/><circle r="5" fill="#9aa1a9"/></g></g>`;
  }

  function roofLoad(kind) {
    if (kind === 'tree') {
      let o = '';
      for (let i = 0; i < 9; i++) {
        const x = 120 + i * 40, h = 31 - i * 2.4;
        o += `<path d="M${x - 8}-24L${x + 52} ${-24 - h}Q${x + 36}-24 ${x + 52} ${-24 + h * .72}Z" fill="${i % 2 ? '#2f6b46' : '#3a7d52'}"/>`;
      }
      return `<g class="load"><path d="M78-24H150" stroke="#75533a" stroke-width="13" stroke-linecap="round"/>${o}<path d="M190-52V6M330-46V6" stroke="#d8473f" stroke-width="4"/></g>`;
    }
    return `<g class="load"><rect x="120" y="-42" width="104" height="44" rx="5" fill="#c0413f"/><path d="M172-42V2M120-20H224" stroke="#f4d589" stroke-width="7"/><path d="M172-42q-24-22-26-4q4 8 26 4q24-22 26-4q-4 8-26 4" fill="#f4d589"/><rect x="236" y="-30" width="78" height="32" rx="5" fill="#3f8067"/><path d="M275-30V2" stroke="#f6eee0" stroke-width="7"/><rect x="326" y="-38" width="98" height="40" rx="8" fill="#8a6142"/><path d="M345-38V2M405-38V2" stroke="#5f412b" stroke-width="5"/><path d="M362-38q13-13 26 0" stroke="#5f412b" stroke-width="5" fill="none"/></g>`;
  }

  function logan(id) {
    const c = CARS[id], u = 'c-' + id;
    const windows = WIN.map((d, i) => {
      const who = c.seats[i] || [], pos = SEATS[i];
      const seats = pos.map(([x]) => `<rect x="${x - 25}" y="62" width="50" height="54" rx="14" fill="#34363c"/><rect x="${x - 34}" y="108" width="68" height="60" rx="14" fill="#3d4047"/>`).join('');
      const ppl = [1, 0].map(n => who[n] ? seated(who[n], pos[n][0], pos[n][1], i === 0 ? .9 : .96) : '').join('');
      return `<g clip-path="url(#${u}-w${i})"><rect x="40" y="30" width="640" height="130" fill="url(#g-cabin)"/>${seats}${i === 2 ? '<path d="M584 148l18-40" stroke="#17181b" stroke-width="7" stroke-linecap="round"/>' : ''}${ppl}${i === 0 && !who.length ? GIFTS : ''}<path d="${d}" fill="url(#g-glass)" pointer-events="none"/></g><path d="${d}" fill="none" stroke="#15171a" stroke-width="5" pointer-events="none"/>`;
    }).join('');
    const bulbs = ['#ff5d4d', '#ffd257', '#5fd07e', '#5cb5ff', '#ff8ad0'];
    let lights = `<path d="M74 22${'q23 17 46 0'.repeat(10)}" stroke="#1d3a2a" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < 20; i++) lights += `<circle class="bulb" style="animation-delay:${(i % 5) * -.32}s" cx="${85 + i * 23}" cy="29" r="4.6" fill="${bulbs[i % 5]}"/>`;
    // Open door, hinged at the front edge; hidden while the door is closed
    const door = (n, shape, win, hinge, x0, x1) => `<g class="door" data-door="${n}" pointer-events="none"><path d="${shape}" fill="url(#g-cabin)"/><path d="M${hinge - 130} 296V190Q${hinge - 128} 168 ${hinge - 106} 168H${hinge - 60}V296Z" fill="#34363c"/><g transform="translate(${hinge} 0)"><g class="door-panel"><g transform="translate(${-hinge} 0)"><path d="${shape}" fill="url(#${u}-p)" stroke="${c.lo}" stroke-width="3"/><path d="${win}" fill="#39445c" stroke="#15171a" stroke-width="5"/><path d="M${x0} 221H${x1}V238H${x0}Z" fill="${c.plastic}"/><rect x="${x0 + 10}" y="180" width="34" height="11" rx="5" fill="${c.hi}"/></g></g></g></g>`;
    const tail = 'M24 152H56Q60 190 52 234L15 230Q10 206 18 190Z';
    const lamp = 'M826 176Q866 182 884 206Q890 220 890 228Q850 228 834 212Q826 198 826 176Z';
    return `<g class="car" data-car="${id}">
      <defs><linearGradient id="${u}-p" x2="0" y2="1"><stop offset="0" stop-color="${c.hi}"/><stop offset=".42" stop-color="${c.base}"/><stop offset=".62" stop-color="${c.base}"/><stop offset="1" stop-color="${c.lo}"/></linearGradient>${WIN.map((d, i) => `<clipPath id="${u}-w${i}"><path d="${d}"/></clipPath>`).join('')}</defs>
      <ellipse cx="455" cy="350" rx="450" ry="11" fill="#0d1526" opacity=".4"/>
      <path class="beam" d="M884 190L1260 150V350H1010L888 228Z" fill="url(#g-beam)"/>
      <g class="chassis">
        ${roofLoad(c.roof)}
        <path d="M96 20L112 5H484L506 18M300 5V17" stroke="#1b1d20" stroke-width="8" fill="none" stroke-linejoin="round"/>
        <path d="M70 240H840V312H70Z" fill="#111316"/><path d="M87 300V288A78 78 0 0 1 243 288V300ZM668 300V288A78 78 0 0 1 824 288V300Z" fill="#111316"/>
        <g class="carbody" tabindex="0" role="button" aria-label="Toeter van ${c.label}">
          <path d="M22 268L14 226Q10 206 18 190L38 48Q42 23 72 21Q300 7 470 15Q548 19 592 50L694 138Q802 149 862 181Q888 197 893 232L898 262Q899 291 880 297L821 299A76 76 0 1 0 671 299L240 299A76 76 0 1 0 90 299L40 295Q25 291 22 268Z" fill="url(#${u}-p)"/>
          <path d="M22 176Q320 160 694 166Q820 170 884 208" stroke="${c.hi}" stroke-width="3" fill="none" opacity=".6"/>
          <path d="M222 34V206Q236 222 242 262V296M401 32V296M664 148V232Q662 262 664 296M242 290H664M694 138Q676 152 664 150" stroke="${c.lo}" stroke-width="2.5" fill="none"/>
          <path d="M250 221H396V238H256ZM406 221H656V238H406Z" fill="${c.plastic}"/>
          <path d="M38 50L50 50L82 130L58 150L24 150Z" fill="${c.plastic}"/>
          <path d="M14 268H22Q25 291 40 295L90 299Q91 284 94 272ZM898 262Q899 291 880 297L821 299Q823 284 819 266Z" fill="${id === 'grijs' ? c.plastic : c.lo}"/>
          <g fill="${c.hi}" stroke="${c.lo}" stroke-width="1.5"><rect x="246" y="180" width="34" height="11" rx="5"/><rect x="420" y="180" width="34" height="11" rx="5"/></g>
          <path d="${tail}" fill="#c8202c"/><path d="M20 184H57Q57 198 56 208H14Q14 194 20 184Z" fill="#f4ece8"/><path class="taillight" d="${tail}" fill="#ff3b3b" fill-opacity=".6"/>
          <path d="${lamp}" fill="#e8eff3" stroke="#8d979f" stroke-width="2"/><circle cx="862" cy="207" r="11" fill="#fff" stroke="#b9c3ca" stroke-width="2"/><path d="M828 178Q842 182 850 188L838 206Q829 194 828 178Z" fill="#f2a241"/><path class="headlight" d="${lamp}" fill="#fff6cf"/>
          <path d="M893 236L897 258H880V238Z" fill="#15171a"/>
        </g>
        ${windows}
        ${door(1, 'M222 36H401V296H242V262Q236 222 222 206Z', WIN[1], 401, 250, 396)}${door(2, 'M401 34H535Q564 40 582 54L664 138V296H401Z', WIN[2], 664, 406, 656)}
        <path d="M640 150V136Q640 118 660 118H672Q682 119 680 134L677 148Q660 154 640 150Z" fill="${c.plastic}"/>
        <path d="M512 18L500-34" stroke="#1b1d20" stroke-width="2.5"/>
        <g class="fairy" pointer-events="none">${lights}</g>
      </g>
      ${wheel(165)}${wheel(746)}
    </g>`;
  }

  /* ---------- Suzuki Alto from behind, drawn in the 1400 px coordinates of the photo ---------- */
  function alto() {
    const turtle = `<g transform="translate(905 396)" fill="#fff"><path d="M0 40Q2 4 42 2Q82 4 86 40Z"/><path d="M2 46h84q-2 8-10 8H12q-9 0-10-8Z"/><path d="M8 52h18l-3 14H4zM62 52h18l4 14H65z"/><path d="M84 44Q96 34 100 20Q104 6 118 9Q131 13 127 26Q123 36 110 36Q104 48 88 54Z"/><circle cx="117" cy="20" r="3" fill="#35505f"/><path d="M28 12l14 12l15-12M42 24v15M16 28l14 11M70 28l-14 11" stroke="#35505f" stroke-width="3" fill="none"/><path d="M103 10Q108-12 128-6L136 2Q126 0 125 12Z" fill="#e0373b"/><circle cx="138" cy="4" r="5"/></g>`;
    const lamps = 'M346 470Q390 510 400 580L416 668L320 658Q318 540 346 470ZM1128 456Q1090 506 1078 580L1060 662L1160 648Q1158 530 1128 456Z';
    return `<g class="alto" tabindex="0" role="button" aria-label="Toeter van de Alto">
      <defs><linearGradient id="al-p" x2="0" y2="1"><stop offset="0" stop-color="#dc7486"/><stop offset=".55" stop-color="#cb5a6e"/><stop offset="1" stop-color="#b03f52"/></linearGradient><linearGradient id="al-g" x2="1" y2="1"><stop offset="0" stop-color="#7ba0b5"/><stop offset="1" stop-color="#2d4655"/></linearGradient></defs>
      <ellipse cx="740" cy="912" rx="440" ry="20" fill="#0d1526" opacity=".4"/>
      <path d="M372 840H498V900Q498 914 484 914H396Q374 912 372 880ZM984 840H1110V880Q1108 912 1086 914H998Q984 914 984 900Z" fill="#17181b"/>
      <path d="M574 170L598-10" stroke="#2a2a2d" stroke-width="5"/>
      <path d="M500 182Q730 148 960 178Q996 184 1012 216L1122 452Q1158 540 1162 650L1140 826Q1134 862 1096 874Q730 914 388 874Q350 862 344 826L318 650Q320 540 350 462L442 222Q462 188 500 182Z" fill="url(#al-p)"/>
      <path d="M492 208Q730 188 968 208Q994 212 1006 236L1070 380Q1086 428 1046 456Q1014 482 960 484Q730 492 506 484Q446 482 414 452Q380 426 394 384L456 236Q466 212 492 208Z" fill="url(#al-g)" stroke="#17181b" stroke-width="12"/>
      <g fill="#24343f" opacity=".75"><rect x="560" y="244" width="118" height="82" rx="26"/><rect x="546" y="334" width="160" height="90" rx="26"/><rect x="792" y="236" width="112" height="76" rx="26"/><rect x="772" y="322" width="156" height="90" rx="26"/><path d="M430 410Q730 392 1040 410V470Q730 486 440 468Z"/></g>
      <path d="M460 400L548 224H640L520 452Z" fill="#fff" opacity=".13"/>
      <g fill="#fff" font-family="'Arial Black',Arial,sans-serif" font-weight="900"><text x="768" y="396" font-size="31" textLength="164">MOVIN' AS</text><text x="768" y="426" font-size="28" textLength="126">FAST AS</text><text x="768" y="459" font-size="33" textLength="120">I CAN!</text></g>${turtle}
      <path d="M470 467L680 463" stroke="#111" stroke-width="9" stroke-linecap="round"/><path d="M590 464L792 540" stroke="#111" stroke-width="13" stroke-linecap="round"/><circle cx="794" cy="541" r="14" fill="#111"/>
      <path d="M420 646H1058M420 646Q430 712 474 722Q730 742 1014 720Q1048 708 1058 646" stroke="#93344a" stroke-width="4" fill="none"/>
      <path d="${lamps}" fill="#c3202c"/>
      <path d="M324 572L398 578L403 608L320 602ZM1078 568L1157 558L1160 590L1072 598Z" fill="#f08a2c"/><path d="M1120 484Q1148 516 1154 546L1092 556Q1096 516 1120 484Z" fill="#eef1f5"/>
      <path class="taillight" d="${lamps}" fill="#ff5a3f" fill-opacity=".5"/>
      <circle cx="733" cy="609" r="25" fill="#1a1a1d"/><circle cx="733" cy="605" r="10" fill="#8d9297"/><circle cx="728" cy="188" r="7" fill="#1a1a1d"/>
      <text x="948" y="628" font-family="Arial,sans-serif" font-style="italic" font-weight="900" font-size="26" fill="#e9e3e4" textLength="90">ALTO</text>
      <path d="M330 742Q730 776 1150 738" stroke="#a03a4e" stroke-width="4" fill="none"/><path d="M556 782Q730 792 924 782V862Q730 872 556 862Z" fill="#a8445a"/>
      <rect x="580" y="790" width="322" height="64" rx="6" fill="#f3bd22" stroke="#1a1a1d" stroke-width="5"/><path d="M583 793h32v58h-32z" fill="#2353a8"/><text x="599" y="844" font-family="Arial" font-size="16" fill="#fff" text-anchor="middle">NL</text><text x="758" y="842" font-family="Arial,sans-serif" font-weight="700" font-size="54" text-anchor="middle" fill="#1a1a1d" textLength="240">25-DEC</text>
    </g>`;
  }

  function shade(hex, n) {
    const v = parseInt(hex.slice(1), 16), f = s => Math.max(0, Math.min(255, ((v >> s) & 255) + n));
    return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1);
  }

  window.Cast = { PEOPLE, CARS, DEFS, bunny, standing, seated, logan, alto };
})();
