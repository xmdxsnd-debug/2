// Music bed + sound effects synthesised in code (no samples, no downloads).
// Usage: node tools/music.mjs episodes/<slug> <sentences.json> <cues.json> <seconds> <out.wav>
// cues.json: { "sections": [[startSec, "sparse"|"warm"|"tense"], ...], "gaps": [[start, len], ...],
//              "sfx": [[sec, "boom"|"glass"|"shot"|"click"], ...] }
import fs from 'node:fs';
import path from 'node:path';
const [ep, , cuesFile, secArg, outName] = process.argv.slice(2);
const cues = JSON.parse(fs.readFileSync(path.join(ep, cuesFile), 'utf8'));
const SR = 48000, N = Math.ceil(Number(secArg) * SR);
const L = new Float32Array(N), R = new Float32Array(N);
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - pan) ; R[i] += v * (1 + pan); } };
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

const sectionAt = (t) => { let s = cues.sections[0][1]; for (const [a, n] of cues.sections) if (t >= a) s = n; return s; };
// chords (A minor family): Am, F, C, G ; tense: Am, Bb, Am, E
const CH = {calm: [[57, 60, 64], [53, 57, 60], [48, 55, 60], [55, 59, 62]], tense: [[57, 60, 64], [58, 62, 65], [57, 60, 64], [52, 56, 59]]};
const BAR = 4.0;

// pad + drone + piano
for (let bar = 0; bar * BAR < N / SR; bar++) {
  const t0 = bar * BAR, sec = sectionAt(t0 + 0.01);
  const chords = sec === 'tense' ? CH.tense : CH.calm;
  const ch = chords[bar % 4];
  // drone (A1) always
  for (let i = Math.floor(t0 * SR); i < Math.min(N, Math.floor((t0 + BAR) * SR)); i++) {
    const t = i / SR;
    add(i, 0.05 * Math.sin(2 * Math.PI * midi(33) * t) + 0.02 * Math.sin(2 * Math.PI * midi(45) * t));
  }
  // pad (warm/tense): soft detuned sines with slow swell
  if (sec !== 'sparse') {
    for (const m of ch) for (const det of [-0.12, 0.12]) {
      const fq = midi(m) * Math.pow(2, det / 12);
      for (let i = Math.floor(t0 * SR); i < Math.min(N, Math.floor((t0 + BAR) * SR)); i++) {
        const lt = i / SR - t0, env = Math.min(1, lt / 1.2) * Math.min(1, (BAR - lt) / 0.8);
        add(i, 0.018 * env * Math.sin(2 * Math.PI * fq * (i / SR)), det);
      }
    }
  }
  // piano-ish arpeggio: one note every 0.5 s (sparse: every 1 s), exponential decay + 2 harmonics
  const step = sec === 'sparse' ? 1.0 : 0.5;
  for (let k = 0; k * step < BAR; k++) {
    const m = ch[k % 3] + (k % 4 === 3 ? 12 : 0), fq = midi(m), ts = t0 + k * step;
    const amp = sec === 'tense' ? 0.07 : 0.09;
    for (let i = Math.floor(ts * SR); i < Math.min(N, Math.floor((ts + 2.5) * SR)); i++) {
      const lt = i / SR - ts, env = Math.exp(-lt * 2.2) * Math.min(1, lt / 0.004);
      const s = Math.sin(2 * Math.PI * fq * lt) + 0.35 * Math.sin(4 * Math.PI * fq * lt) + 0.12 * Math.sin(6 * Math.PI * fq * lt);
      add(i, amp * env * s, (k % 2 ? 0.25 : -0.25));
    }
  }
  // heartbeat in tense sections: two low thumps per second-ish (72 bpm)
  if (sec === 'tense') {
    for (let b = 0; b * 0.833 < BAR; b++) for (const off of [0, 0.18]) {
      const ts = t0 + b * 0.833 + off;
      for (let i = Math.floor(ts * SR); i < Math.min(N, Math.floor((ts + 0.25) * SR)); i++) {
        const lt = i / SR - ts, fq = 60 - lt * 80;
        add(i, (off ? 0.12 : 0.18) * Math.exp(-lt * 18) * Math.sin(2 * Math.PI * fq * lt));
      }
    }
  }
}
// gaps: music ducks out (fade over 0.3 s), comes back after
const gain = new Float32Array(N).fill(1);
for (const [a, len] of cues.gaps) {
  for (let i = Math.floor((a - 0.3) * SR); i < Math.floor((a + len + 0.6) * SR); i++) {
    if (i < 0 || i >= N) continue;
    const t = i / SR;
    gain[i] = Math.min(gain[i], t < a ? (a - t) / 0.3 : t < a + len ? 0 : Math.min(1, (t - a - len) / 0.6));
  }
}
for (let i = 0; i < N; i++) { L[i] *= gain[i]; R[i] *= gain[i]; }
// sfx (not ducked)
for (const [ts, kind] of cues.sfx) {
  const i0 = Math.floor(ts * SR);
  const len = {boom: 2.2, glass: 1.2, shot: 1.4, click: 0.15}[kind] ?? 1;
  for (let i = i0; i < Math.min(N, i0 + len * SR); i++) {
    const lt = (i - i0) / SR;
    let v = 0;
    if (kind === 'boom') v = 0.45 * Math.exp(-lt * 2.2) * Math.sin(2 * Math.PI * (55 - lt * 18) * lt) + 0.05 * Math.exp(-lt * 6) * rnd();
    if (kind === 'shot') v = 0.6 * Math.exp(-lt * 9) * rnd() + 0.4 * Math.exp(-lt * 5) * Math.sin(2 * Math.PI * 70 * lt);
    if (kind === 'glass') v = 0.35 * Math.exp(-lt * 5) * rnd() * (0.5 + 0.5 * Math.sin(2 * Math.PI * 3100 * lt)) + 0.15 * Math.exp(-lt * 3) * Math.sin(2 * Math.PI * 4200 * lt);
    if (kind === 'click') v = 0.3 * Math.exp(-lt * 60) * Math.sin(2 * Math.PI * 2400 * lt);
    add(i, v);
  }
}
// write 16-bit WAV
let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const g = peak > 0.95 ? 0.95 / peak : 1;
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(R[i] * g * 32767), 46 + i * 4); }
fs.writeFileSync(path.join(ep, outName), buf);
console.log(`wrote ${outName}: ${(N / SR).toFixed(1)} s, peak ${peak.toFixed(2)}`);
