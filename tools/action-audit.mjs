// Audit in-shot actions against their words. Each action is defined the way the code times it NOW
// (shot + frame offset, or sentence start + frames), and compared with the word it should land on.
// Usage: node tools/action-audit.mjs episodes/<slug>
import fs from 'node:fs';
import path from 'node:path';
const ep = process.argv[2];
const shots = JSON.parse(fs.readFileSync(path.join(ep, 'storyboard-v2-shots.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ep, 'v2-snapped.json'), 'utf8'));
const W = JSON.parse(fs.readFileSync(path.join(ep, 'v2-words.json'), 'utf8'));
const shotStart = (i) => shots[i - 1].start;
const sent = (n) => S[n - 1].start;
const word = (n, w) => (W.find((x) => x.n === n && x.w === w) || {t: NaN}).t;
const F = 1 / 30;
// [action, current time, sentence, word]
const A = [
  ['watch date flips 25 > 26', shotStart(1) + 70 * F, 1, 'birthday'],
  ['revolver slides onto the table', sent(2), 2, 'guns'],
  ['wall + barbed-wire shadow falls', sent(2) + 20 * F, 2, 'walls'],
  ['watch glass cracks', sent(2) + 62 * F, 2, 'walls'],
  ['infected silhouette in the window', sent(5), 5, 'infected'],
  ['hand closes into a fist', sent(6) + 6 * F, 6, 'choice'],
  ['gun drawing goes grey', sent(8), 8, 'gun'],
  ['beard drawing goes grey', sent(9), 9, 'beard'],
  ['scar drawing goes grey', sent(10), 10, 'scars'],
  ['TOMMY name label', sent(14), 14, 'tommy'],
  ['brothers shove the big kid', sent(16) + 6 * F, 16, 'fights'],
  ['baseball flies at the window', sent(17), 17, 'trouble'],
  ['SARAH name label', sent(20), 20, 'sarah'],
  ['pay stub slides in', sent(24), 24, 'money'],
  ['headlights sweep, she smiles', shotStart(13) + (shots[12].end - 2.7 - shots[12].start) * 0.45, 27, 'waits'],
  ['26 gets circled on the calendar', shotStart(14) + 10 * F, 28, 'september'],
  ['camera tilts down to the "32" cupcake', shotStart(14) + 0.15 * (shots[13].end - shots[13].start), 29, 'thirty-two'],
  ['gift box opens', sent(33) - 4 * F, 33, 'watch'],
  ['watch clicks shut on the wrist', shotStart(18) + 6 * F, 35, 'on'],
  ['she falls asleep on his shoulder', shotStart(19) + 20 * F, 37, 'asleep'],
  ['Joel answers the phone', sent(39), 39, 'tommy'],
  ['fungus covers the brain', sent(45), 45, 'over'],
  ['back door glass smashes', shotStart(23) + 4 * F, 46, 'smashes'],
  ['muzzle flash', shotStart(24), 47, 'shoot'],
];
let md = '| Action | Word | Word heard at | Action now at | Off by |\n|---|---|---|---|---|\n';
const rows = A.map(([a, t, n, w]) => {
  const wt = word(n, w);
  const d = +(t - wt).toFixed(2);
  return {a, w, wt, t: +t.toFixed(2), d};
});
rows.forEach((r) => { md += `| ${r.a} | "${r.w}" | ${r.wt.toFixed(2)} s | ${r.t.toFixed(2)} s | ${r.d > 0 ? '+' : ''}${r.d.toFixed(2)} s ${Math.abs(r.d) > 0.25 ? (r.d < 0 ? '**early**' : '**late**') : 'ok'} |\n`; });
fs.writeFileSync(path.join(ep, 'action-audit.md'), md);
console.log(md);
console.log(`off by more than 0.25 s: ${rows.filter((r) => Math.abs(r.d) > 0.25).length} of ${rows.length}`);
