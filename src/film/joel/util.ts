import {H, W, clamp01, easeCam, lerp, type Cam} from '../engine';

export const cam = (x: number, y: number, z: number): Cam => ({x, y, z});
export const mix = (a: Cam, b: Cam, t: number): Cam => {
  const e = easeCam(t);
  return {x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), z: lerp(a.z, b.z, e)};
};
export const sx = (wx: number, c: Cam) => W / 2 + (wx - c.x) * c.z;
export const sy = (wy: number, c: Cam) => H / 2 + (wy - c.y) * c.z;
// 0 before frame a, 1 after frame a+len, eased in between
export const step = (f: number, a: number, len = 12) => {
  const t = clamp01((f - a) / len);
  return 1 - Math.pow(1 - t, 3);
};
export {lerp, clamp01};
