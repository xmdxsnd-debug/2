// Open a silent gap in the voice before each chapter (for the chapter card) and shift the sentence times.
// Usage: node tools/chapter-gaps.mjs episodes/<slug> <voice> <sentences.json> <out-prefix> <chapters.json>
// chapters.json: [[paraIndex, "CHAPTER NAME"], ...] - a paragraph that starts a chapter gets a 2.7 s gap before it.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const [epArg, voice, sentFile, prefix, chFile] = process.argv.slice(2);
const ep = path.resolve(epArg); // absolute: the ffmpeg concat list resolves paths relative to itself
const GAP = 2.7;
const S = JSON.parse(fs.readFileSync(path.join(ep, sentFile), 'utf8'));
const chapters = JSON.parse(fs.readFileSync(path.join(ep, chFile), 'utf8'));
const chapterOf = (p) => [...chapters].reverse().find(([pi]) => p >= pi)?.[1] ?? '';
const breaks = chapters.slice(1).map(([pi]) => S.find((s) => s.para === pi)).filter(Boolean);
// cut point: middle of the pause before the chapter's first sentence
const cuts = breaks.map((b) => { const prev = S[S.indexOf(b) - 1]; return +((prev.end + b.start) / 2).toFixed(3); });
const segs = [];
let t = 0;
for (const c of [...cuts, null]) {
  const a = t, b = c;
  const f = path.join(ep, `${prefix}-seg${segs.length}.wav`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(ep, voice), '-ss', String(a), ...(b ? ['-to', String(b)] : []), '-ar', '48000', '-ac', '2', f]);
  segs.push(f);
  t = c ?? 0;
}
const sil = path.join(ep, `${prefix}-gap.wav`);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', String(GAP), sil]);
const list = segs.flatMap((s, i) => i < segs.length - 1 ? [s, sil] : [s]);
fs.writeFileSync(path.join(ep, `${prefix}-list.txt`), list.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(ep, `${prefix}-list.txt`), '-c', 'pcm_s16le', path.join(ep, `${prefix}.wav`)]);
const out = S.map((s) => {
  const shift = cuts.filter((c) => s.start > c).length * GAP;
  return {...s, chapter: chapterOf(s.para), start: +(s.start + shift).toFixed(2), end: +(s.end + shift).toFixed(2)};
});
fs.writeFileSync(path.join(ep, `${prefix}-sentences.json`), JSON.stringify(out, null, 1));
for (const f of [...segs, sil, path.join(ep, `${prefix}-list.txt`)]) fs.unlinkSync(f);
console.log(`gaps at ${cuts.join(', ')} s; voice ${prefix}.wav; ${out.length} sentences; last ends ${out.at(-1).end} s`);
