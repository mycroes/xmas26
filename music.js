/* Music for the card. Order: official YouTube player, your own MP3, original tune made in code.
   The YouTube player needs http(s), so from file:// the card goes straight to the fallbacks. */
(function () {
  const YOUTUBE = 'uSjq7x67kzM'; // "Chris Rea Official" channel
  const MP3 = '';                // for example 'muziek.mp3'; publishing a recording needs a licence

  const box = document.querySelector('#player'), face = document.querySelector('#radio-face');
  let mode = 'own', yt = null, playing = false, muted = false, docked = false, slot = null;
  const listeners = [];
  const changed = v => { playing = v; document.body.classList.toggle('music', v); if (v) listeners.forEach(f => f()); };

  /* ---------- original tune: a small waltz in F for music box and soft pad ---------- */
  const CHORDS = [[53, 57, 60], [50, 57, 62], [55, 58, 62], [48, 55, 64], [53, 60, 65], [57, 60, 64], [58, 62, 65], [48, 58, 64]];
  const TUNE = [ // per bar: [beat, midi note]
    [[0, 77], [1, 81], [2.5, 79]], [[0, 74], [2, 77]], [[0, 82], [1, 79], [2, 74]], [[0, 76]],
    [[0, 72], [.5, 77], [1, 81], [2, 84]], [[0, 79], [1.5, 76]], [[0, 77], [1, 74], [2, 70]], [[0, 72], [2, 76]],
    [[0, 81], [2, 77]], [[0, 86], [1, 81], [2.5, 77]], [[0, 79], [1, 82]], [[0, 84], [1.5, 79], [2, 76]],
    [[0, 81], [1, 77], [2, 72]], [[0, 76], [1, 79]], [[0, 74], [.5, 77], [1, 82], [2, 79]], [[0, 77]]
  ];
  let ac, out, bar = 0, next = 0, timer = 0;
  function note(midi, t, len, peak, type, attack) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(out); o.start(t); o.stop(t + len);
  }
  function schedule() {
    const beat = .58;
    while (next < ac.currentTime + 1) {
      const chord = CHORDS[bar % 8];
      chord.forEach((n, i) => { note(n, next, beat * 3.4, .035, 'triangle', .25); note(n + 12, next + beat * i, beat * 1.6, .03, 'sine', .01); });
      for (const [b, n] of TUNE[bar % 16]) { note(n, next + b * beat, 1.7, .085, 'sine', .004); note(n + 24, next + b * beat, .5, .014, 'sine', .003); }
      next += beat * 3; bar++;
    }
  }
  function ownTune() {
    if (!ac) { ac = new AudioContext(); out = ac.createGain(); out.connect(ac.destination); }
    out.gain.value = muted ? 0 : 1;
    ac.resume();
    if (!timer) { next = ac.currentTime + .1; schedule(); timer = setInterval(schedule, 250); }
    changed(true);
  }

  let audio;
  function fallback() {
    mode = 'own';
    if (yt) { try { yt.destroy(); } catch (e) { /* player never finished loading */ } yt = null; }
    box.remove();
    face.hidden = false;
  }
  function playOwn() {
    if (!MP3) return ownTune();
    if (!audio) { audio = new Audio(MP3); audio.loop = true; audio.onerror = ownTune; }
    audio.muted = muted;
    audio.play().then(() => changed(true), ownTune);
  }

  function loadYouTube() {
    mode = 'youtube';
    face.hidden = true;
    const giveUp = setTimeout(() => { if (!playing) fallback(); }, 8000);
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { clearTimeout(giveUp); fallback(); };
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player('yt', {
        host: 'https://www.youtube-nocookie.com', videoId: YOUTUBE, width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, loop: 1, playlist: YOUTUBE, hl: 'nl' },
        events: {
          onReady: () => { clearTimeout(giveUp); if (muted) yt.mute(); },
          onError: () => { clearTimeout(giveUp); fallback(); },
          onStateChange: e => { if (e.data === 1) changed(true); else if (e.data === 2) changed(false); }
        }
      });
    };
    document.head.append(s);
  }

  /* The player is never moved in the page tree, because that would reload it. Only its rectangle changes.
     YouTube asks for at least 200 by 200 pixels, uncovered. */
  function position() {
    if (!slot || !box.isConnected) return;
    const r = docked ? { x: innerWidth - (innerWidth > 700 ? 252 : 206), y: 6, width: innerWidth > 1000 ? 240 : 200, height: 200 } : slot.getBoundingClientRect();
    Object.assign(box.style, { left: r.x + 'px', top: r.y + 'px', width: r.width + 'px', height: r.height + 'px' });
  }
  addEventListener('resize', position);

  window.Music = {
    init(el) { slot = el; if (location.protocol.startsWith('http')) loadYouTube(); else fallback(); position(); },
    onPlay: f => listeners.push(f),
    isPlaying: () => playing,
    position,
    play() { if (mode === 'youtube' && yt && yt.playVideo) { document.body.classList.add('player-open'); yt.playVideo(); } else if (mode === 'own') playOwn(); },
    dock() { docked = true; document.body.classList.add('docked'); document.body.classList.toggle('player-open', playing); position(); },
    mute(v) {
      muted = v;
      if (yt && yt.mute) yt[v ? 'mute' : 'unMute']();
      if (audio) audio.muted = v;
      if (out) out.gain.value = v ? 0 : 1;
    }
  };
})();
