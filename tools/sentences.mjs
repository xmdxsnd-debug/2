// Number every spoken sentence of script.md and estimate its start time before the voice exists.
// Usage: node tools/sentences.mjs episodes/<slug>
// Writes episodes/<slug>/sentences.json and prints "n  time  [chapter] sentence".
// Estimate: 2.55 words/s while speaking (reference: 3.75 w/s spoken, 153 wpm overall),
// 0.35 s after each sentence, 2.7 s at each chapter break (measured on the reference).
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
const md = fs.readFileSync(path.join(dir, 'script.md'), 'utf8').split('---').slice(1).join('---');
const out = [];
let chapter = '', t = 0, n = 0;
for (const line of md.split(/\r?\n/)) {
  const h = line.match(/^##\s+(.*)/);
  if (h) { if (out.length) t += 2.7; chapter = h[1].trim(); continue; }
  if (!line.trim() || line.startsWith('#')) continue;
  const parts = line.trim().match(/[^.?!]+[.?!]+["”]?|[^.?!]+$/g) || [];
  for (const p of parts) {
    const s = p.trim(); if (!s) continue;
    const words = s.split(/\s+/).length;
    const dur = Math.max(0.6, words / 3.6);
    out.push({n: ++n, chapter, text: s, words, start: +t.toFixed(2), dur: +dur.toFixed(2)});
    t += dur + 0.35;
  }
}
fs.writeFileSync(path.join(dir, 'sentences.json'), JSON.stringify(out, null, 1));
for (const s of out) console.log(`${String(s.n).padStart(3)} ${s.start.toFixed(1).padStart(6)} [${s.chapter.split(' ·')[0]}] ${s.text}`);
console.log(`total ${out.length} sentences, ~${(t / 60).toFixed(1)} min`);
