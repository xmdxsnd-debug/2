// Check picture/voice sync on a finished video.
// For every sentence: where it is HEARD (Whisper on the final audio) vs where its shot STARTS (plan),
// and which shot is on screen in the middle of the sentence.
// Usage: node tools/synccheck.mjs episodes/<slug> <heard.json> <planned-sentences.json> <shots.json>
import fs from 'node:fs';
import path from 'node:path';
const [ep, heardF, planF, shotsF] = process.argv.slice(2);
const heard = JSON.parse(fs.readFileSync(path.join(ep, heardF), 'utf8'));
const plan = JSON.parse(fs.readFileSync(path.join(ep, planF), 'utf8'));
const shots = JSON.parse(fs.readFileSync(path.join(ep, shotsF), 'utf8'));
const rows = [];
for (const p of plan) {
  const h = heard.find((x) => x.text === p.text && Math.abs(x.start - p.start) < 8);
  const mid = h ? (h.start + h.end) / 2 : (p.start + p.end) / 2;
  const si = shots.findIndex((s) => mid >= s.start && mid < s.end);
  const own = shots.findIndex((s) => p.n >= s.from && p.n <= s.to);
  rows.push({n: p.n, planned: p.start, heard: h?.start ?? null, offset: h ? +(h.start - p.start).toFixed(2) : null,
    shotOnScreen: si + 1, plannedShot: own + 1, ok: si === own, text: p.text});
}
const bad = rows.filter((r) => !r.ok || r.offset === null || Math.abs(r.offset) > 0.35);
const offs = rows.filter((r) => r.offset !== null).map((r) => r.offset);
console.log(`sentences ${rows.length}, heard ${offs.length}, mean offset ${(offs.reduce((a, b) => a + b, 0) / offs.length).toFixed(2)} s, max |offset| ${Math.max(...offs.map(Math.abs)).toFixed(2)} s`);
console.log(`sentences whose picture is the wrong shot or >0.35 s off: ${bad.length}`);
bad.forEach((r) => console.log(`  #${r.n} planned ${r.planned} heard ${r.heard} (off ${r.offset}) on-screen shot ${r.shotOnScreen} vs planned ${r.plannedShot}: ${r.text}`));
fs.writeFileSync(path.join(ep, 'synccheck.json'), JSON.stringify(rows, null, 1));
