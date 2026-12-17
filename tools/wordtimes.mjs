// Word times on the edited (gapped) voice timeline, anchored to the onset-snapped sentence starts.
// word time = snapped sentence start + (Whisper word start - Whisper sentence start)
// Usage: node tools/wordtimes.mjs episodes/<slug> <words.json> <snapped-sentences.json> <out.json>
import fs from 'node:fs';
import path from 'node:path';
const [ep, wordsF, sentF, outF] = process.argv.slice(2);
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const W = JSON.parse(fs.readFileSync(path.join(ep, wordsF), 'utf8')).words;
const S = JSON.parse(fs.readFileSync(path.join(ep, sentF), 'utf8'));
const out = [];
let wi = 0;
for (const s of S) {
  const toks = s.text.split(/\s+/).map(norm).filter(Boolean);
  // match first, then anchor on the FIRST word actually found (a dropped first word, e.g. "A", broke this on 2026-11-30)
  let k = wi; const hits = [];
  for (const t of toks) {
    let hit = -1;
    for (let j = k; j < Math.min(W.length, k + 5); j++) if (norm(W[j].w) === t || norm(W[j].w).replace(/'/g, '') === t.replace(/'/g, '')) { hit = j; break; }
    if (hit >= 0) { hits.push([t, hit]); k = hit + 1; }
  }
  if (hits.length) {
    const firstTok = toks.indexOf(hits[0][0]);
    // raw Whisper time of the first found word, relative to the sentence's raw start (= that word if it is the first token)
    const raw0 = W[hits[0][1]].s;
    const lead = firstTok === 0 ? 0 : 0.25 * firstTok; // missing leading words: assume ~0.25 s each
    for (const [t, j] of hits) out.push({n: s.n, w: t, t: +(s.start + lead + (W[j].s - raw0)).toFixed(2)});
  }
  wi = k;
}
fs.writeFileSync(path.join(ep, outF), JSON.stringify(out, null, 1));
console.log(`words placed: ${out.length}`);
