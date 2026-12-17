import React from 'react';
import {interpolate} from 'remotion';
import {Person} from '../../rig/Person';
import {
  AANG,
  AZULA,
  IROH,
  KATARA,
  OZAI,
  SOKKA,
  URSA,
  ZUKO_BANISHED,
  ZUKO_FIRELORD,
  ZUKO_KID,
} from '../../rig/zuko-cast';
import {ChapterCard, INK} from '../engine';
import type {ShotFn} from '../types';
import sentencesJson from '../../../episodes/zuko/sentences.json';

interface SentenceMeta {
  i: number;
  t0: number;
  t1: number;
  text: string;
  chapter: number;
  isChapter?: boolean;
}

const SENTENCES = sentencesJson as SentenceMeta[];

type Theme =
  | 'hook'
  | 'palace'
  | 'agnikai'
  | 'ship'
  | 'bluespirit'
  | 'ice'
  | 'capital'
  | 'basingse'
  | 'prison'
  | 'dragons'
  | 'finalbattle'
  | 'afterwar'
  | 'outro';

function getTheme(ch: number, idx: number): Theme {
  if (idx < 3) return 'hook';
  switch (ch) {
    case 1: return 'palace';
    case 2: return 'agnikai';
    case 3: return 'ship';
    case 4: return 'bluespirit';
    case 5: return 'ice';
    case 6: return 'capital';
    case 7: return 'basingse';
    case 8: return 'prison';
    case 9: return 'dragons';
    case 10: return 'finalbattle';
    case 11: return 'afterwar';
    default: return 'outro';
  }
}

const PALETTE: Record<Theme, {skyTop: string; skyBot: string; floor: string; wall: string; accent: string}> = {
  hook: {skyTop: '#1a1114', skyBot: '#4a1b1b', floor: '#261414', wall: '#361717', accent: '#e05a2b'},
  palace: {skyTop: '#3b1515', skyBot: '#73261f', floor: '#471a16', wall: '#5e221d', accent: '#d4a03b'},
  agnikai: {skyTop: '#240c0c', skyBot: '#6e1d12', floor: '#2b1210', wall: '#3d1510', accent: '#ff6a26'},
  ship: {skyTop: '#1c2a3a', skyBot: '#38526e', floor: '#2b323b', wall: '#1f262e', accent: '#c97a3a'},
  bluespirit: {skyTop: '#141c2b', skyBot: '#253752', floor: '#1c2430', wall: '#202c3d', accent: '#4ea3d9'},
  ice: {skyTop: '#1a2f47', skyBot: '#4b7aa3', floor: '#b8d4e8', wall: '#87b0cf', accent: '#7ad7f0'},
  capital: {skyTop: '#4a1919', skyBot: '#8c3327', floor: '#421d1a', wall: '#632620', accent: '#e0a938'},
  basingse: {skyTop: '#18241d', skyBot: '#2e4738', floor: '#223329', wall: '#2a3d31', accent: '#58b87b'},
  prison: {skyTop: '#1f1c24', skyBot: '#3d3342', floor: '#262229', wall: '#332d38', accent: '#c76e42'},
  dragons: {skyTop: '#2b1714', skyBot: '#7a331d', floor: '#381e17', wall: '#52291e', accent: '#ff9436'},
  finalbattle: {skyTop: '#240b0b', skyBot: '#8f2414', floor: '#2e110e', wall: '#4a1610', accent: '#ff511c'},
  afterwar: {skyTop: '#2b241d', skyBot: '#6e5239', floor: '#3d2f24', wall: '#543f2e', accent: '#e0a938'},
  outro: {skyTop: '#14141c', skyBot: '#2d2638', floor: '#1c1824', wall: '#262030', accent: '#e05a2b'},
};

