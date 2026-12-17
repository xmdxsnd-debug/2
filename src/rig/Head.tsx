import React from 'react';
import {INK, SHADE, type Expression, type FaceShape, type HairStyle, type Look} from './types';

// Head in local units: centre (0,0), crown ≈ -110, chin ≈ +78. `turn` (-1..1) shifts the features
// for a three-quarter view. `back` draws the back of the head.
const SW = 4;

interface Expr { browIn: number; browOut: number; lid: number; mouth: 'flat' | 'smile' | 'frown' | 'open' | 'grit'; }
const EXPR: Record<Expression, Expr> = {
  neutral: {browIn: 0, browOut: 0, lid: 0.25, mouth: 'flat'},
  halfsmile: {browIn: -2, browOut: 0, lid: 0.3, mouth: 'smile'},
  angry: {browIn: 9, browOut: -3, lid: 0.35, mouth: 'grit'},
  shocked: {browIn: -9, browOut: -7, lid: 0, mouth: 'open'},
  sad: {browIn: -8, browOut: 5, lid: 0.45, mouth: 'frown'},
  grit: {browIn: 6, browOut: 0, lid: 0.4, mouth: 'flat'},
};

const FACES: Record<FaceShape, string> = {
  man: 'M -58,-36 C -61,8 -54,44 -32,62 L -13,74 Q 0,79 13,74 L 32,62 C 54,44 61,8 58,-36 C 56,-82 30,-102 0,-102 C -30,-102 -56,-82 -58,-36 Z',
  woman: 'M -53,-36 C -56,6 -50,38 -30,58 L -12,70 Q 0,74 12,70 L 30,58 C 50,38 56,6 53,-36 C 51,-80 28,-100 0,-100 C -28,-100 -51,-80 -53,-36 Z',
  kid: 'M -56,-34 C -60,10 -50,46 -26,64 Q 0,77 26,64 C 50,46 60,10 56,-34 C 54,-80 30,-100 0,-100 C -30,-100 -54,-80 -56,-34 Z',
};
const EAR_X: Record<FaceShape, number> = {man: 60, woman: 55, kid: 58};

