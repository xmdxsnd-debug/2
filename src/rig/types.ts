// Flat-cartoon rig for the life-story channel. All art in code.
// Units: an adult man is ~1010 units tall, ground at y=0, up is negative y.
export type View = 'front' | 'threequarter' | 'back';
export type Expression = 'neutral' | 'halfsmile' | 'angry' | 'shocked' | 'sad' | 'grit';
export type HandShape = 'relaxed' | 'open' | 'fist' | 'point' | 'hold';
export type FaceShape = 'man' | 'woman' | 'kid';
export type HairStyle = 'short' | 'ponytail' | 'bun' | 'braid' | 'curly' | 'buzz' | 'receding';
export type Hat = {kind: 'cap' | 'beanie' | 'helmet' | 'surgical'; color: string};

export interface Build {
  s: number;     // overall body scale (height)
  w: number;     // extra width factor on the body
  head: number;  // head scale (1 = adult man)
  waist?: number; // 0..1 how much the torso narrows at the waist (women)
}
export const MAN: Build = {s: 1, w: 1, head: 1};
export const WOMAN: Build = {s: 0.9, w: 0.84, head: 0.98, waist: 0.45};

export interface Top {
  kind: 'plaid' | 'solid';
  base: string;
  band?: string;
  line?: string;
  open: boolean;       // open front showing `inner`
  sleeve: 'rolled' | 'long' | 'short';
  collar?: boolean;
  hood?: boolean;
}

export interface Look {
  id: string;
  name: string;
  stage: string;
  build: Build;
  face: FaceShape;
  skin: string;
  skinShade: string;
  hairStyle: HairStyle;
  hair: string;
  hairGrey?: string;
  beard?: 'none' | 'stubble' | 'full';
  beardColor?: string;
  wrinkles: 0 | 1 | 2;
  freckles?: boolean;
  iris: string;
  top: Top;
  inner?: string;        // shirt/tee seen through an open top
  undersleeve?: string;  // long sleeves under a short-sleeve top
  pants: string;
  shoes: 'boots' | 'sneakers';
  shoeColor: string;
  belt?: string;
  watch?: {strap: string; cracked: boolean};
  backpack?: string;
  tattoo?: boolean;      // fern tattoo on the right forearm
  hat?: Hat;
  mask?: 'gas' | 'surgical';
  vest?: {color: string; kind: 'quilted' | 'tool' | 'tactical'};
  torn?: boolean;
  infected?: 'runner' | 'clicker';
  extra?: boolean;       // background extra: smaller sheet title
}

export interface Pose {
  // degrees, 0 = hanging straight down; positive swings the limb away from the body
  lArm: number; lElbow: number; rArm: number; rElbow: number;
  lLeg: number; rLeg: number; lKnee: number; rKnee: number;
  lHand: HandShape; rHand: HandShape;
  headTilt: number;
}

export const IDLE: Pose = {
  lArm: 7, lElbow: -6, rArm: 7, rElbow: -6, lLeg: 3, rLeg: 3, lKnee: 0, rKnee: 0,
  lHand: 'relaxed', rHand: 'relaxed', headTilt: 0,
};

export const INK = '#1c1216';
export const SHADE = 'rgba(46,18,40,0.24)'; // the one cel-shadow tone, multiplied over any fill
