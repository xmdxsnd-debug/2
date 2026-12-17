import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {INK} from '../rig/types';

export const FPS = 30;
export const W = 1920, H = 1080;
export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = '"Segoe UI", Arial, sans-serif';
export const ACCENT = '#e8b04a'; // our own warm amber accent (labels, map line glow, end card)

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
// Reference camera moves start at ~0.44x and end at ~0.16x of the middle speed: soft in, very soft out.
// Mix of linear and smoothstep: never fully stops at either end (a pure smoothstep freezes the start
// and end of every shot - a measured failure in the earlier flat-2d project).
export const easeCam = (t: number) => {
  t = clamp01(t);
  return 0.35 * t + 0.65 * t * t * (3 - 2 * t);
};
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export interface Cam { x: number; y: number; z: number } // centre of view in world px, zoom
export const CENTER: Cam = {x: W / 2, y: H / 2, z: 1};

// World is authored at 1920x1080; the camera looks at (x,y) with zoom z.
export const Camera: React.FC<{cam: Cam; children: React.ReactNode; shake?: number; f?: number}> = ({cam, children, shake = 0, f = 0}) => {
  const sx = shake ? Math.sin(f * 1.7) * shake + Math.sin(f * 4.3) * shake * 0.4 : 0;
  const sy = shake ? Math.cos(f * 2.1) * shake * 0.7 : 0;
  const tx = W / 2 - cam.x * cam.z + sx, ty = H / 2 - cam.y * cam.z + sy;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <g transform={`translate(${tx},${ty}) scale(${cam.z})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

export const camAt = (from: Cam, to: Cam, t: number): Cam => {
  const e = easeCam(t);
  return {x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e), z: lerp(from.z, to.z, e)};
};

// ---------- overlays (screen space) ----------
export const Grain: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={W} height={H}>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} /><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.07 0" /></filter>
      <rect width={W} height={H} filter="url(#grain)" />
      <defs><radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#14060f" stopOpacity={0.55} /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#vig)" />
    </svg>
  </AbsoluteFill>
);

export const CornerTag: React.FC<{text: string; f: number}> = ({text, f}) => {
  const o = interpolate(f, [4, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 64, bottom: 56, opacity: o, transform: `translateY(${(1 - o) * 10}px)`,
      fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: '#f4ecdc',
      textShadow: '0 2px 0 #1c1216, 0 0 12px rgba(0,0,0,0.6)'}}>{text}</div>
  );
};

// White bold name with an ink outline and a hand-drawn arrow towards (ax, ay) in screen px.
export const NameLabel: React.FC<{text: string; x: number; y: number; ax: number; ay: number; f: number}> = ({text, x, y, ax, ay, f}) => {
  const o = interpolate(f, [2, 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const s = interpolate(f, [2, 7, 10], [0.6, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const mx = (x + ax) / 2 + 30, my = (y + ay) / 2 - 10;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: o}}>
      <svg width={W} height={H}>
        <path d={`M ${x},${y + 18} Q ${mx},${my} ${ax},${ay}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d={`M ${x},${y + 18} Q ${mx},${my} ${ax},${ay}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        <g transform={`translate(${x},${y}) scale(${s})`}>
          <text textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={46} letterSpacing={2} stroke={INK} strokeWidth={10} strokeLinejoin="round" fill={INK}>{text}</text>
          <text textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={46} letterSpacing={2} fill="#fff">{text}</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Flash: rises over 3 frames, holds 4, recovers over 15 (measured on the reference chapter break).
export const flashAmount = (fromEnd: number) => {
  if (fromEnd > 3 || fromEnd < -19) return 0;
  if (fromEnd >= 0) return 1 - fromEnd / 3;
  if (fromEnd >= -4) return 1;
  return 1 + (fromEnd + 4) / 15;
};
export const Flash: React.FC<{a: number}> = ({a}) => a > 0 ? <AbsoluteFill style={{background: '#fffaf0', opacity: a}} /> : null;
export const Black: React.FC<{a: number}> = ({a}) => a > 0 ? <AbsoluteFill style={{background: '#0b0709', opacity: a}} /> : null;

// Chapter card: our own design. Small amber numeral, serif title, a thin rule.
export const ChapterCard: React.FC<{num: string; title: string; f: number; total: number}> = ({num, title, f, total}) => {
  const o = interpolate(f, [0, 8, total - 8, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rule = interpolate(f, [4, 20], [0, 220], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#0b0709', alignItems: 'center', justifyContent: 'center', opacity: 1}}>
      <div style={{opacity: o, textAlign: 'center'}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: 10, color: ACCENT}}>{num}</div>
        <div style={{height: 2, width: rule, background: ACCENT, margin: '18px auto', opacity: 0.7}} />
        <div style={{fontFamily: SERIF, fontSize: 64, color: '#efe6d6', letterSpacing: 1}}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};

// idle life for any character: breathing bob, blinks, a talking mouth
export const life = (f: number, seed = 0) => ({
  bob: Math.sin((f + seed * 17) / FPS * Math.PI * 2 / 2.6) * 3,
  blink: ((f + seed * 41) % 110) < 4 ? 1 : 0,
});
export const talk = (f: number, seed = 0) => clamp01(0.45 + 0.4 * Math.sin(f * 0.9 + seed) * Math.sin(f * 0.37 + seed * 2));