// ---------- hair ----------
const hairFront = (style: HairStyle, look: Look, fx: number) => {
  const st = {fill: look.hair, stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const};
  if (style === 'short') return (
    <g>
      <path d="M -61,-28 C -66,-72 -42,-110 0,-111 C 42,-110 66,-72 61,-28 L 56,-40 C 54,-58 46,-68 36,-72 C 22,-66 6,-76 -6,-70 C -18,-78 -34,-66 -42,-70 C -52,-62 -56,-50 -56,-40 Z" {...st} />
      {look.hairGrey && <g stroke={look.hairGrey} strokeWidth={3} strokeLinecap="round" opacity={0.85} fill="none">
        <path d="M -56,-44 Q -54,-62 -44,-76" /><path d="M 56,-44 Q 54,-62 44,-78" /><path d="M -10,-100 Q 4,-90 14,-98" />
      </g>}
      <path d="M -6,-70 Q -2,-84 10,-92" fill="none" stroke={INK} strokeWidth={2} opacity={0.6} />
    </g>
  );
  if (style === 'buzz') return (
    <path d="M -59,-34 C -63,-76 -40,-109 0,-110 C 40,-109 63,-76 59,-34 L 55,-46 C 50,-70 30,-84 0,-84 C -30,-84 -50,-70 -55,-46 Z" {...st} strokeWidth={3} />
  );
  if (style === 'receding') return (
    <g>
      <path d="M -61,-26 C -65,-66 -54,-96 -34,-106 L -30,-74 C -44,-66 -54,-54 -56,-40 Z" {...st} />
      <path d="M 61,-26 C 65,-66 54,-96 34,-106 L 30,-74 C 44,-66 54,-54 56,-40 Z" {...st} />
      <path d="M -30,-100 Q 0,-110 30,-100" fill="none" stroke={look.hair} strokeWidth={5} strokeLinecap="round" />
      {look.hairGrey && <path d="M -56,-40 Q -54,-60 -44,-80 M 56,-40 Q 54,-60 44,-80" fill="none" stroke={look.hairGrey} strokeWidth={3} opacity={0.8} />}
    </g>
  );
  if (style === 'curly') {
    const pts: [number, number, number][] = [];
    for (let a = -175; a <= -5; a += 17) pts.push([Math.cos(a * Math.PI / 180) * 62, -46 + Math.sin(a * Math.PI / 180) * 60, 21]);
    pts.push([-66, -16, 18], [66, -16, 18], [-64, 6, 15], [64, 6, 15]);
    return (
      <g>
        <path d="M -62,-20 C -68,-80 -40,-112 0,-112 C 40,-112 68,-80 62,-20 C 50,-60 30,-74 0,-74 C -30,-74 -50,-60 -62,-20 Z" fill={look.hair} />
        {pts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={look.hair} stroke={INK} strokeWidth={3} />)}
        <path d="M -48,-58 C -30,-76 30,-76 48,-58 L 40,-48 C 20,-62 -20,-62 -40,-48 Z" fill={look.hair} />
      </g>
    );
  }
  // ponytail / bun / braid: hair pulled back; ponytail keeps one loose strand on the near side
  return (
    <g>
      <path d={`M -57,-20 C -64,-74 -38,-112 2,-111 C 42,-110 64,-74 57,-20 L 52,-38 C 48,-60 34,-74 ${12 + fx * 0.3},-78 C -8,-76 -30,-70 -46,-52 L -52,-30 Z`} {...st} />
      {style === 'ponytail' && <path d={`M ${-30 + fx * 0.3},-74 C -50,-56 -56,-26 -52,6 C -50,14 -46,12 -46,4 C -48,-24 -42,-50 ${-22 + fx * 0.3},-70 Z`} {...st} strokeWidth={3} />}
      <path d={`M ${12 + fx * 0.3},-78 Q -6,-96 -30,-104`} fill="none" stroke={INK} strokeWidth={2} opacity={0.55} />
      <path d="M 20,-100 Q 40,-90 48,-66" fill="none" stroke={INK} strokeWidth={2} opacity={0.45} />
    </g>
  );
};
const braid = (x0: number, y0: number, x1: number, y1: number, look: Look) => {
  const n = 6;
  return <g>{Array.from({length: n}, (_, i) => {
    const t = i / (n - 1);
    return <ellipse key={i} cx={x0 + (x1 - x0) * t} cy={y0 + (y1 - y0) * t} rx={13 - t * 3} ry={14} fill={look.hair} stroke={INK} strokeWidth={3}
      transform={`rotate(${i % 2 ? 18 : -18},${x0 + (x1 - x0) * t},${y0 + (y1 - y0) * t})`} />;
  })}</g>;
};
const hairBehind = (style: HairStyle, look: Look, back: boolean) => {
  const st = {fill: look.hair, stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const};
  if (style === 'ponytail') return back
    ? <g><path d="M -12,-40 C -22,10 -18,70 -2,110 C 6,118 14,110 12,96 C 22,50 20,0 12,-40 Z" {...st} />
        <rect x={-14} y={-46} width={28} height={14} rx={6} fill="#3a2a26" stroke={INK} strokeWidth={3} /></g>
    : <path d="M 44,-70 C 72,-58 80,-10 72,40 C 70,52 62,52 62,40 C 64,0 60,-34 40,-52 Z" {...st} />;
  if (style === 'bun') return back
    ? <circle cx={0} cy={-34} r={26} {...st} />
    : <circle cx={46} cy={-74} r={22} {...st} />;
  if (style === 'braid') return back
    ? braid(0, -30, 4, 120, look)
    : braid(56, -40, 70, 96, look);
  return null;
};

