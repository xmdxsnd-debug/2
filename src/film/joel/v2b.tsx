import React from 'react';
import {Hand, Person} from '../../rig/Person';
import {JOEL_2013, RUNNER, SARAH, TOMMY_2013} from '../../rig/cast';
import {INK, SHADE} from '../../rig/types';
import {At, Silhouette, st} from '../../sets/kit';
import {Baseboard, CouchBack, CouchFront, Frame, Glow, Lamp, Mug, NightGrade, Plant, Rug, Shelf, Textures} from '../../sets/kit2';
import {Basket, CeilingLight, CoatRack, Crack, Curtains, Molding, Newspaper, Outlet, Radio, Shoes, Stain, Switch} from '../../sets/kit3';
import {CornerTag, SANS, life, talk} from '../engine';
import type {ShotFn} from '../types';
import {Watch} from './v2a';
import {cam, clamp01, lerp, mix, step} from './util';

const SKIN = JOEL_2013.skin;
const SHIRT = JOEL_2013.top.base;

// ---------- the living room (Chapter I anchor), night ----------
const LivingRoom: React.FC<{p: string; f: number; tv?: boolean}> = ({p, f, tv = true}) => {
  const tvFl = 0.8 + 0.2 * Math.sin(f / 3) * Math.sin(f / 7);
  return (
    <g>
      <Textures p={p} />
      <rect x={-600} y={-300} width={3200} height={1150} fill={`url(#${p}-wallpaper)`} />
      <rect x={-600} y={850} width={3200} height={500} fill={`url(#${p}-planks)`} />
      <Baseboard y={856} />
      {/* front door, left */}
      <rect x={-260} y={200} width={300} height={656} {...st('#5a3424', 5)} /><circle cx={0} cy={540} r={14} {...st('#d8b860', 3)} />
      <rect x={-220} y={250} width={220} height={240} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
      {/* window with porch light */}
      <rect x={180} y={170} width={380} height={360} fill="#101628" /><rect x={420} y={380} width={60} height={50} fill="#f2c76a" />
      <rect x={180} y={170} width={380} height={360} fill="none" stroke="#e0d6c4" strokeWidth={16} /><path d="M 370,170 L 370,530" stroke="#e0d6c4" strokeWidth={10} />
      <rect x={160} y={530} width={420} height={20} {...st('#e0d6c4', 3)} />
      <Frame x={700} y={150} w={200} h={250} inner="#a8c0c8" rot={-2}><g transform="translate(800,380) scale(0.2)"><Person look={SARAH} expression="halfsmile" /></g></Frame>
      <Frame x={940} y={210} w={170} h={170} inner="#c8b0a0" rot={3} />
      <Shelf x={1180} y={360} w={420} />
      {/* kitchen doorway with the calendar */}
      <rect x={1720} y={170} width={420} height={686} fill="#2a2028" stroke={INK} strokeWidth={5} />
      <rect x={1760} y={230} width={160} height={200} {...st('#f4efe2', 3)} /><rect x={1760} y={230} width={160} height={40} fill="#b5302a" />
      <Molding y={30} />
      <Curtains x={180} y={170} w={380} h={360} />
      <CeilingLight x={1000} y={40} />
      <Switch x={70} y={470} /><Outlet x={1440} y={800} /><Outlet x={640} y={800} />
      <Crack x={1120} y={480} /><Crack x={300} y={640} s={0.8} /><Stain x={1500} y={420} r={60} />
      <CoatRack x={110} y={856} coats={['#6a4a34', '#3a4a6a']} />
      <CouchBack x={560} y={890} w={860} />
      {/* TV, right */}
      <rect x={1500} y={600} width={260} height={190} rx={10} {...st('#2a2a30', 4)} />
      <rect x={1518} y={618} width={224} height={154} fill={tv ? '#6a9ac0' : '#1a1a22'} opacity={tv ? tvFl : 1} />
      <rect x={1520} y={790} width={220} height={70} {...st('#4a3a2e', 3)} />
      {tv && <Glow x={1630} y={700} r={600} color="#7ab0e0" o={0.4 * tvFl} id={`${p}-tv`} />}
      <Lamp x={430} y={870} id={`${p}-lamp`} />
      <Plant x={1880} y={1000} s={1.1} />
      <Rug x={990} y={1000} w={900} h={130} p={p} />
      <Newspaper x={1320} y={980} /><Shoes x={40} y={900} /><Basket x={1460} y={920} />
      <Radio x={1530} y={600} />
    </g>
  );
};

