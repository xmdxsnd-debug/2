import React from 'react';
import {INK, SHADE} from '../rig/types';
import {st} from './kit';

// ---------- textures (patterns) ----------
// Call <Textures p="x" /> once per shot, then use fill={`url(#x-wall1)`} etc.
export const Textures: React.FC<{p: string}> = ({p}) => (
  <defs>
    {/* pass 2: motifs get an ink edge and stronger value steps so they read as detail (edge density target 0.089) */}
    <pattern id={`${p}-wallpaper`} width={60} height={80} patternUnits="userSpaceOnUse">
      <rect width={60} height={80} fill="#8a5a4a" />
      <path d="M 30,6 L 44,40 L 30,74 L 16,40 Z" fill="#6a3a2e" stroke="#4a2420" strokeWidth={1.5} />
      <path d="M 30,18 L 37,40 L 30,62 L 23,40 Z" fill="#9a6a54" />
      <circle cx={30} cy={40} r={4} fill="#d8a070" stroke="#4a2420" strokeWidth={1} /><circle cx={0} cy={0} r={4} fill="#d8a070" /><circle cx={60} cy={0} r={4} fill="#d8a070" />
      <circle cx={0} cy={80} r={4} fill="#d8a070" /><circle cx={60} cy={80} r={4} fill="#d8a070" />
    </pattern>
    <pattern id={`${p}-wallpaper2`} width={48} height={48} patternUnits="userSpaceOnUse">
      <rect width={48} height={48} fill="#6a7a8a" />
      <rect x={0} width={6} height={48} fill="#4a5a6a" /><rect x={24} width={2} height={48} fill="#9aaab8" />
      <circle cx={14} cy={14} r={4} fill="#a8b8c4" stroke="#3a4a5a" strokeWidth={1} /><circle cx={38} cy={38} r={4} fill="#a8b8c4" stroke="#3a4a5a" strokeWidth={1} />
    </pattern>
    <pattern id={`${p}-kidwall`} width={80} height={80} patternUnits="userSpaceOnUse">
      <rect width={80} height={80} fill="#5a7a96" />
      <path d="M 20,20 l 4,8 l 9,1 l -7,6 l 2,9 l -8,-5 l -8,5 l 2,-9 l -7,-6 l 9,-1 Z" fill="#a8c4da" stroke="#3a5a76" strokeWidth={1.2} />
      <circle cx={60} cy={60} r={5} fill="#a8c4da" stroke="#3a5a76" strokeWidth={1} />
    </pattern>
    <pattern id={`${p}-brick`} width={120} height={60} patternUnits="userSpaceOnUse">
      <rect width={120} height={60} fill="#3a1c18" />
      <rect x={3} y={3} width={54} height={24} fill="#9a4e3a" /><rect x={63} y={3} width={54} height={24} fill="#7e3e30" />
      <rect x={-27} y={33} width={54} height={24} fill="#8a4434" /><rect x={33} y={33} width={54} height={24} fill="#a2563e" /><rect x={93} y={33} width={54} height={24} fill="#743628" />
      <path d="M 8,8 l 14,0 M 70,10 l 10,0 M 40,40 l 16,0" stroke="#c87a5a" strokeWidth={2} />
    </pattern>
    <pattern id={`${p}-planks`} width={240} height={50} patternUnits="userSpaceOnUse">
      <rect width={240} height={50} fill="#6a4630" />
      <rect y={0} width={240} height={3} fill="#2a160c" /><rect x={160} y={0} width={3} height={50} fill="#2a160c" />
      <path d="M 10,18 q 40,-6 80,0 t 80,0" fill="none" stroke="#3e2416" strokeWidth={2.5} />
      <path d="M 30,36 q 30,4 60,0" fill="none" stroke="#8a6040" strokeWidth={2.5} />
      <circle cx={200} cy={26} r={4} fill="#3e2416" />
    </pattern>
    <pattern id={`${p}-wood`} width={300} height={40} patternUnits="userSpaceOnUse">
      <rect width={300} height={40} fill="#7a4e30" />
      <path d="M 0,10 q 75,-8 150,0 t 150,0 M 0,26 q 60,6 120,0 t 180,0" fill="none" stroke="#4a2a16" strokeWidth={3} />
      <path d="M 0,18 q 50,4 100,0 t 200,0" fill="none" stroke="#9a6a44" strokeWidth={2} />
      <ellipse cx={210} cy={20} rx={14} ry={5} fill="none" stroke="#3e2210" strokeWidth={2.5} />
    </pattern>
    <pattern id={`${p}-tile`} width={60} height={60} patternUnits="userSpaceOnUse">
      <rect width={60} height={60} fill="#d4ccba" /><rect width={30} height={30} fill="#9a9080" /><rect x={30} y={30} width={30} height={30} fill="#9a9080" />
      <path d="M 0,0 L 60,0 M 0,30 L 60,30 M 0,0 L 0,60 M 30,0 L 30,60" stroke="#6a6254" strokeWidth={1.5} />
    </pattern>
    <pattern id={`${p}-rug`} width={40} height={40} patternUnits="userSpaceOnUse">
      <rect width={40} height={40} fill="#7a2e2a" /><path d="M 20,4 L 36,20 L 20,36 L 4,20 Z" fill="#8e3c32" /><circle cx={20} cy={20} r={4} fill="#c08a4a" />
    </pattern>
    <filter id={`${p}-blur`}><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
);

