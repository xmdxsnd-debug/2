// Merge overlapping Whisper windows (asr/wNNN.json, NNN = start second) into words.json.
// A window [a, a+22) owns words whose absolute start is in [a+1, a+21); the first window owns from 0.
import fs from 'node:fs';
import path from 'node:path';
const ep = process.argv[2];
const dir = path.join(ep, 'asr');
const files = fs.readdirSync(dir).filter((f) => /^w\d+\.json$/.test(f)).sort();
const words = [];
files.forEach((f, i) => {
  const a = Number(f.slice(1, 4));
  const lo = i === 0 ? -1 : a + 1, hi = i === files.length - 1 ? 1e9 : a + 21;
  for (const w of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).words) {
    const s = w.s + a, e = (w.e ?? w.s) + a;
    if (s >= lo && s < hi) words.push({w: w.w, s: +s.toFixed(2), e: +e.toFixed(2)});
  }
});
words.sort((x, y) => x.s - y.s);
fs.writeFileSync(path.join(ep, 'words.json'), JSON.stringify({text: words.map((w) => w.w).join(' '), words}, null, 1));
console.log(`words: ${words.length}`);
console.log(words.map((w) => w.w).join(' '));
