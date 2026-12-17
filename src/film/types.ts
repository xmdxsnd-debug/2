import type React from 'react';
import type {Cam} from './engine';

export interface ShotCtx {
  f: number;        // frame inside the shot
  d: number;        // shot length in frames (including any chapter gap)
  t: number;        // f / d
  at: (n: number) => number; // frame (inside this shot) where sentence n starts
  word: (n: number, w: string) => number; // frame (inside this shot) where word w of sentence n is heard
  body: number;     // frames before a chapter break starts (= d when there is none)
}
export interface ShotOut {
  world: React.ReactNode;           // drawn in world px (1920x1080 authoring space)
  cam?: Cam;                        // camera for this frame (default: centre)
  shake?: number;
  screen?: React.ReactNode;         // labels, tags, cards in screen px
  dark?: boolean;                   // night shot (stronger vignette)
}
export type ShotFn = (c: ShotCtx) => ShotOut;
