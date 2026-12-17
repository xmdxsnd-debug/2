import React from 'react';
import {Person, Hand} from '../../rig/Person';
import {ELLIE_14, JOEL_2013, JOEL_2033, SARAH, TOMMY_2013} from '../../rig/cast';
import {INK, SHADE} from '../../rig/types';
import {At, CITY, Cloud, House, LightPool, Silhouette, Sky, Tree, USA, Window, st} from '../../sets/kit';
import {ACCENT, CENTER, CornerTag, H, NameLabel, SANS, W, clamp01, easeCam, easeOut, lerp, life, talk, type Cam} from '../engine';
import type {ShotFn} from '../types';
import {BIG_KID, CRADLE, JOEL_20, JOEL_BUILDER, JOEL_KID, PUSH, SARAH_5, TOMMY_KID, walk, walkBob} from './cast-extra';

const cam = (x: number, y: number, z: number): Cam => ({x, y, z});
const mix = (a: Cam, b: Cam, t: number): Cam => {
  const e = easeCam(t);
  return {x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), z: lerp(a.z, b.z, e)};
};
const screenX = (wx: number, c: Cam) => W / 2 + (wx - c.x) * c.z;
const screenY = (wy: number, c: Cam) => H / 2 + (wy - c.y) * c.z;

// ---------- reusable pieces ----------
const Skyline: React.FC<{base: number; color: string; ruined?: boolean; seed?: number}> = ({base, color, ruined, seed = 1}) => {
  const b: React.ReactNode[] = [];
  let x = -100, i = 0;
  while (x < 2100) {
    const w = 70 + ((i * 37 + seed * 13) % 90), h = 160 + ((i * 53 + seed * 29) % 300);
    const top = base - h;
    const d = ruined
      ? `M ${x},${base} L ${x},${top + 20} L ${x + w * 0.3},${top} L ${x + w * 0.45},${top + 30} L ${x + w * 0.7},${top + 8} L ${x + w},${top + 40} L ${x + w},${base} Z`
      : `M ${x},${base} L ${x},${top} L ${x + w},${top} L ${x + w},${base} Z`;
    b.push(<path key={i} d={d} fill={color} />);
    if (ruined && i % 3 === 0) b.push(<path key={`v${i}`} d={`M ${x + 10},${top + 40} q 10,40 -4,80 q 12,30 0,60`} stroke="#3d5a3a" strokeWidth={6} fill="none" opacity={0.8} />);
    x += w + 6; i++;
  }
  return <g>{b}</g>;
};

const Street: React.FC<{w: number; night?: boolean}> = ({w, night}) => (
  <g>
    <rect x={-200} y={760} width={w + 400} height={60} fill={night ? '#3c4a3a' : '#7fa860'} />
    <rect x={-200} y={820} width={w + 400} height={60} {...st(night ? '#6a6670' : '#cfc6b6')} />
    <rect x={-200} y={880} width={w + 400} height={260} fill={night ? '#2e2c34' : '#5a5860'} />
    {Array.from({length: Math.ceil(w / 220) + 2}, (_, i) => <rect key={i} x={i * 220 - 100} y={990} width={110} height={10} fill="#e8d89a" opacity={0.8} />)}
  </g>
);