const hat = (look: Look, back: boolean) => {
  if (!look.hat) return null;
  const st = {fill: look.hat.color, stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' as const};
  switch (look.hat.kind) {
    case 'cap': return <g>
      <path d="M -63,-38 C -66,-92 -36,-118 0,-118 C 36,-118 66,-92 63,-38 Z" {...st} />
      {!back && <path d="M -64,-42 Q 10,-30 84,-46 Q 90,-34 76,-28 Q 0,-18 -64,-32 Z" {...st} />}
      <path d="M 0,-118 L 0,-40" stroke={INK} strokeWidth={2} opacity={0.4} />
      <circle cx={0} cy={-117} r={5} {...st} strokeWidth={2} />
      {back && <rect x={-22} y={-48} width={44} height={10} rx={4} fill="#2a2420" stroke={INK} strokeWidth={2} />}
    </g>;
    case 'beanie': return <g>
      <path d="M -62,-40 C -64,-96 -34,-120 0,-120 C 34,-120 64,-96 62,-40 Z" {...st} />
      <rect x={-66} y={-56} width={132} height={26} rx={10} {...st} />
      {[-40, -20, 0, 20, 40].map((x) => <path key={x} d={`M ${x},-54 L ${x},-34`} stroke={INK} strokeWidth={1.6} opacity={0.5} />)}
    </g>;
    case 'helmet': return <g>
      <path d="M -70,-28 C -72,-98 -38,-128 0,-128 C 38,-128 72,-98 70,-28 L 64,-22 L -64,-22 Z" {...st} />
      <path d="M -66,-36 L 66,-36" stroke={INK} strokeWidth={2.4} />
      <path d="M -30,-112 Q 0,-120 30,-112" fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />
    </g>;
    case 'surgical': return <g>
      <path d="M -61,-34 C -64,-94 -32,-114 0,-114 C 32,-114 64,-94 61,-34 Q 0,-46 -61,-34 Z" {...st} />
      <path d="M -40,-90 Q 0,-100 40,-90 M -50,-64 Q 0,-74 50,-64" fill="none" stroke={INK} strokeWidth={1.6} opacity={0.45} />
    </g>;
  }
};

const mask = (look: Look, fx: number) => {
  if (look.mask === 'gas') return <g>
    <path d="M -58,-32 Q 0,-44 58,-32 C 62,10 52,50 26,72 Q 0,86 -26,72 C -52,50 -62,10 -58,-32 Z" fill="#3c3f3a" stroke={INK} strokeWidth={SW} />
    {[-24, 24].map((x) => <g key={x}><circle cx={x + fx} cy={-6} r={18} fill="#9fb3b0" stroke={INK} strokeWidth={4} />
      <path d={`M ${x - 8 + fx},-14 l 8,-4`} stroke="#e8f2f0" strokeWidth={3} strokeLinecap="round" /></g>)}
    <circle cx={fx} cy={52} r={18} fill="#575a52" stroke={INK} strokeWidth={4} />
    <path d={`M ${-10 + fx},46 L ${10 + fx},46 M ${-12 + fx},53 L ${12 + fx},53 M ${-10 + fx},60 L ${10 + fx},60`} stroke={INK} strokeWidth={2} />
  </g>;
  if (look.mask === 'surgical') return <g>
    <path d={`M -52,8 Q ${fx},-2 52,8 L 48,56 Q ${fx},72 -48,56 Z`} fill="#8fc3c0" stroke={INK} strokeWidth={3} />
    <path d={`M -44,22 Q ${fx},14 44,22 M -44,36 Q ${fx},28 44,36`} fill="none" stroke={INK} strokeWidth={1.4} opacity={0.5} />
    <path d="M -52,12 L -60,0 M 52,12 L 60,0" stroke={INK} strokeWidth={2} />
  </g>;
  return null;
};

// stylised fungus plates for a clicker: no eyes, no gore
const clicker = (back = false) => (
  <g>
    {Array.from({length: 15}, (_, i) => {
      const a = -200 + i * 15.7; // fan right round the head, down past the ears
      const len = 70 + (i % 3) * 14;
      return <path key={i} transform={`rotate(${a + 90},0,-4)`} d={`M -20,-4 C -30,${-len * 0.5} -14,${-len} 0,${-len - 14} C 14,${-len} 30,${-len * 0.5} 20,-4 Z`}
        fill={i % 2 ? '#cdb08a' : '#b99470'} stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
    })}
    <ellipse cx={0} cy={-4} rx={46} ry={34} fill="#8a6a48" stroke={INK} strokeWidth={3} />
    {[[-22, -10], [4, -18], [22, 2], [-6, 8]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9} ry={6} fill="#6a4c32" />)}
    {!back && <ellipse cx={0} cy={44} rx={13} ry={10} fill="#2a1414" stroke={INK} strokeWidth={3} />}
  </g>
);

