import React, {useId} from 'react';
import {Head} from './Head';
import {IDLE, INK, SHADE, type Expression, type HandShape, type Look, type Pose, type Top, type View} from './types';

const SHOULDER_Y = -800, HIP_Y = -500, NECK_Y = -830;
const UPPER = 150, FORE = 140, THIGH = 225, SHIN = 225;

const Part: React.FC<{d: string; fill: string; uid: string; sw: number; noShade?: boolean; children?: React.ReactNode}> = ({d, fill, uid, sw, noShade, children}) => (
  <g>
    <defs><clipPath id={uid}><path d={d} /></clipPath></defs>
    <path d={d} fill={fill} />
    <g clipPath={`url(#${uid})`}>
      {children}
      {!noShade && <path d="M 6,-2000 L 400,-2000 L 400,2000 L 6,2000 Z" fill={SHADE} />}
    </g>
    <path d={d} fill="none" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
  </g>
);

export const Hand: React.FC<{shape: HandShape; skin: string; mirror?: boolean; sw?: number}> = ({shape, skin, mirror, sw = 3.2}) => {
  const s = mirror ? -1 : 1;
  const st = {fill: skin, stroke: INK, strokeWidth: sw, strokeLinejoin: 'round' as const};
  const thin = sw * 0.5;
  return (
    <g transform={`scale(${s},1)`}>
      {shape === 'fist' && <g>
        <path d="M -17,0 L 15,0 Q 22,14 20,30 Q 17,42 0,42 Q -18,42 -19,28 Q -21,12 -17,0 Z" {...st} />
        <path d="M -12,22 L 16,22 M -12,30 L 15,30" stroke={INK} strokeWidth={thin} />
        <path d="M -19,8 Q -26,20 -14,26" {...st} />
      </g>}
      {shape === 'point' && <g>
        <path d="M -17,0 L 15,0 Q 22,14 20,28 Q 16,38 0,38 Q -18,38 -19,26 Q -21,12 -17,0 Z" {...st} />
        <rect x={6} y={30} width={10} height={38} rx={5} {...st} />
        <path d="M -12,24 L 6,24" stroke={INK} strokeWidth={thin} />
      </g>}
      {(shape === 'relaxed' || shape === 'open') && <g>
        <path d="M -15,0 L 15,0 L 17,30 Q 17,40 12,42 L -12,42 Q -17,40 -17,30 Z" {...st} />
        {(shape === 'open' ? [-12, -4, 4, 12] : [-10, -3, 4, 11]).map((x, i) => (
          <rect key={i} x={x - 4} y={34} width={8} height={shape === 'open' ? 30 - Math.abs(i - 1.5) * 3 : 22 - Math.abs(i - 1.5) * 3} rx={4} {...st}
            transform={shape === 'open' ? `rotate(${(i - 1.5) * 7},${x},34)` : undefined} />
        ))}
        <path d="M -16,8 Q -30,20 -24,34 Q -18,36 -15,26" {...st} />
      </g>}
      {shape === 'hold' && <g>
        <path d="M -15,0 L 15,0 L 18,28 Q 18,44 4,46 Q -14,46 -16,32 Z" {...st} />
        <path d="M 18,28 Q 30,32 26,44 Q 20,50 8,46" {...st} />
        <path d="M -10,30 Q 0,36 12,30" fill="none" stroke={INK} strokeWidth={thin} />
      </g>}
    </g>
  );
};

const Fabric: React.FC<{id: string; t: Top}> = ({id, t}) => t.kind === 'plaid' ? (
  <pattern id={id} width={44} height={44} patternUnits="userSpaceOnUse">
    <rect width={44} height={44} fill={t.base} />
    <rect y={14} width={44} height={12} fill={t.band} opacity={0.75} />
    <rect x={14} width={12} height={44} fill={t.band} opacity={0.6} />
    <rect y={36} width={44} height={2.5} fill={t.line} opacity={0.8} />
    <rect x={36} width={2.5} height={44} fill={t.line} opacity={0.7} />
  </pattern>
) : (
  <pattern id={id} width={44} height={44} patternUnits="userSpaceOnUse"><rect width={44} height={44} fill={t.base} /></pattern>
);

