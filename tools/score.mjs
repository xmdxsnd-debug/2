// Score + sound effects synthesised in code (no samples). v2: piano with inharmonic partials, string pad,
// cello ostinato, risers, Schroeder reverb; SFX placed on exact words from <words.json>.
// Usage: node tools/score.mjs episodes/<slug> <score.json> <words.json> <seconds>
// Writes music-score.wav (music bus, gets ducked under the voice) and sfx.wav (effects bus).
import fs from 'node:fs';
import path from 'node:path';
const [ep, cfgF, wordsF, secArg] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(path.join(ep, cfgF), 'utf8'));
const WORDS = JSON.parse(fs.readFileSync(path.join(ep, wordsF), 'utf8'));
const SR = 48000, N = Math.ceil(Number(secArg) * SR);
const mL = new Float32Array(N), mR = new Float32Array(N), sL = new Float32Array(N), sR = new Float32Array(N);
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const wordT = (n, w) => { const x = WORDS.find((q) => q.n === n && q.w === w); if (!x) throw new Error(`word ${w} in ${n} not found`); return x.t; };
const T = (spec) => typeof spec === 'number' ? spec : wordT(spec[0], spec[1]);
const put = (L, R, i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - pan * 0.6); R[i] += v * (1 + pan * 0.6); } };
const sectionAt = (t) => { let s = cfg.sections[0][1]; for (const [a, n] of cfg.sections) if (t >= a) s = n; return s; };

// ---------------- instruments ----------------
const piano = (t0, m, vel, pan = 0) => {
  const f0 = midi(m), B = 0.0004, dur = 3.2;
  for (let k = 1; k <= 7; k++) {
    const fk = k * f0 * Math.sqrt(1 + B * k * k), ak = vel / Math.pow(k, 1.25), dk = 1.4 + k * 0.7;
    if (fk > 9000) break;
    for (let i = Math.floor(t0 * SR), e = Math.min(N, Math.floor((t0 + dur) * SR)); i < e; i++) {
      const lt = i / SR - t0;
      put(mL, mR, i, ak * Math.exp(-lt * dk) * Math.min(1, lt / 0.003) * Math.sin(2 * Math.PI * fk * lt), pan);
    }
  }
  for (let i = Math.floor(t0 * SR), e = Math.min(N, Math.floor((t0 + 0.02) * SR)); i < e; i++) put(mL, mR, i, vel * 0.08 * rnd() * (1 - (i / SR - t0) / 0.02), pan);
};
const pad = (t0, dur, notes, amp) => {
  for (const m of notes) for (const det of [-0.08, 0, 0.09]) {
    const f = midi(m) * Math.pow(2, det / 12);
    let lp = 0;
    for (let i = Math.floor(t0 * SR), e = Math.min(N, Math.floor((t0 + dur) * SR)); i < e; i++) {
      const lt = i / SR - t0, env = Math.min(1, lt / 1.4) * Math.min(1, (dur - lt) / 1.0);
      const ph = 2 * Math.PI * f * (i / SR) + 0.004 * Math.sin(2 * Math.PI * 5 * lt) * f;
      let saw = 0; for (let k = 1; k <= 6; k++) saw += Math.sin(k * ph) / k;
      lp += 0.08 * (saw - lp); // gentle low-pass
      put(mL, mR, i, amp * env * lp, det * 4);
    }
  }
};
const cello = (t0, m, amp) => {
  const f = midi(m); let lp = 0;
  for (let i = Math.floor(t0 * SR), e = Math.min(N, Math.floor((t0 + 0.38) * SR)); i < e; i++) {
    const lt = i / SR - t0, env = Math.min(1, lt / 0.02) * Math.exp(-lt * 5);
    let saw = 0; for (let k = 1; k <= 8; k++) saw += Math.sin(2 * Math.PI * k * f * lt) / k;
    lp += 0.15 * (saw - lp);
    put(mL, mR, i, amp * env * lp, -0.2);
  }
};
const drone = (t0, t1, m, amp) => {
  for (let i = Math.floor(t0 * SR), e = Math.min(N, Math.floor(t1 * SR)); i < e; i++) {
    const t = i / SR; put(mL, mR, i, amp * (Math.sin(2 * Math.PI * midi(m) * t) + 0.3 * Math.sin(2 * Math.PI * midi(m + 12) * t)));
  }
};
const riser = (tEnd, len, amp, L = mL, R = mR) => {
  let ph = 0, lp = 0;
  for (let i = Math.floor((tEnd - len) * SR), e = Math.min(N, Math.floor(tEnd * SR)); i < e; i++) {
    const p = (i / SR - (tEnd - len)) / len; ph += 2 * Math.PI * (120 + 900 * p * p) / SR;
    lp += (0.05 + 0.4 * p) * (rnd() - lp);
    put(L, R, i, amp * p * p * (0.6 * Math.sin(ph) + 0.6 * lp));
  }
};