const Kitchen: React.FC<{p: string; f: number; door?: number}> = ({p, f, door = 0}) => (
  <g>
    <Textures p={p} />
    <rect x={-600} y={-300} width={3200} height={1150} fill={`url(#${p}-wallpaper)`} />
    <rect x={-600} y={830} width={3200} height={600} fill={`url(#${p}-tile)`} />
    <Baseboard y={836} />
    <rect x={-200} y={140} width={700} height={200} {...st('#5a3e28')} /><path d="M 150,140 L 150,340" stroke={INK} strokeWidth={3} />
    <rect x={-200} y={520} width={700} height={310} {...st('#5a3e28')} /><rect x={-220} y={500} width={740} height={30} {...st('#c8bca4')} />
    <rect x={600} y={200} width={300} height={640} rx={20} {...st('#d8d4c8')} />
    <rect x={630} y={260} width={90} height={110} {...st('#fff', 2)} transform="rotate(-5,675,315)" /><path d="M 650,340 l 20,-40 l 20,40 Z" fill="#f0c040" />
    <circle cx={1060} cy={200} r={56} {...st('#f4efe2', 3)} /><path d="M 1060,200 L 1060,160 M 1060,200 L 1085,212" stroke={INK} strokeWidth={4} />
    <Molding y={30} />
    {/* counter clutter: cereal boxes, kettle, dish rack, radio; hanging pans */}
    <rect x={-120} y={420} width={70} height={84} {...st('#d84a3a', 3)} /><rect x={-40} y={400} width={60} height={104} {...st('#f0c040', 3)} />
    <path d="M 60,500 q 0,-70 50,-70 q 50,0 50,70 Z" {...st('#9aa8b0', 3)} /><path d="M 160,460 q 30,-10 30,20" fill="none" stroke={INK} strokeWidth={4} />
    <Radio x={230} y={500} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${410 + i * 22},500 l 0,-60`} stroke="#c8c8c8" strokeWidth={6} />)}
    <path d="M -150,90 L 520,90" stroke={INK} strokeWidth={5} />
    {[-80, 80, 240, 400].map((x, i) => <g key={x}><path d={`M ${x},90 l 0,30`} stroke={INK} strokeWidth={3} /><circle cx={x} cy={150 + (i % 2) * 10} r={34 + (i % 2) * 8} {...st('#4a4a52', 3)} /></g>)}
    <Switch x={940} y={420} /><Outlet x={560} y={560} /><Crack x={1180} y={600} /><Stain x={1150} y={160} r={50} />
    {/* back door with a glass pane, right */}
    <rect x={1300} y={160} width={420} height={680} {...st('#6a4a32', 5)} />
    <rect x={1360} y={220} width={300} height={300} fill="#101628" stroke={INK} strokeWidth={4} />
    {door > 0 && <g stroke="#e8eef4" strokeWidth={4} fill="none">
      <path d="M 1510,370 l -120,-120 M 1510,370 l 140,-100 M 1510,370 l -110,140 M 1510,370 l 130,120 M 1510,370 l 10,-150" />
      {[...Array(8)].map((_, i) => <path key={i} d={`M ${1510 + Math.cos(i) * 60 * door},${370 + Math.sin(i * 2) * 60 * door} l 14,8`} />)}
    </g>}
    <circle cx={1350} cy={540} r={14} {...st('#c8b060', 3)} />
    <path d="M 860,-100 L 860,180" stroke={INK} strokeWidth={4} />
    <path d="M 780,180 L 940,180 L 900,240 L 820,240 Z" {...st('#e0a050', 3)} />
    <Glow x={860} y={300} r={650} o={0.5} id={`${p}-pend`} />
  </g>
);

const Fire: React.FC<{x: number; y: number; s: number; f: number; seed?: number}> = ({x, y, s, f, seed = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4].map((i) => {
      const h = 120 + 50 * Math.sin(f / 4 + i * 1.7 + seed);
      return <path key={i} d={`M ${i * 40 - 100},0 Q ${i * 40 - 120},${-h * 0.5} ${i * 40 - 80},${-h} Q ${i * 40 - 60},${-h * 0.5} ${i * 40 - 60},0 Z`} fill={i % 2 ? '#ffb030' : '#ff6a20'} stroke={INK} strokeWidth={2} />;
    })}
  </g>
);
const BurnHouse: React.FC<{x: number; f: number; seed: number}> = ({x, f, seed}) => (
  <g>
    <path d={`M ${x - 220},700 L ${x - 220},420 L ${x},280 L ${x + 220},420 L ${x + 220},700 Z`} {...st('#3a2a2a', 4)} />
    <rect x={x - 150} y={480} width={90} height={90} fill="#ff9a30" /><rect x={x + 60} y={480} width={90} height={90} fill="#ff7a20" />
    <Fire x={x} y={430} s={1.3} f={f} seed={seed} />
    <Glow x={x} y={450} r={420} color="#ff7a30" o={0.6} id={`bh${seed}`} />
  </g>
);

// ---------- shots 14-29 ----------
export const V2B: ShotFn[] = [
  // 14 · calendar SEPTEMBER 2013 with 26 circled; tilt down to a cupcake with a lit candle
  ({f, at, word}) => {
    const days = Array.from({length: 30}, (_, i) => i + 1);
    const circ = step(f, word(28, '2013'), 12);       // 26 circled on "2013"
    const tilt = step(f, at(29) - 8, 22);              // lands on the cupcake as "thirty-two" is said
    const flame = 1 + 0.15 * Math.sin(f / 2.3);
    return {
      world: <g>
        <Textures p="c14" />
        <rect x={-400} y={-600} width={2800} height={2400} fill="url(#c14-wallpaper)" />
        <g transform="translate(960,180) rotate(-2)">
          <rect x={-380} y={-260} width={760} height={560} {...st('#f6f1e4', 4)} />
          <rect x={-380} y={-260} width={760} height={90} fill="#b5302a" stroke={INK} strokeWidth={4} />
          <text x={0} y={-200} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={46} fill="#fff" letterSpacing={6}>SEPTEMBER 2013</text>
          {days.map((d, i) => {
            const c = (i + 0) % 7, r = Math.floor((i + 0) / 7);
            const x = -320 + c * 105, y = -110 + r * 80;
            return <g key={d}><text x={x} y={y} fontFamily={SANS} fontWeight={700} fontSize={30} fill={INK}>{d}</text>
              {d === 26 && <ellipse cx={x + 18} cy={y - 10} rx={44} ry={32} fill="none" stroke="#c8302a" strokeWidth={6} strokeDasharray={300} strokeDashoffset={300 * (1 - circ)} />}</g>;
          })}
          <text x={190} y={270} fontFamily='"Segoe Print", "Comic Sans MS", cursive' fontSize={30} fill="#c8302a" opacity={circ}>DAD'S BIRTHDAY!</text>
        </g>
        <rect x={-400} y={760} width={2800} height={800} fill="#c8bca4" stroke={INK} strokeWidth={5} />
        <g transform="translate(960,1060)">
          <path d="M -120,0 L -100,-120 L 100,-120 L 120,0 Z" {...st('#d8a060', 4)} />
          {[-80, -40, 0, 40, 80].map((x) => <path key={x} d={`M ${x},-120 L ${x * 0.85},0`} stroke={INK} strokeWidth={2} opacity={0.4} />)}
          <path d="M -130,-120 Q -130,-220 0,-230 Q 130,-220 130,-120 Z" {...st('#f2d8e0', 4)} />
          <rect x={-16} y={-330} width={32} height={110} {...st('#5aa0d0', 3)} />
          <text x={0} y={-160} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={46} fill="#c8302a">32</text>
          <g transform={`translate(0,-345) scale(${flame})`}><path d="M 0,-50 Q 22,-10 0,8 Q -22,-10 0,-50 Z" fill="#ffc040" /></g>
          <Glow x={0} y={-370} r={300} o={0.7} id="c14g" />
        </g>
        <NightGrade o={0.38} />
      </g>,
      cam: {x: 960, y: lerp(220, 880, tilt), z: 1.3 + f * 0.0006},
      dark: true,
    };
  },
  // 15 · Joel comes in the door; Sarah half asleep on the couch (ANCHOR)
  ({f, t}) => {
    const jx = lerp(0, 330, step(f, 4, 40));
    const l = life(f, 8);
    return {
      world: <g>
        <LivingRoom p="l15" f={f} />
        <At x={jx} y={1060} k={0.78}><Person look={JOEL_2013} view="threequarter" expression="neutral" pose={{rArm: 20, rElbow: -30, rHand: 'hold'}} bob={l.bob} blink={l.blink} /></At>
        {/* seated: hips at seat height, legs clipped away behind the couch */}
        <defs><clipPath id="seat15"><rect x={-400} y={-400} width={2800} height={1240} /></clipPath></defs>
        <g clipPath="url(#seat15)"><At x={990} y={1080} k={0.66}><Person look={SARAH} expression="neutral" blink={f % 90 < 40 ? 0.7 : 0.4} pose={{headTilt: -10, lArm: 10, rArm: 10}} bob={l.bob * 0.5} /></At></g>
        <CouchFront x={560} y={890} w={860} />
        <NightGrade o={0.45} />
      </g>,
      cam: mix(cam(640, 600, 1.4), cam(700, 610, 1.5), t),
      dark: true,
      screen: <CornerTag text="11:52 PM" f={f} />,
    };
  },
  // 16 · Sarah holds out a small box; it opens: a watch
  ({f, at, word, t}) => {
    const s33 = at(33);
    const open = step(f, word(33, 'watch') - 3, 9);   // lid is open on "watch"
    const l = life(f, 4);
    return {
      world: <g>
        <LivingRoom p="l16" f={f} />
        <At x={1000} y={1880} k={1.65}><Person look={SARAH} expression={open > 0.5 ? 'halfsmile' : 'neutral'} pose={{lArm: 30, lElbow: -100, rArm: 30, rElbow: -100, lHand: 'hold', rHand: 'hold'}} bob={l.bob} blink={l.blink} mouthOpen={f < s33 ? talk(f) * 0.6 : 0} /></At>
        <g transform={`translate(1000,${1040 + l.bob})`}>
          <rect x={-150} y={-60} width={300} height={130} {...st('#3a5a8a', 5)} />
          <path d={`M -160,-60 L 160,-60 L 160,${-60 - 110 * open} L -160,${-60 - 110 * open} Z`} {...st('#4a6a9a', 5)} />
          <path d="M -150,0 L 150,0 M 0,-60 L 0,70" stroke="#e8c050" strokeWidth={12} opacity={1 - open} />
          {open > 0.3 && <g transform="translate(0,-10) scale(0.32)"><Watch x={0} y={0} r={200} f={f} date={26} year="2013" crack={0} /></g>}
          {open > 0.3 && <Glow x={0} y={-20} r={240} color="#fff4d0" o={0.5 * open} id="w16g" />}
        </g>
        <NightGrade o={0.4} />
      </g>,
      cam: mix(cam(1000, 680, 1.25), cam(1000, 720, 1.38), t),
      dark: true,
    };
  },
  // 17 · two-shot on the couch: Sarah talks and points at his old broken watch
  ({f, t}) => {
    const l = life(f, 5);
    return {
      world: <g>
        <LivingRoom p="l17" f={f} />
        {/* both seated: hips at seat height, legs clipped behind the couch */}
        <defs><clipPath id="seat17"><rect x={-400} y={-400} width={2800} height={1500} /></clipPath></defs>
        <g clipPath="url(#seat17)">
          <At x={780} y={1590} k={1.15}><Person look={JOEL_2013} expression="halfsmile" bob={l.bob} blink={l.blink} /></At>
          <At x={1180} y={1460} k={0.95}><Person look={SARAH} view="threequarter" expression="halfsmile" mouthOpen={talk(f, 2)} pose={{lArm: 70, lElbow: -30, lHand: 'point'}} bob={life(f, 9).bob} /></At>
        </g>
        <CouchFront x={420} y={1100} w={1100} />
        <rect x={700} y={1100} width={520} height={30} {...st('#6a4630', 4)} />
        <g transform="translate(980,1090) rotate(-15) scale(0.22)"><Watch x={0} y={0} r={200} f={0} date={3} year="2009" crack={0} /></g>
        <NightGrade o={0.42} />
      </g>,
      cam: mix(cam(960, 760, 1.25), cam(980, 770, 1.32), t),
      dark: true,
    };
  },
  // 18 · the new watch clicks shut on his wrist (our callback object)
  ({f, t, word}) => {
    const wOn = word(35, 'on');
    const click = step(f, wOn - 6, 6);                 // clicks shut on "on"
    return {
      world: <g>
        <Textures p="w18" />
        <rect x={-400} y={-400} width={2800} height={1900} fill="url(#w18-planks)" />
        <path d="M -200,1100 L 520,380 L 980,380 L 1640,1300 Z" fill={SKIN} stroke={INK} strokeWidth={6} />
        <g transform={`translate(760,${lerp(520, 560, click)}) rotate(${lerp(-8, 0, click)})`}><Watch x={0} y={0} r={240} f={f} date={26} year="2013" crack={0} /></g>
        {f >= wOn && f < wOn + 12 && <circle cx={760} cy={560} r={300 + (f - wOn) * 14} fill="none" stroke="#fff" strokeWidth={6} opacity={clamp01(1 - (f - wOn) / 12)} />}
        <Glow x={300} y={120} r={900} o={0.5} id="w18g" />
        <NightGrade o={0.3} />
      </g>,
      cam: mix(cam(780, 560, 1.0), cam(770, 560, 1.1), t), dark: true,
    };
  },
  // 19 · the couch: Sarah falls asleep on his shoulder; he smiles; TV glow
  ({f, t, word}) => {
    const lean = step(f, word(37, 'asleep') - 12, 28); // head settles on his shoulder on "asleep"
    const l = life(f, 3);
    return {
      world: <g>
        <LivingRoom p="l19" f={f} />
        {/* "movie night": the TV in the foreground plays a movie; both seated, she drifts onto his shoulder */}
        <defs><clipPath id="seat19"><rect x={-400} y={-400} width={2800} height={1500} /></clipPath></defs>
        <g clipPath="url(#seat19)">
          <At x={820} y={1590} k={1.15}><Person look={JOEL_2013} expression={lean > 0.6 ? 'halfsmile' : 'neutral'} bob={l.bob} blink={l.blink} /></At>
          <At x={lerp(1160, 1040, lean)} y={lerp(1460, 1480, lean)} k={0.95} rot={lerp(0, -16, lean)}><Person look={SARAH} expression="neutral" blink={lerp(0.2, 1, lean)} bob={l.bob * 0.4} /></At>
        </g>
        <CouchFront x={420} y={1100} w={1100} />
        <g transform="translate(1250,1020) scale(0.8)">
          <rect x={-10} y={-10} width={520} height={330} rx={16} {...st('#1e1e24', 6)} />
          <rect x={14} y={14} width={472} height={282} fill="#2a3a6a" />
          <circle cx={320} cy={110} r={46} fill="#f2d070" /><path d="M 14,250 L 150,160 L 260,230 L 380,150 L 486,220 L 486,296 L 14,296 Z" fill="#3a6a4a" />
          <text x={250} y={70} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill="#fff" opacity={0.9}>MOVIE NIGHT</text>
          <Glow x={250} y={150} r={420} color="#9ab8ff" o={0.45} id="tv19" />
        </g>
        <NightGrade o={0.48} />
      </g>,
      cam: mix(cam(960, 680, 1.2), cam(940, 660, 1.32), t),
      dark: true,
    };
  },
  // 20 · dark kitchen: phone buzzing on the counter; Joel answers, worried
  ({f, at}) => {
    const s39 = at(39);
    const answered = f >= s39;
    const buzz = answered ? 0 : Math.sin(f * 2.4) * 6;
    const l = life(f, 6);
    return {
      world: <g>
        <Kitchen p="k20" f={f} />
        {answered && <At x={760} y={1700} k={1.45}><Person look={JOEL_2013} expression="shocked" pose={{lArm: 150, lElbow: -150, lHand: 'hold'}} bob={l.bob} blink={l.blink} /></At>}
        {answered && <rect x={790} y={340} width={60} height={110} rx={10} {...st('#1a1a1e', 4)} transform="rotate(-20,820,395)" />}
        {!answered && <g transform={`translate(${960 + buzz},760) rotate(-6)`}>
          <rect x={-90} y={-170} width={180} height={340} rx={24} {...st('#1a1a1e', 5)} />
          <rect x={-74} y={-140} width={148} height={270} rx={8} fill="#3a7ad0" />
          <text x={0} y={-60} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={30} fill="#fff">TOMMY</text>
          <text x={0} y={-20} textAnchor="middle" fontFamily={SANS} fontSize={22} fill="#e0ecff">2:13 AM</text>
          <circle cx={-34} cy={70} r={22} fill="#3ac060" /><circle cx={34} cy={70} r={22} fill="#e04040" />
          <Glow x={0} y={0} r={360} color="#7ab0ff" o={0.5} id="ph20" />
        </g>}
        {!answered && <rect x={-400} y={850} width={2800} height={500} fill="#5a4a3a" stroke={INK} strokeWidth={5} />}
        <NightGrade o={0.55} />
      </g>,
      cam: answered ? mix(cam(860, 520, 1.25), cam(860, 520, 1.35), (f - s39) / 90) : cam(960, 760, 1.6),
      dark: true,
    };
  },
  // 21 · TV news: crowd silhouettes running; BREAKING · HOSPITALS OVERWHELMED
  ({f, t}) => {
    const scroll = (f * 6) % 1400;
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1700} fill="#2a2632" />
        <rect x={260} y={140} width={1400} height={820} rx={30} {...st('#2a2a30', 8)} />
        <g>
          <defs><clipPath id="tv21"><rect x={300} y={180} width={1320} height={740} /></clipPath></defs>
          <g clipPath="url(#tv21)">
            <rect x={300} y={180} width={1320} height={740} fill="#2a3a5a" />
            <rect x={300} y={600} width={1320} height={320} fill="#3a3a44" />
            <rect x={900} y={260} width={300} height={340} fill="#5a6a80" /><path d="M 1020,300 h 60 v 30 h 30 v 60 h -30 v 30 h -60 v -30 h -30 v -60 h 30 Z" fill="#c8302a" />
            {[...Array(9)].map((_, i) => (
              <Silhouette key={i} id={`crowd${i}`} color="#0c0a10"><At x={300 + ((i * 180 + scroll) % 1500)} y={760 + (i % 3) * 20} k={0.28}><Person look={i % 2 ? SARAH : JOEL_2013} pose={{lArm: 40 + Math.sin(f / 3 + i) * 30, rArm: 40 - Math.sin(f / 3 + i) * 30, lLeg: 14, rLeg: 14}} /></At></Silhouette>
            ))}
            <Glow x={960} y={400} r={500} color="#ff4040" o={0.3 + 0.15 * Math.sin(f / 4)} id="tv21g" />
            <rect x={300} y={780} width={1320} height={80} fill="#c8302a" />
            <rect x={300} y={780} width={260} height={80} fill="#fff" />
            <text x={430} y={835} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill="#c8302a">BREAKING</text>
            <text x={590} y={835} fontFamily={SANS} fontWeight={900} fontSize={38} fill="#fff">HOSPITALS OVERWHELMED</text>
            <rect x={300} y={860} width={1320} height={60} fill="#1a1a22" />
            <text x={1620 - scroll} y={900} fontFamily={SANS} fontWeight={700} fontSize={28} fill="#e8e8e8">AUSTIN · DALLAS · HOUSTON · STAY INDOORS · ATTACKS REPORTED ACROSS THE CITY · </text>
          </g>
        </g>
        <Glow x={960} y={560} r={1000} color="#6a90c0" o={0.35} id="tv21room" />
      </g>,
      cam: mix(cam(960, 560, 1.05), cam(960, 560, 1.18), t),
      shake: 1, dark: true,
    };
  },
  // 22 · drawn diagram: ant > human; brain covered by fungus threads
  ({f, at, word}) => {
    const s44 = at(44), wOver = word(45, 'over');
    const brain = f >= s44;
    const grow = step(f, s44 + 4, Math.max(20, wOver - s44 - 10)), cover = step(f, wOver - 6, 10); // fully covered on "over"
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1700} fill="#3a2a22" />
        <rect x={160} y={110} width={1600} height={860} {...st('#efe7d4', 4)} />
        {!brain && <g>
          <g transform="translate(520,560)"><ellipse cx={-70} cy={0} rx={50} ry={34} {...st('#4a3a30', 4)} /><ellipse cx={20} cy={0} rx={40} ry={28} {...st('#4a3a30', 4)} /><circle cx={90} cy={-10} r={30} {...st('#4a3a30', 4)} />
            {[-1, 0, 1].map((i) => <path key={i} d={`M ${i * 40 - 20},20 l ${-20 + i * 10},60 M ${i * 40 - 20},-20 l ${-20 + i * 10},-60`} stroke={INK} strokeWidth={5} />)}
            <path d="M 90,-40 q 10,-80 40,-110" fill="none" stroke="#c8a040" strokeWidth={8} /><circle cx={130} cy={-150} r={14} fill="#c8a040" /></g>
          <path d={`M 760,560 L ${760 + 280 * step(f, 10, 20)},560`} stroke="#c8302a" strokeWidth={14} strokeLinecap="round" />
          <path d="M 1040,560 l -30,-24 M 1040,560 l -30,24" stroke="#c8302a" strokeWidth={14} strokeLinecap="round" opacity={step(f, 28, 4)} />
          <g opacity={step(f, 30, 10)}><Silhouette id="dh22" color="#4a3a30"><At x={1330} y={880} k={0.55}><Person look={JOEL_2013} /></At></Silhouette></g>
          <text x={960} y={250} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={70} fill={INK} letterSpacing={8}>CORDYCEPS</text>
        </g>}
        {brain && <g transform="translate(960,560)">
          <path d="M -300,60 C -340,-120 -200,-260 -20,-250 C 160,-280 330,-140 300,40 C 320,160 180,240 40,220 C -60,260 -260,220 -300,60 Z" {...st('#efc0b8', 6)} />
          <path d="M -200,-120 q 60,40 0,90 M -60,-200 q 50,80 -10,140 M 80,-200 q -40,90 20,150 M 200,-100 q -60,60 0,120 M -120,100 q 80,-30 160,20" fill="none" stroke="#c89088" strokeWidth={8} />
          {[...Array(14)].map((_, i) => {
            const a = i / 14 * Math.PI * 2, len = 300 * grow;
            return <path key={i} d={`M 0,0 q ${Math.cos(a + 1) * len * 0.5},${Math.sin(a + 1) * len * 0.4} ${Math.cos(a) * len},${Math.sin(a) * len * 0.7}`} fill="none" stroke="#c8a040" strokeWidth={7} strokeLinecap="round" />;
          })}
          <path d="M -300,60 C -340,-120 -200,-260 -20,-250 C 160,-280 330,-140 300,40 C 320,160 180,240 40,220 C -60,260 -260,220 -300,60 Z" fill="#b8902a" opacity={cover * 0.75} />
        </g>}
      </g>,
      cam: cam(960, 540, 1.12 + f * 0.0008),
    };
  },
  // 23 · the back door glass smashes; a runner bursts in
  ({f, word}) => {
    const wSmash = word(46, 'smashes');
    const smash = step(f, wSmash - 2, 4);              // glass bursts on "smashes"
    const rx = lerp(1510, 1150, step(f, wSmash, 16));
    return {
      world: <g>
        <Kitchen p="k23" f={f} door={smash} />
        <At x={rx} y={1250} k={1.05} rot={-8 + Math.sin(f / 3) * 4}><Person look={RUNNER} expression="angry" mouthOpen={0.9} bob={Math.sin(f * 0.8) * 8}
          pose={{lArm: 130 + Math.sin(f / 2) * 12, lElbow: -50, rArm: 105 - Math.sin(f / 2) * 12, rElbow: -70, lHand: 'open', rHand: 'open', lLeg: 12, rLeg: -4, headTilt: 12}} /></At>
        <NightGrade o={0.5} />
      </g>,
      cam: cam(1250, 560, 1.15 + f * 0.003),
      shake: f >= wSmash - 2 && f < wSmash + 16 ? 9 : 3, dark: true,
    };
  },
  // 24 · muzzle flash; Joel's shaking hand lowers the gun
  ({f, at, word}) => {
    const s48 = at(48), wShoot = word(47, 'shoot');   // the shot fires on "shoot"
    const lower = step(f, s48 - 10, 30);
    const shake = Math.sin(f * 2.1) * 4;
    return {
      world: <g>
        <Kitchen p="k24" f={f} />
        <At x={820} y={1900} k={1.7}><Person look={JOEL_2013} expression={f > wShoot + 10 ? 'sad' : f >= wShoot ? 'shocked' : 'grit'} blink={life(f).blink} pose={{lArm: lerp(85, 20, lower), lElbow: -10, lHand: 'fist'}} /></At>
        <g transform={`translate(${lerp(1300, 1090, lower) + shake},${lerp(560, 1060, lower)}) rotate(${lerp(-90, -30, lower)})`}>
          <rect x={-20} y={0} width={40} height={150} {...st('#3a3a40', 4)} /><rect x={-34} y={150} width={68} height={60} rx={10} {...st('#3a3a40', 4)} />
          <rect x={-24} y={200} width={50} height={90} rx={10} {...st('#6a4a30', 4)} />
        </g>
        {f >= wShoot && f < wShoot + 5 && <g><circle cx={1300} cy={420} r={160} fill="#fff6c8" /><Glow x={1300} y={420} r={900} color="#fff0b0" o={0.9} id="mz24" /></g>}
        <NightGrade o={0.5} />
      </g>,
      cam: cam(1000, 600, 1.2),
      shake: f >= wShoot && f < wShoot + 8 ? 10 : 1, dark: true,
    };
  },
  // 25 · street at night: Tommy's truck skids up, headlights in smoke
  ({f, t}) => {
    const tx = lerp(2300, 980, step(f, 0, 26));
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1100} fill="#2a2236" />
        <Glow x={1700} y={500} r={900} color="#ff6a20" o={0.5} id="st25fire" />
        {[200, 700, 1300].map((x, i) => <g key={x}><path d={`M ${x - 200},760 L ${x - 200},500 L ${x},380 L ${x + 200},500 L ${x + 200},760 Z`} {...st('#2a2230', 4)} />
          <rect x={x - 130} y={560} width={80} height={80} fill={i === 1 ? '#f2c76a' : '#3a3440'} /><rect x={x + 50} y={560} width={80} height={80} fill="#f2c76a" /></g>)}
        <rect x={-400} y={760} width={2800} height={560} fill="#24222a" />
        {[...Array(6)].map((_, i) => <circle key={i} cx={1600 + i * 80} cy={700 - i * 60 - f} r={90 + i * 20} fill="#3a3040" opacity={0.5} />)}
        <g transform={`translate(${tx},${960}) rotate(${f < 26 ? -2 : 0})`}>
          <path d="M -260,-150 L 60,-150 L 60,-230 L 200,-230 L 250,-150 L 260,-60 L -260,-60 Z" {...st('#5a6a7a', 5)} />
          <rect x={-120} y={-220} width={150} height={70} fill="#ff9a40" opacity={0.6} />
          <rect x={-270} y={-80} width={540} height={40} {...st('#3a4450', 4)} />
          <circle cx={-170} cy={-30} r={60} {...st('#1a1a1e', 5)} /><circle cx={170} cy={-30} r={60} {...st('#1a1a1e', 5)} />
          <path d="M -270,-110 L -1200,-260 L -1200,60 Z" fill="#fff4c8" opacity={0.3} />
        </g>
        <NightGrade o={0.3} />
      </g>,
      cam: mix(cam(960, 640, 1.05), cam(980, 660, 1.12), t),
      shake: f < 26 ? 4 : 1, dark: true,
    };
  },
  // 26 · truck cab: Tommy driving, Sarah in the middle, Joel at the window; fire light flickers
  ({f}) => {
    const fl = 0.7 + 0.3 * Math.sin(f / 3) * Math.sin(f / 5.3);
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1700} fill="#3a2630" />
        <path d="M 120,120 L 1800,120 L 1700,560 L 220,560 Z" fill="#5a2a22" stroke={INK} strokeWidth={8} />
        <Glow x={960} y={360} r={800} color="#ff6a20" o={0.7 * fl} id="cab26" />
        <At x={450} y={1500} k={1.0}><Person look={TOMMY_2013} expression="grit" pose={{lArm: 60, lElbow: -60, rArm: 60, rElbow: -60}} bob={Math.sin(f * 1.3) * 3} /></At>
        <At x={960} y={1420} k={0.85}><Person look={SARAH} expression="shocked" bob={Math.sin(f * 1.1) * 3} /></At>
        <At x={1450} y={1500} k={1.0}><Person look={JOEL_2013} view="threequarter" expression="grit" bob={Math.sin(f * 1.2) * 3} /></At>
        <rect x={-400} y={880} width={2800} height={500} fill="#2a2024" stroke={INK} strokeWidth={6} />
        <g transform={`translate(450,820) rotate(${Math.sin(f / 6) * 8})`}><circle r={170} fill="none" stroke="#1a1a1e" strokeWidth={30} /><path d="M -170,0 L 170,0" stroke="#1a1a1e" strokeWidth={24} /></g>
        <NightGrade o={0.25} />
      </g>,
      cam: cam(960, 640, 1.08),
      shake: 5, dark: true,
    };
  },
  // 27 · through the windshield: houses burning
  ({f, t}) => {
    const road = (f * 26) % 300;
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1100} fill="#4a2228" />
        <BurnHouse x={300} f={f} seed={1} /><BurnHouse x={960} f={f} seed={2} /><BurnHouse x={1620} f={f} seed={3} />
        <rect x={-400} y={700} width={2800} height={700} fill="#1e1a20" />
        {[...Array(6)].map((_, i) => <path key={i} d={`M ${960 - 10},${720 + i * 120 + road * 0.4} l 20,0 l ${10 + i * 6},90 l ${-40 - i * 12},0 Z`} fill="#e8d89a" opacity={0.7} />)}
        {[...Array(8)].map((_, i) => <circle key={i} cx={(i * 260 + f * 4) % 2200 - 100} cy={200 - ((f * 3 + i * 70) % 400)} r={70} fill="#3a2a2e" opacity={0.6} />)}
        <path d="M -400,-300 L 2400,-300 L 2400,1400 L -400,1400 Z M 60,80 Q 960,20 1860,80 L 1800,1000 Q 960,1060 120,1000 Z" fill="#120c10" fillRule="evenodd" />
        <path d="M 60,80 Q 960,20 1860,80 L 1800,1000 Q 960,1060 120,1000 Z" fill="none" stroke={INK} strokeWidth={10} />
      </g>,
      cam: cam(960, 540, 1.0 + t * 0.08),
      shake: 4, dark: true,
    };
  },
  // 28 · a family waving for help slides past the side window
  ({f}) => {
    const px = lerp(1900, -400, clamp01(f / 70));
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1700} fill="#4a2228" />
        <Glow x={1200} y={500} r={900} color="#ff6a20" o={0.5} id="w28" />
        {[...Array(5)].map((_, i) => <Fire key={i} x={((i * 500 + px * 0.6) % 2600) - 200} y={700} s={1.4} f={f} seed={i} />)}
        <rect x={-400} y={700} width={2800} height={700} fill="#1e1a20" />
        <Silhouette id="fam28" color="#0c080a">
          <At x={px} y={900} k={0.62}><Person look={JOEL_2013} pose={{lArm: 160, lElbow: -20, lHand: 'open'}} /></At>
          <At x={px + 220} y={900} k={0.55}><Person look={SARAH} view="threequarter" pose={{rArm: 150, rElbow: -10, rHand: 'open'}} /></At>
          <At x={px + 380} y={900} k={0.4}><Person look={SARAH} /></At>
        </Silhouette>
        <path d="M -400,-300 L 2400,-300 L 2400,1400 L -400,1400 Z M 200,140 L 1720,140 L 1720,880 L 200,880 Z" fill="#2a1e22" fillRule="evenodd" stroke={INK} strokeWidth={8} />
        <rect x={200} y={140} width={1520} height={740} fill="#9ab0c0" opacity={0.08} />
      </g>,
      cam: cam(960, 520, 1.05),
      shake: 3, dark: true,
    };
  },
  // 29 · close in the cab: Joel tells Tommy to keep driving; Sarah looks back
  ({f, at}) => {
    const s54 = at(54);
    const fl = 0.7 + 0.3 * Math.sin(f / 3) * Math.sin(f / 5.3);
    return {
      world: <g>
        <rect x={-400} y={-300} width={2800} height={1700} fill="#3a2630" />
        <rect x={-400} y={-300} width={2800} height={700} fill="#5a2a22" />
        <Glow x={1300} y={300} r={900} color="#ff6a20" o={0.65 * fl} id="cab29" />
        <At x={700} y={2000} k={1.7}><Person look={JOEL_2013} view="threequarter" expression="grit" mouthOpen={f < s54 ? talk(f, 1) : 0} bob={Math.sin(f * 1.2) * 3} blink={life(f).blink} /></At>
        <At x={1380} y={1640} k={1.35}><Person look={SARAH} view="threequarter" expression="sad" bob={Math.sin(f * 1.1) * 3} blink={life(f, 3).blink} /></At>
        <NightGrade o={0.3} />
      </g>,
      cam: mix(cam(960, 560, 1.05), cam(980, 560, 1.14), clamp01(f / 120)),
      shake: 4, dark: true,
    };
  },
];
export {Hand, Shelf, Mug, Plant, Rug, Frame, CouchBack, SHADE, SHIRT};
