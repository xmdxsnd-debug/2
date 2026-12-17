import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Black, Camera, CENTER, ChapterCard, FPS, Flash, Grain, flashAmount} from './engine';
import type {ShotFn} from './types';

export interface ShotRow { from: number; to: number; loc: string; out: string; start: number; end: number; chapter: string }
export interface SentenceRow { n: number; start: number }
export interface WordRow { n: number; w: string; t: number }

const GAP = Math.round(2.7 * FPS); // chapter break length (measured on the reference)

const ShotView: React.FC<{fn: ShotFn; row: ShotRow; next?: ShotRow; prevOut?: string; sentences: SentenceRow[]; words: WordRow[]; d: number; s0: number}> = ({fn, row, next, prevOut, sentences, words, d, s0}) => {
  const f = useCurrentFrame();
  const chapter = row.out === 'CHAPTER';
  const body = chapter ? Math.max(30, d - GAP) : d;
  const fBody = Math.min(f, body - 1);
  const at = (n: number) => Math.round((sentences[n - 1].start - row.start) * FPS);
  const word = (n: number, w: string) => {
    const hit = words.find((x) => x.n === n && x.w === w.toLowerCase());
    if (!hit) throw new Error(`word "${w}" not found in sentence ${n}`);
    return Math.round((hit.t - row.start) * FPS);
  };
  const out = fn({f: fBody, d, t: fBody / body, at, word, body});
  const fromEnd = body - 1 - f; // frames left before the shot's picture ends
  // transitions
  let flash = 0, black = 0;
  if (row.out === 'flash' || chapter) flash = Math.max(flash, flashAmount(fromEnd));
  if (prevOut === 'flash' || prevOut === 'CHAPTER') flash = Math.max(flash, flashAmount(-(f + 1) - 4 + 0) * (f < 19 ? 1 : 0));
  if (row.out === 'dip') black = Math.max(black, Math.max(0, 1 - fromEnd / 10));
  if (prevOut === 'dip') black = Math.max(black, Math.max(0, 1 - f / 8));
  if (prevOut === 'CHAPTER') black = Math.max(black, Math.max(0, 1 - f / 10));
  const whip = row.out === 'whip' && fromEnd < 6 ? (6 - fromEnd) / 6 : 0;
  const cam = out.cam ?? CENTER;
  const cardTitle = next?.chapter.split(' · ');
  return (
    <AbsoluteFill style={{background: '#0b0709'}}>
      {/* grade: the reference is dark and contrasty (luma 0.31, contrast 0.62, 37 % dark frames). Night shots go
          darker with stronger contrast so lamps and windows pop; day shots get a lighter lift. */}
      <AbsoluteFill style={{
        // pass 2 (measured): pass 1 overshot to 52 % dark frames and saturation 0.52 (ref 37 %, 0.39)
        // pass 3: pass 2 measured 50 % dark frames, saturation 0.48 (ref 37 %, 0.39) -> a touch lighter, less colour
        // pass 4 (user: "too dark, looks black"): lift night scenes, keep some contrast
        filter: [out.dark ? 'brightness(1.12) contrast(1.28) saturate(0.92)' : 'brightness(1.04) contrast(1.16) saturate(0.92)', whip ? `blur(${whip * 14}px)` : ''].join(' '),
        transform: whip ? `translateX(${-whip * 260}px)` : undefined}}>
        <Camera cam={cam} shake={out.shake} f={f}>{out.world}</Camera>
        {out.screen}
      </AbsoluteFill>
      <Grain f={f} />
      <Flash a={flash} />
      <Black a={black} />
      {chapter && f >= body + 14 && (
        <AbsoluteFill><ChapterCard num={cardTitle?.[1] ? cardTitle[0] : ''} title={cardTitle?.[1] ?? cardTitle?.[0] ?? ''} f={f - body - 14} total={d - body - 14} /></AbsoluteFill>
      )}
      {chapter && f >= body && f < body + 14 && <Black a={Math.min(1, (f - body) / 10)} />}
    </AbsoluteFill>
  );
};

export const Film: React.FC<{shots: ShotRow[]; sentences: SentenceRow[]; words?: WordRow[]; fns: ShotFn[]}> = ({shots, sentences, words = [], fns}) => {
  const n = Math.min(shots.length, fns.length);
  return (
    <AbsoluteFill style={{background: '#0b0709'}}>
      {shots.slice(0, n).map((row, i) => {
        const from = Math.round(row.start * FPS);
        const d = Math.max(1, Math.round(row.end * FPS) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={d}>
            <ShotView fn={fns[i]} row={row} next={shots[i + 1]} prevOut={shots[i - 1]?.out} sentences={sentences} words={words} d={d} s0={from} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const filmLength = (shots: ShotRow[], n: number) => Math.round(shots[Math.min(n, shots.length) - 1].end * FPS);