// ---------------- the score ----------------
const BEAT = 60 / 72, BAR = BEAT * 4;
const CHORDS = {
  sparse: [[57, 64, 72], [57, 64, 71], [53, 60, 69], [55, 62, 71]],
  warm: [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]],
  tense: [[57, 60, 64], [58, 62, 65], [57, 60, 64], [52, 56, 59]],
};
const MELODY = [76, 74, 72, 71, 72, 69, 71, 72]; // A-minor motif used in the warm section
for (let bar = 0; bar * BAR < N / SR; bar++) {
  const t0 = bar * BAR, sec = sectionAt(t0 + 0.01), ch = CHORDS[sec][bar % 4];
  if (sec === 'sparse') {
    // single piano notes, lots of air
    [0, 2].forEach((b, j) => piano(t0 + b * BEAT, ch[(bar + j) % 3], 0.11, j ? 0.3 : -0.3));
    pad(t0, BAR + 0.5, [ch[0] - 12], 0.012);
  } else if (sec === 'warm') {
    pad(t0, BAR + 0.6, ch.slice(0, 3), 0.009);
    for (let b = 0; b < 8; b++) piano(t0 + b * BEAT / 2, ch[(b % ch.length)] + (b === 7 ? 12 : 0), 0.07 + (b % 4 === 0 ? 0.03 : 0), (b % 2 ? 0.25 : -0.25));
    if (bar % 2 === 1) MELODY.slice(0, 4).forEach((m, k) => piano(t0 + k * BEAT, m, 0.06, 0.1));
  } else {
    pad(t0, BAR + 0.6, ch, 0.011);
    for (let b = 0; b < 8; b++) cello(t0 + b * BEAT / 2, ch[0] - 12 + (b % 4 === 3 ? 7 : 0), 0.09);
    [0, 2].forEach((b) => piano(t0 + b * BEAT, ch[2] + 12, 0.05, 0.2));
  }
}
drone(0, N / SR, 33, 0.022);
// risers into each chapter flash, and before the gunshot
for (const g of cfg.gaps) riser(g[0], 1.6, 0.05);
// music ducks out during chapter cards
for (const [a, len] of cfg.gaps) for (let i = Math.floor((a - 0.15) * SR); i < Math.min(N, Math.floor((a + len + 0.5) * SR)); i++) {
  if (i < 0) continue; const t = i / SR;
  const g = t < a ? (a - t) / 0.15 : t < a + len ? 0 : Math.min(1, (t - a - len) / 0.5);
  mL[i] *= g; mR[i] *= g;
}

