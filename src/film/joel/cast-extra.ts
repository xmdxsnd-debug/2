import {JOEL_2013, JOEL_KID, SARAH, TOMMY_KID} from '../../rig/cast';
import type {Look, Pose} from '../../rig/types';

export const JOEL_20: Look = {...JOEL_2013, id: 'joel20', beard: 'none'};
export const JOEL_BUILDER: Look = {...JOEL_2013, id: 'joelbuild', hat: {kind: 'helmet', color: '#e8b830'}, watch: undefined};
export const SARAH_5: Look = {...SARAH, id: 'sarah5', build: {s: 0.5, w: 1.3, head: 1.3}, top: {kind: 'solid', base: '#e08aa0', open: false, sleeve: 'short'}};
export const BIG_KID: Look = {...JOEL_KID, id: 'bigkid', build: {s: 0.6, w: 1.7, head: 1.4}, hair: '#c9a060', skin: '#e3b08e', skinShade: '#c49072',
  top: {kind: 'solid', base: '#4a6aa0', open: false, sleeve: 'short'}};
export {JOEL_KID, TOMMY_KID};

// simple front-view walk: body bob comes from the caller; arms swing a little, legs alternate
export const walk = (f: number, speed = 1): Partial<Pose> => {
  const s = Math.sin(f * 0.42 * speed);
  return {lArm: 8 + s * 10, rArm: 8 - s * 10, lElbow: -10 - Math.max(0, s) * 20, rElbow: -10 - Math.max(0, -s) * 20, lLeg: 3 + s * 5, rLeg: 3 - s * 5};
};
export const walkBob = (f: number, speed = 1) => -Math.abs(Math.sin(f * 0.42 * speed)) * 10;
export const CRADLE: Partial<Pose> = {lArm: 18, rArm: 18, lElbow: -112, rElbow: -112, lHand: 'hold', rHand: 'hold'};
export const PUSH: Partial<Pose> = {lArm: 70, rArm: 70, lElbow: -30, rElbow: -30, lHand: 'open', rHand: 'open'};