// ---------- shots ----------
export const PART1: ShotFn[] = [
  // 1 · hook overpass
  ({t, f}) => {
    const l = life(f);
    return {
      world: <g>
        <Sky w={W} h={H} top="#3a2a4a" bottom="#f0a066" id="s1" />
        <circle cx={1380} cy={600} r={120} fill="#ffd08a" opacity={0.9} />
        <Skyline base={760} color="#5a3a52" ruined seed={2} />
        <Skyline base={800} color="#3e2638" ruined seed={5} />
        <path d="M -50,760 L 1500,760 L 1530,790 L 1490,812 L 1520,850 L -50,850 Z" {...st('#4a3a40')} />
        <path d="M 1500,800 l 40,-30 M 1508,820 l 50,-12 M 1495,840 l 36,10" stroke={INK} strokeWidth={4} />
        <rect x={-50} y={850} width={2000} height={300} fill="#2a1a24" />
        <At x={880} y={762} k={0.5}><Person look={JOEL_2033} view="back" bob={l.bob} /></At>
      </g>,
      cam: mix(cam(960, 540, 1), cam(910, 520, 1.13), t),
    };
  },
  // 2 · route map, finger drags west
  ({t, f}) => {
    const route = ['BOSTON', 'PITTSBURGH', 'JACKSON', 'COLORADO', 'SALT LAKE CITY'].map((k) => CITY[k]);
    const pts = route.map(([x, y]) => [x + 260, y + 140]);
    const p = easeOut(clamp01((t - 0.15) / 0.7));
    // finger position along the polyline
    const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
    const total = segs.reduce((a, b) => a + b, 0);
    let rem = p * total, hx = pts[0][0], hy = pts[0][1];
    for (let i = 0; i < segs.length; i++) {
      if (rem <= segs[i]) { const k = rem / segs[i]; hx = lerp(pts[i][0], pts[i + 1][0], k); hy = lerp(pts[i][1], pts[i + 1][1], k); break; }
      rem -= segs[i]; hx = pts[i + 1][0]; hy = pts[i + 1][1];
    }
    const poly = pts.map((q) => q.join(',')).join(' ');
    return {
      world: <g>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#5a3a28" />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M -200,${i * 120} Q 960,${i * 120 + 30} 2200,${i * 120}`} stroke="#4a2e20" strokeWidth={3} fill="none" />)}
        <rect x={230} y={110} width={1460} height={860} rx={6} {...st('#e8dcc0')} />
        <path d="M 1690,110 L 1690,970 L 1640,970 Z" fill={SHADE} />
        <g transform="translate(260,140)"><path d={USA} {...st('#d6c59e', 3)} /></g>
        <polyline points={poly} fill="none" stroke="#b5302a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={total} strokeDashoffset={total * (1 - p)} />
        {Object.entries(CITY).filter(([k]) => k !== 'AUSTIN').map(([k, [x, y]]) => (
          <g key={k}><circle cx={x + 260} cy={y + 140} r={9} {...st('#1c1216', 2)} />
            <text x={x + 260} y={y + 172} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={22} fill={INK} letterSpacing={2}>{k}</text></g>
        ))}
        {/* fingertip (local 11,68 after rotate 200° x3.2 = +42,-217) lands exactly on the line end */}
        <g transform={`translate(${hx - 42},${hy + 217}) rotate(200) scale(3.2)`}>
          <rect x={-22} y={-260} width={44} height={266} {...st('#46627a', 3)} />
          <path d="M -22,-40 L 22,-40" stroke={INK} strokeWidth={2} />
          <Hand shape="point" skin={JOEL_2033.skin} />
        </g>
      </g>,
      cam: mix(cam(940, 560, 1.05), cam(1000, 545, 1.12), t),
    };
  },
  // 3 · hospital corridor, silhouette carries Ellie towards camera; step in on sentence 6
  ({t, f, at}) => {
    const s6 = at(6);
    const k = lerp(0.34, 0.5, easeCam(t));
    const step = f >= s6 ? 1 : 0;
    const c = step ? mix(cam(960, 500, 1.9), cam(960, 490, 2.05), (f - s6) / 60) : mix(cam(960, 560, 1), cam(960, 555, 1.08), t);
    return {
      world: <g>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#1e1a22" />
        <path d="M 0,0 L 760,380 L 1160,380 L 1920,0 Z" fill="#2c2830" />
        <path d="M 0,1080 L 760,640 L 1160,640 L 1920,1080 Z" fill="#3a3238" />
        <path d="M 0,0 L 760,380 L 760,640 L 0,1080 Z" fill="#2a2630" /><path d="M 1920,0 L 1160,380 L 1160,640 L 1920,1080 Z" fill="#242028" />
        <rect x={760} y={380} width={400} height={260} fill="#3e1a1e" />
        <LightPool x={960} y={420} r={360} color="#ff4a3a" o={0.45} id="exitglow" />
        <rect x={1030} y={392} width={110} height={36} rx={4} fill="#e0352a" />
        <text x={1085} y={420} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={26} fill="#ffe8e0">EXIT</text>
        {[0.25, 0.5, 0.75].map((q) => <rect key={q} x={lerp(760, 0, q) + 60} y={lerp(380, 0, q) + 10} width={lerp(400, 1920, q) - 120} height={10 + q * 14} fill="#6a6a60" opacity={0.5} />)}
        <Silhouette id="sil3" color="#0c080a">
          <At x={960} y={lerp(640, 900, easeCam(t))} k={k}>
            <Person look={JOEL_2033} pose={CRADLE} bob={walkBob(f, 0.7)} />
            {/* carried, limp: one silhouette shape (head hanging left, knees over his right arm, legs and an arm dangling) */}
            <g fill="#0c080a">
              <circle cx={-205} cy={-640} r={58} />
              <path d="M -160,-700 C -80,-735 40,-730 110,-700 L 130,-650 C 60,-620 -60,-610 -160,-620 Z" />
              <path d="M 100,-705 C 160,-720 210,-700 220,-660 L 250,-470 L 205,-462 L 182,-640 L 120,-648 Z" />
              <path d="M 120,-655 L 210,-640 L 232,-455 L 260,-440 L 268,-420 L 210,-428 Z" />
              <path d="M -110,-640 C -120,-580 -130,-520 -150,-470 L -118,-462 C -96,-520 -82,-580 -78,-630 Z" />
            </g>
          </At>
        </Silhouette>
        {step ? <LightPool x={960} y={520} r={140} color="#ff6a50" o={0.25} id="rim3" /> : null}
      </g>,
      cam: c, dark: true,
    };
  },
  // 4 · Austin street, kid Joel; step zooms on sentences 8, 9, 10
  ({f, at}) => {
    const steps = [at(8), at(9), at(10)];
    const z = f >= steps[2] ? 3.4 : f >= steps[1] ? 2.4 : f >= steps[0] ? 1.6 : 1;
    const l = life(f, 2);
    const c = cam(960, z === 1 ? 560 : 640, z + (f % 1000) * 0.0006);
    return {
      world: <g>
        <Sky w={2000} h={760} top="#7ab8e0" bottom="#d8eef4" id="s4" />
        <Cloud x={300} y={160} s={1.4} /><Cloud x={1500} y={120} />
        <House x={330} w={460} wall="#e8d6b4" roof="#8a4a3a" porch />
        <House x={1560} w={440} wall="#c8d8c4" roof="#5a5a6a" />
        <Tree x={820} y={770} s={1.2} /><Tree x={1180} y={770} s={0.9} leaf="#6a9a50" />
        <rect x={1300} y={560} width={6} height={200} fill="#8a8a8a" />
        <path d="M 1306,566 h 70 v 44 h -70 Z" {...st('#d8d0c4', 2)} />
        <path d="M 1306,566 h 70 v 8 h -70 Z M 1306,582 h 70 v 8 h -70 Z M 1306,598 h 70 v 8 h -70 Z" fill="#b5302a" />
        <rect x={1306} y={566} width={28} height={22} fill="#3a4a7a" />
        <Street w={2000} />
        <At x={960} y={880} k={0.5}><Person look={JOEL_KID} expression="halfsmile" bob={l.bob} blink={l.blink} /></At>
      </g>,
      cam: c,
      screen: f < steps[0] ? <CornerTag text="AUSTIN, TEXAS · 1991" f={f} /> : null,
    };
  },
  // 5 · photo album with empty slots
  ({t}) => ({
    world: <g>
      <rect x={-100} y={-100} width={2200} height={1300} fill="#3a2418" />
      <rect x={200} y={90} width={1520} height={900} rx={24} {...st('#5a3624', 5)} />
      <rect x={250} y={130} width={700} height={820} {...st('#efe4cc')} /><rect x={970} y={130} width={700} height={820} {...st('#ece0c6')} />
      <path d="M 960,130 L 960,950" stroke={INK} strokeWidth={6} />
      {[[300, 190], [640, 260], [330, 560], [1030, 200], [1330, 520], [1040, 600]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${(i % 2 ? 1 : -1) * 3},${x + 130},${y + 110})`}>
          <rect x={x} y={y} width={260} height={210} {...st('#d8ccb2', 2)} />
          <path d={`M ${x},${y + 30} L ${x + 30},${y} M ${x + 230},${y} L ${x + 260},${y + 30} M ${x},${y + 180} L ${x + 30},${y + 210} M ${x + 230},${y + 210} L ${x + 260},${y + 180}`} stroke={INK} strokeWidth={6} />
          <text x={x + 130} y={y + 140} textAnchor="middle" fontFamily="Georgia" fontSize={110} fill="#a8987a">?</text>
        </g>
      ))}
    </g>,
    cam: mix(cam(960, 540, 1), cam(920, 520, 1.14), t),
  }),
  // 6 · street walk: kid Joel, Tommy runs in and copies him
  ({f, t, at}) => {
    const camX = lerp(900, 1900, easeCam(t));
    const jx = camX + 60, tx = Math.min(jx - 170, lerp(camX - 900, jx - 170, clamp01(t * 2.2)));
    const c = cam(camX, 560, 1.05);
    const showT = f >= at(14);
    return {
      world: <g>
        <Sky w={3200} h={760} top="#7ab8e0" bottom="#d8eef4" id="s6" />
        <Cloud x={500} y={140} s={1.2} /><Cloud x={1700} y={170} /><Cloud x={2600} y={130} s={1.3} />
        <House x={400} w={440} wall="#e8d6b4" roof="#8a4a3a" porch /><House x={1100} w={400} wall="#d4c0a0" roof="#6a4a3a" />
        <House x={1800} w={460} wall="#c8d8c4" roof="#5a5a6a" porch /><House x={2550} w={420} wall="#e6cfc0" roof="#7a3a32" />
        <Tree x={750} y={770} /><Tree x={1450} y={770} s={1.1} /><Tree x={2200} y={770} s={0.9} />
        <Street w={3200} />
        <At x={tx} y={880} k={0.5}><Person look={TOMMY_KID} expression="halfsmile" pose={walk(f, 1.3)} bob={walkBob(f, 1.3)} /></At>
        <At x={jx} y={880} k={0.5}><Person look={JOEL_KID} pose={walk(f)} bob={walkBob(f)} /></At>
      </g>,
      cam: c,
      screen: showT ? <NameLabel text="TOMMY" x={screenX(tx, c) - 40} y={screenY(520, c)} ax={screenX(tx, c)} ay={screenY(600, c)} f={f - at(14)} /> : null,
    };
  },
  // 7 · back yard: push back a bigger kid; baseball through a window
  ({f, at, t}) => {
    const s17 = at(17);
    const after = f >= s17;
    const run = after ? clamp01((f - s17 - 12) / 30) : 0;
    const ball = after ? clamp01((f - s17) / 10) : 0;
    return {
      world: <g>
        <Sky w={2000} h={700} top="#8cc4e4" bottom="#e4f2f4" id="s7" />
        <rect x={-100} y={300} width={1300} height={480} {...st('#d8c4a0')} />
        <rect x={980} y={300} width={220} height={480} fill={SHADE} />
        <Window x={600} y={400} w={240} h={200} sky={['#9ac0d4', '#c8dce4']} id="w7" />
        {ball >= 1 && <g stroke={INK} strokeWidth={3}><path d="M 700,470 l -40,-30 M 700,470 l 50,-20 M 700,470 l -20,50 M 700,470 l 40,40" /></g>}
        {Array.from({length: 16}, (_, i) => <rect key={i} x={1220 + i * 50} y={520 + (i % 2) * 6} width={44} height={260} {...st('#b8956a', 2)} />)}
        <rect x={-100} y={780} width={2200} height={400} fill="#6a9a4e" />
        {ball > 0 && ball < 1 && <circle cx={lerp(1500, 700, ball)} cy={lerp(700, 470, ball) - Math.sin(ball * Math.PI) * 120} r={14} {...st('#f4f0e6', 2)} />}
        <At x={lerp(700, 260, run)} y={900} k={0.5}><Person look={JOEL_KID} pose={after ? walk(f, 1.6) : PUSH} expression={after ? 'shocked' : 'angry'} /></At>
        <At x={lerp(860, 400, run)} y={900} k={0.5}><Person look={TOMMY_KID} pose={after ? walk(f, 1.7) : PUSH} expression={after ? 'shocked' : 'grit'} /></At>
        {!after && <At x={1080} y={900} k={0.5} flip><Person look={BIG_KID} view="threequarter" expression="shocked" /></At>}
      </g>,
      cam: mix(cam(960, 560, 1.02), cam(900, 560, 1.08), t),
    };
  },
  // 8 · shadows grow from boys to men
  ({t}) => {
    const g = easeCam(clamp01((t - 0.2) / 0.6));
    return {
      world: <g>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#e0a060" />
        <rect x={-100} y={820} width={2200} height={400} fill="#8a5a3a" />
        <LightPool x={1500} y={300} r={900} color="#fff0c8" o={0.35} id="sun8" />
        <g opacity={1 - g}><Silhouette id="sil8a" color="#4a2a24">
          <At x={760} y={820} k={0.8} rot={-4}><Person look={JOEL_KID} /></At><At x={1040} y={820} k={0.8} rot={-4}><Person look={TOMMY_KID} /></At>
        </Silhouette></g>
        <g opacity={g}><Silhouette id="sil8b" color="#3a1e1a">
          <At x={760} y={820} k={0.72} rot={-4}><Person look={JOEL_2013} /></At><At x={1040} y={820} k={0.7} rot={-4}><Person look={TOMMY_2013} /></At>
        </Silhouette></g>
      </g>,
      cam: mix(cam(960, 560, 1), cam(940, 520, 1.1), t),
    };
  },
  // 9 · 2001: young Joel holds newborn Sarah
  ({f, at, t}) => {
    const s21 = at(21), s22 = at(22);
    const close = f >= s21;
    const l = life(f, 3);
    const c = close ? mix(cam(960, 460, 2.0), cam(960, 470, 2.15), (f - s21) / 90) : mix(cam(960, 560, 1), cam(960, 540, 1.1), t);
    return {
      world: <g>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#cfe0d2" />
        <rect x={-100} y={800} width={2200} height={400} fill="#b8b0a4" />
        <Window x={1200} y={220} w={420} h={340} sky={['#bfe0f0', '#eaf6f8']} id="w9"><Tree x={1400} y={700} s={1.3} leaf="#7aa860" /></Window>
        <rect x={180} y={600} width={520} height={60} rx={10} {...st('#e8e6e0')} /><rect x={180} y={520} width={80} height={140} {...st('#c8c6c0')} />
        <rect x={210} y={660} width={14} height={140} fill="#9a9a96" /><rect x={650} y={660} width={14} height={140} fill="#9a9a96" />
        <At x={960} y={860} k={0.52}>
          <Person look={JOEL_20} pose={CRADLE} expression="halfsmile" bob={l.bob} blink={l.blink} />
          <g transform="translate(0,-640)">
            <ellipse cx={0} cy={0} rx={110} ry={62} {...st('#f3e6d6', 4)} />
            <circle cx={-48} cy={-8} r={34} {...st('#e9b996', 4)} />
            <path d="M -58,-12 q 5,-4 10,0 M -42,-12 q 5,-4 10,0" stroke={INK} strokeWidth={3} fill="none" />
            {f >= s21 && <circle cx={lerp(-10, 10, clamp01((f - s21) / 20))} cy={-30} r={9} {...st('#e9b996', 3)} />}
          </g>
        </At>
      </g>,
      cam: c,
      screen: <>
        {!close && <CornerTag text="2001 · AGE 20" f={f} />}
        {f >= s22 && <NameLabel text="SARAH" x={W / 2 + 330} y={300} ax={W / 2 + 120} ay={420} f={f - s22} />}
      </>,
    };
  },
  // 10 · framed photo with the other side torn away
  ({t}) => ({
    world: <g>
      <rect x={-100} y={-100} width={2200} height={1300} fill="#4a3a3a" />
      <rect x={-100} y={760} width={2200} height={400} {...st('#6a4a34')} />
      <g transform="translate(960,520) rotate(-3)">
        <rect x={-330} y={-280} width={660} height={540} {...st('#8a5a34', 5)} />
        <rect x={-280} y={-230} width={560} height={440} fill="#e6dcc8" />
        <path d="M -280,-230 L 60,-230 L 40,-170 L 70,-110 L 30,-40 L 64,30 L 26,110 L 58,210 L -280,210 Z" fill="#a8c0c8" />
        <g transform="translate(-110,190) scale(0.36)"><Person look={JOEL_20} pose={CRADLE} expression="halfsmile" /></g>
        <path d="M 60,-230 L 40,-170 L 70,-110 L 30,-40 L 64,30 L 26,110 L 58,210" fill="none" stroke="#fffaf0" strokeWidth={8} />
        <rect x={140} y={-120} width={8} height={8} fill="#b8a888" />
      </g>
    </g>,
    cam: mix(cam(960, 540, 1), cam(980, 520, 1.15), t),
  }),
  // 11 · 2006: the small house, Joel and little Sarah on the porch
  ({f, t}) => {
    const l = life(f, 4);
    return {
      world: <g>
        <Sky w={2000} h={760} top="#86bfe2" bottom="#e2f0f2" id="s11" />
        <Cloud x={420} y={150} s={1.2} /><Cloud x={1500} y={190} />
        <rect x={-100} y={700} width={2200} height={500} fill="#7aa45c" />
        <House x={960} y={720} w={820} wall="#e2cfae" roof="#7a4434" porch />
        <Tree x={300} y={760} s={1.4} /><Tree x={1660} y={760} s={1.2} leaf="#6a9a50" />
        <rect x={1380} y={660} width={10} height={100} fill="#6a6a6a" /><rect x={1360} y={640} width={50} height={30} rx={6} {...st('#4a6aa0', 2)} />
        <path d="M 860,720 L 1060,720 L 1100,880 L 820,880 Z" fill="#c8b89a" />
        <At x={1000} y={790} k={0.38}><Person look={JOEL_2013} expression="halfsmile" bob={l.bob} blink={l.blink} pose={{rArm: 30, rElbow: -40}} /></At>
        <At x={900} y={795} k={0.38}><Person look={SARAH_5} expression="halfsmile" pose={{lArm: 40, lElbow: -30}} /></At>
      </g>,
      cam: mix(cam(960, 610, 1.45), cam(940, 620, 1.55), t),
      screen: <CornerTag text="AUSTIN · 2006" f={f} />,
    };
  },
  // 12 · construction: sun races; pay stub slides in on sentence 27
  ({f, t, at}) => {
    const s27 = at(27);
    const sun = t;
    return {
      world: <g>
        <Sky w={2400} h={900} top={sun > 0.7 ? '#e88a5a' : '#78b4dc'} bottom={sun > 0.7 ? '#f4c88a' : '#dcecf0'} id="s12" />
        <circle cx={lerp(200, 1900, sun)} cy={300 - Math.sin(sun * Math.PI) * 180} r={70} fill="#ffe08a" />
        {[0, 1, 2, 3].map((r) => <rect key={r} x={500} y={260 + r * 150} width={900} height={18} {...st('#b5452a', 2)} />)}
        {[0, 1, 2, 3, 4, 5].map((c) => <rect key={c} x={500 + c * 176} y={260} width={18} height={560} {...st('#b5452a', 2)} />)}
        <path d="M 1600,820 L 1600,120 L 1640,120 L 1640,820 Z M 1300,140 L 2100,140 L 2100,170 L 1300,170 Z" {...st('#e0b030', 2)} />
        <rect x={-100} y={820} width={2600} height={400} fill="#a89070" />
        <rect x={680} y={560} width={420} height={16} {...st('#c8a870', 2)} />
        <At x={880} y={560} k={0.32}><Person look={JOEL_BUILDER} pose={{rArm: 60, rElbow: -60, rHand: 'hold'}} bob={life(f).bob} /></At>
      </g>,
      cam: mix(cam(900, 560, 1.15), cam(1060, 540, 1.1), t),
      screen: f >= s27 ? <div style={{position: 'absolute', right: lerp(-420, 90, easeOut(clamp01((f - s27) / 12))), top: 120, width: 360, padding: '22px 26px',
        background: '#f4efe2', border: `4px solid ${INK}`, transform: 'rotate(3deg)', fontFamily: SANS, color: INK}}>
        <div style={{fontSize: 18, letterSpacing: 3, fontWeight: 800}}>PAY STUB · WEEK 31</div>
        <div style={{height: 2, background: INK, opacity: 0.3, margin: '10px 0'}} />
        <div style={{fontSize: 22}}>HOURS 62</div>
        <div style={{fontSize: 52, fontWeight: 900, marginTop: 8}}>$412.60</div>
      </div> : null,
    };
  },
  // 13 · night: the truck pulls in under the street light
  ({f, t}) => {
    const tx = lerp(-300, 760, easeOut(clamp01(t / 0.7)));
    return {
      world: <g>
        <Sky w={2000} h={760} top="#0e1424" bottom="#2a2a44" id="s13" />
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={(i * 263) % 1900} cy={(i * 97) % 380} r={2} fill="#fff" opacity={0.6} />)}
        <rect x={-100} y={700} width={2200} height={500} fill="#2a3a2a" />
        <House x={1000} y={720} w={820} wall="#6e6a70" roof="#3a2a30" night porch />
        <rect x={1460} y={420} width={10} height={340} fill="#4a4a4a" /><circle cx={1440} cy={420} r={18} fill="#ffe0a0" />
        <LightPool x={1440} y={700} r={320} color="#ffd890" o={0.35} id="lamp13" />
        <rect x={-100} y={880} width={2200} height={300} fill="#24222a" />
        <g transform={`translate(${tx},870)`}>
          <path d="M 0,-110 L 300,-110 L 300,-40 L 420,-40 L 400,-150 L 300,-160 L 300,-110 Z" {...st('#6a2a24')} />
          <rect x={0} y={-110} width={420} height={80} rx={10} {...st('#7a3028')} />
          <circle cx={90} cy={-26} r={34} {...st('#1c1a1e')} /><circle cx={330} cy={-26} r={34} {...st('#1c1a1e')} />
          <path d="M 420,-90 L 900,-170 L 900,20 Z" fill="#fff4c8" opacity={0.25} />
        </g>
      </g>,
      cam: mix(cam(960, 560, 1), cam(960, 560, 1.05), t), dark: true,
      screen: <CornerTag text="11:40 PM" f={f} />,
    };
  },
  // 14 · soccer game, one empty seat
  ({f, t}) => ({
    world: <g>
      <Sky w={2200} h={600} top="#86bfe2" bottom="#e2f0f2" id="s14" />
      <rect x={-100} y={420} width={2400} height={300} fill="#6aa44e" />
      <path d="M -100,560 L 2300,560" stroke="#f0f0e8" strokeWidth={6} />
      <rect x={150} y={430} width={180} height={110} fill="none" stroke="#f0f0e8" strokeWidth={8} />
      {[300, 520, 760, 1000, 1240].map((x, i) => <At key={x} x={x} y={520 + (i % 2) * 20} k={0.17}><Person look={i % 2 ? SARAH : JOEL_KID} pose={walk(f + i * 9, 1.6)} /></At>)}
      <circle cx={lerp(560, 900, (Math.sin(f / 18) + 1) / 2)} cy={545} r={9} {...st('#f4f0e6', 2)} />
      {[0, 1, 2].map((r) => <rect key={r} x={-100} y={720 + r * 120} width={2400} height={30} {...st('#9a8a7a')} />)}
      {[...Array(10)].map((_, i) => i === 5 ? null :
        <Silhouette key={i} id={`fan${i}`} color={i % 2 ? '#5a4a5a' : '#4a3a4a'}><At x={120 + i * 190} y={845} k={0.3}><Person look={i % 3 ? JOEL_2013 : SARAH} /></At></Silhouette>)}
      <g transform="translate(1070,770) rotate(-4)"><rect x={-60} y={-60} width={120} height={70} {...st('#f4efe2', 3)} />
        <text x={0} y={-12} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={40} fill="#b5302a">DAD</text></g>
    </g>,
    cam: mix(cam(960, 600, 1.02), cam(1040, 640, 1.12), t),
  }),
  // 15 · plate under foil and a note
  ({t}) => ({
    world: <g>
      <rect x={-100} y={-100} width={2200} height={1300} fill="#7a6a5a" />
      <rect x={-100} y={560} width={2200} height={700} {...st('#c8b494')} />
      <ellipse cx={860} cy={640} rx={330} ry={110} {...st('#f2efe8', 4)} />
      <path d="M 600,630 Q 860,420 1120,630 Q 860,690 600,630 Z" {...st('#c8ccd2', 3)} />
      <path d="M 680,580 l 60,-40 M 820,520 l 50,10 M 960,540 l 40,30" stroke="#f4f6f8" strokeWidth={6} />
      <g transform="translate(1240,600) rotate(6)">
        <rect x={-150} y={-130} width={300} height={260} fill="#f4dc6a" stroke={INK} strokeWidth={3} />
        <text x={0} y={-50} textAnchor="middle" fontFamily='"Segoe Print", "Comic Sans MS", cursive' fontSize={34} fill="#2a2a4a">DINNER'S IN</text>
        <text x={0} y={0} textAnchor="middle" fontFamily='"Segoe Print", "Comic Sans MS", cursive' fontSize={34} fill="#2a2a4a">THE FRIDGE</text>
        <text x={0} y={70} textAnchor="middle" fontFamily='"Segoe Print", "Comic Sans MS", cursive' fontSize={44} fill="#c0303a">♥ S</text>
      </g>
    </g>,
    cam: mix(cam(1000, 560, 1.02), cam(1120, 580, 1.2), t),
  }),
  // 16 · living room at night: Sarah at the window, then asleep on the couch; headlights sweep
  ({f, t, at, body}) => {
    const s33 = at(33);
    const asleep = f >= s33;
    const sweep = asleep ? clamp01((f - s33 - 20) / 50) : -1;
    const l = life(f, 5);
    return {
      world: <g>
        <rect x={-100} y={-100} width={2200} height={1300} fill="#4e4458" />
        <rect x={-100} y={-100} width={2200} height={120} fill="#3e3648" />
        <rect x={-100} y={800} width={2200} height={400} {...st('#5a4434')} />
        <Window x={240} y={220} w={360} h={330} sky={['#0e1424', '#2a2a44']} id="w16">
          <circle cx={330} cy={300} r={3} fill="#fff" /><circle cx={500} cy={260} r={2} fill="#fff" /><rect x={240} y={470} width={360} height={80} fill="#1a1a24" />
        </Window>
        <rect x={1640} y={520} width={200} height={140} rx={8} {...st('#2a2a30')} /><rect x={1655} y={535} width={170} height={110} fill="#5a8ab0" opacity={0.9} />
        <LightPool x={1740} y={590} r={400} color="#7ab0e0" o={0.25} id="tv16" />
        <rect x={1700} y={660} width={80} height={140} {...st('#4a3a2e')} />
        <g><rect x={860} y={640} width={640} height={170} rx={30} {...st('#7a4a4a')} /><rect x={860} y={560} width={640} height={110} rx={30} {...st('#8a5454')} />
          <rect x={830} y={600} width={70} height={210} rx={24} {...st('#7a4a4a')} /><rect x={1460} y={600} width={70} height={210} rx={24} {...st('#7a4a4a')} /></g>
        <rect x={1130} y={270} width={150} height={190} {...st('#8a6a44', 3)} /><rect x={1150} y={290} width={110} height={150} fill="#c8d4d0" />
        {!asleep
          ? <At x={420} y={860} k={0.42}><Person look={SARAH} view="back" bob={l.bob} /></At>
          : <g transform="translate(1180,690) rotate(-78)"><g transform="scale(0.42)"><Person look={SARAH} expression="neutral" blink={1} /></g></g>}
        {sweep >= 0 && <path d={`M ${lerp(-300, 2100, sweep)},120 l 260,0 l 120,700 l -500,0 Z`} fill="#fff4d0" opacity={0.22 * Math.sin(sweep * Math.PI)} />}
      </g>,
      cam: asleep ? mix(cam(1180, 640, 1.25), cam(1180, 640, 1.32), (f - s33) / Math.max(1, body - s33)) : mix(cam(520, 520, 1.35), cam(560, 520, 1.45), f / Math.max(1, s33)),
      dark: true,
    };
  },
];

export const PART1_CHAPTER = {num: 'CHAPTER I', title: 'Your Birthday'};
export {CENTER, ACCENT, talk};
