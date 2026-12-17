import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Head} from '../rig/Head';
import {Hand, Person} from '../rig/Person';
import {INK, type Expression, type Look} from '../rig/types';

const PAPER = '#ece3d3';
const FONT = '"Segoe UI", Arial, sans-serif';

const Label: React.FC<{x: number; y: number; t: string; size?: number}> = ({x, y, t, size = 34}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={INK} letterSpacing={3}>{t}</text>
);

export const CharacterSheet: React.FC<{look: Look}> = ({look}) => {
  const exprs: Expression[] = ['neutral', 'halfsmile', 'angry', 'shocked', 'sad', 'grit'];
  const colours = ([
    ['SKIN', look.skin], ['HAIR', look.hair], ['BEARD', look.beard && look.beard !== 'none' ? look.beardColor : undefined],
    ['TOP', look.top.base], ['TOP BAND', look.top.band], ['INNER', look.inner], ['SLEEVES', look.undersleeve],
    ['PANTS', look.pants], ['SHOES', look.shoeColor], ['EYES', look.iris], ['INK', INK],
  ] as [string, string | undefined][]).filter((c): c is [string, string] => !!c[1]).slice(0, 9);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg width={3840} height={2160} viewBox="0 0 3840 2160">
        {/* title */}
        <text x={90} y={150} fontFamily={FONT} fontWeight={900} fontSize={120} fill={INK}>{look.name}</text>
        <text x={96} y={215} fontFamily={FONT} fontWeight={700} fontSize={44} fill="#6b5a50" letterSpacing={4}>{look.stage} · CHARACTER SHEET v1</text>
        {/* turnaround */}
        <line x1={80} x2={2300} y1={1985} y2={1985} stroke="#b9ab96" strokeWidth={4} />
        {([['FRONT', 'front', 420], ['THREE-QUARTER', 'threequarter', 1180], ['BACK', 'back', 1940]] as const).map(([t, v, x]) => (
          <g key={t}>
            <g transform={`translate(${x},1985) scale(${1.5 * Math.min(1.6, 1 / Math.max(0.6, look.build.s))})`}><Person look={look} view={v} /></g>
            <Label x={x} y={2085} t={t} />
          </g>
        ))}
        {/* expressions */}
        <text x={2420} y={150} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK} letterSpacing={3}>EXPRESSIONS</text>
        {exprs.map((ex, i) => {
          const cx = 2600 + (i % 3) * 430, cy = 420 + Math.floor(i / 3) * 520;
          return (
            <g key={ex}>
              <circle cx={cx} cy={cy} r={200} fill="#e3d7c3" />
              <g transform={`translate(${cx},${cy}) scale(1.65)`}><Head look={look} expression={ex} uid={`ex${i}`} /></g>
              <Label x={cx} y={cy + 250} t={ex.toUpperCase()} size={30} />
            </g>
          );
        })}
        {/* hands */}
        <text x={2420} y={1340} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK} letterSpacing={3}>HANDS</text>
        {(['relaxed', 'open', 'fist', 'point', 'hold'] as const).map((h, i) => (
          <g key={h}>
            <g transform={`translate(${2500 + i * 200},1410) scale(2.4)`}><Hand shape={h} skin={look.skin} /></g>
            <Label x={2500 + i * 200 + 8} y={1640} t={h.toUpperCase()} size={26} />
          </g>
        ))}
        {/* watch close-up */}
        {look.watch && <g transform="translate(3580,1480)">
          <circle r={110} fill="#e3d7c3" />
          <rect x={-90} y={-34} width={180} height={68} rx={10} fill={look.watch.strap} stroke={INK} strokeWidth={6} />
          <circle r={58} fill="#c9c2b4" stroke={INK} strokeWidth={8} />
          <circle r={42} fill="#e9e4da" stroke={INK} strokeWidth={3} />
          <path d="M 0,0 L 0,-28 M 0,0 L 20,8" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          {look.watch.cracked && <path d="M -30,-26 L -8,-2 L -20,24 M -8,-2 L 32,-10 M 6,-6 L 14,26" fill="none" stroke={INK} strokeWidth={3} />}
          <Label x={0} y={160} t="SARAH'S WATCH (CRACKED)" size={24} />
        </g>}
        {/* colour strip */}
        <text x={2420} y={1780} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK} letterSpacing={3}>COLOURS</text>
        {colours.map(([n, c], i) => (
          <g key={n} transform={`translate(${2420 + i * 152},1820)`}>
            <rect width={130} height={130} rx={14} fill={c} stroke={INK} strokeWidth={4} />
            <text x={65} y={168} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={19} fill={INK}>{n}</text>
            <text x={65} y={194} textAnchor="middle" fontFamily={FONT} fontSize={19} fill="#6b5a50">{c.toUpperCase()}</text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
