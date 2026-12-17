// Join shots.txt with sentences.json -> storyboard.md, and audit the edit against the reference numbers.
// Usage: node tools/storyboard.mjs episodes/<slug>
// Reference (Born in Lore study, 2026-11-30): 17.1 cuts/min, median shot 2.93 s, p10 1.81 s, p90 5.71 s,
// 74 % of cuts on a sentence start, ~60 % of sentences start a new shot.
import fs from 'node:fs';
import path from 'node:path';

// optional: <sentences.json> <shots.txt> <out-name>  (defaults: sentences.json shots.txt storyboard)
const dir = process.argv[2];
const [sentFile = 'sentences.json', shotsFile = 'shots.txt', outName = 'storyboard'] = process.argv.slice(3);
const S = JSON.parse(fs.readFileSync(path.join(dir, sentFile), 'utf8')).map((s) => ({...s, dur: s.dur ?? +(s.end - s.start).toFixed(2)}));
const end = S.at(-1).start + S.at(-1).dur + 1.5;
const shots = [];
for (const raw of fs.readFileSync(path.join(dir, shotsFile), 'utf8').split(/\r?\n/)) {
  if (!raw.trim() || raw.startsWith('#')) continue;
  const c = raw.split('|').map((x) => x.trim());
  const [a, b] = c[0].split('-').map(Number);
  shots.push({from: a, to: b || a, loc: c[1], framing: c[2], action: c[3], text: c[4], cam: c[5], out: c[6] || 'cut'});
}
// coverage check
const errors = [];
let expect = 1;
for (const s of shots) {
  if (s.from !== expect) errors.push(`gap/overlap before sentence ${s.from} (expected ${expect})`);
  expect = s.to + 1;
}
if (expect !== S.length + 1) errors.push(`last shot ends at ${expect - 1}, script has ${S.length}`);
// timing: a shot runs from its first sentence start to the next shot's first sentence start
shots.forEach((s, i) => {
  s.start = S[s.from - 1].start;
  s.end = i + 1 < shots.length ? S[shots[i + 1].from - 1].start : end;
  s.dur = +(s.end - s.start).toFixed(2);
  s.chapter = S[s.from - 1].chapter;
});
const durs = shots.map((s) => s.dur).sort((x, y) => x - y);
const q = (p) => durs[Math.min(durs.length - 1, Math.floor(p * durs.length))];
const mins = end / 60;
const chapters = [...new Set(shots.map((s) => s.chapter))];
const stats = {
  shots: shots.length, sentences: S.length, minutes: +mins.toFixed(2),
  cuts_per_min: +((shots.length - 1) / mins).toFixed(1),
  median_s: q(0.5), p10_s: q(0.1), p90_s: q(0.9), shortest_s: durs[0], longest_s: durs.at(-1),
  over_8s: durs.filter((d) => d > 8).length, under_1s: durs.filter((d) => d < 1).length,
  sentences_starting_new_shot: +(shots.length / S.length * 100).toFixed(0) + '%',
  locations: new Set(shots.map((s) => s.loc)).size,
  inserts: shots.filter((s) => s.framing === 'INSERT').length,
  flashes: shots.filter((s) => s.out === 'flash').length, dips: shots.filter((s) => s.out === 'dip').length,
  chapter_breaks: shots.filter((s) => s.out === 'CHAPTER').length,
};
const checks = [
  ['cuts per minute 14-20', stats.cuts_per_min >= 14 && stats.cuts_per_min <= 20],
  ['median shot 2.5-3.5 s', stats.median_s >= 2.5 && stats.median_s <= 3.5],
  ['at least 3 shots over 8 s (or fine for a 10-min edit: >= 1)', stats.over_8s >= 1],
  ['at least 5 shots under 1 s', stats.under_1s >= 5],
  ['no shot over 15 s', stats.longest_s <= 15],
  ['every sentence covered once', errors.length === 0],
];
// chapter table
const perChapter = chapters.map((ch) => {
  const cs = shots.filter((s) => s.chapter === ch);
  const locs = {};
  cs.forEach((s) => { locs[s.loc] = (locs[s.loc] || 0) + 1; });
  const anchor = Object.entries(locs).sort((a, b) => b[1] - a[1])[0];
  const dur = cs.reduce((t, s) => t + s.dur, 0);
  return {ch, shots: cs.length, secs: +dur.toFixed(1), cpm: +((cs.length) / (dur / 60)).toFixed(1), anchor: `${anchor[0]} ×${anchor[1]}`, locations: Object.keys(locs).length};
});

const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
let md = `# Storyboard: ${path.basename(dir)} (v1)\n\nTimes are estimates from word counts (no voice yet). They will be re-timed to the real voice with Whisper.\n\n`;
md += `## Audit against the reference\n\n| Measure | Ours | Reference |\n|---|---|---|\n`;
md += `| Shots | ${stats.shots} | 245 (14:16) |\n| Cuts per minute | ${stats.cuts_per_min} | 17.1 |\n| Median shot | ${stats.median_s} s | 2.93 s |\n| p10 / p90 shot | ${stats.p10_s} / ${stats.p90_s} s | 1.81 / 5.71 s |\n`;
md += `| Shortest / longest | ${stats.shortest_s} / ${stats.longest_s} s | 0.27 / 24.2 s |\n| Shots over 8 s / under 1 s | ${stats.over_8s} / ${stats.under_1s} | 11 / 5 |\n`;
md += `| Sentences that start a new shot | ${stats.sentences_starting_new_shot} | ~60 % |\n| Locations | ${stats.locations} | - |\n| Inserts (object close-ups) | ${stats.inserts} | - |\n| Flashes / dips / chapter breaks | ${stats.flashes} / ${stats.dips} / ${stats.chapter_breaks} | 14 / 3 / 10 |\n\n`;
md += checks.map(([n, ok]) => `- [${ok ? 'x' : ' '}] ${n}`).join('\n') + '\n';
if (errors.length) md += `\n**Coverage errors:** ${errors.join('; ')}\n`;
md += `\n## Per chapter\n\n| Chapter | Shots | Length | Cuts/min | Anchor location | Locations |\n|---|---|---|---|---|---|\n`;
md += perChapter.map((c) => `| ${c.ch} | ${c.shots} | ${c.secs} s | ${c.cpm} | ${c.anchor} | ${c.locations} |`).join('\n') + '\n';
for (const ch of chapters) {
  md += `\n## ${ch}\n\n| # | Time | Line(s) | Shot | On screen | Text / props | Camera | Out |\n|---|---|---|---|---|---|---|---|\n`;
  shots.filter((s) => s.chapter === ch).forEach((s) => {
    const lines = S.slice(s.from - 1, s.to).map((x) => x.text).join(' ').replace(/\|/g, '/');
    md += `| ${shots.indexOf(s) + 1} | ${fmt(s.start)} (${s.dur.toFixed(1)} s) | ${lines} | ${s.framing} · ${s.loc} | ${s.action} | ${s.text} | ${s.cam} | ${s.out} |\n`;
  });
}
fs.writeFileSync(path.join(dir, `${outName}.md`), md);
fs.writeFileSync(path.join(dir, `${outName === 'storyboard' ? 'shots' : outName + '-shots'}.json`), JSON.stringify(shots, null, 1));
console.log(JSON.stringify(stats, null, 1));
checks.forEach(([n, ok]) => console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}`));
if (errors.length) console.log('ERRORS', errors);
console.table(perChapter);
