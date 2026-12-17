import React from 'react';
import {INK, SHADE} from '../rig/types';

// Shared drawing kit for sets. Flat fills, one shadow tone, ink outlines (thinner than characters
// so the cast reads in front of the room).
export const SW_SET = 3;
export const st = (fill: string, sw = SW_SET) => ({fill, stroke: INK, strokeWidth: sw, strokeLinejoin: 'round' as const});

export const Sky: React.FC<{w: number; h: number; top: string; bottom: string; id: string}> = ({w, h, top, bottom, id}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
    <rect x={-200} y={-200} width={w + 400} height={h + 200} fill={`url(#${id})`} />
  </g>
);

export const Cloud: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#fff8ee'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={0.9}>
    <ellipse cx={0} cy={0} rx={70} ry={22} fill={c} /><ellipse cx={-30} cy={-14} rx={36} ry={22} fill={c} /><ellipse cx={22} cy={-18} rx={42} ry={26} fill={c} />
  </g>
);

export const Tree: React.FC<{x: number; y: number; s?: number; leaf?: string; trunk?: string}> = ({x, y, s = 1, leaf = '#5f8a4a', trunk = '#6b4a32'}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-10} y={-120} width={20} height={120} {...st(trunk)} />
    <circle cx={0} cy={-170} r={70} {...st(leaf)} /><circle cx={-50} cy={-130} r={46} {...st(leaf)} /><circle cx={50} cy={-130} r={46} {...st(leaf)} />
    <path d="M 10,-220 A 70 70 0 0 1 64,-150 L 40,-150 Z" fill={SHADE} />
  </g>
);

// suburban house facade, ground at y=0, centred on x
export const House: React.FC<{x: number; y?: number; w?: number; wall: string; roof: string; door?: string; night?: boolean; porch?: boolean}> = ({x, y = 0, w = 420, wall, roof, door = '#6a3a2a', night, porch}) => {
  const h = w * 0.55;
  const win = night ? '#f2c76a' : '#9fc4d8';
  return (
    <g transform={`translate(${x - w / 2},${y})`}>
      <path d={`M -20,${-h} L ${w / 2},${-h - w * 0.32} L ${w + 20},${-h} Z`} {...st(roof)} />
      <rect x={0} y={-h} width={w} height={h} {...st(wall)} />
      <rect x={w * 0.62} y={-h} width={w * 0.38} height={h} fill={SHADE} />
      <rect x={w * 0.12} y={-h * 0.72} width={w * 0.22} height={h * 0.34} {...st(win)} />
      <path d={`M ${w * 0.23},${-h * 0.72} L ${w * 0.23},${-h * 0.38} M ${w * 0.12},${-h * 0.55} L ${w * 0.34},${-h * 0.55}`} stroke={INK} strokeWidth={2} />
      <rect x={w * 0.66} y={-h * 0.72} width={w * 0.22} height={h * 0.34} {...st(win)} />
      <rect x={w * 0.42} y={-h * 0.62} width={w * 0.16} height={h * 0.62} {...st(door)} />
      <circle cx={w * 0.55} cy={-h * 0.3} r={4} fill="#d8b860" />
      {porch && <g><rect x={w * 0.32} y={-12} width={w * 0.36} height={12} {...st('#b8a48a')} /><rect x={w * 0.28} y={-4} width={w * 0.44} height={8} {...st('#a8947a')} /></g>}
    </g>
  );
};

export const Window: React.FC<{x: number; y: number; w: number; h: number; sky: [string, string]; frame?: string; id: string; children?: React.ReactNode}> = ({x, y, w, h, sky, frame = '#e9dfcc', id, children}) => (
  <g>
    <defs><clipPath id={`${id}-c`}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-g)`} />
    <g clipPath={`url(#${id}-c)`}>{children}</g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={14} />
    <rect x={x - 7} y={y - 7} width={w + 14} height={h + 14} fill="none" stroke={INK} strokeWidth={SW_SET} />
    <path d={`M ${x + w / 2},${y} L ${x + w / 2},${y + h} M ${x},${y + h / 2} L ${x + w},${y + h / 2}`} stroke={frame} strokeWidth={10} />
    <rect x={x - 16} y={y + h + 4} width={w + 32} height={14} {...st(frame)} />
  </g>
);

// warm light pool under a lamp (additive look via a soft radial gradient)
export const LightPool: React.FC<{x: number; y: number; r: number; color?: string; o?: number; id: string}> = ({x, y, r, color = '#ffd98a', o = 0.35, id}) => (
  <g>
    <defs><radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={o} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

export const Silhouette: React.FC<{id: string; color?: string; children: React.ReactNode}> = ({id, color = '#140a10', children}) => (
  <g>
    <defs><filter id={id}><feFlood floodColor={color} /><feComposite in2="SourceAlpha" operator="in" /></filter></defs>
    <g filter={`url(#${id})`}>{children}</g>
  </g>
);

// Place a character: feet at (x,y), k = screen px per rig unit (adult man ≈ 1010 units tall)
export const At: React.FC<{x: number; y: number; k: number; flip?: boolean; rot?: number; children: React.ReactNode}> = ({x, y, k, flip, rot = 0, children}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -k : k},${k})`}>{children}</g>
);

// Lower-48 outline, hand-simplified (our own drawing), in a 1400x800 box
export const USA = 'M 120,80 L 520,95 L 700,95 L 760,150 L 800,130 L 860,170 L 900,150 L 960,190 L 1010,170 L 1060,165 L 1150,110 L 1220,80 L 1250,120 L 1210,170 L 1180,220 L 1150,260 L 1125,320 L 1085,380 L 1070,440 L 1020,520 L 1030,560 L 1060,640 L 1070,700 L 1040,720 L 1010,660 L 980,600 L 930,590 L 880,600 L 840,590 L 800,610 L 740,640 L 700,700 L 660,740 L 620,700 L 570,640 L 520,630 L 470,610 L 400,600 L 300,590 L 240,560 L 200,520 L 170,470 L 140,420 L 120,350 L 110,280 L 100,200 Z';
export const CITY: Record<string, [number, number]> = {
  BOSTON: [1205, 192], PITTSBURGH: [1045, 282], JACKSON: [430, 230], COLORADO: [500, 330], 'SALT LAKE CITY': [335, 300], AUSTIN: [640, 640],
};