export interface PersonProps {
  look: Look;
  view?: View;
  expression?: Expression;
  pose?: Partial<Pose>;
  blink?: number;
  mouthOpen?: number;
  bob?: number;
}

export const Person: React.FC<PersonProps> = ({look, view = 'front', expression = 'neutral', pose = {}, blink = 0, mouthOpen = 0, bob = 0}) => {
  const raw = useId().replace(/:/g, '');
  const p: Pose = {...IDLE, ...pose};
  const b = look.build;
  const back = view === 'back';
  const tq = view === 'threequarter';
  const turn = tq ? 0.7 : 0;
  const w = tq ? 0.8 : 1;
  const fab = `fab-${raw}`;
  const u = (k: string) => `${k}-${raw}`;
  const sx = b.s * b.w, sy = b.s;
  const sw = 4 / ((sx + sy) / 2); // keep outlines ~4 units on screen whatever the build
  const t = look.top;
  const sleeveFill = `url(#${fab})`;
  const armSkin = look.undersleeve ?? look.skin;
  const shX = 92 * w, hipX = 44 * w;
  const waist = (b.waist ?? 0) * 14;

  const arm = (side: -1 | 1) => {
    const a = (side === -1 ? p.rArm : p.lArm) * -side;
    const el = (side === -1 ? p.rElbow : p.lElbow) * -side;
    const hand = side === -1 ? p.rHand : p.lHand;
    const x = side * shX + (tq ? 10 : 0);
    const hasWatch = look.watch && side === (back ? -1 : 1);
    const hasTattoo = look.tattoo && side === (back ? 1 : -1);
    return (
      <g transform={`translate(${x},${SHOULDER_Y}) rotate(${a})`}>
        {/* upper arm */}
        {t.sleeve === 'short'
          ? <><Part uid={u(`ua${side}`)} sw={sw} d={`M -19,-6 Q 0,-14 19,-6 L 17,${UPPER} L -17,${UPPER} Z`} fill={armSkin} />
              <Part uid={u(`us${side}`)} sw={sw} d={`M -24,-10 Q 0,-20 24,-10 L 24,70 L -24,70 Z`} fill={sleeveFill} /></>
          : <Part uid={u(`ua${side}`)} sw={sw} d={`M -21,-6 Q 0,-16 21,-6 L 19,${UPPER} L -19,${UPPER} Z`} fill={sleeveFill} />}
        <g transform={`translate(0,${UPPER}) rotate(${el})`}>
          {t.sleeve === 'long'
            ? <><Part uid={u(`fa${side}`)} sw={sw} d={`M -19,-6 L 19,-6 L 17,${FORE} L -17,${FORE} Z`} fill={sleeveFill} />
                <path d={`M -17,${FORE - 14} L 17,${FORE - 14}`} stroke={INK} strokeWidth={sw * 0.5} /></>
            : <Part uid={u(`fa${side}`)} sw={sw} d={`M -17,-4 L 17,-4 L 15,${FORE} L -15,${FORE} Z`} fill={t.sleeve === 'short' ? armSkin : look.skin}>
                {hasTattoo && <g fill="none" stroke="#2d4a3a" strokeWidth={2.2} strokeLinecap="round">
                  <path d="M 0,52 Q 2,82 -2,112" />{[60, 72, 84, 96].map((y, i) => <g key={i}><path d={`M 1,${y} q 8,-2 11,-8`} /><path d={`M 0,${y + 4} q -8,-2 -11,-8`} /></g>)}
                </g>}
              </Part>}
          {t.sleeve === 'rolled' && <><Part uid={u(`cf${side}`)} sw={sw} d="M -22,-8 L 22,-8 L 21,40 L -21,40 Z" fill={sleeveFill} />
            <path d="M -21,24 L 21,24" stroke={INK} strokeWidth={sw * 0.5} /></>}
          {hasWatch && look.watch && <g transform={`translate(0,${FORE - 22})`}>
            <rect x={-17} y={-7} width={34} height={14} rx={3} fill={look.watch.strap} stroke={INK} strokeWidth={2.5} />
            <circle cx={0} cy={0} r={11} fill="#c9c2b4" stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={0} r={7.5} fill="#e9e4da" stroke={INK} strokeWidth={1.2} />
            {look.watch.cracked && <path d="M -6,-5 L -1,0 L -4,5 M -1,0 L 6,-2" fill="none" stroke={INK} strokeWidth={1.3} />}
          </g>}
          <g transform={`translate(0,${FORE})`}><Hand shape={hand} skin={look.skin} mirror={side === -1} sw={sw * 0.8} /></g>
        </g>
      </g>
    );
  };

  const leg = (side: -1 | 1) => {
    const a = (side === -1 ? p.rLeg : p.lLeg) * -side;
    const k = side === -1 ? p.rKnee : p.lKnee;
    const sneaker = look.shoes === 'sneakers';
    return (
      <g transform={`translate(${side * hipX},${HIP_Y}) rotate(${a})`}>
        <Part uid={u(`th${side}`)} sw={sw} d={`M -40,-12 L 40,-12 L 33,${THIGH + 4} L -33,${THIGH + 4} Z`} fill={look.pants} />
        <g transform={`translate(0,${THIGH}) rotate(${k})`}>
          <Part uid={u(`sh${side}`)} sw={sw} d={`M -33,-4 L 33,-4 L 31,${SHIN - 44} L -31,${SHIN - 44} Z`} fill={look.pants} />
          <path d={`M -32,${SHIN - 60} Q 0,${SHIN - 52} 32,${SHIN - 60}`} fill="none" stroke={INK} strokeWidth={sw * 0.5} opacity={0.5} />
          {look.torn && <path d={`M ${side * 10},-${THIGH - 40} l 10,18 l -4,4 l 8,16 l -14,-12 l 2,-6 Z`} fill="#2a1e1e" opacity={0.85} />}
          {sneaker
            ? <><Part uid={u(`bt${side}`)} sw={sw} d={`M -30,${SHIN - 46} L 30,${SHIN - 46} L 34,${SHIN - 16} Q 38,${SHIN - 4} 28,${SHIN} L -28,${SHIN} Q -38,${SHIN - 4} -34,${SHIN - 16} Z`} fill={look.shoeColor} />
                <path d={`M -36,${SHIN - 10} L 36,${SHIN - 10} L 34,${SHIN} L -34,${SHIN} Z`} fill="#f1ece2" stroke={INK} strokeWidth={sw * 0.8} />
                <path d={`M -10,${SHIN - 40} l 20,6 M -10,${SHIN - 32} l 20,6`} stroke={INK} strokeWidth={sw * 0.45} /></>
            : <><Part uid={u(`bt${side}`)} sw={sw} d={`M -30,${SHIN - 50} L 30,${SHIN - 50} L 33,${SHIN - 14} Q 36,${SHIN - 2} 26,${SHIN} L -26,${SHIN} Q -36,${SHIN - 2} -33,${SHIN - 14} Z`} fill={look.shoeColor} />
                <path d={`M -34,${SHIN - 6} L 34,${SHIN - 6}`} stroke={INK} strokeWidth={sw} /></>}
        </g>
      </g>
    );
  };

  const torsoD = `M ${-70 * w},${NECK_Y} L ${-shX - 6},${SHOULDER_Y - 4} C ${-shX - 10},-700 ${-shX + waist},-620 ${-84 * w + waist * 0.4},${HIP_Y - 6} L ${84 * w - waist * 0.4},${HIP_Y - 6} C ${shX - waist},-620 ${shX + 10},-700 ${shX + 6},${SHOULDER_Y - 4} L ${70 * w},${NECK_Y} Z`;
  const ox = tq ? 34 : 0;

  // head placement: chin overlaps the top of the neck
  const neckTopY = (NECK_Y - 52) * sy;
  const headY = neckTopY - 50 * b.head;

  return (
    <g transform={`translate(0,${bob})`}>
      <defs><Fabric id={fab} t={t} /></defs>
      <g transform={`scale(${sx},${sy})`}>
        {!back && look.backpack && <rect x={-shX + 8} y={-824} width={shX * 2 - 16} height={300} rx={30} fill={look.backpack} stroke={INK} strokeWidth={sw} />}
        {leg(-1)}{leg(1)}
        <Part uid={u('hip')} sw={sw} d={`M ${-84 * w + waist * 0.4},${HIP_Y - 16} L ${84 * w - waist * 0.4},${HIP_Y - 16} L ${hipX + 30},${HIP_Y + 40} L ${-hipX - 30},${HIP_Y + 40} Z`} fill={look.pants} />
        {tq ? arm(1) : null}
        {t.hood && back && <path d="M -70,-850 Q 0,-780 70,-850 L 60,-790 Q 0,-740 -60,-790 Z" fill={sleeveFill} stroke={INK} strokeWidth={sw} />}
        <Part uid={u('torso')} sw={sw} d={torsoD} fill={sleeveFill}>
          {!back && t.open && look.inner && <path d={`M ${-26 + ox},${NECK_Y} L ${26 + ox},${NECK_Y} L ${30 + ox},${HIP_Y} L ${-30 + ox},${HIP_Y} Z`} fill={look.inner} />}
        </Part>
        {!back && t.open && <g fill="none" stroke={INK} strokeWidth={sw * 0.75}>
          <path d={`M ${-26 + ox},${NECK_Y + 4} L ${-30 + ox},${HIP_Y - 4}`} /><path d={`M ${26 + ox},${NECK_Y + 4} L ${30 + ox},${HIP_Y - 4}`} />
        </g>}
        {!back && !t.open && t.kind === 'solid' && t.collar && <path d={`M ${ox},${NECK_Y + 30} L ${ox * 1.05},${HIP_Y - 10}`} stroke={INK} strokeWidth={sw * 0.5} opacity={0.6} />}
        {!back && (t.collar ?? t.kind === 'plaid') && <g>
          <path d={`M ${-46 + ox},${NECK_Y - 6} L ${-24 + ox},${NECK_Y + 40} L ${-6 + ox},${NECK_Y + 2} Z`} fill={sleeveFill} stroke={INK} strokeWidth={sw * 0.75} strokeLinejoin="round" />
          <path d={`M ${46 + ox},${NECK_Y - 6} L ${24 + ox},${NECK_Y + 40} L ${6 + ox},${NECK_Y + 2} Z`} fill={sleeveFill} stroke={INK} strokeWidth={sw * 0.75} strokeLinejoin="round" />
        </g>}
        {!back && !(t.collar ?? t.kind === 'plaid') && <path d={`M ${-30 + ox},${NECK_Y - 2} Q ${ox},${NECK_Y + 26} ${30 + ox},${NECK_Y - 2}`} fill="none" stroke={INK} strokeWidth={sw * 0.75} />}
        {t.hood && !back && <path d={`M ${-62 + ox},${NECK_Y - 10} Q ${ox},${NECK_Y + 40} ${62 + ox},${NECK_Y - 10}`} fill="none" stroke={INK} strokeWidth={sw} />}
        {look.vest && (() => {
          const v = look.vest;
          const vs = {fill: v.color, stroke: INK, strokeWidth: sw, strokeLinejoin: 'round' as const};
          if (back || v.kind === 'tactical') {
            return <g>
              <path d={`M ${-66 * w},${NECK_Y + 6} L ${-shX + 10},${SHOULDER_Y + 6} L ${-80 * w},${HIP_Y - 30} L ${80 * w},${HIP_Y - 30} L ${shX - 10},${SHOULDER_Y + 6} L ${66 * w},${NECK_Y + 6} Q 0,${NECK_Y + 40} ${-66 * w},${NECK_Y + 6} Z`} {...vs} />
              {!back && [-50, -10, 30].map((x) => <rect key={x} x={x * w + ox * 0.4} y={-640} width={34 * w} height={44} rx={5} fill={v.color} stroke={INK} strokeWidth={sw * 0.7} />)}
              {!back && <path d={`M ${-70 * w},-660 L ${70 * w},-660`} stroke={INK} strokeWidth={sw * 0.5} />}
            </g>;
          }
          const panel = (s: -1 | 1) => (
            <path key={s} d={`M ${s * 66 * w + ox * 0.3},${NECK_Y + 4} L ${s * (shX - 10)},${SHOULDER_Y + 6} L ${s * 82 * w},${HIP_Y - 24} L ${s * 30 + ox},${HIP_Y - 24} L ${s * 26 + ox},${NECK_Y + 30} Z`} {...vs} />
          );
          return <g>
            {panel(-1)}{panel(1)}
            {v.kind === 'quilted' && [-740, -690, -640, -590].map((y) => <g key={y} stroke={INK} strokeWidth={sw * 0.4} opacity={0.6}>
              <path d={`M ${-82 * w},${y} L ${-32 + ox},${y}`} /><path d={`M ${32 + ox},${y} L ${82 * w},${y}`} /></g>)}
            {v.kind === 'tool' && [-1, 1].map((s) => <g key={s}>
              <rect x={s === -1 ? -78 * w : 40 + ox} y={-620} width={38 * w} height={50} rx={4} fill={v.color} stroke={INK} strokeWidth={sw * 0.7} />
              <path d={`M ${s === -1 ? -70 * w : 48 + ox},-640 l 0,-26 l 10,0 l 0,26`} fill="#9a9a92" stroke={INK} strokeWidth={sw * 0.5} />
            </g>)}
          </g>;
        })()}
        {look.torn && <g fill="#2a1e1e" opacity={0.85}>
          <path d={`M ${-60 * w},-700 l 14,22 l -6,4 l 12,18 l -18,-14 l 4,-6 Z`} />
          <path d={`M ${30 * w},-600 l -10,26 l 8,2 l -6,22 l 16,-24 l -8,-2 Z`} />
          <path d={`M ${-84 * w},${HIP_Y - 8} l 20,-14 l 14,10 l 18,-12 l 16,12 l 22,-10 l 0,14 Z`} opacity={0.5} />
        </g>}
        {back && <path d={`M -44,${NECK_Y - 4} Q 0,${NECK_Y + 14} 44,${NECK_Y - 4}`} fill="none" stroke={INK} strokeWidth={sw * 0.75} />}
        {back && look.backpack && <g>
          <rect x={-70} y={-800} width={140} height={230} rx={26} fill={look.backpack} stroke={INK} strokeWidth={sw} />
          <rect x={-52} y={-690} width={104} height={80} rx={12} fill="none" stroke={INK} strokeWidth={sw * 0.75} />
          <path d="M -40,-760 L 40,-760" stroke={INK} strokeWidth={sw * 0.75} />
        </g>}
        {!back && look.backpack && <g fill={look.backpack} stroke={INK} strokeWidth={sw * 0.75}>
          <path d={`M ${-shX + 30},${SHOULDER_Y - 10} L ${-shX + 48},${SHOULDER_Y - 10} L ${-shX + 54},-610 L ${-shX + 36},-610 Z`} />
          <path d={`M ${shX - 30},${SHOULDER_Y - 10} L ${shX - 48},${SHOULDER_Y - 10} L ${shX - 54},-610 L ${shX - 36},-610 Z`} />
        </g>}
        {look.belt && <rect x={-84 * w + waist * 0.4} y={HIP_Y - 22} width={(168 * w) - waist * 0.8} height={18} fill={look.belt} stroke={INK} strokeWidth={sw * 0.75} />}
        {look.belt && !back && <rect x={-12 + ox * 0.5} y={HIP_Y - 25} width={24} height={24} rx={3} fill="#b89a5e" stroke={INK} strokeWidth={sw * 0.75} />}
        {arm(-1)}
        {!tq ? arm(1) : null}
        <Part uid={u('neck')} sw={sw} d={`M -24,${NECK_Y + 8} L -22,${NECK_Y - 56} L 22,${NECK_Y - 56} L 24,${NECK_Y + 8} Z`} fill={look.skin} />
      </g>
      <g transform={`translate(${tq ? 6 * sx : 0},${headY}) rotate(${p.headTilt}) scale(${b.head})`}>
        <Head look={look} expression={expression} turn={turn} back={back} blink={blink} mouthOpen={mouthOpen} uid={raw} />
      </g>
    </g>
  );
};
