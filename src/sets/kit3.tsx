import React from 'react';
import {INK, SHADE} from '../rig/types';
import {st} from './kit';

// Room dressing: the reference holds 10-15 nameable objects per room (measured edge density 0.089 vs our 0.040).
export const Curtains: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#7a2e36'}) => (
  <g>
    <rect x={x - 30} y={y - 30} width={w + 60} height={18} rx={8} {...st('#5a3a26', 3)} />
    {[0, 1].map((side) => {
      const cx = side ? x + w + 10 : x - 10, dir = side ? -1 : 1;
      return <g key={side}>
        <path d={`M ${cx - dir * 20},${y - 14} L ${cx + dir * 90},${y - 14} Q ${cx + dir * 70},${y + h * 0.5} ${cx + dir * 100},${y + h + 40} L ${cx - dir * 20},${y + h + 40} Z`} {...st(c, 3)} />
        {[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M ${cx + dir * 100 * q},${y - 10} Q ${cx + dir * (80 * q - 6)},${y + h * 0.5} ${cx + dir * 100 * q},${y + h + 36}`} fill="none" stroke={INK} strokeWidth={2} opacity={0.45} />)}
        <rect x={cx + (side ? -10 : -30) + dir * 10} y={y + h * 0.55} width={40} height={14} rx={6} {...st('#c8a050', 2)} />
      </g>;
    })}
  </g>
);

export const Bookcase: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 300, h = 520}) => {
  const cols = ['#8a3a2a', '#3a5a7a', '#c8a040', '#4a6a3a', '#7a4a7a', '#d8d0c0', '#5a3a2a', '#2a4a5a'];
  const shelves = 4;
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} {...st('#5a3a24', 4)} />
      {Array.from({length: shelves}, (_, s) => {
        const sy = y - h + 20 + s * ((h - 40) / shelves), sh = (h - 40) / shelves;
        let bx = x + 16; const books: React.ReactNode[] = [];
        let i = 0;
        while (bx < x + w - 40) {
          const bw = 14 + ((i * 7 + s * 3) % 4) * 6, bh = sh - 14 - ((i * 5 + s) % 3) * 10;
          const lean = (i + s) % 7 === 3;
          books.push(<rect key={i} x={bx} y={sy + sh - bh - 6} width={bw} height={bh} {...st(cols[(i + s * 3) % cols.length], 2)} transform={lean ? `rotate(-10,${bx},${sy + sh - 6})` : undefined} />);
          if ((i + s) % 5 === 1) books.push(<path key={`l${i}`} d={`M ${bx + 3},${sy + sh - bh + 4} l ${bw - 6},0`} stroke="#e8d8a0" strokeWidth={2} />);
          bx += bw + 3; i++;
        }
        return <g key={s}>{books}<rect x={x + 8} y={sy + sh - 6} width={w - 16} height={10} {...st('#6a4630', 2)} /></g>;
      })}
      <rect x={x + w * 0.65} y={y - h} width={w * 0.35} height={h} fill={SHADE} opacity={0.6} />
    </g>
  );
};

export const CoatRack: React.FC<{x: number; y: number; coats?: string[]}> = ({x, y, coats = ['#5a4a3a', '#3a4a6a']}) => (
  <g>
    <rect x={x - 6} y={y - 560} width={12} height={560} {...st('#4a3020', 2)} />
    <path d={`M ${x - 70},${y} L ${x},${y - 40} L ${x + 70},${y}`} fill="none" stroke={INK} strokeWidth={10} />
    {coats.map((c, i) => <path key={i} d={`M ${x + (i ? 6 : -6)},${y - 540} q ${i ? 60 : -60},20 ${i ? 70 : -70},140 l ${i ? -10 : 10},200 l ${i ? -60 : 60},0 Z`} {...st(c, 3)} />)}
    <ellipse cx={x + 40} cy={y - 560} rx={50} ry={18} {...st('#3a2a20', 3)} />
  </g>
);

export const Switch: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><rect x={x} y={y} width={36} height={56} rx={4} {...st('#e8e0d0', 2)} /><rect x={x + 13} y={y + 16} width={10} height={22} rx={3} fill="#c8c0b0" stroke={INK} strokeWidth={1.5} /></g>
);
export const Outlet: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><rect x={x} y={y} width={32} height={44} rx={4} {...st('#e8e0d0', 2)} /><path d={`M ${x + 11},${y + 14} l 0,8 M ${x + 21},${y + 14} l 0,8 M ${x + 11},${y + 28} l 0,6 M ${x + 21},${y + 28} l 0,6`} stroke={INK} strokeWidth={2} /></g>
);
export const Crack: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} d="M 0,0 l 18,26 l -8,20 l 22,30 m -14,-50 l 26,-6 m -34,52 l -16,24" fill="none" stroke={INK} strokeWidth={2} opacity={0.45} />
);
export const Stain: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <ellipse cx={x} cy={y} rx={r} ry={r * 0.7} fill="#2a1a14" opacity={0.12} />
);
export const Molding: React.FC<{y: number; c?: string}> = ({y, c = '#c8b48e'}) => (
  <g><rect x={-2000} y={y} width={8000} height={22} {...st(c, 2)} /><rect x={-2000} y={y + 22} width={8000} height={8} fill={SHADE} /></g>
);
export const CeilingLight: React.FC<{x: number; y: number; on?: boolean}> = ({x, y, on = false}) => (
  <g><path d={`M ${x},-400 L ${x},${y - 40}`} stroke={INK} strokeWidth={4} />
    <path d={`M ${x - 80},${y} Q ${x},${y - 80} ${x + 80},${y} Z`} {...st(on ? '#f0c878' : '#8a7a60', 3)} /></g>
);
export const Newspaper: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = -8}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-90} y={-14} width={180} height={28} {...st('#e4ddcc', 2)} />
    <path d="M -80,-6 l 60,0 M -80,2 l 120,0 M 20,-6 l 50,0" stroke={INK} strokeWidth={2} opacity={0.5} />
  </g>
);
export const Shoes: React.FC<{x: number; y: number; c?: string}> = ({x, y, c = '#3a2a20'}) => (
  <g>{[0, 1].map((i) => <path key={i} d={`M ${x + i * 70},${y} l 0,-30 q 20,-10 40,0 l 30,20 l 0,10 Z`} {...st(c, 2)} />)}</g>
);
export const Radio: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><rect x={x} y={y - 80} width={150} height={80} rx={10} {...st('#8a5a3a', 3)} />
    <circle cx={x + 40} cy={y - 40} r={24} fill="#3a2a20" stroke={INK} strokeWidth={2} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${x + 76},${y - 62 + i * 12} l 56,0`} stroke={INK} strokeWidth={2} />)}
    <path d={`M ${x + 20},${y - 80} l -20,-50`} stroke={INK} strokeWidth={3} /></g>
);
export const Basket: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g><path d={`M ${x - 60},${y - 70} L ${x + 60},${y - 70} L ${x + 46},${y} L ${x - 46},${y} Z`} {...st('#b8905a', 3)} />
    {[-40, -20, 0, 20, 40].map((d) => <path key={d} d={`M ${x + d},${y - 70} l ${-d * 0.2},70`} stroke={INK} strokeWidth={1.5} opacity={0.6} />)}
    <path d={`M ${x - 54},${y - 40} L ${x + 54},${y - 40}`} stroke={INK} strokeWidth={1.5} opacity={0.6} />
    <path d={`M ${x - 40},${y - 70} q 20,-40 50,-10 q 30,-30 40,10`} {...st('#d8d0c0', 2)} /></g>
);
export const Toys: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <rect x={x} y={y - 40} width={40} height={40} {...st('#d84a3a', 2)} /><text x={x + 20} y={y - 10} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={26} fill="#fff">A</text>
    <rect x={x + 44} y={y - 40} width={40} height={40} {...st('#3a7ac0', 2)} /><text x={x + 64} y={y - 10} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={26} fill="#fff">B</text>
    <circle cx={x + 120} cy={y - 24} r={24} {...st('#f0c040', 2)} /><path d={`M ${x + 96},${y - 24} l 48,0`} stroke="#d84a3a" strokeWidth={4} />
  </g>
);
