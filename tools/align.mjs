// Align the script's sentences to Whisper word times.
// Usage: node tools/align.mjs episodes/<slug> <script.txt> <out.json>
// Splits the script into sentences, walks the Whisper words in order and gives each sentence the start of
// its first matched word and the end of its last. Sentences the voice never reached are dropped (and listed).
import fs from 'node:fs';
import path from 'node:path';
const [ep, scriptName, outName] = process.argv.slice(2);
const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\btwenty\b/g, '20').replace(/\bthirty-two\b|\bthirty two\b/g, '32')
  .replace(/neighbours/g, 'neighbors').replace(/neighbour/g, 'neighbor').split(/\s+/).filter(Boolean);
const W = JSON.parse(fs.readFileSync(path.join(ep, 'words.json'), 'utf8')).words.map((w) => ({...w, n: norm(w.w).join(' ')}));
const text = fs.readFileSync(path.join(ep, scriptName), 'utf8');
const sents = text.replace(/\r/g, '').split(/\n\s*\n/).flatMap((para, pi) =>
  (para.trim().match(/[^.?!]+[.?!]+["”]?|[^.?!]+$/g) || []).map((s) => ({text: s.trim(), para: pi})));
let wi = 0;
const out = [], missing = [];
sents.forEach((s, i) => {
  const toks = norm(s.text);
  let first = -1, last = -1, k = wi;
  for (const t of toks) {
    let found = -1;
    for (let j = k; j < Math.min(W.length, k + 6); j++) { if (W[j].n === t || W[j].n.replace(/'/g, '') === t.replace(/'/g, '')) { found = j; break; } }
    if (found >= 0) { if (first < 0) first = found; last = found; k = found + 1; }
  }
  if (first < 0) { missing.push(s.text); return; }
  wi = last + 1;
  out.push({n: out.length + 1, para: s.para, text: s.text, start: W[first].s, end: W[last].e, words: toks.length});
});
fs.writeFileSync(path.join(ep, outName), JSON.stringify(out, null, 1));
out.forEach((s) => console.log(`${String(s.n).padStart(3)} ${s.start.toFixed(2).padStart(6)}-${s.end.toFixed(2).padStart(6)} p${s.para} ${s.text}`));
if (missing.length) console.log('NOT IN THE VOICE:', missing.length, 'sentences, first:', missing[0]);