// ---------------- reverb on the music bus (Schroeder) ----------------
const reverb = (x, wet) => {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({b: new Float32Array(d), i: 0, fb: 0.8}));
  const aps = [556, 225].map((d) => ({b: new Float32Array(d), i: 0}));
  const out = new Float32Array(x.length);
  for (let n = 0; n < x.length; n++) {
    let s = 0;
    for (const c of combs) { const y = c.b[c.i]; c.b[c.i] = x[n] + y * c.fb; c.i = (c.i + 1) % c.b.length; s += y; }
    s *= 0.25;
    for (const a of aps) { const y = a.b[a.i]; const v = -s * 0.5 + y; a.b[a.i] = s + y * 0.5; a.i = (a.i + 1) % a.b.length; s = v; }
    out[n] = x[n] * (1 - wet) + s * wet * 1.6;
  }
  return out;
};
const rL = reverb(mL, 0.32), rR = reverb(mR, 0.32);

// ---------------- sound effects (on words) ----------------
const sfx = {
  tick: (t) => { for (let i = 0; i < 0.03 * SR; i++) put(sL, sR, Math.floor(t * SR) + i, 0.12 * Math.exp(-i / SR * 200) * Math.sin(2 * Math.PI * 3200 * i / SR), 0.2); },
  chime: (t) => { [2093, 3136].forEach((f, k) => { for (let i = 0; i < 1.2 * SR; i++) put(sL, sR, Math.floor(t * SR) + i, 0.06 / (k + 1) * Math.exp(-i / SR * 3) * Math.sin(2 * Math.PI * f * i / SR)); }); },
  clank: (t) => { for (let i = 0; i < 0.5 * SR; i++) { const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.25 * Math.exp(-lt * 14) * (0.6 * Math.sin(2 * Math.PI * 820 * lt) + 0.4 * Math.sin(2 * Math.PI * 1290 * lt) + 0.3 * rnd()), 0.4); } },
  slide: (t) => { let lp = 0; for (let i = 0; i < 0.4 * SR; i++) { lp += 0.2 * (rnd() - lp); put(sL, sR, Math.floor(t * SR) + i, 0.12 * Math.sin(Math.PI * i / (0.4 * SR)) * lp, 0.5); } },
  crack: (t) => { for (let i = 0; i < 0.35 * SR; i++) { const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.2 * Math.exp(-lt * 18) * rnd() * (lt < 0.01 ? 2 : 1)); } },
  thump: (t) => { for (let i = 0; i < 0.4 * SR; i++) { const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.35 * Math.exp(-lt * 12) * Math.sin(2 * Math.PI * (90 - lt * 120) * lt)); } },
  scribble: (t) => { let lp = 0; for (let i = 0; i < 0.35 * SR; i++) { lp += 0.5 * (rnd() - lp); const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.09 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 14 * lt)) * lp * Math.sin(Math.PI * lt / 0.35)); } },
  smallglass: (t) => { for (let i = 0; i < 0.8 * SR; i++) { const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.18 * Math.exp(-lt * 6) * rnd() * (0.5 + 0.5 * Math.sin(2 * Math.PI * 3600 * lt)), -0.3); } },
  glass: (t) => { for (let i = 0; i < 1.4 * SR; i++) { const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.42 * Math.exp(-lt * 4) * rnd() * (0.4 + 0.6 * Math.abs(Math.sin(2 * Math.PI * 2900 * lt))) + 0.12 * Math.exp(-lt * 3) * Math.sin(2 * Math.PI * 4400 * lt), 0.3); } },
  shot: (t) => { for (let i = 0; i < 2.2 * SR; i++) { const lt = i / SR; const tail = 0.12 * Math.exp(-lt * 2.2) * rnd(); put(sL, sR, Math.floor(t * SR) + i, 0.75 * Math.exp(-lt * 10) * rnd() + 0.5 * Math.exp(-lt * 6) * Math.sin(2 * Math.PI * 62 * lt) + tail); } },
  boom: (t) => { for (let i = 0; i < 2.4 * SR; i++) { const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.5 * Math.exp(-lt * 2) * Math.sin(2 * Math.PI * (52 - lt * 14) * lt) + 0.06 * Math.exp(-lt * 5) * rnd()); } },
  click: (t) => { for (let i = 0; i < 0.06 * SR; i++) { const lt = i / SR; put(sL, sR, Math.floor(t * SR) + i, 0.35 * Math.exp(-lt * 90) * Math.sin(2 * Math.PI * 2600 * lt)); } },
  screech: (t) => { let lp = 0; for (let i = 0; i < 1.1 * SR; i++) { const lt = i / SR; lp += 0.6 * (rnd() - lp); put(sL, sR, Math.floor(t * SR) + i, 0.16 * Math.sin(Math.PI * lt / 1.1) * (0.5 * lp + 0.5 * Math.sin(2 * Math.PI * (2400 - lt * 800) * lt)), -0.4); } },
};
const spans = {
  buzz: (a, b) => { for (let i = Math.floor(a * SR); i < Math.min(N, b * SR); i++) { const t = i / SR, on = (t - a) % 1.0 < 0.55; if (on) put(sL, sR, i, 0.1 * Math.sign(Math.sin(2 * Math.PI * 170 * t)) * 0.6, 0.3); } },
  tv: (a, b) => { let lp = 0; for (let i = Math.floor(a * SR); i < Math.min(N, b * SR); i++) { const t = i / SR; lp += 0.3 * (rnd() - lp); const env = Math.min(1, (t - a) / 0.3) * Math.min(1, (b - t) / 0.3);
    put(sL, sR, i, env * (0.04 * lp + 0.05 * Math.sin(2 * Math.PI * (700 + 200 * Math.sin(2 * Math.PI * 0.5 * t)) * t))); } },
  crowd: (a, b) => { let l1 = 0, l2 = 0; for (let i = Math.floor(a * SR); i < Math.min(N, b * SR); i++) { const t = i / SR; l1 += 0.02 * (rnd() - l1); l2 += 0.01 * (l1 - l2); const env = Math.min(1, (t - a) / 0.6) * Math.min(1, (b - t) / 0.6);
    put(sL, sR, i, env * 1.4 * l2 * (0.7 + 0.3 * Math.sin(2 * Math.PI * 0.8 * t)), Math.sin(t)); } },
  engine: (a, b) => { for (let i = Math.floor(a * SR); i < Math.min(N, b * SR); i++) { const t = i / SR, f = 46 + 6 * Math.sin(2 * Math.PI * 0.3 * t); const env = Math.min(1, (t - a) / 0.4) * Math.min(1, (b - t) / 0.8);
    let s = 0; for (let k = 1; k <= 5; k++) s += Math.sin(2 * Math.PI * k * f * t) / k; put(sL, sR, i, env * 0.09 * s); } },
  fire: (a, b) => { let lp = 0; for (let i = Math.floor(a * SR); i < Math.min(N, b * SR); i++) { const t = i / SR; lp += 0.05 * (rnd() - lp); const env = Math.min(1, (t - a) / 0.5) * Math.min(1, (b - t) / 0.5);
    put(sL, sR, i, env * (0.6 * lp + (Math.random() < 0.0009 ? 0.25 * rnd() : 0)), 0.2 * Math.sin(t * 3)); } },
  ticking: (a, b) => { for (let t = Math.ceil(a); t < b; t += 1) sfx.tick(t); },
};
for (const e of cfg.sfx) {
  if (e[0] === 'span') spans[e[3]](T(e[1]), T(e[2]));
  else sfx[e[1]](T(e[0]) + (e[2] ?? 0));
}

// ---------------- write ----------------
const write = (name, L, R, target) => {
  let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const g = peak > 0 ? target / peak : 1;
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767), 46 + i * 4); }
  fs.writeFileSync(path.join(ep, name), buf);
  console.log(`wrote ${name} (peak before gain ${peak.toFixed(2)})`);
};
write('music-score.wav', rL, rR, 0.9);
write('sfx.wav', sL, sR, 0.95);