const SceneBg: React.FC<{theme: Theme; f: number}> = ({theme, f}) => {
  const p = PALETTE[theme];
  const drift = Math.sin(f * 0.03) * 14;
  return (
    <g>
      <defs>
        <linearGradient id={`bg-${theme}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
      </defs>
      <rect x={-120} y={-80} width={2160} height={1240} fill={`url(#bg-${theme})`} />
      {/* Back architecture / horizon */}
      <rect x={-120} y={720} width={2160} height={440} fill={p.floor} stroke={INK} strokeWidth={4} />
      {/* Pillars / architectural framing */}
      <rect x={80 + drift * 0.2} y={80} width={90} height={640} fill={p.wall} stroke={INK} strokeWidth={4} />
      <rect x={1750 + drift * 0.2} y={80} width={90} height={640} fill={p.wall} stroke={INK} strokeWidth={4} />
      {/* Ambient glow */}
      <circle cx={960} cy={380} r={280 + Math.sin(f * 0.05) * 18} fill={p.accent} opacity={0.14} />
      {/* Floating embers / snow */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const px = ((k * 340 + f * (1.2 + k * 0.3)) % 1920);
        const py = theme === 'ice'
          ? ((k * 190 + f * 2.1) % 720)
          : (720 - ((k * 160 + f * (1.8 + k * 0.25)) % 680));
        return (
          <circle
            key={k}
            cx={px}
            cy={py}
            r={theme === 'ice' ? 5 : 4}
            fill={theme === 'ice' ? '#ffffff' : p.accent}
            opacity={0.55}
          />
        );
      })}
    </g>
  );
};

export const ZUKO_SHOTS: ShotFn[] = SENTENCES.map((s, idx) => {
  const theme = getTheme(s.chapter, idx);
  return ({f, d, t}) => {
    // Chapter card shot
    if (s.isChapter) {
      const p = PALETTE[theme];
      return {
        world: (
          <g>
            <SceneBg theme={theme} f={f} />
            <ChapterCard
              n={s.chapter}
              title={s.text}
              f={f}
              d={d}
              accent={p.accent}
            />
          </g>
        ),
        cam: {x: 960, y: 540, z: 1},
      };
    }

    // Subtle camera motion in every shot
    const zoom = interpolate(t, [0, 1], [1.02, 1.1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const panX = 960 + Math.sin(idx * 1.7 + t * 1.5) * 28;
    const talk = Math.sin(f * 0.45) > 0.2;
    const blink = f % 95 < 4;

    // Choose characters based on theme
    let mainLook = ZUKO_BANISHED;
    let secondaryLook: typeof IROH | null = IROH;
    if (theme === 'palace') {
      mainLook = ZUKO_KID;
      secondaryLook = idx % 2 === 0 ? URSA : AZULA;
    } else if (theme === 'agnikai') {
      mainLook = ZUKO_BANISHED;
      secondaryLook = OZAI;
    } else if (theme === 'ship') {
      mainLook = ZUKO_BANISHED;
      secondaryLook = IROH;
    } else if (theme === 'bluespirit') {
      mainLook = ZUKO_BANISHED;
      secondaryLook = AANG;
    } else if (theme === 'ice') {
      mainLook = ZUKO_BANISHED;
      secondaryLook = idx % 2 === 0 ? AANG : KATARA;
    } else if (theme === 'capital' || theme === 'basingse') {
      mainLook = ZUKO_BANISHED;
      secondaryLook = AZULA;
    } else if (theme === 'prison') {
      mainLook = ZUKO_BANISHED;
      secondaryLook = IROH;
    } else if (theme === 'dragons') {
      mainLook = ZUKO_FIRELORD;
      secondaryLook = idx % 2 === 0 ? AANG : SOKKA;
    } else if (theme === 'finalbattle') {
      mainLook = ZUKO_FIRELORD;
      secondaryLook = idx % 2 === 0 ? AZULA : KATARA;
    } else if (theme === 'afterwar' || theme === 'outro') {
      mainLook = ZUKO_FIRELORD;
      secondaryLook = idx % 2 === 0 ? URSA : IROH;
    }

    return {
      world: (
        <g>
          <SceneBg theme={theme} f={f} />
          {/* Main character (Zuko) */}
          <g transform={`translate(${secondaryLook ? 760 : 960}, 760) scale(1.15)`}>
            <Person
              look={mainLook}
              pose="stand"
              face={{
                expr: theme === 'agnikai' || theme === 'finalbattle' ? 'angry' : theme === 'afterwar' ? 'warm' : 'neutral',
                talk,
                blink,
              }}
            />
          </g>
          {/* Secondary character */}
          {secondaryLook && (
            <g transform="translate(1220, 760) scale(-1.12, 1.12)">
              <Person
                look={secondaryLook}
                pose="stand"
                face={{
                  expr: secondaryLook === OZAI || secondaryLook === AZULA ? 'angry' : 'warm',
                  talk: !talk,
                  blink,
                }}
              />
            </g>
          )}
        </g>
      ),
      cam: {x: panX, y: 520, z: zoom},
      dark: theme === 'bluespirit' || theme === 'basingse',
    };
  };
});
