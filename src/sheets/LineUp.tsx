import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Person} from '../rig/Person';
import {INK, type Look} from '../rig/types';

// Characters at true relative height, for scale checks.
export const LineUp: React.FC<{title: string; cast: Look[]}> = ({title, cast}) => {
  const gap = 3600 / cast.length;
  return (
    <AbsoluteFill style={{background: '#ece3d3'}}>
      <svg width={3840} height={2160} viewBox="0 0 3840 2160">
        <text x={90} y={140} fontFamily='"Segoe UI", Arial' fontWeight={900} fontSize={90} fill={INK}>{title}</text>
        {[0, 250, 500, 750, 1000].map((h) => <line key={h} x1={80} x2={3760} y1={1950 - h * 1.5} y2={1950 - h * 1.5} stroke="#d4c7b2" strokeWidth={2} />)}
        {cast.map((c, i) => {
          const x = 120 + gap * (i + 0.5);
          return (
            <g key={c.id}>
              <g transform={`translate(${x},1950) scale(1.5)`}><Person look={c} expression={i % 2 ? 'halfsmile' : 'neutral'} /></g>
              <text x={x} y={2030} textAnchor="middle" fontFamily='"Segoe UI", Arial' fontWeight={800} fontSize={38} fill={INK}>{c.name}</text>
              <text x={x} y={2075} textAnchor="middle" fontFamily='"Segoe UI", Arial' fontWeight={600} fontSize={22} fill="#6b5a50">{c.stage}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
