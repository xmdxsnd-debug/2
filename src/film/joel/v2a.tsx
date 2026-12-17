import React from 'react';
import {Hand, Person} from '../../rig/Person';
import {ELLIE_14, JOEL_2033, SARAH} from '../../rig/cast';
import {INK, SHADE} from '../../rig/types';
import {At, CITY, USA, st} from '../../sets/kit';
import {Baseboard, CouchBack, CouchFront, Frame, Glow, Lamp, Mug, NightGrade, Plant, Rug, Shelf, Textures} from '../../sets/kit2';
import {Basket, Bookcase, CeilingLight, Crack, Curtains, Molding, Outlet, Radio, Stain, Switch, Toys} from '../../sets/kit3';
import {CornerTag, NameLabel, SANS, life, talk} from '../engine';
import type {ShotFn} from '../types';
import {BIG_KID, JOEL_20, JOEL_KID, PUSH, SARAH_5, TOMMY_KID, walk, walkBob} from './cast-extra';
import {cam, clamp01, lerp, mix, step, sx, sy} from './util';

const SKIN = JOEL_2033.skin;
const FLANNEL = JOEL_2033.top.base;

// ---------- the watch (our hook object) ----------
export const Watch: React.FC<{x: number; y: number; r: number; f: number; date: number; year: string; crack: number; spin?: number; reflect?: number}> = ({x, y, r, f, date, year, crack, spin = 0, reflect = 0}) => {
  const minute = (f * 0.4 + spin * 5000) % 360, hour = (f * 0.033 + spin * 420) % 360;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-r * 0.62} y={-r * 1.9} width={r * 1.24} height={r * 3.8} rx={r * 0.15} {...st('#3a2a20', 5)} />
      {[-1.5, -1.1, 1.1, 1.5].map((k) => <path key={k} d={`M ${-r * 0.62},${r * k} L ${r * 0.62},${r * k}`} stroke="#2a1c14" strokeWidth={4} />)}
      <circle r={r * 1.08} {...st('#b8ae9c', 6)} />
      <circle r={r * 0.94} {...st('#efe9dc', 4)} />
      {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M 0,${-r * 0.86} L 0,${-r * (i % 3 ? 0.78 : 0.7)}`} stroke={INK} strokeWidth={i % 3 ? 4 : 8} />)}
      {/* date window at 3 o'clock */}
      <rect x={r * 0.4} y={-r * 0.12} width={r * 0.3} height={r * 0.24} {...st('#fff', 3)} />
      <text x={r * 0.55} y={r * 0.08} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={r * 0.17} fill={INK}>{date}</text>
      {/* year ring at 6 o'clock */}
      <rect x={-r * 0.3} y={r * 0.38} width={r * 0.6} height={r * 0.2} rx={4} {...st('#2a2420', 2)} />
      <text x={0} y={r * 0.53} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={r * 0.15} fill="#f0c878">{year}</text>
      <path transform={`rotate(${hour})`} d={`M -6,10 L 0,${-r * 0.5} L 6,10 Z`} fill={INK} />
      <path transform={`rotate(${minute})`} d={`M -4,12 L 0,${-r * 0.78} L 4,12 Z`} fill={INK} />
      <circle r={10} fill={INK} />
      {reflect > 0 && <g opacity={reflect} transform={`translate(${-r * 0.25},${-r * 0.1}) scale(${r / 520})`}>
        <path d="M -120,300 C -120,140 -60,60 0,60 C 60,60 120,140 120,300 Z M 0,40 a 70,80 0 1 1 0.1,0" fill="#fff" opacity={0.5} />
        <path d="M 60,-20 C 120,0 140,80 120,160" fill="none" stroke="#fff" strokeWidth={26} opacity={0.4} />
      </g>}
      <path d={`M ${-r * 0.7},${-r * 0.5} Q ${-r * 0.2},${-r * 0.95} ${r * 0.5},${-r * 0.75}`} fill="none" stroke="#fff" strokeWidth={r * 0.06} opacity={0.35} strokeLinecap="round" />
      {crack > 0 && <g fill="none" stroke="#fff" strokeWidth={3}>
        <path d={`M ${-r * 0.9},${-r * 0.2} L ${-r * 0.3},${-r * 0.05} L ${r * 0.1},${-r * 0.35} L ${r * 0.85},${-r * 0.1}`} strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - crack)} />
        <path d={`M ${-r * 0.3},${-r * 0.05} L ${-r * 0.1},${r * 0.6} M ${r * 0.1},${-r * 0.35} L ${r * 0.3},${-r * 0.85}`} strokeDasharray={r * 2} strokeDashoffset={r * 2 * (1 - crack)} />
        <path d={`M ${-r * 0.9},${-r * 0.2} L ${-r * 0.3},${-r * 0.05} L ${r * 0.1},${-r * 0.35} L ${r * 0.85},${-r * 0.1}`} stroke={INK} strokeWidth={1.2} opacity={0.6} strokeDasharray={r * 3} strokeDashoffset={r * 3 * (1 - crack)} />
      </g>}
    </g>
  );
};

const Forearm: React.FC<{x1: number; y1: number; x2: number; y2: number; w: number}> = ({x1, y1, x2, y2, w}) => {
  const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2;
  return <path d={`M ${x1 + nx},${y1 + ny} L ${x2 + nx * 0.85},${y2 + ny * 0.85} L ${x2 - nx * 0.85},${y2 - ny * 0.85} L ${x1 - nx},${y1 - ny} Z`} {...st(SKIN, 5)} />;
};

const KidRoom: React.FC<{p: string; f: number}> = ({p, f}) => (
  <g>
    <rect x={-400} y={-200} width={2800} height={1100} fill={`url(#${p}-kidwall)`} />
    <rect x={-400} y={840} width={2800} height={400} fill={`url(#${p}-planks)`} />
    <Baseboard y={846} />
    {/* window with sunset */}
    <rect x={1260} y={180} width={420} height={380} fill="#f4a060" />
    <rect x={1260} y={430} width={420} height={130} fill="#c86a50" /><circle cx={1520} cy={430} r={60} fill="#ffd890" />
    <path d="M 1260,520 l 80,-40 l 60,30 l 90,-60 l 70,40 l 120,-20 L 1680,560 L 1260,560 Z" fill="#6a3a4a" />
    <rect x={1260} y={180} width={420} height={380} fill="none" stroke="#e9dfcc" strokeWidth={16} /><path d="M 1470,180 L 1470,560 M 1260,370 L 1680,370" stroke="#e9dfcc" strokeWidth={12} />
    <rect x={1240} y={560} width={460} height={20} {...st('#e9dfcc', 3)} />
    <Glow x={1470} y={420} r={700} color="#ffb070" o={0.45} id={`${p}-sun`} />
    {/* posters */}
    <g transform="rotate(-3,330,300)"><rect x={240} y={170} width={190} height={260} {...st('#1e2a4a', 3)} />
      <path d="M 335,210 l 30,90 l -60,0 Z M 315,300 l -20,40 l 20,-8 M 355,300 l 20,40 l -20,-8" {...st('#e8e0d0', 2)} /><circle cx={335} cy={260} r={10} fill="#5aa0d0" />
      <text x={335} y={405} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={22} fill="#f0c040">SPACE</text></g>
    <g transform="rotate(2,600,250)"><rect x={520} y={150} width={170} height={210} {...st('#b5302a', 3)} />
      <ellipse cx={605} cy={240} rx={50} ry={30} {...st('#7a4a2a', 2)} /><path d="M 575,240 L 635,240 M 590,232 l 0,16 M 605,230 l 0,20 M 620,232 l 0,16" stroke="#f4efe2" strokeWidth={3} />
      <text x={605} y={335} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={20} fill="#fff">TEXAS</text></g>
    <Shelf x={720} y={470} w={360} items={['#d8b04a', '#3a6a8a', '#b5452a', '#5a7a4a', '#e0d8c8']} />
    <Molding y={20} c="#e0d6c4" />
    <Curtains x={1260} y={180} w={420} h={380} c="#3a6a9a" />
    <CeilingLight x={1000} y={30} />
    <Bookcase x={1760} y={846} w={240} h={420} />
    <Switch x={1160} y={460} /><Outlet x={1200} y={780} /><Crack x={140} y={560} s={0.9} />
    <Lamp x={1850} y={760} id={`${p}-lamp`} on={false} />
    <Rug x={980} y={960} w={760} h={120} p={p} />
    <Toys x={1120} y={1010} /><Basket x={160} y={1000} />
    {/* toy truck */}
    <g transform={`translate(${1320 + Math.sin(f / 40) * 2},960)`}><rect x={0} y={-50} width={150} height={44} rx={6} {...st('#c8302a', 3)} /><rect x={90} y={-86} width={56} height={40} {...st('#c8302a', 3)} />
      <circle cx={34} cy={-6} r={18} {...st('#2a2420', 3)} /><circle cx={118} cy={-6} r={18} {...st('#2a2420', 3)} /></g>
  </g>
);

const BunkBack: React.FC = () => (
  <g>
    <rect x={260} y={140} width={30} height={760} {...st('#8a5a34', 3)} /><rect x={1020} y={140} width={30} height={760} {...st('#8a5a34', 3)} />
    <rect x={290} y={300} width={730} height={70} {...st('#6a8ab0', 3)} />
    <rect x={290} y={360} width={730} height={40} {...st('#8a5a34', 3)} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1050} y={200 + i * 130} width={70} height={16} {...st('#8a5a34', 2)} />)}
    <rect x={1110} y={140} width={22} height={760} {...st('#8a5a34', 3)} />
    <rect x={300} y={640} width={720} height={60} rx={10} {...st('#e8e0cc', 3)} />
    <rect x={320} y={600} width={160} height={60} rx={20} {...st('#f4efe2', 3)} />
  </g>
);
const BunkFront: React.FC = () => (
  <g>
    <rect x={290} y={690} width={730} height={130} {...st('#4a6a9a', 3)} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${330 + i * 180},700 l 40,110`} stroke="#3a5a8a" strokeWidth={10} />)}
    <rect x={290} y={810} width={730} height={40} {...st('#8a5a34', 3)} />
  </g>
);

// ---------- shots 1-13 ----------
export const V2A: ShotFn[] = [
  // 1 · HOOK: the watch, extreme close-up. date 25>26 on "birthday", year rolls, the glass cracks
  ({f, at, word, t}) => {
    const s2 = at(2);
    // every action is locked to its spoken word
    const wBirthday = word(1, 'birthday'), wGuns = word(2, 'guns'), wWalls = word(2, 'walls');
    const dateFlip = f >= wBirthday ? 26 : 25;
    const spin = f >= s2 ? clamp01((f - s2) / 70) : 0;
    const year = f < s2 + 10 ? '2013' : String(2013 + Math.round(20 * clamp01((f - s2 - 10) / Math.max(10, wWalls - s2 - 10))));
    const crack = clamp01((f - (wWalls + 3)) / 6);
    return {
      world: <g>
        <Textures p="h1" />
        <rect x={-400} y={-400} width={2800} height={1900} fill="url(#h1-wood)" />
        <path d="M -200,1100 L 520,380 L 980,380 L 1640,1300 Z" fill={SKIN} stroke={INK} strokeWidth={6} />
        <path d="M 520,380 L 980,380 L 1120,560 L 380,560 Z" fill={SHADE} opacity={0.5} />
        {/* "smuggling guns": a revolver and bullets slide onto the table */}
        {f >= wGuns - 6 && <g transform={`translate(${lerp(1900, 1340, step(f, wGuns - 6, 12))},760) rotate(-18)`}>
          <rect x={-260} y={-34} width={300} height={56} rx={8} {...st('#3a3a40', 5)} />
          <circle cx={60} cy={0} r={58} {...st('#4a4a52', 5)} />
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={60 + Math.cos(i) * 34} cy={Math.sin(i) * 34} r={11} fill="#2a2a30" />)}
          <path d="M 100,20 L 220,150 L 170,190 L 70,60 Z" {...st('#6a4630', 5)} />
        </g>}
        {f >= wGuns && [0, 1, 2].map((i) => <rect key={i} x={lerp(1900, 1180 + i * 40, step(f, wGuns + i * 3, 12))} y={940 + i * 10} width={70} height={26} rx={12} {...st('#d8b050', 3)} />)}
        <Watch x={760} y={560} r={260} f={f} date={dateFlip} year={year} crack={crack} spin={spin} reflect={clamp01(1 - f / 75) * 0.9} />
        {/* "behind military walls": the shadow of a wall with barbed wire falls across the table */}
        {f >= wWalls - 4 && <g opacity={0.55 * step(f, wWalls - 4, 10)}>
          <path d="M -400,-400 L 2400,-400 L 2400,120 L -400,260 Z" fill="#120a10" />
          <path d="M -400,268 L 2400,128" stroke="#120a10" strokeWidth={8} />
          {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${-400 + i * 100},${268 - i * 5} l 14,-16 m -14,0 l 14,16`} stroke="#120a10" strokeWidth={6} />)}
        </g>}
        <Glow x={300} y={120} r={900} o={0.5} id="h1g" />
        <NightGrade o={0.35} />
      </g>,
      cam: mix(cam(780, 560, 1.0), cam(770, 560, 1.12), t),
      shake: crack > 0 && crack < 1 ? 6 : 0, dark: true,
    };
  },
  // 2 · HOOK: pull back from the wrist on the map to Joel at the table; route draws; fist on "One choice"
  ({f, at, word, body}) => {
    const s4 = at(4), wChoice = word(6, 'choice'), wInfected = word(5, 'infected');
    const pull = clamp01(f / Math.max(1, s4 + 40));
    const c = mix(cam(1180, 860, 2.6), cam(960, 560, 1.0), pull);
    const route = ['BOSTON', 'PITTSBURGH', 'JACKSON', 'COLORADO', 'SALT LAKE CITY'].map((k) => CITY[k]).map(([x, y]) => [x * 0.62 + 520, y * 0.42 + 720]);
    const draw = clamp01(f / 70);
    const fist = f >= wChoice;
    const flick = f >= wChoice - 6 && f < wChoice + 8 ? 0.55 + 0.45 * Math.abs(Math.sin(f * 1.7)) : 1;
    const l = life(f, 7);
    return {
      world: <g>
        <Textures p="h2" />
        <rect x={-400} y={-300} width={2800} height={1000} fill="url(#h2-wallpaper2)" />
        <Shelf x={180} y={360} w={420} items={['#6a5a4a', '#3a4a5a', '#8a3a2a', '#5a5a4a', '#c8c0b0', '#4a5a3a']} />
        <Molding y={10} c="#8a8a90" />
        <Bookcase x={180} y={700} w={330} h={300} />
        <Curtains x={1380} y={140} w={330} h={300} c="#5a4a3a" />
        <Radio x={1180} y={690} /><Switch x={1260} y={430} /><Crack x={700} y={200} /><Stain x={980} y={120} r={70} />
        <rect x={1380} y={140} width={330} height={300} fill="#3e5476" stroke="#e0d6c4" strokeWidth={14} />
        <circle cx={1640} cy={200} r={34} fill="#e8eef4" opacity={0.9} />
        <path d="M 1545,140 L 1545,440" stroke="#e0d6c4" strokeWidth={10} />
        <At x={960} y={1420} k={1.0}><Person look={JOEL_2033} expression={fist ? 'grit' : 'neutral'} bob={l.bob} blink={l.blink} pose={{lArm: 4, rArm: 4}} /></At>
        {/* table */}
        <rect x={-300} y={690} width={2500} height={600} fill="url(#h2-wood)" stroke={INK} strokeWidth={5} />
        <g transform="translate(500,720) skewX(-6)">
          <rect x={0} y={0} width={900} height={380} {...st('#e6d8b8', 4)} />
          <g transform="translate(20,-20) scale(0.62,0.42)"><path d={USA} {...st('#d4c29a', 4)} /></g>
        </g>
        <polyline points={route.map((q) => q.join(',')).join(' ')} fill="none" stroke="#b5302a" strokeWidth={6} strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - draw)} />
        {route.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={INK} />)}
        {/* "with a girl": a small paper cut-out of a girl travels at the head of the route */}
        {(() => {
          const seg = Math.min(route.length - 2, Math.floor(draw * (route.length - 1)));
          const k = draw * (route.length - 1) - seg;
          const gx = lerp(route[seg][0], route[seg + 1][0], Math.min(1, k)), gy = lerp(route[seg][1], route[seg + 1][1], Math.min(1, k));
          return <g transform={`translate(${gx},${gy - 6})`}>
            <rect x={-26} y={-110} width={52} height={104} rx={6} {...st('#f4efe2', 3)} />
            <g transform="translate(0,-14) scale(0.085)"><Person look={ELLIE_14} /></g>
          </g>;
        })()}
        {/* "Not the infected": a clicker's silhouette passes the window, then is gone */}
        {/* fully visible exactly on "infected": fades in 8 frames before, out over the next 28 */}
        {f >= wInfected - 8 && f < wInfected + 28 && <g opacity={f < wInfected ? (f - wInfected + 8) / 8 : 1 - (f - wInfected) / 28}>
          <g transform={`translate(${lerp(1420, 1680, clamp01((f - wInfected + 8) / 40))},440) scale(0.3)`}>
            <path d="M -110,-560 C -200,-640 -120,-760 0,-760 C 120,-760 200,-640 110,-560 L 140,-420 L 200,0 L -200,0 L -140,-420 Z" fill="#05070c" />
            {[-60, -20, 20, 60].map((a) => <path key={a} d={`M ${a},-700 L ${a * 2.2},-880`} stroke="#05070c" strokeWidth={34} strokeLinecap="round" />)}
          </g>
        </g>}
        {/* forearm from his body to the map, watch on the wrist */}
        <Forearm x1={1060} y1={760} x2={1180} y2={920} w={78} />
        <rect x={1010} y={700} width={110} height={90} rx={10} fill={FLANNEL} stroke={INK} strokeWidth={4} transform="rotate(-30,1065,745)" />
        <g transform="translate(1160,885) rotate(-35)"><rect x={-26} y={-12} width={52} height={24} rx={4} {...st('#3a2a20', 3)} /><circle r={19} {...st('#c9c2b4', 3)} /><circle r={13} fill="#e9e4da" />
          <path d="M -8,-6 L -2,0 L -6,7 M -2,0 L 8,-3" fill="none" stroke={INK} strokeWidth={1.5} /></g>
        <g transform="translate(1178,912) rotate(-37) scale(2.3)"><Hand shape={fist ? 'fist' : 'open'} skin={SKIN} sw={2.2} /></g>
        <Lamp x={1640} y={700} id="h2lamp" flicker={flick} />
        <NightGrade o={0.42} />
      </g>,
      cam: c,
      shake: fist && f < wChoice + 8 ? 3 : 0,
      dark: true,
      screen: null,
    };
  },
  // 3 · kid Joel on the bottom bunk, sunset
  ({f, t}) => {
    const l = life(f, 2);
    return {
      world: <g>
        <Textures p="k3" />
        <KidRoom p="k3" f={f} />
        <BunkBack />
        <At x={560} y={820} k={1.15}><Person look={JOEL_KID} expression="halfsmile" bob={l.bob} blink={l.blink} pose={{lArm: 20, lElbow: -40, rArm: 14}} /></At>
        <BunkFront />
      </g>,
      cam: mix(cam(820, 520, 1.05), cam(760, 520, 1.14), t),
      screen: <CornerTag text="AUSTIN, TEXAS · 1991" f={f} />,
    };
  },
  // 4 · three crayon drawings go grey on "No gun / No beard / No scars"
  ({f, word}) => {
    const ts = [word(8, 'gun'), word(9, 'beard'), word(10, 'scars')];
    const grey = ts.map((a) => step(f, a, 8));
    const focus = f >= ts[2] ? 1360 : f >= ts[1] ? 960 : 560;
    const prevFocus = f >= ts[2] ? 960 : f >= ts[1] ? 560 : 560;
    const since = f >= ts[2] ? f - ts[2] : f >= ts[1] ? f - ts[1] : f;
    const cx = lerp(prevFocus, focus, step(since, 0, 10));
    const drawings: React.ReactNode[] = [
      <g key="g"><path d="M -110,-10 L 60,-10 L 60,-40 L 100,-40 L 100,10 L -20,10 L -40,80 L -90,80 L -70,10 L -110,10 Z" fill="none" stroke="#2a2a2a" strokeWidth={9} strokeLinejoin="round" />
        <path d="M -20,10 q 10,30 -10,40" fill="none" stroke="#2a2a2a" strokeWidth={7} /></g>,
      <g key="b"><circle cx={0} cy={-40} r={70} fill="none" stroke="#8a5a2a" strokeWidth={9} />
        <path d="M -70,-20 Q -60,90 0,100 Q 60,90 70,-20 Q 40,40 0,40 Q -40,40 -70,-20 Z" fill="#7a4a2a" opacity={0.9} />
        <circle cx={-25} cy={-55} r={7} fill="#2a2a2a" /><circle cx={25} cy={-55} r={7} fill="#2a2a2a" /></g>,
      <g key="s"><circle cx={0} cy={0} r={90} fill="none" stroke="#c8302a" strokeWidth={9} />
        <path d="M -40,-50 L 40,40 M -30,-20 l 20,-14 M -10,2 l 20,-14 M 10,24 l 20,-14" stroke="#c8302a" strokeWidth={9} strokeLinecap="round" /></g>,
    ];
    return {
      world: <g>
        <Textures p="k4" />
        <rect x={-400} y={-300} width={2800} height={1700} fill="url(#k4-kidwall)" />
        <Glow x={1700} y={200} r={900} color="#ffb070" o={0.35} id="k4s" />
        {drawings.map((d, i) => {
          const x = 560 + i * 400;
          return (
            <g key={i} transform={`translate(${x},540) rotate(${[-4, 3, -2][i]})`}>
              <rect x={-170} y={-210} width={340} height={420} {...st('#f6f1e4', 3)} />
              <circle cx={0} cy={-190} r={11} {...st('#d03a2a', 2)} />
              <g filter={grey[i] > 0.5 ? 'url(#greyf)' : undefined} opacity={1 - grey[i] * 0.55}>{d}</g>
              <path d="M -150,190 L 150,-190" stroke="#9a9a9a" strokeWidth={10} opacity={grey[i] * 0.8} strokeLinecap="round" />
            </g>
          );
        })}
        <defs><filter id="greyf"><feColorMatrix type="saturate" values="0" /></filter></defs>
      </g>,
      cam: cam(cx, 540, 1.55),
    };
  },
  // 5 · photo album: a hand lays the first photo
  ({f, t}) => {
    const place = step(f, 8, 30);
    const px = lerp(1500, 1180, place), py = lerp(980, 380, place);
    return {
      world: <g>
        <Textures p="a5" />
        <rect x={-200} y={-200} width={2400} height={1500} fill="url(#a5-wood)" />
        <rect x={220} y={100} width={1480} height={880} rx={24} {...st('#5a2e22', 5)} />
        <rect x={260} y={130} width={690} height={820} {...st('#efe4cc')} /><rect x={970} y={130} width={690} height={820} {...st('#ece0c6')} />
        <path d="M 960,130 L 960,950" stroke={INK} strokeWidth={6} />
        {[[320, 190], [640, 250], [340, 560], [1040, 620], [1360, 560]].map(([x, y], i) => (
          <g key={i}><rect x={x} y={y} width={240} height={190} {...st('#d8ccb2', 2)} />
            <text x={x + 120} y={y + 128} textAnchor="middle" fontFamily="Georgia" fontSize={100} fill="#a8987a">?</text></g>
        ))}
        <g transform={`translate(${px},${py}) rotate(${lerp(14, 3, place)})`}>
          <rect x={-130} y={-105} width={260} height={210} {...st('#f8f4ec', 3)} />
          <rect x={-115} y={-90} width={230} height={150} fill="#9ac0d8" />
          <rect x={-115} y={20} width={230} height={40} fill="#7aa45c" />
          <g transform="translate(-40,58) scale(0.12)"><Person look={JOEL_KID} expression="halfsmile" /></g>
          <g transform="translate(40,58) scale(0.12)"><Person look={TOMMY_KID} expression="halfsmile" /></g>
          <g transform={`translate(120,90) rotate(-30) scale(2.2)`}><Hand shape="hold" skin={SKIN} sw={1.6} /></g>
        </g>
        <Glow x={500} y={100} r={900} o={0.35} id="a5g" />
        <NightGrade o={0.25} />
      </g>,
      cam: mix(cam(1100, 540, 1.1), cam(1150, 520, 1.25), t), dark: true,
    };
  },
  // 6 · Tommy climbs down from the top bunk and copies Joel
  ({f, word, t}) => {
    const s14 = word(14, 'tommy');
    const down = step(f, 4, 36);
    const tx = lerp(1080, 760, step(f, 34, 18)), ty = lerp(380, 820, down);
    const copy = f > 54;
    const pose = {lArm: 40, lElbow: -95, rArm: 40, rElbow: -95};
    return {
      world: <g>
        <Textures p="k6" />
        <KidRoom p="k6" f={f} />
        <BunkBack />
        <At x={520} y={820} k={1.15}><Person look={JOEL_KID} expression="halfsmile" pose={pose} bob={life(f).bob} /></At>
        <BunkFront />
        <At x={tx} y={ty} k={1.05}><Person look={TOMMY_KID} expression={copy ? 'grit' : 'halfsmile'} pose={copy ? pose : {lArm: 150, lElbow: -20, rArm: 150, rElbow: -20}} bob={copy ? life(f, 3).bob : 0} /></At>
      </g>,
      cam: mix(cam(820, 500, 1.1), cam(700, 540, 1.18), t),
      screen: f >= s14 ? <NameLabel text="TOMMY" x={sx(tx, cam(700, 540, 1.18)) + 120} y={250} ax={sx(tx, cam(700, 540, 1.18)) + 40} ay={360} f={f - s14} /> : null,
    };
  },
  // 7 · back yard at golden hour: walk shoulder to shoulder, baseball through a window, they bolt
  ({f, at, word, t}) => {
    const s17 = word(17, 'trouble') - 4; // the ball is thrown just before "trouble" and lands on it
    const run = f >= s17 + 14 ? step(f, s17 + 14, 20) : 0;
    const ball = f >= s17 ? clamp01((f - s17) / 12) : 0;
    const walkX = lerp(560, 760, clamp01(f / Math.max(1, s17)));
    const bx = lerp(walkX, 0, run);
    return {
      world: <g>
        <Textures p="y7" />
        <rect x={-400} y={-300} width={2800} height={900} fill="#f2a868" />
        <circle cx={1700} cy={420} r={110} fill="#ffe0a0" />
        <rect x={-400} y={240} width={1500} height={560} fill="url(#y7-brick)" stroke={INK} strokeWidth={4} />
        <rect x={500} y={340} width={300} height={240} fill="#5a7a9a" stroke="#e9dfcc" strokeWidth={14} />
        {ball >= 1 && <g stroke="#fff" strokeWidth={4}><path d="M 650,450 l -60,-50 M 650,450 l 70,-30 M 650,450 l -30,70 M 650,450 l 60,50 M 650,450 l -80,10" /></g>}
        {ball >= 1 && <circle cx={650} cy={450} r={30} fill="#2a2a3a" />}
        {Array.from({length: 18}, (_, i) => <rect key={i} x={1100 + i * 60} y={460 + (i % 2) * 6} width={52} height={340} {...st('#b8855a', 2)} />)}
        <rect x={-400} y={800} width={2800} height={500} fill="#7aa04a" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${i * 360},820 q 30,-30 60,0`} fill="none" stroke="#5a8a3a" strokeWidth={6} />)}
        <path d="M 400,980 L 1400,820 L 1600,820 L 700,980 Z" fill={SHADE} opacity={0.6} />
        {ball > 0 && ball < 1 && <circle cx={lerp(1700, 650, ball)} cy={lerp(700, 450, ball) - Math.sin(ball * Math.PI) * 160} r={16} {...st('#f4f0e6', 3)} />}
        {/* "Into fights": a bigger kid steps in; the brothers shove him back together */}
        {(() => {
          const s16 = at(16), wFights = word(16, 'fights');
          const fight = f >= s16 && f < s17;
          const shove = fight ? step(f, wFights, 6) : 0;
          const bigX = f < s16 ? 2200 : lerp(1350, 1560, shove);
          return <>
            {f >= s16 - 10 && f < s17 + 10 && <At x={bigX} y={960} k={1.12} rot={shove * 10} flip><Person look={BIG_KID} view="threequarter" expression={shove > 0.5 ? 'shocked' : 'angry'} pose={{lArm: 30, rArm: 30}} /></At>}
            <At x={bx} y={960} k={1.0}><Person look={JOEL_KID} pose={fight ? PUSH : walk(f, run ? 1.8 : 1)} bob={fight ? 0 : walkBob(f, run ? 1.8 : 1)} expression={fight ? 'angry' : ball >= 1 ? 'shocked' : 'halfsmile'} /></At>
            <At x={bx + 240} y={960} k={0.92}><Person look={TOMMY_KID} pose={fight ? PUSH : walk(f + 5, run ? 1.9 : 1)} bob={fight ? 0 : walkBob(f + 5, run ? 1.9 : 1)} expression={fight ? 'grit' : ball >= 1 ? 'shocked' : 'halfsmile'} /></At>
          </>;
        })()}
        <Glow x={1700} y={420} r={1200} color="#ffb060" o={0.4} id="y7g" />
      </g>,
      cam: mix(cam(760, 560, 1.05), cam(700, 560, 1.12), t),
    };
  },
  // 8 · big hands hold newborn Sarah; her hand grabs his finger
  ({f, at, t}) => {
    const s19 = at(19), s20 = at(20);
    const grab = step(f, s19, 14);
    const l = life(f, 9);
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1700} fill="#cfdcd0" />
        <rect x={1100} y={-100} width={700} height={800} fill="#f4f6ee" />
        <Glow x={1450} y={300} r={900} color="#fff6e0" o={0.6} id="b8g" />
        {/* forearms */}
        <path d="M -200,1200 L 380,760 L 520,860 L 0,1300 Z" {...st(SKIN, 6)} />
        <path d="M 2100,1200 L 1500,760 L 1360,860 L 1900,1300 Z" {...st(SKIN, 6)} />
        {/* blanket bundle */}
        <ellipse cx={940} cy={720} rx={560} ry={290} {...st('#f2e6d4', 6)} />
        <path d="M 400,720 Q 940,560 1480,720" fill="none" stroke="#d8c8b0" strokeWidth={10} />
        {/* baby face */}
        <ellipse cx={760} cy={640} rx={210} ry={190} {...st('#ecbd9a', 6)} />
        <path d="M 660,620 q 25,-20 50,0 M 790,620 q 25,-20 50,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={750} cy={700} rx={22} ry={12 + l.bob} fill="#c87a6a" />
        <ellipse cx={640} cy={680} rx={36} ry={20} fill="#e88a7a" opacity={0.35} /><ellipse cx={880} cy={680} rx={36} ry={20} fill="#e88a7a" opacity={0.35} />
        <path d="M 700,470 q 30,-40 70,-10" fill="none" stroke="#6b4a33" strokeWidth={8} strokeLinecap="round" />
        {/* his finger and her tiny hand */}
        <g transform="translate(1180,700) rotate(-70) scale(4.2)"><Hand shape="point" skin={SKIN} sw={1.4} /></g>
        <g transform={`translate(${lerp(1000, 1090, grab)},${lerp(840, 700, grab)})`}>
          <circle r={46} {...st('#ecbd9a', 5)} />
          {[-30, -10, 10, 30].map((a) => <ellipse key={a} cx={a * 0.9} cy={-34 + Math.abs(a) * 0.2} rx={12} ry={18} {...st('#ecbd9a', 4)} />)}
        </g>
      </g>,
      cam: mix(cam(900, 640, 1.0), cam(960, 660, 1.12), t),
      screen: f >= s20 ? <NameLabel text="SARAH" x={1540} y={260} ax={1180} ay={420} f={f - s20} /> : null,
    };
  },
  // 9 · small kitchen at night: Joel feeds little Sarah in a high chair
  ({f, t}) => {
    const sp = Math.sin(f / 9);
    return {
      world: <g>
        <Textures p="c9" />
        <rect x={-400} y={-300} width={2800} height={1150} fill="url(#c9-wallpaper)" />
        <rect x={-400} y={830} width={2800} height={500} fill="url(#c9-tile)" />
        <Baseboard y={836} />
        <rect x={-100} y={140} width={560} height={180} {...st('#6a4a30')} /><path d="M 180,140 L 180,320" stroke={INK} strokeWidth={3} />
        <rect x={-100} y={500} width={560} height={330} {...st('#6a4a30')} /><rect x={-120} y={480} width={600} height={30} {...st('#c8bca4')} />
        <rect x={1460} y={200} width={300} height={640} rx={20} {...st('#d8d4c8')} />
        {[[1500, 260, '#f0c040'], [1600, 300, '#5aa0d0'], [1520, 420, '#e86a8a']].map(([x, y, c], i) => (
          <g key={i} transform={`rotate(${(i - 1) * 6},${x},${y})`}><rect x={x as number} y={y as number} width={90} height={110} {...st('#fff', 2)} />
            <path d={`M ${(x as number) + 20},${(y as number) + 70} l 20,-40 l 20,40 Z`} fill={c as string} /><circle cx={(x as number) + 70} cy={(y as number) + 25} r={10} fill="#f0c040" /></g>
        ))}
        <circle cx={1120} cy={200} r={60} {...st('#f4efe2', 3)} /><path d="M 1120,200 L 1120,160 M 1120,200 L 1150,215" stroke={INK} strokeWidth={4} />
        <Molding y={30} />
        <rect x={-60} y={400} width={70} height={84} {...st('#d84a3a', 3)} /><rect x={20} y={380} width={60} height={104} {...st('#f0c040', 3)} />
        <Radio x={200} y={480} /><Switch x={1300} y={420} /><Outlet x={980} y={620} /><Crack x={560} y={520} /><Stain x={420} y={140} r={50} />
        <path d="M 860,-100 L 860,180" stroke={INK} strokeWidth={4} />
        <path d="M 780,180 L 940,180 L 900,240 L 820,240 Z" {...st('#e0a050', 3)} />
        <Glow x={860} y={300} r={700} o={0.7} id="c9g" />
        <At x={640} y={1300} k={0.95}><Person look={JOEL_20} expression="halfsmile" bob={life(f).bob} blink={life(f).blink} pose={{lArm: 60 + sp * 6, lElbow: -70, lHand: 'hold'}} /></At>
        <rect x={-300} y={860} width={1200} height={500} fill="url(#c9-wood)" stroke={INK} strokeWidth={5} />
        {/* high chair + Sarah */}
        <rect x={1060} y={560} width={300} height={40} {...st('#e8e0d0', 4)} />
        <path d="M 1080,600 L 1040,1080 M 1340,600 L 1380,1080" stroke="#c8c0b0" strokeWidth={16} />
        <At x={1210} y={900} k={0.85}><Person look={SARAH_5} expression={sp > 0.3 ? 'shocked' : 'halfsmile'} mouthOpen={sp > 0.3 ? 0.8 : 0} blink={life(f, 4).blink} /></At>
        <rect x={1040} y={720} width={340} height={60} rx={10} {...st('#e8e0d0', 4)} />
        <g transform={`translate(${1010 + sp * 30},${640 - sp * 30}) rotate(-60)`}><rect x={-4} y={-90} width={8} height={90} fill="#c8c8c8" stroke={INK} strokeWidth={2} /><ellipse cx={0} cy={-96} rx={14} ry={10} {...st('#c8c8c8', 2)} /></g>
        <NightGrade o={0.38} />
      </g>,
      cam: mix(cam(900, 560, 1.05), cam(960, 560, 1.12), t),
      dark: true,
    };
  },
  // 10 · work hands: hammer on a beam; pay stub slides under a mug on "small money"
  ({f, word, t}) => {
    const s24 = word(24, 'money') - 4;
    const hit = Math.abs(Math.sin(f / 5));
    const stub = step(f, s24, 12);
    return {
      world: <g>
        <Textures p="w10" />
        <rect x={-400} y={-300} width={2800} height={1700} fill="#8ab4d4" />
        {[0, 1, 2].map((i) => <rect key={i} x={-400} y={120 + i * 220} width={2800} height={26} {...st('#b5452a', 2)} />)}
        <rect x={-400} y={620} width={2800} height={180} fill="url(#w10-wood)" stroke={INK} strokeWidth={5} />
        {/* nail held between finger and thumb (left hand), hammer swinging in a gripping right hand */}
        <rect x={752} y={520} width={14} height={110} {...st('#9a9a9a', 3)} /><rect x={734} y={510} width={50} height={14} rx={4} {...st('#9a9a9a', 3)} />
        <path d="M 120,1300 L 560,620 L 690,700 L 300,1340 Z" {...st(SKIN, 6)} />
        <path d="M 560,620 Q 640,540 740,560 L 748,600 Q 660,610 640,660 Z" {...st(SKIN, 5)} />
        <rect x={430} y={760} width={210} height={120} rx={10} fill={FLANNEL} stroke={INK} strokeWidth={5} transform="rotate(-57,535,820)" />
        <g transform={`translate(1420,900) rotate(${-25 + hit * 28})`}>
          <path d="M 120,520 L 40,40 L 160,20 L 260,520 Z" {...st(SKIN, 6)} />
          <rect x={30} y={420} width={250} height={140} rx={12} fill={FLANNEL} stroke={INK} strokeWidth={5} />
          <rect x={-560} y={-20} width={620} height={46} rx={10} {...st('#8a5a34', 5)} />
          <rect x={-640} y={-80} width={110} height={160} rx={8} {...st('#5a5a62', 5)} />
          <ellipse cx={100} cy={0} rx={80} ry={66} {...st(SKIN, 6)} />
          {[-40, -12, 16, 44].map((x) => <path key={x} d={`M ${70 + x},-50 q 30,40 0,90`} fill="none" stroke={INK} strokeWidth={3} opacity={0.7} />)}
        </g>
        <Mug x={1560} y={640} c="#3a5a7a" steam={f} />
        {stub > 0 && <g transform={`translate(${lerp(2200, 1480, stub)},${600}) rotate(-6)`}>
          <rect x={-160} y={-40} width={300} height={170} {...st('#f4efe2', 4)} />
          <text x={-10} y={10} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={22} fill={INK} letterSpacing={2}>PAY · WEEK 31</text>
          <text x={-10} y={90} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={60} fill={INK}>$412.60</text>
        </g>}
        <Mug x={1560} y={640} c="#3a5a7a" />
        <Glow x={1700} y={0} r={1200} color="#fff0c8" o={0.4} id="w10g" />
      </g>,
      cam: mix(cam(960, 620, 1.0), cam(1080, 620, 1.1), t),
    };
  },
  // 11 · muddy little soccer cleats by the front door
  ({f, t}) => (
    {
      world: <g>
        <Textures p="d11" />
        <rect x={-400} y={-300} width={2800} height={1000} fill="url(#d11-wallpaper)" />
        <rect x={700} y={-300} width={560} height={1000} {...st('#6a3a2a', 5)} />
        <circle cx={1180} cy={380} r={18} {...st('#d8b860', 3)} />
        <rect x={-400} y={700} width={2800} height={600} fill="url(#d11-planks)" />
        <Baseboard y={706} />
        {[620, 860].map((x, i) => (
          <g key={x} transform={`translate(${x},880) rotate(${i ? 8 : -6})`}>
            <path d="M -110,0 L -100,-90 Q -60,-120 0,-110 L 90,-60 Q 130,-30 120,0 Z" {...st('#e8e0d0', 5)} />
            <path d="M -100,-30 Q 0,-10 120,-20" fill="none" stroke="#5a3a2a" strokeWidth={22} opacity={0.6} />
            <path d="M -40,-100 L 40,-70" stroke="#e0507a" strokeWidth={10} />
            {[-80, -40, 0, 40, 80].map((s) => <rect key={s} x={s - 6} y={0} width={12} height={16} fill="#3a2a20" />)}
            <ellipse cx={-30} cy={-40} rx={22} ry={10} fill="#5a3a24" />
          </g>
        ))}
        <g transform={`translate(1180,860) rotate(${f * 0.4})`}><circle r={90} {...st('#f4f0e6', 5)} />
          <path d="M 0,-40 L 38,-12 L 24,32 L -24,32 L -38,-12 Z" fill="#2a2a2a" /><path d="M 0,-40 L 0,-90 M 38,-12 L 86,-28 M 24,32 L 52,72 M -24,32 L -52,72 M -38,-12 L -86,-28" stroke="#2a2a2a" strokeWidth={4} /></g>
        <Glow x={960} y={100} r={900} o={0.45} id="d11g" />
        <NightGrade o={0.35} />
      </g>,
      cam: mix(cam(900, 720, 1.15), cam(900, 760, 1.28), t), dark: true,
    }
  ),
  // 12 · plate under foil and the note (night kitchen counter)
  ({f, t}) => ({
    world: <g>
      <Textures p="p12" />
      <rect x={-400} y={-300} width={2800} height={900} fill="url(#p12-wallpaper)" />
      <rect x={-400} y={560} width={2800} height={700} fill="#c8bca4" stroke={INK} strokeWidth={5} />
      <ellipse cx={820} cy={720} rx={360} ry={120} {...st('#f2efe8', 5)} />
      <path d="M 540,710 Q 820,470 1100,710 Q 820,780 540,710 Z" {...st('#c8ccd4', 4)} />
      <path d="M 640,640 l 60,-50 M 800,580 l 60,10 M 940,610 l 40,40" stroke="#f4f6f8" strokeWidth={8} opacity={0.8} />
      <g transform="translate(1300,650) rotate(6)">
        <rect x={-170} y={-150} width={340} height={300} fill="#f4dc6a" stroke={INK} strokeWidth={4} />
        <text x={0} y={-60} textAnchor="middle" fontFamily='"Segoe Print", "Comic Sans MS", cursive' fontSize={38} fill="#2a2a4a">DINNER'S IN</text>
        <text x={0} y={-4} textAnchor="middle" fontFamily='"Segoe Print", "Comic Sans MS", cursive' fontSize={38} fill="#2a2a4a">THE FRIDGE</text>
        <text x={0} y={80} textAnchor="middle" fontFamily='"Segoe Print", "Comic Sans MS", cursive' fontSize={50} fill="#c0303a">♥ S</text>
      </g>
      <Glow x={900} y={300} r={900} o={0.55 + Math.sin(f / 20) * 0.03} id="p12g" />
      <NightGrade o={0.4} />
    </g>,
    cam: mix(cam(1000, 620, 1.05), cam(1080, 640, 1.18), t), dark: true,
  }),
  // 13 · Sarah at the window in the porch light; headlights sweep her face; she smiles
  ({f, body}) => {
    const sweep = clamp01((f - body * 0.45) / (body * 0.35));
    const smile = sweep > 0.5;
    const l = life(f, 6);
    return {
      world: <g>
        <Textures p="n13" />
        <rect x={-400} y={-300} width={2800} height={1700} fill="url(#n13-wallpaper)" />
        <rect x={980} y={80} width={760} height={720} fill="#0e1428" />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={1000 + (i * 137) % 720} cy={120 + (i * 71) % 300} r={2.5} fill="#fff" opacity={0.6} />)}
        <path d="M 980,640 L 1200,560 L 1300,620 L 1500,540 L 1740,600 L 1740,800 L 980,800 Z" fill="#1a1a28" />
        <rect x={1380} y={560} width={70} height={50} fill="#f2c76a" />
        <rect x={980} y={80} width={760} height={720} fill="none" stroke="#e0d6c4" strokeWidth={20} /><path d="M 1360,80 L 1360,800" stroke="#e0d6c4" strokeWidth={14} />
        <rect x={950} y={800} width={820} height={30} {...st('#e0d6c4', 3)} />
        <Molding y={20} />
        <Curtains x={980} y={80} w={760} h={720} c="#6a2e36" />
        <Switch x={760} y={520} /><Crack x={600} y={180} /><Bookcase x={460} y={1000} w={260} h={460} />
        <Frame x={200} y={180} w={220} h={280} inner="#a8c0c8" rot={-2} />
        <Frame x={480} y={240} w={180} h={180} inner="#c8b0a0" rot={3} />
        <Plant x={300} y={1000} s={1.2} />
        <Glow x={1360} y={300} r={600} color="#ffb060" o={0.55} id="n13porch" />
        <At x={1100} y={1880} k={1.75}><Person look={SARAH} view="threequarter" expression={smile ? 'halfsmile' : 'neutral'} bob={l.bob} blink={l.blink} pose={{lArm: 30, lElbow: -120}} /></At>
        {sweep > 0 && sweep < 1 && <g style={{mixBlendMode: 'screen'}}><path d={`M ${lerp(2400, -600, sweep)},-200 l 340,0 l -220,1500 l -500,0 Z`} fill="#fff4d0" opacity={0.55 * Math.sin(sweep * Math.PI)} /></g>}
        <NightGrade o={0.42} />
      </g>,
      cam: mix(cam(1160, 540, 1.05), cam(1180, 520, 1.15), clamp01(f / body)),
      dark: true,
    };
  },
];
export {talk};