// ---------- light ----------
// Warm light added on top (screen blend) - makes a dark room feel lit by its lamps.
// pass 3: lamps brighter (x1.3) so night scenes have real highlights (contrast target 0.62)
export const Glow: React.FC<{x: number; y: number; r: number; color?: string; o?: number; id: string; sx?: number}> = ({x, y, r, color = '#ffb85a', o: o0 = 0.55, id, sx = 1}) => { const o = Math.min(1, o0 * 1.3); return (
  <g style={{mixBlendMode: 'screen'}}>
    <defs><radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={o} /><stop offset="0.5" stopColor={color} stopOpacity={o * 0.35} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={r * sx} ry={r} fill={`url(#${id})`} />
  </g>
); };
// Night grade: darken everything with a cool multiply, keep the lamp pools.
// pass 4: the user found night scenes too black, so every night overlay is 55 % as strong as authored
export const NightGrade: React.FC<{o?: number; color?: string}> = ({o = 0.45, color = '#1a1030'}) => (
  <rect x={-2000} y={-2000} width={8000} height={8000} fill={color} opacity={o * 0.55} style={{mixBlendMode: 'multiply'}} />
);

// ---------- furniture & props ----------
export const Lamp: React.FC<{x: number; y: number; on?: boolean; id: string; flicker?: number}> = ({x, y, on = true, id, flicker = 1}) => (
  <g>
    <path d={`M ${x - 8},${y} L ${x - 8},${y - 160} L ${x + 8},${y - 160} L ${x + 8},${y} Z`} {...st('#5a4630', 2)} />
    <ellipse cx={x} cy={y} rx={46} ry={12} {...st('#4a3626', 2)} />
    <path d={`M ${x - 70},${y - 160} L ${x - 44},${y - 250} L ${x + 44},${y - 250} L ${x + 70},${y - 160} Z`} {...st(on ? '#f0c878' : '#c8b088', 3)} />
    {on && <Glow x={x} y={y - 190} r={420} o={0.6 * flicker} id={id} />}
  </g>
);

// couch seen from the front: draw <CouchBack/> behind the cast, <CouchFront/> in front of their legs
export const CouchBack: React.FC<{x: number; y: number; w: number; c?: string}> = ({x, y, w, c = '#7a3a36'}) => (
  <g>
    <rect x={x} y={y - 230} width={w} height={170} rx={34} {...st(c)} />
    {[0.33, 0.66].map((q) => <path key={q} d={`M ${x + w * q},${y - 220} L ${x + w * q},${y - 70}`} stroke={INK} strokeWidth={2} opacity={0.5} />)}
    <rect x={x + w * 0.62} y={y - 230} width={w * 0.38} height={170} rx={34} fill={SHADE} />
  </g>
);
export const CouchFront: React.FC<{x: number; y: number; w: number; c?: string; c2?: string}> = ({x, y, w, c = '#7a3a36', c2 = '#8e4842'}) => (
  <g>
    <rect x={x + 10} y={y - 90} width={w - 20} height={70} rx={20} {...st(c2)} />
    <rect x={x + 10} y={y - 40} width={w - 20} height={50} {...st(c)} />
    <rect x={x - 40} y={y - 150} width={80} height={170} rx={30} {...st(c)} />
    <rect x={x + w - 40} y={y - 150} width={80} height={170} rx={30} {...st(c)} />
    <rect x={x - 20} y={y + 10} width={18} height={24} fill="#3a2418" /><rect x={x + w + 2} y={y + 10} width={18} height={24} fill="#3a2418" />
  </g>
);