export const Head: React.FC<{look: Look; expression?: Expression; turn?: number; back?: boolean; blink?: number; mouthOpen?: number; uid: string}> = ({
  look, expression = 'neutral', turn = 0, back = false, blink = 0, mouthOpen = 0, uid,
}) => {
  const e = EXPR[expression];
  const fx = turn * 26;
  const FACE = FACES[look.face];
  const ex = EAR_X[look.face];
  const soft = look.face !== 'man';
  const clip = `face-${uid}`;
  const old = look.wrinkles;

  if (back) {
    const hs = look.hairStyle;
    const hairBackD = hs === 'short' || hs === 'curly'
      ? 'M -60,-30 C -66,-74 -40,-108 0,-109 C 40,-108 66,-74 60,-30 C 62,6 54,34 38,50 C 20,58 -20,58 -38,50 C -54,34 -62,6 -60,-30 Z'
      : hs === 'buzz' ? 'M -59,-30 C -64,-74 -40,-109 0,-110 C 40,-109 64,-74 59,-30 C 60,0 52,22 36,30 C 18,34 -18,34 -36,30 C -52,22 -60,0 -59,-30 Z'
      : hs === 'receding' ? 'M -60,-20 C -64,-50 -58,-70 -48,-76 Q 0,-60 48,-76 C 58,-70 64,-50 60,-20 C 60,10 52,30 36,40 C 18,46 -18,46 -36,40 C -52,30 -60,10 -60,-20 Z'
      : 'M -58,-26 C -64,-74 -38,-110 0,-110 C 38,-110 64,-74 58,-26 C 60,4 52,24 36,34 C 18,40 -18,40 -36,34 C -52,24 -60,4 -58,-26 Z';
    return (
      <g>
        <ellipse cx={-ex} cy={0} rx={9} ry={16} fill={look.skin} stroke={INK} strokeWidth={SW} />
        <ellipse cx={ex} cy={0} rx={9} ry={16} fill={look.skin} stroke={INK} strokeWidth={SW} />
        <path d={FACE} fill={look.skin} stroke={INK} strokeWidth={SW} />
        <path d={hairBackD} fill={look.hair} stroke={INK} strokeWidth={SW} />
        {hs === 'curly' && Array.from({length: 14}, (_, i) => <circle key={i} cx={-48 + (i % 5) * 24} cy={-84 + Math.floor(i / 5) * 34} r={19} fill={look.hair} stroke={INK} strokeWidth={3} />)}
        {hat(look, true)}
        {look.infected === 'clicker' && clicker(true)}
        {look.hairGrey && <g stroke={look.hairGrey} strokeWidth={3} strokeLinecap="round" opacity={0.8} fill="none">
          <path d="M -40,-60 Q -36,-20 -30,30" /><path d="M 38,-58 Q 34,-16 30,28" /><path d="M -8,-90 Q -4,-40 0,20" /></g>}
        {!look.hairGrey && <g stroke={INK} strokeWidth={2} opacity={0.35} fill="none"><path d="M -30,-80 Q -26,-30 -20,20" /><path d="M 28,-80 Q 24,-30 20,20" /></g>}
        {hairBehind(look.hairStyle, look, true)}
      </g>
    );
  }

  const eye = (x: number, far: boolean, side: -1 | 1) => {
    const s = (far ? 1 - Math.abs(turn) * 0.18 : 1) * (look.face === 'kid' ? 1.4 : soft ? 1.12 : 1);
    const open = Math.max(0.08, 1 - blink);
    const irisX = turn * 3;
    const lid = soft ? e.lid * 0.5 : e.lid;
    return (
      <g transform={`translate(${x},-6) scale(${s},${s * open})`}>
        {look.infected === 'runner' ? <>
          <path d="M -15,0 Q -2,-11 14,-1 Q 2,8 -15,0 Z" fill="#e9e6d0" stroke="#8a2a24" strokeWidth={3} />
          <circle cx={irisX} cy={-0.5} r={2} fill="#8a2a24" />
        </> : <>
        <path d="M -15,0 Q -2,-13 14,-1 Q 2,10 -15,0 Z" fill="#f7f3ea" stroke={INK} strokeWidth={1.6} />
        <circle cx={irisX} cy={-0.5} r={look.face === 'kid' ? 6.2 : soft ? 5.8 : 5.2} fill={look.iris} />
        <circle cx={irisX} cy={-0.5} r={2.2} fill={INK} />
        <circle cx={irisX + 1.8} cy={-2.6} r={1.5} fill="#fff" /></>}
        {/* lid: a thin skin-shade band (no outline) + one ink lash line - a thick outlined band read as sunglasses */}
        {lid > 0.05 && <path d={`M -15,-1 Q -2,${-10 + lid * 8} 14,-1.5 Q -2,${-10.5} -15,-1 Z`} fill={look.skinShade} opacity={0.9} />}
        <path d={`M -16,0 Q -2,${-11 + lid * 8} 15,-1`} fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />
        {look.face === 'woman' && <path d={side === 1 ? 'M 14,-2 l 6,-5' : 'M -15,-1 l -6,-5'} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />}
        {old > 0 && <path d="M -12,5 Q 0,9 12,5" fill="none" stroke={INK} strokeWidth={1.4} opacity={0.55} />}
      </g>
    );
  };

  const brow = (x: number, side: -1 | 1) => {
    const inner = side === -1 ? 17 : -17;
    const outer = -inner;
    const yi = -27 + e.browIn, yo = -30 + e.browOut;
    const t = soft ? 0.55 : 1; // thinner brows for women and kids
    return (
      <path transform={`translate(${x},0)`}
        d={`M ${outer},${yo - 3 * t} Q 0,${(yi + yo) / 2 - 8} ${inner},${yi - 3 * t} L ${inner},${yi + 4 * t} Q 0,${(yi + yo) / 2 - 8 + 7 * t} ${outer},${yo + 3 * t} Z`}
        fill={look.hair} stroke={INK} strokeWidth={soft ? 1.4 : 2} strokeLinejoin="round" />
    );
  };

  const mo = Math.max(mouthOpen, e.mouth === 'open' ? 0.8 : 0);
  const mouth = () => {
    const y = soft ? 40 : 44;
    if (mo > 0.15) {
      const h = 6 + mo * 16;
      return <g transform={`translate(${fx * 0.9},${y})`}>
        <path d={`M -14,0 Q 0,-5 14,0 Q 10,${h} 0,${h + 2} Q -10,${h} -14,0 Z`} fill="#4a1c1e" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M -10,1 Q 0,-2 10,1 L 9,4 Q 0,2 -9,4 Z" fill="#efe8dc" />
      </g>;
    }
    const d = {flat: 'M -14,0 Q 0,2 14,0', smile: 'M -14,-1 Q 2,6 15,-5', frown: 'M -14,4 Q 0,-4 14,4', grit: '', open: ''}[e.mouth];
    return <g transform={`translate(${fx * 0.9},${y})`}>
      {e.mouth === 'grit' && <><rect x={-15} y={-4} width={30} height={8} rx={2} fill="#efe8dc" stroke={INK} strokeWidth={2.5} />
        <path d="M -7,-4 L -7,4 M 0,-4 L 0,4 M 7,-4 L 7,4" stroke={INK} strokeWidth={1.2} /></>}
      {e.mouth !== 'grit' && <path d={d} fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" />}
      {look.face === 'woman' && e.mouth !== 'grit' && <path d="M -7,7 Q 0,10 7,7" fill="none" stroke={look.skinShade} strokeWidth={3} strokeLinecap="round" />}
    </g>;
  };

  const nearSide = turn >= 0 ? 1 : -1;
  return (
    <g>
      <defs><clipPath id={clip}><path d={FACE} /></clipPath></defs>
      {hairBehind(look.hairStyle, look, false)}
      {(turn < 0.35) && <g><ellipse cx={-ex + fx * 0.3} cy={0} rx={9} ry={16} fill={look.skin} stroke={INK} strokeWidth={SW} />
        <path d={`M ${-ex - 2 + fx * 0.3},-8 Q ${-ex + 4 + fx * 0.3},0 ${-ex - 2 + fx * 0.3},8`} fill="none" stroke={INK} strokeWidth={1.6} /></g>}
      {(turn > -0.35) && <g><ellipse cx={ex + fx * 0.3} cy={0} rx={9} ry={16} fill={look.skin} stroke={INK} strokeWidth={SW} />
        <path d={`M ${ex + 2 + fx * 0.3},-8 Q ${ex - 4 + fx * 0.3},0 ${ex + 2 + fx * 0.3},8`} fill="none" stroke={INK} strokeWidth={1.6} /></g>}
      <path d={FACE} fill={look.skin} />
      <g clipPath={`url(#${clip})`}>
        <path d={`M ${30 - turn * 40},-110 C ${56 - turn * 30},-40 ${50 - turn * 20},40 ${20 - turn * 10},90 L 90,90 L 90,-110 Z`} fill={SHADE} />
        {!soft && old >= 1 && <path d={`M ${-42 + fx},-20 Q ${fx},-15 ${42 + fx},-20 L ${40 + fx},-16 Q ${fx},-11 ${-40 + fx},-16 Z`} fill={SHADE} opacity={0.45} />}
        {look.beard === 'full' && <g>
          <path d={`M -60,-2 C -58,34 -40,64 -14,76 Q 0,82 14,76 C 40,64 58,34 60,-2 L 48,6 C ${42 + fx},28 ${24 + fx},36 ${fx},34 C ${-24 + fx},36 ${-42 + fx},28 -48,6 Z`} fill={look.beardColor} />
          <g stroke={look.hairGrey ?? '#999'} strokeWidth={1.6} opacity={0.55} strokeLinecap="round">
            {[-44, -32, -20, 24, 36, 46].map((x, i) => <path key={i} d={`M ${x},${22 + (i % 3) * 8} l ${i < 3 ? -2 : 2},10`} />)}
          </g>
        </g>}
        {look.beard === 'stubble' && <path d={`M -58,4 C -56,36 -40,64 -14,76 Q 0,82 14,76 C 40,64 56,36 58,4 C 40,30 24,36 ${fx},34 C -24,36 -40,30 -58,4 Z`} fill={look.beardColor} opacity={0.4} />}
        {soft && <g fill="#e07a6a" opacity={0.22}><ellipse cx={-34 + fx} cy={20} rx={12} ry={7} /><ellipse cx={34 + fx} cy={20} rx={12} ry={7} /></g>}
        {look.freckles && <g fill="#8a4a30" opacity={0.6}>
          {[[-38, 10], [-30, 16], [-24, 9], [-40, 20], [26, 10], [32, 17], [38, 9], [24, 19], [-6, 12], [6, 13]].map(([x, y], i) => <circle key={i} cx={x + fx} cy={y} r={1.7} />)}
        </g>}
      </g>
      <path d={FACE} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {old >= 1 && <g fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" opacity={0.6}>
        <path d={`M ${-26 + fx},-52 Q ${fx},-56 ${26 + fx},-52`} />
        {old >= 2 && <path d={`M ${-18 + fx},-44 Q ${fx},-47 ${18 + fx},-44`} />}
        <path d={`M ${-44 + fx * 0.8},-8 l -6,-3 M ${-44 + fx * 0.8},-2 l -6,2`} />
        <path d={`M ${44 + fx * 0.8},-8 l 6,-3 M ${44 + fx * 0.8},-2 l 6,2`} />
        <path d={`M ${-12 + fx},22 Q ${-24 + fx},30 ${-22 + fx},40`} />
        <path d={`M ${12 + fx},22 Q ${24 + fx},30 ${22 + fx},40`} />
      </g>}
      {look.beard === 'full' && <path d={`M ${-24 + fx},40 Q ${-12 + fx},28 ${fx},32 Q ${12 + fx},28 ${24 + fx},40 Q ${12 + fx},35 ${fx},37 Q ${-12 + fx},35 ${-24 + fx},40 Z`}
        fill={look.beardColor} stroke={INK} strokeWidth={2} strokeLinejoin="round" />}
      {eye(-24 + fx, nearSide === 1, -1)}
      {eye(24 + fx, nearSide === -1, 1)}
      {brow(-24 + fx, -1)}
      {brow(24 + fx, 1)}
      {soft
        ? <path d={`M ${-1 + fx * 1.2},0 L ${-4 + fx * 1.4},18 Q ${fx * 1.4},23 ${5 + fx * 1.4},20`} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        : <><path d={`M ${-2 + fx * 1.2},-10 L ${-7 + fx * 1.4},20 Q ${-2 + fx * 1.4},27 ${6 + fx * 1.4},24`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${-10 + fx * 1.4},22 q 3,3 6,2`} fill="none" stroke={INK} strokeWidth={1.6} /></>}
      {mouth()}
      {look.infected === 'runner' && <g fill="#c8a46a" stroke={INK} strokeWidth={2.5}>
        <ellipse cx={44} cy={-52} rx={14} ry={10} /><ellipse cx={52} cy={-32} rx={9} ry={7} /><ellipse cx={30} cy={-70} rx={8} ry={6} />
        <ellipse cx={-46} cy={30} rx={7} ry={5} />
      </g>}
      {look.infected !== 'clicker' && hairFront(look.hairStyle, look, fx)}
      {look.infected === 'clicker' && clicker()}
      {mask(look, fx)}
      {hat(look, false)}
    </g>
  );
};
