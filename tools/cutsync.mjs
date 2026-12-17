// Detect the real cuts in a rendered video (ffmpeg scene score) and compare each planned shot start with
// the start of its first line in the voice (onset-snapped). Prints every shot: line start, detected cut, gap.
// Usage: node tools/cutsync.mjs <video> episodes/<slug>/<shots.json> episodes/<slug>/<sentences.json>
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
const [video, shotsF, sentF] = process.argv.slice(2);
const shots = JSON.parse(fs.readFileSync(shotsF, 'utf8'));
const S = JSON.parse(fs.readFileSync(sentF, 'utf8'));
// showinfo writes to stderr; spawnSync captures it whatever the exit code
const r = spawnSync('ffmpeg', ['-hide_banner', '-i', video, '-vf', "select='gt(scene,0.12)',showinfo", '-an', '-f', 'null', '-'], {encoding: 'utf8', maxBuffer: 1 << 28});
const log = r.stderr || '';
const cuts = [...log.matchAll(/pts_time:([\d.]+)/g)].map((m) => +m[1]);
let worst = 0, n = 0;
console.log('shot | line starts | cut found | cut - line | first line');
shots.forEach((s, i) => {
  if (i === 0) return;
  const line = S[s.from - 1].start;
  const near = cuts.filter((c) => Math.abs(c - s.start) < 0.7).sort((a, b) => Math.abs(a - s.start) - Math.abs(b - s.start))[0];
  const d = near === undefined ? null : +(near - line).toFixed(2);
  if (d !== null) { worst = Math.max(worst, Math.abs(d)); n++; }
  console.log(`${String(i + 1).padStart(3)} | ${line.toFixed(2).padStart(6)} | ${near === undefined ? '  (soft change / not detected)' : near.toFixed(2).padStart(6)} | ${d === null ? '' : (d >= 0 ? '+' : '') + d.toFixed(2)} | ${S[s.from - 1].text}`);
});
console.log(`detected ${n} of ${shots.length - 1} cuts; worst gap between cut and line start: ${worst.toFixed(2)} s`);
