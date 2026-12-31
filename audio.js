/*
 * Chandni Chowk Dash - audio engine (WebAudio, no sound files needed)
 *
 * Everything is synthesized in the browser, so there are no licensing worries and no extra downloads.
 * Player sounds are panned to the player's lane position, so they feel like they come from the player.
 *
 * Usage:
 *   <script src="audio.js"></script>
 *   // first tap / key press (browsers require a gesture):
 *   GameAudio.unlock(); GameAudio.startAmbience(); GameAudio.startMusic();
 *   // every frame:
 *   GameAudio.setPlayerX(player.px);        // -1 (left lane) ... +1 (right lane), smooth value
 *   GameAudio.setSpeed(game.speed);         // optional, drives truck/street rumble
 *   // events:
 *   GameAudio.play('laneSwitch', { from: -1, to: 0 });
 *   GameAudio.play('steal', { combo: 3 });
 *   GameAudio.play('hit');  GameAudio.play('gameOver');
 */
(function (root) {
  'use strict';

  let ctx = null, master = null, comp = null, sfxBus = null, ambBus = null, musBus = null, noiseBuf = null;
  let muted = false, playerX = 0, speed = 16, raining = false, ambOn = false, musicOn = false, intensity = 0.3;
  let useSpeech = false;
  let ambTimers = [], ambNodes = [], rumble = null, rainNodes = null;
  let musicTimer = null, nextStepTime = 0, step = 0, bar = 0;

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const PAN_WIDTH = 0.65;                         // how far lanes move the sound left/right
  const pp = () => clamp(playerX * PAN_WIDTH, -1, 1);

  /* ------------------------------------------------------------ setup */
  function init() {
    if (ctx) return true;
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.85;
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 20; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.2;
    master.connect(comp); comp.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.95; sfxBus.connect(master);
    ambBus = ctx.createGain(); ambBus.gain.value = 0.55; ambBus.connect(master);
    musBus = ctx.createGain(); musBus.gain.value = 0.32; musBus.connect(master);
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  function ready() {
    if (!ctx && !init()) return false;
    if (ctx.state === 'suspended') ctx.resume();
    return !muted;
  }
  function unlock() { if (init() && ctx.state === 'suspended') ctx.resume(); return !!ctx; }

  /* ------------------------------------------------------------ building blocks */
  // Stereo placement. x in -1..1 (already scaled). Optional sweep from -> to over the sound's duration.
  function route(o, dest, t, dur) {
    if (!ctx.createStereoPanner) return dest;
    const p = ctx.createStereoPanner();
    const x = o.pan === undefined ? pp() : o.pan;
    if (o.panFrom !== undefined && o.panTo !== undefined) {
      p.pan.setValueAtTime(clamp(o.panFrom, -1, 1), t);
      p.pan.linearRampToValueAtTime(clamp(o.panTo, -1, 1), t + dur);
    } else {
      p.pan.value = clamp(x, -1, 1);
    }
    p.connect(dest);
    return p;
  }
  function env(g, t, atk, vol, dur) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }

  function tone(o) {
    const t = ctx.currentTime + (o.at || 0), dur = o.dur || 0.2;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(1, o.to), t + dur);
    env(g, t, o.atk || 0.005, o.vol === undefined ? 0.2 : o.vol, dur);
    let last = osc;
    if (o.filter) {
      const f = ctx.createBiquadFilter(); f.type = o.filter; f.frequency.value = o.ff || 1200; f.Q.value = o.fq || 1;
      osc.connect(f); last = f;
    }
    last.connect(g);
    g.connect(route(o, o.bus || sfxBus, t, dur));
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  function noise(o) {
    const t = ctx.currentTime + (o.at || 0), dur = o.dur || 0.2;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = o.type || 'lowpass';
    f.frequency.setValueAtTime(o.f || 1000, t);
    if (o.to) f.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + dur);
    f.Q.value = o.q || 0.8;
    const g = ctx.createGain(); env(g, t, o.atk || 0.004, o.vol === undefined ? 0.2 : o.vol, dur);
    src.connect(f); f.connect(g); g.connect(route(o, o.bus || sfxBus, t, dur));
    src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
  }

  // Throat-like voice: sawtooth through two vowel formants.
  const VOW = { a: [800, 1200], e: [450, 1900], i: [300, 2300], o: [500, 900], u: [320, 800] };
  function voice(o) {
    const t = ctx.currentTime + (o.at || 0), dur = o.dur || 0.25, fr = VOW[o.v || 'a'];
    const osc = ctx.createOscillator(); osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(o.f0, t);
    if (o.f1) osc.frequency.linearRampToValueAtTime(o.f1, t + dur);
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = o.vr || 5.5; lg.gain.value = (o.vd === undefined ? 0.012 : o.vd) * o.f0;
    lfo.connect(lg); lg.connect(osc.frequency);
    const out = ctx.createGain(); env(out, t, o.atk || 0.02, o.vol === undefined ? 0.15 : o.vol, dur);
    fr.forEach((f, i) => {
      const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = i ? 8 : 5;
      const gg = ctx.createGain(); gg.gain.value = i ? 0.55 : 1;
      osc.connect(b); b.connect(gg); gg.connect(out);
    });
    out.connect(route(o, o.bus || sfxBus, t, dur));
    osc.start(t); lfo.start(t); osc.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  }

  /* ------------------------------------------------------------ player sound effects (panned to the player) */
  const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319];

  const SFX = {
    laneSwitch(o) {
      const from = (o.from === undefined ? playerX : o.from) * PAN_WIDTH;
      const to = (o.to === undefined ? playerX : o.to) * PAN_WIDTH;
      const up = to >= from;
      noise({ type: 'bandpass', f: up ? 700 : 1500, to: up ? 1600 : 650, q: 1.4, dur: 0.16, vol: 0.16, panFrom: from, panTo: to });
      tone({ f: up ? 260 : 330, to: up ? 330 : 260, dur: 0.07, type: 'triangle', vol: 0.05, panFrom: from, panTo: to });
    },
    jump() {
      tone({ f: 240, to: 520, dur: 0.16, type: 'sine', vol: 0.14 });
      noise({ type: 'bandpass', f: 600, to: 1800, q: 0.9, dur: 0.14, vol: 0.08 });
      voice({ f0: 210, f1: 260, v: 'a', dur: 0.12, vol: 0.05, vd: 0.02 });
    },
    slide() {
      noise({ type: 'lowpass', f: 1800, to: 260, q: 0.8, dur: 0.4, vol: 0.16 });
      noise({ type: 'highpass', f: 2500, dur: 0.2, vol: 0.03, at: 0.02 });
    },
    land() {
      tone({ f: 130, to: 50, dur: 0.13, type: 'sine', vol: 0.3 });
      noise({ type: 'lowpass', f: 500, dur: 0.1, vol: 0.12 });
    },
    // landing on a cart deck: thud + tin utensils rattling
    landCart() {
      SFX.land();
      for (let i = 0; i < 5; i++) {
        tone({ f: rnd(1400, 3200), to: rnd(900, 1800), dur: rnd(0.04, 0.09), type: 'square', vol: 0.03, at: 0.02 + i * rnd(0.025, 0.05), filter: 'highpass', ff: 1200 });
      }
      noise({ type: 'highpass', f: 3000, dur: 0.18, vol: 0.05, at: 0.03 });
    },
    roll() {
      noise({ type: 'bandpass', f: 500, to: 900, q: 0.7, dur: 0.18, vol: 0.12 });
      noise({ type: 'bandpass', f: 900, to: 500, q: 0.7, dur: 0.18, vol: 0.1, at: 0.2 });
      tone({ f: 110, to: 80, dur: 0.1, vol: 0.15, at: 0.05 });
    },
    // grabbing the edge of a truck
    climb() {
      voice({ f0: 170, f1: 230, v: 'u', dur: 0.2, vol: 0.09 });
      noise({ type: 'bandpass', f: 700, q: 2, dur: 0.1, vol: 0.12, at: 0.06 });
      tone({ f: 90, to: 60, dur: 0.12, vol: 0.2, at: 0.1 });
    },
    // snatching a phone. combo raises the pitch like a coin streak.
    steal(o) {
      const c = clamp((o && o.combo) || 0, 0, NOTES.length - 1);
      const n = NOTES[c];
      tone({ f: 500, to: 1100, dur: 0.06, type: 'square', vol: 0.09 });
      tone({ f: n, dur: 0.14, type: 'triangle', vol: 0.16, at: 0.05 });
      tone({ f: n * 1.5, dur: 0.2, type: 'sine', vol: 0.1, at: 0.09 });
      noise({ type: 'highpass', f: 4000, dur: 0.1, vol: 0.05, at: 0.04 });
      if (o && o.combo && o.combo % 5 === 0) {          // streak bonus jingle
        [0, 2, 4].forEach((k, i) => tone({ f: NOTES[k] * 2, dur: 0.12, type: 'triangle', vol: 0.1, at: 0.15 + i * 0.07 }));
      }
    },
    // the customer notices ("Arre!")
    victim(o) {
      const x = clamp(((o && o.x) || playerX) * PAN_WIDTH, -1, 1);
      voice({ f0: pick([120, 190, 240]), f1: pick([90, 150]), v: 'a', dur: 0.2, vol: 0.12, pan: x });
      voice({ f0: 150, f1: 110, v: 'e', dur: 0.25, vol: 0.1, pan: x, at: 0.18 });
    },
    stumble() {
      tone({ f: 160, to: 70, dur: 0.14, type: 'sine', vol: 0.25 });
      tone({ f: 200, to: 420, dur: 0.18, type: 'triangle', vol: 0.08, at: 0.1 });   // "boing"
      noise({ type: 'lowpass', f: 800, dur: 0.12, vol: 0.1 });
    },
    // hitting something solid: lose a heart
    hit() {
      noise({ type: 'lowpass', f: 2800, to: 180, q: 0.7, dur: 0.4, vol: 0.32 });
      tone({ f: 190, to: 55, dur: 0.3, type: 'sawtooth', vol: 0.22, filter: 'lowpass', ff: 700 });
      tone({ f: 1500, to: 600, dur: 0.12, type: 'square', vol: 0.06, filter: 'highpass', ff: 1000 });
      voice({ f0: 200, f1: 120, v: 'o', dur: 0.28, vol: 0.12, at: 0.05 });          // "oof"
    },
    heartLost() {
      tone({ f: 70, to: 38, dur: 0.5, type: 'sine', vol: 0.3, at: 0.08 });
      tone({ f: 330, to: 250, dur: 0.25, type: 'triangle', vol: 0.08, at: 0.1 });
    },
    lowHealth() {            // last heart warning blip
      tone({ f: 880, dur: 0.08, type: 'square', vol: 0.05 });
      tone({ f: 880, dur: 0.08, type: 'square', vol: 0.05, at: 0.14 });
    },
    // small rainy splash
    splash() {
      noise({ type: 'highpass', f: 2800, to: 700, dur: 0.35, vol: 0.2 });
      noise({ type: 'bandpass', f: 500, q: 0.8, dur: 0.2, vol: 0.14 });
      for (let i = 0; i < 4; i++) tone({ f: rnd(500, 1000), to: rnd(900, 1600), dur: 0.05, vol: 0.04, at: 0.05 + i * rnd(0.04, 0.08) });
    },
    // the chasing uncle shouting
    uncle() {
      voice({ f0: 110, f1: 90, v: 'a', dur: 0.35, vol: 0.18, pan: 0, vd: 0.02 });
      voice({ f0: 100, f1: 120, v: 'o', dur: 0.3, vol: 0.14, pan: 0, at: 0.3 });
    },
    // game over: sad descending "wah wah wah wahhh" + slump
    gameOver() {
      const seq = [392, 349, 311, 262];
      seq.forEach((f, i) => {
        const last = i === seq.length - 1;
        tone({ f, to: last ? f * 0.7 : f * 0.98, dur: last ? 0.9 : 0.28, type: 'sawtooth', vol: 0.12, at: i * 0.3,
               filter: 'lowpass', ff: 900, fq: 4, pan: 0 });
        tone({ f: f / 2, dur: last ? 0.9 : 0.28, type: 'triangle', vol: 0.08, at: i * 0.3, pan: 0 });
      });
      noise({ type: 'lowpass', f: 400, dur: 0.3, vol: 0.15, at: 1.25, pan: 0 });
      tone({ f: 90, to: 40, dur: 0.5, vol: 0.25, at: 1.25, pan: 0 });
    },
    newBest() {
      [0, 2, 4, 7].forEach((k, i) => tone({ f: NOTES[k], dur: 0.2, type: 'triangle', vol: 0.14, at: i * 0.1, pan: 0 }));
    },
    // power-up pickup chime (rising)
    powerUp() {
      [0, 2, 4, 6].forEach((k, i) => tone({ f: NOTES[k], dur: 0.14, type: 'triangle', vol: 0.14, at: i * 0.06 }));
      noise({ type: 'highpass', f: 5000, dur: 0.25, vol: 0.04, at: 0.1 });
    },
    // Pehalwan ki lassi: glug glug + flex "hup!"
    lassi() {
      for (let i = 0; i < 3; i++) tone({ f: rnd(180, 260), to: rnd(320, 450), dur: 0.09, type: 'sine', vol: 0.12, at: i * 0.1 });
      voice({ f0: 130, f1: 175, v: 'a', dur: 0.3, vol: 0.2, at: 0.35, vd: 0.02 });
      tone({ f: 60, to: 140, dur: 0.5, type: 'sawtooth', vol: 0.1, at: 0.35, filter: 'lowpass', ff: 500 });
    },
    // rival thief touched: double ka-ching
    doubleOn() {
      [0, 0.11].forEach(a => { tone({ f: 1568, dur: 0.18, type: 'triangle', vol: 0.14, at: a }); tone({ f: 2093, dur: 0.25, type: 'sine', vol: 0.08, at: a + 0.03 }); });
      noise({ type: 'highpass', f: 6000, dur: 0.2, vol: 0.05, at: 0.05 });
    },
    shield() {
      tone({ f: 300, to: 900, dur: 0.3, type: 'sine', vol: 0.12 });
      noise({ type: 'bandpass', f: 2500, q: 3, dur: 0.3, vol: 0.05 });
    },
    // smashing through a cart while boosted
    smash() {
      noise({ type: 'lowpass', f: 3500, to: 300, dur: 0.3, vol: 0.28 });
      for (let i = 0; i < 6; i++) tone({ f: rnd(1200, 3500), to: rnd(600, 1500), dur: rnd(0.04, 0.1), type: 'square', vol: 0.03, at: i * rnd(0.02, 0.05), filter: 'highpass', ff: 1000 });
      tone({ f: 140, to: 60, dur: 0.2, vol: 0.25 });
    },
    click() { tone({ f: 660, to: 880, dur: 0.06, type: 'triangle', vol: 0.1, pan: 0 }); },
    start() { [0, 2, 4].forEach((k, i) => tone({ f: NOTES[k], dur: 0.14, type: 'square', vol: 0.07, at: i * 0.08, pan: 0 })); },
    thunder() {
      noise({ type: 'lowpass', f: 220, to: 60, q: 0.7, dur: 2.4, vol: 0.4, atk: 0.15, pan: rnd(-0.5, 0.5), bus: ambBus });
      noise({ type: 'lowpass', f: 400, to: 80, q: 0.7, dur: 1.4, vol: 0.2, atk: 0.05, at: 0.4, pan: rnd(-0.5, 0.5), bus: ambBus });
    },
    horn() { hornHonk(rnd(-0.9, 0.9), 0.5); }
  };

  function play(name, opts) {
    if (!ready()) return;
    const fn = SFX[name];
    if (fn) fn(opts || {});
  }

  /* ------------------------------------------------------------ vendor cries (sing-song, from the shops) */
  const CRIES = {
    jalebi:   [{ v: 'a', f: 170, d: 0.18 }, { v: 'a', f: 190, d: 0.2 }, { v: 'e', f: 200, d: 0.16 }, { v: 'i', f: 215, d: 0.2 }, { v: 'i', f: 180, d: 0.34, g: 0.05 }],   // garam jalebi
    chai:     [{ v: 'a', f: 180, d: 0.2 }, { v: 'i', f: 215, d: 0.3 }, { v: 'a', f: 170, d: 0.18 }, { v: 'a', f: 185, d: 0.3 }],                                           // chai garam
    sasta:    [{ v: 'a', f: 200, d: 0.2 }, { v: 'a', f: 220, d: 0.22 }, { v: 'a', f: 190, d: 0.2 }, { v: 'a', f: 215, d: 0.3 }],                                           // sasta sasta
    aao:      [{ v: 'a', f: 190, d: 0.28 }, { v: 'o', f: 230, d: 0.34 }, { v: 'a', f: 190, d: 0.24 }, { v: 'o', f: 240, d: 0.4 }],                                          // aao aao
    golgappe: [{ v: 'o', f: 175, d: 0.16 }, { v: 'a', f: 195, d: 0.18 }, { v: 'e', f: 215, d: 0.3 }],                                                                   // golgappe
    bhaiya:   [{ v: 'a', f: 160, d: 0.2 }, { v: 'i', f: 200, d: 0.2 }, { v: 'a', f: 230, d: 0.36 }]                                                                     // bhaiya idhar aao
  };
  const CRY_TEXT = { jalebi: 'Garam jalebi!', chai: 'Chai garam!', sasta: 'Sasta, sasta!', aao: 'Aao aao!', golgappe: 'Golgappe!', bhaiya: 'Bhaiya idhar aao!' };

  // x: -1 (left shops) .. 1 (right side). distance: 0 (close) .. 1 (far) makes it quieter and duller.
  function vendorCry(x, kind, distance) {
    if (!ready()) return;
    kind = CRIES[kind] ? kind : pick(Object.keys(CRIES));
    const far = clamp(distance === undefined ? 0.3 : distance, 0, 1);
    const vol = 0.2 * (1 - far * 0.75);
    const pan = clamp(x * 0.85, -1, 1);
    let t = 0;
    const base = rnd(0.88, 1.15);
    CRIES[kind].forEach(s => {
      noise({ type: 'highpass', f: 2500, dur: 0.04, vol: vol * 0.25, at: t, pan, bus: ambBus });        // consonant burst
      voice({ f0: s.f * base, f1: s.f * base * (1 + (s.g || 0.04)), v: s.v, dur: s.d, vol, at: t + 0.01, pan, bus: ambBus, vd: 0.018 });
      t += s.d + 0.03;
    });
    if (useSpeech && root.speechSynthesis && root.SpeechSynthesisUtterance) {
      try {
        const u = new root.SpeechSynthesisUtterance(CRY_TEXT[kind]);
        u.lang = 'hi-IN'; u.volume = 0.35 * (1 - far * 0.7); u.rate = 1.05;
        root.speechSynthesis.speak(u);
      } catch (e) { /* ignore */ }
    }
  }

  function hornHonk(x, vol) {
    const pan = clamp(x, -1, 1);
    [0, 0.22].forEach(at => {
      tone({ f: 420, dur: 0.16, type: 'square', vol: 0.05 * vol, at, pan, bus: ambBus, filter: 'lowpass', ff: 1800 });
      tone({ f: 530, dur: 0.16, type: 'square', vol: 0.04 * vol, at, pan, bus: ambBus, filter: 'lowpass', ff: 1800 });
    });
  }
  function bicycleBell(x) {
    const pan = clamp(x, -1, 1);
    for (let i = 0; i < 3; i++) {
      tone({ f: 2350, dur: 0.35, type: 'sine', vol: 0.03, at: i * 0.1, pan, bus: ambBus });
      tone({ f: 3500, dur: 0.2, type: 'sine', vol: 0.015, at: i * 0.1, pan, bus: ambBus });
    }
  }

  /* ------------------------------------------------------------ ambience (market murmur, horns, rain...) */
  function loopNoise(type, f, q, vol, pan, dest) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(fl); fl.connect(g);
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(dest); }
    else g.connect(dest);
    src.start(0, Math.random() * 1.5);
    return { src, g, fl };
  }
  function later(fn, ms) { ambTimers.push(setTimeout(fn, ms)); }

  function startAmbience() {
    if (!ready() || ambOn) { if (ctx && !ambOn) { /* muted */ } if (ambOn || !ctx) return; }
    ambOn = true;
    // crowd murmur beds, wobbling slowly, left and right
    const bedL = loopNoise('bandpass', 520, 0.7, 0.05, -0.6, ambBus);
    const bedR = loopNoise('bandpass', 700, 0.6, 0.05, 0.6, ambBus);
    const low = loopNoise('lowpass', 160, 0.6, 0.06, 0, ambBus);           // low street rumble (trucks, generators)
    rumble = low;
    ambNodes.push(bedL, bedR, low);
    const wob = () => {
      if (!ambOn) return;
      const t = ctx.currentTime;
      bedL.g.gain.linearRampToValueAtTime(rnd(0.03, 0.07), t + 1.5);
      bedR.g.gain.linearRampToValueAtTime(rnd(0.03, 0.07), t + 1.5);
      later(wob, 1500);
    };
    wob();
    // babble of voices
    const babble = () => {
      if (!ambOn) return;
      const pan = rnd(-0.95, 0.95), f0 = pick([105, 120, 135, 190, 215, 240]);
      const n = Math.random() < 0.3 ? Math.floor(rnd(3, 6)) : 1;
      let t = 0;
      for (let i = 0; i < n; i++) {
        const dur = rnd(0.08, 0.2);
        voice({ f0: f0 * rnd(0.9, 1.15), f1: f0 * rnd(0.85, 1.2), v: pick(['a', 'e', 'i', 'o', 'u']), dur, vol: rnd(0.012, 0.035), at: t, pan, bus: ambBus, vd: 0.02 });
        t += dur + rnd(0.02, 0.07);
      }
      later(babble, rnd(70, 320));
    };
    babble();
    // vendor cries from the left shops
    const cries = () => {
      if (!ambOn) return;
      vendorCry(Math.random() < 0.75 ? rnd(-1, -0.5) : rnd(0.4, 1), null, rnd(0.1, 0.7));
      later(cries, rnd(2200, 5200));
    };
    later(cries, 800);
    // horns and bells
    const horns = () => { if (!ambOn) return; hornHonk(rnd(-0.9, 0.9), rnd(0.5, 1)); later(horns, rnd(3500, 9000)); };
    later(horns, 2500);
    const bells = () => { if (!ambOn) return; bicycleBell(rnd(-0.9, 0.9)); later(bells, rnd(7000, 15000)); };
    later(bells, 5000);
    setRain(raining);
    setSpeed(speed);
  }

  function stopAmbience() {
    ambOn = false;
    ambTimers.forEach(clearTimeout); ambTimers = [];
    ambNodes.forEach(n => { try { n.g.gain.setTargetAtTime(0, ctx.currentTime, 0.2); n.src.stop(ctx.currentTime + 1); } catch (e) {} });
    ambNodes = []; rumble = null;
    if (rainNodes) { rainNodes.forEach(n => { try { n.g.gain.setTargetAtTime(0, ctx.currentTime, 0.2); n.src.stop(ctx.currentTime + 1); } catch (e) {} }); rainNodes = null; }
  }

  function setSpeed(v) {
    speed = v;
    if (ctx && rumble) {
      rumble.g.gain.setTargetAtTime(0.03 + clamp(v / 40, 0, 1) * 0.07, ctx.currentTime, 0.3);
      rumble.fl.frequency.setTargetAtTime(110 + v * 4, ctx.currentTime, 0.3);
    }
  }

  function setRain(on) {
    raining = !!on;
    if (!ctx || !ambOn) return;
    if (raining && !rainNodes) {
      rainNodes = [loopNoise('highpass', 2200, 0.5, 0.0001, -0.3, ambBus), loopNoise('bandpass', 5000, 0.6, 0.0001, 0.3, ambBus)];
      rainNodes.forEach(n => n.g.gain.setTargetAtTime(0.06, ctx.currentTime, 0.6));
      const thunder = () => { if (!ambOn || !raining) return; if (!muted) SFX.thunder(); later(thunder, rnd(9000, 22000)); };
      later(thunder, rnd(3000, 7000));
    } else if (!raining && rainNodes) {
      const old = rainNodes; rainNodes = null;
      old.forEach(n => { n.g.gain.setTargetAtTime(0, ctx.currentTime, 0.5); n.src.stop(ctx.currentTime + 2.5); });
    }
  }

  /* ------------------------------------------------------------ background music (Indian-flavoured loop) */
  // C Bhairavi-ish scale as semitones from C4
  const SCALE = [0, 1, 3, 5, 7, 8, 10, 12, 13, 15];
  const hz = (semi, oct) => 261.63 * Math.pow(2, (semi + (oct || 0) * 12) / 12);
  // 4 phrases x 16 steps (scale degree index, -1 = rest)
  const PHRASES = [
    [4, -1, 4, 5, 4, -1, 3, -1, 2, -1, 3, 4, 2, -1, 0, -1],
    [0, -1, 2, 3, 4, -1, 5, 4, 3, -1, 2, 3, 4, -1, -1, -1],
    [7, -1, 6, -1, 5, 4, 5, -1, 4, -1, 3, -1, 2, 3, 4, -1],
    [4, 5, 7, -1, 6, -1, 4, 5, 4, -1, 2, 3, 0, -1, -1, -1]
  ];
  const BASS = [0, 0, 5, 3];                      // semitone root per bar

  function schedStep(t, s) {
    const stepDur = 60 / (118 + intensity * 24) / 4;
    const mel = PHRASES[bar % 4][s];
    // dhol: kick on 0,3,8,10 ; tak on 4,12 ; shaker with intensity
    if (s === 0 || s === 3 || s === 8 || s === 10) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.14);
      env(g, t, 0.003, 0.5, 0.2); o.connect(g); g.connect(musBus); o.start(t); o.stop(t + 0.22);
    }
    if (s === 4 || s === 12 || (intensity > 0.6 && s === 14)) {
      const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2200; f.Q.value = 1.2;
      const g = ctx.createGain(); env(g, t, 0.002, 0.18, 0.09);
      src.connect(f); f.connect(g); g.connect(musBus); src.start(t, Math.random()); src.stop(t + 0.12);
    }
    if (s % 2 === 0 && intensity > 0.3) {
      const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
      const g = ctx.createGain(); env(g, t, 0.001, 0.05 + intensity * 0.05, 0.035);
      src.connect(f); f.connect(g); g.connect(musBus); src.start(t, Math.random()); src.stop(t + 0.05);
    }
    // bass plucks
    if (s % 4 === 0) {
      const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
      o.type = 'triangle'; o.frequency.value = hz(BASS[bar % 4], -2);
      fl.type = 'lowpass'; fl.frequency.value = 500;
      env(g, t, 0.005, 0.3, stepDur * 3.5);
      o.connect(fl); fl.connect(g); g.connect(musBus); o.start(t); o.stop(t + stepDur * 4);
    }
    // melody (shehnai-ish reed)
    if (mel >= 0) {
      const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
      const f0 = hz(SCALE[mel], 1);
      o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * 0.97, t); o.frequency.exponentialRampToValueAtTime(f0, t + 0.04);
      fl.type = 'bandpass'; fl.frequency.value = 1300; fl.Q.value = 2.5;
      env(g, t, 0.01, 0.12, stepDur * 1.8);
      o.connect(fl); fl.connect(g); g.connect(musBus); o.start(t); o.stop(t + stepDur * 2);
    }
    // tanpura-like drone every bar
    if (s === 0) {
      [0, 7].forEach((semi, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = hz(semi, -1);
        env(g, t + i * 0.12, 0.02, 0.1, stepDur * 14);
        o.connect(g); g.connect(musBus); o.start(t + i * 0.12); o.stop(t + stepDur * 15);
      });
    }
  }

  function musicTick() {
    if (!musicOn || !ctx) return;
    const stepDur = 60 / (118 + intensity * 24) / 4;
    while (nextStepTime < ctx.currentTime + 0.18) {
      schedStep(Math.max(nextStepTime, ctx.currentTime), step);
      nextStepTime += stepDur; step++;
      if (step >= 16) { step = 0; bar++; }
    }
  }
  function startMusic() {
    if (!init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (musicOn) return;
    musicOn = true; step = 0; bar = 0; nextStepTime = ctx.currentTime + 0.05;
    musicTimer = setInterval(musicTick, 30);
  }
  function stopMusic() { musicOn = false; if (musicTimer) clearInterval(musicTimer); musicTimer = null; }
  function setIntensity(v) { intensity = clamp(v, 0, 1); }

  /* ------------------------------------------------------------ misc controls */
  function setMuted(m) {
    muted = !!m;
    if (ctx) master.gain.setTargetAtTime(muted ? 0 : 0.85, ctx.currentTime, 0.05);
    return muted;
  }
  function toggleMute() { return setMuted(!muted); }
  function setPlayerX(x) { playerX = clamp(x, -1.5, 1.5); }
  function setSpeech(on) { useSpeech = !!on; }

  root.GameAudio = {
    init, unlock, play, vendorCry, startAmbience, stopAmbience, startMusic, stopMusic, setIntensity,
    setPlayerX, setSpeed, setRain, setMuted, toggleMute, setSpeech,
    isMuted: () => muted,
    sounds: Object.keys(SFX),
    cries: Object.keys(CRIES)
  };
})(typeof window !== 'undefined' ? window : globalThis);