export const Frame: React.FC<{x: number; y: number; w: number; h: number; inner?: string; children?: React.ReactNode; rot?: number}> = ({x, y, w, h, inner = '#c8d0cc', children, rot = 0}) => (
  <g transform={`rotate(${rot},${x + w / 2},${y + h / 2})`}>
    <rect x={x} y={y} width={w} height={h} {...st('#6a4a2a', 3)} />
    <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill={inner} />
    {children}
  </g>
);

export const Shelf: React.FC<{x: number; y: number; w: number; items?: string[]}> = ({x, y, w, items = ['#b5452a', '#3a6a8a', '#d8b04a', '#5a7a4a', '#8a5a9a', '#c8c0b0']}) => (
  <g>
    {items.map((c, i) => {
      const bw = 22 + (i % 3) * 8, bh = 60 + (i % 4) * 12, bx = x + 16 + i * ((w - 40) / items.length);
      return i % 4 === 3
        ? <g key={i}><rect x={bx} y={y - 46} width={40} height={46} rx={6} {...st(c, 2)} /><rect x={bx + 8} y={y - 54} width={24} height={10} {...st('#e0d8c8', 2)} /></g>
        : <rect key={i} x={bx} y={y - bh} width={bw} height={bh} {...st(c, 2)} transform={i % 5 === 2 ? `rotate(-12,${bx},${y})` : undefined} />;
    })}
    <rect x={x} y={y} width={w} height={14} {...st('#6a4630', 2)} />
    <path d={`M ${x + 20},${y + 14} l 0,20 l 14,0 Z M ${x + w - 20},${y + 14} l 0,20 l -14,0 Z`} {...st('#5a3a26', 2)} />
  </g>
);

export const Plant: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-50, -25, 0, 25, 50].map((a, i) => <path key={i} d={`M 0,-60 Q ${a * 1.4},-130 ${a * 2},-${150 - Math.abs(a)}`} fill="none" stroke="#3e6a3a" strokeWidth={14} strokeLinecap="round" />)}
    {[-50, -25, 0, 25, 50].map((a, i) => <ellipse key={i} cx={a * 2} cy={-(150 - Math.abs(a))} rx={22} ry={12} fill="#4e7e44" stroke={INK} strokeWidth={2} transform={`rotate(${a},${a * 2},${-(150 - Math.abs(a))})`} />)}
    <path d="M -46,-60 L 46,-60 L 36,0 L -36,0 Z" {...st('#b5603a', 3)} />
  </g>
);

export const Rug: React.FC<{x: number; y: number; w: number; h: number; p: string}> = ({x, y, w, h, p}) => (
  <g><ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill={`url(#${p}-rug)`} stroke={INK} strokeWidth={3} /><ellipse cx={x} cy={y} rx={w / 2 - 16} ry={h / 2 - 8} fill="none" stroke="#c08a4a" strokeWidth={4} /></g>
);

export const Baseboard: React.FC<{y: number; c?: string}> = ({y, c = '#4a3020'}) => <rect x={-2000} y={y - 26} width={8000} height={26} {...st(c, 2)} />;

export const Mug: React.FC<{x: number; y: number; c?: string; steam?: number}> = ({x, y, c = '#e8e0d0', steam}) => (
  <g>
    <rect x={x - 34} y={y - 70} width={68} height={70} rx={8} {...st(c)} />
    <path d={`M ${x + 34},${y - 56} q 26,4 0,36`} fill="none" stroke={INK} strokeWidth={6} />
    <path d={`M ${x + 34},${y - 56} q 20,4 0,36`} fill="none" stroke={c} strokeWidth={3} />
    {steam !== undefined && [0, 1].map((i) => <path key={i} d={`M ${x - 10 + i * 18},${y - 80} q -10,-20 0,-40 q 10,-20 0,-40`} fill="none" stroke="#f4ecdc" strokeWidth={5} opacity={0.35 + 0.2 * Math.sin(steam / 8 + i)} strokeLinecap="round" />)}
  </g>
);
