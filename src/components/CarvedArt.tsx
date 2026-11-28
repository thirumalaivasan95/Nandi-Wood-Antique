import { memo, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import type { Motif } from '../lib/catalog'
import { LITE } from '../lib/device'

type Ids = { L: string; G: string; K: string; M: string }
const D = '#2a1408'
const S = { fill: 'none', stroke: '#4a2610', strokeWidth: 1.4 } as const

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const petalD = (len: number, w: number) => `M0 0C${w} ${-len * 0.3} ${w} ${-len * 0.7} 0 ${-len}C${-w} ${-len * 0.7} ${-w} ${-len * 0.3} 0 0Z`

function Bell({ x, y, G, s = 1 }: { x: number; y: number; G: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 0Q-9 -15 0 -16Q9 -15 9 0L12 4H-12Z" fill={G} />
      <circle cy="7" r="2.6" fill={G} />
    </g>
  )
}

function Flame({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="10" fill="#ffb84d" opacity="0.25" className="diya-glow" />
      <path className="flame" d="M0 -12C4 -5 5 0 0 5C-5 0 -4 -5 0 -12Z" fill="#ffd56b" />
    </g>
  )
}

const MOTIFS: Record<Motif, (i: Ids) => ReactNode> = {
  door: ({ L, G }) => (
    <>
      <path d="M38 222V86Q100 22 162 86V222Z" fill={L} />
      <path d="M50 222V92Q100 42 150 92V222Z" fill={D} />
      <path d="M52 98Q100 48 148 98Z" fill={L} />
      {range(9).map((i) => {
        const a = Math.PI + (i + 1) * (Math.PI / 10)
        return <path key={i} d={`M100 97L${100 + Math.cos(a) * 44} ${97 + Math.sin(a) * 44}`} {...S} />
      })}
      <circle cx="100" cy="96" r="7" fill={G} />
      {[53, 102].map((x) => (
        <g key={x}>
          <rect x={x} y="102" width="45" height="117" fill={L} />
          <rect x={x + 5} y="108" width="35" height="30" rx="2" {...S} />
          <rect x={x + 5} y="144" width="35" height="36" rx="2" {...S} />
          <circle cx={x + 22.5} cy="162" r="11" {...S} />
          {range(8).map((k) => (
            <path key={k} d={petalD(9, 3)} transform={`translate(${x + 22.5} 162) rotate(${k * 45})`} fill="none" stroke="#4a2610" strokeWidth="1" />
          ))}
          <rect x={x + 5} y="186" width="35" height="28" rx="2" {...S} />
          {[123, 200].map((yy) => range(3).map((k) => <circle key={`${yy}${k}`} cx={x + 11 + k * 11.5} cy={yy} r="2.4" fill={G} />))}
        </g>
      ))}
      <rect x="96" y="150" width="8" height="24" rx="3" fill={G} />
      <path d="M92 34Q100 22 108 34L106 40H94Z" fill={G} />
      <circle cx="100" cy="22" r="3" fill={G} />
      <rect x="28" y="220" width="144" height="8" rx="2" fill={L} />
    </>
  ),
  pillar: ({ L, G }) => (
    <>
      <rect x="60" y="204" width="80" height="18" rx="2" fill={L} />
      <rect x="68" y="190" width="64" height="14" fill={L} />
      <path d="M74 190Q100 176 126 190Z" fill={L} />
      <rect x="82" y="78" width="36" height="104" fill={L} />
      {[108, 148].map((y) => <rect key={y} x="77" y={y} width="46" height="9" rx="2" fill={L} />)}
      {range(6).map((i) => <path key={i} d={`M100 ${86 + i * 16}l5 6-5 6-5-6Z`} {...S} />)}
      <path d="M72 80Q100 46 128 80Z" fill={L} />
      {range(5).map((i) => <path key={i} d={`M${78 + i * 11} 79Q${83 + i * 11} 64 ${88 + i * 11} 79`} {...S} />)}
      <rect x="58" y="38" width="84" height="10" rx="2" fill={L} />
      <rect x="64" y="28" width="72" height="10" fill={L} />
      <path d="M58 48H40Q32 48 32 55Q32 62 40 62H48Z" fill={L} />
      <path d="M142 48H160Q168 48 168 55Q168 62 160 62H152Z" fill={L} />
      <circle cx="38" cy="55" r="2.5" fill={G} />
      <circle cx="162" cy="55" r="2.5" fill={G} />
      <rect x="54" y="18" width="92" height="10" rx="2" fill={L} />
    </>
  ),
  window: ({ L, M }) => (
    <>
      <path d="M46 206V100Q100 34 154 100V206Z" fill={L} />
      <path d="M58 196V104Q100 52 142 104V196Z" fill={D} />
      <clipPath id={`${M}w`}>
        <path d="M58 196V104Q100 52 142 104V196Z" />
      </clipPath>
      <g clipPath={`url(#${M}w)`}>
        {range(8).map((r) => range(7).map((c) => (
          <circle key={`${r}${c}`} cx={58 + c * 14 + (r % 2) * 7} cy={66 + r * 17} r="6.5" fill="none" stroke={L} strokeWidth="2.6" />
        )))}
      </g>
      <rect x="97" y="60" width="6" height="136" fill={L} />
      <rect x="40" y="204" width="120" height="10" rx="2" fill={L} />
      <path d="M86 42Q100 30 114 42Z" fill={L} />
    </>
  ),
  mandapam: ({ L, G, M }) => (
    <>
      <rect x="28" y="208" width="144" height="14" rx="2" fill={L} />
      <rect x="38" y="196" width="124" height="12" fill={L} />
      <rect x="58" y="112" width="84" height="84" fill={D} />
      <radialGradient id={`${M}glow`}>
        <stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" />
        <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
      </radialGradient>
      <circle cx="100" cy="158" r="36" fill={`url(#${M}glow)`} />
      <ellipse cx="100" cy="190" rx="28" ry="6" fill={L} />
      <path d="M84 188Q100 170 116 188Z" fill={L} />
      <Flame x={100} y={160} />
      {[46, 140].map((x) => (
        <g key={x}>
          <rect x={x} y="110" width="14" height="86" fill={L} />
          <rect x={x - 3} y="110" width="20" height="7" fill={L} />
          <rect x={x - 3} y="150" width="20" height="5" fill={L} />
        </g>
      ))}
      <rect x="38" y="100" width="124" height="12" rx="2" fill={L} />
      <Bell x={72} y={130} G={G} s={0.7} />
      <Bell x={128} y={130} G={G} s={0.7} />
      <path d="M72 112V118M128 112V118" stroke={G} strokeWidth="1.5" />
      <path d="M46 100L56 84H144L154 100Z" fill={L} />
      <path d="M60 84L68 70H132L140 84Z" fill={L} />
      <path d="M72 70L78 58H122L128 70Z" fill={L} />
      <path d="M80 58Q100 34 120 58Z" fill={L} />
      {[84, 100, 116].map((x, i) => <path key={x} d={`M${x - 3} ${44 - (i === 1 ? 6 : 0) + 4}q3-8 6 0Z`} fill={G} />)}
      {range(6).map((i) => <rect key={i} x={64 + i * 13} y="88" width="5" height="8" rx="2" fill={D} />)}
      {range(4).map((i) => <rect key={i} x={78 + i * 13} y="62" width="4" height="6" rx="2" fill={D} />)}
    </>
  ),
  lotus: ({ L, G }) => (
    <g transform="translate(100 125)">
      <circle r="82" fill="none" stroke={L} strokeWidth="5" />
      <circle r="74" fill="none" stroke={L} strokeWidth="1.5" strokeDasharray="2 4" />
      {range(16).map((i) => <path key={i} d={petalD(36, 11)} transform={`rotate(${i * 22.5}) translate(0 -34)`} fill={L} />)}
      {range(16).map((i) => <path key={i} d={petalD(26, 7)} transform={`rotate(${i * 22.5 + 11.25}) translate(0 -30)`} fill={L} opacity="0.85" />)}
      <circle r="32" fill={D} />
      {range(8).map((i) => <path key={i} d={petalD(30, 10)} transform={`rotate(${i * 45})`} fill={L} />)}
      <path d="M0 -22L19 11H-19Z M0 22L-19 -11H19Z" fill="none" stroke={G} strokeWidth="1.6" />
      <circle r="6" fill={G} />
    </g>
  ),
  sofa: ({ L, G, K }) => (
    <>
      <path d="M32 154V112Q32 98 46 98Q62 70 100 62Q138 70 154 98Q168 98 168 112V154Z" fill={L} />
      <path d="M48 150V116Q48 106 58 106H142Q152 106 152 116V150Z" fill={K} />
      {range(5).map((i) => <path key={i} d={`M${62 + i * 19} 110V146`} stroke="#5e130e" strokeWidth="1" />)}
      <g transform="translate(100 84)">
        {range(9).map((i) => <ellipse key={i} rx="3" ry="9" transform={`rotate(${-80 + i * 20}) translate(0 -13)`} fill={G} />)}
        <circle r="6" fill={G} />
      </g>
      <path d="M50 98Q70 90 80 78M150 98Q130 90 120 78" {...S} />
      <rect x="12" y="116" width="26" height="58" rx="12" fill={L} />
      <rect x="162" y="116" width="26" height="58" rx="12" fill={L} />
      <circle cx="25" cy="116" r="9" fill={L} />
      <circle cx="175" cy="116" r="9" fill={L} />
      <rect x="30" y="150" width="140" height="24" rx="5" fill={L} />
      <path d="M36 170Q100 180 164 170" {...S} />
      {[34, 154].map((x) => (
        <g key={x}>
          <rect x={x} y="172" width="12" height="30" fill={L} />
          <ellipse cx={x + 6} cy="206" rx="9" ry="5" fill={L} />
        </g>
      ))}
    </>
  ),
  chair: ({ L, G, K }) => (
    <>
      <g transform="translate(100 46)">
        {range(11).map((i) => <circle key={i} r="5" transform={`rotate(${-90 + i * 18}) translate(0 -26)`} fill={G} />)}
      </g>
      <path d="M58 166V74Q58 32 100 24Q142 32 142 74V166Z" fill={L} />
      <path d="M70 156V80Q70 46 100 40Q130 46 130 80V156Z" fill={K} />
      <path d="M100 52V146M80 74Q100 86 120 74M80 110Q100 122 120 110" stroke="#5e130e" strokeWidth="1" fill="none" />
      <rect x="50" y="158" width="100" height="18" rx="4" fill={L} />
      {[34, 146].map((x) => (
        <g key={x}>
          <rect x={x} y="128" width="20" height="44" rx="8" fill={L} />
          <circle cx={x + 10} cy="124" r="11" fill={L} />
          <circle cx={x + 7} cy="121" r="1.6" fill={D} />
          <circle cx={x + 13} cy="121" r="1.6" fill={D} />
          <path d={`M${x + 4} 128q6 5 12 0`} {...S} />
        </g>
      ))}
      {[56, 134].map((x) => <rect key={x} x={x} y="176" width="10" height="36" fill={L} />)}
      <rect x="56" y="196" width="88" height="6" fill={L} />
      <circle cx="100" cy="24" r="5" fill={G} />
    </>
  ),
  bed: ({ L, G, K }) => (
    <>
      <rect x="22" y="44" width="156" height="12" rx="2" fill={L} />
      {[30, 162].map((x) => (
        <g key={x}>
          <rect x={x} y="56" width="8" height="156" fill={L} />
          <circle cx={x + 4} cy="38" r="6" fill={G} />
          {range(4).map((k) => <rect key={k} x={x - 2} y={80 + k * 30} width="12" height="4" rx="2" fill={L} />)}
        </g>
      ))}
      <path d="M38 56Q60 90 38 120M162 56Q140 90 162 120" stroke={K} strokeWidth="6" fill="none" opacity="0.9" />
      <path d="M40 160V108Q100 72 160 108V160Z" fill={L} />
      <g transform="translate(100 118)">
        {range(7).map((i) => <path key={i} d={petalD(20, 6)} transform={`rotate(${-75 + i * 25})`} fill="none" stroke="#4a2610" strokeWidth="1.3" />)}
      </g>
      <path d="M56 140Q76 128 90 138M144 140Q124 128 110 138" {...S} />
      <rect x="36" y="158" width="128" height="18" rx="6" fill="#efdcb5" />
      <rect x="36" y="170" width="128" height="20" rx="4" fill={K} />
      <path d="M40 182H160" stroke={G} strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="34" y="190" width="132" height="10" fill={L} />
    </>
  ),
  cabinet: ({ L, G }) => (
    <>
      <path d="M44 42Q100 10 156 42Z" fill={L} />
      <circle cx="100" cy="24" r="4" fill={G} />
      <rect x="32" y="42" width="136" height="12" rx="2" fill={L} />
      <rect x="40" y="54" width="120" height="156" fill={L} />
      {[48, 102].map((x) => (
        <g key={x}>
          <rect x={x} y="62" width="50" height="138" rx="2" fill={D} opacity="0.35" />
          <path d={`M${x + 6} 196V96Q${x + 25} 70 ${x + 44} 96V196Z`} {...S} />
          <g transform={`translate(${x + 25} 130)`}>
            {range(8).map((k) => <path key={k} d={petalD(12, 4)} transform={`rotate(${k * 45})`} fill="none" stroke="#4a2610" strokeWidth="1.1" />)}
          </g>
          <path d={`M${x + 12} 170Q${x + 25} 160 ${x + 38} 170`} {...S} />
        </g>
      ))}
      <circle cx="94" cy="134" r="3.5" fill={G} />
      <circle cx="106" cy="134" r="3.5" fill={G} />
      <rect x="36" y="208" width="128" height="10" rx="2" fill={L} />
      <rect x="40" y="218" width="12" height="8" fill={L} />
      <rect x="148" y="218" width="12" height="8" fill={L} />
    </>
  ),
  mirror: ({ L, G, M }) => (
    <>
      <linearGradient id={`${M}glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d9e3e6" />
        <stop offset="0.45" stopColor="#7c8f96" />
        <stop offset="0.55" stopColor="#c4d2d6" />
        <stop offset="1" stopColor="#4c5c62" />
      </linearGradient>
      <path d="M46 214V102Q100 28 154 102V214Z" fill={L} />
      <path d="M60 204V106Q100 48 140 106V204Z" fill={`url(#${M}glass)`} />
      <path d="M68 196V110Q84 82 100 74" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" fill="none" />
      {range(10).map((i) => <circle key={i} cx={52} cy={110 + i * 10} r="2.2" fill={G} />)}
      {range(10).map((i) => <circle key={i} cx={148} cy={110 + i * 10} r="2.2" fill={G} />)}
      <g transform="translate(100 46)">
        {range(9).map((i) => <ellipse key={i} rx="3.4" ry="12" transform={`rotate(${-80 + i * 20}) translate(0 -14)`} fill={L} />)}
        <path d="M-4 6Q-6 -6 0 -10Q6 -6 4 6Z" fill={G} />
      </g>
      <rect x="40" y="212" width="120" height="10" rx="2" fill={L} />
    </>
  ),
  petti: ({ L, G }) => (
    <>
      <path d="M26 118V100Q100 80 174 100V118Z" fill={L} />
      <rect x="28" y="116" width="144" height="84" rx="5" fill={L} />
      {[54, 138].map((x) => <rect key={x} x={x} y="96" width="8" height="104" fill={G} />)}
      {range(5).map((i) => <circle key={i} cx={58} cy={126 + i * 16} r="2" fill={D} />)}
      {range(5).map((i) => <circle key={i} cx={142} cy={126 + i * 16} r="2" fill={D} />)}
      <path d="M28 116H44L28 132ZM172 116H156L172 132ZM28 200H44L28 184ZM172 200H156L172 184Z" fill={G} />
      <rect x="86" y="118" width="28" height="34" rx="4" fill={G} />
      <circle cx="100" cy="132" r="4" fill={D} />
      <path d="M98 134h4l1 10h-6Z" fill={D} />
      <path d="M70 172Q100 156 130 172Q100 188 70 172Z" {...S} />
      <rect x="34" y="200" width="14" height="12" fill={L} />
      <rect x="152" y="200" width="14" height="12" fill={L} />
    </>
  ),
  dining: ({ L, G }) => (
    <>
      <path d="M88 108Q100 80 112 108Z" fill={G} />
      <rect x="92" y="78" width="16" height="8" rx="3" fill={G} />
      <Flame x={100} y={72} s={0.7} />
      <rect x="30" y="108" width="140" height="12" rx="3" fill={L} />
      <rect x="38" y="120" width="124" height="16" fill={L} />
      {range(8).map((i) => <path key={i} d={`M${42 + i * 15} 136q7.5 9 15 0`} fill={L} />)}
      {[46, 144].map((x) => (
        <g key={x}>
          <rect x={x} y="136" width="10" height="70" fill={L} />
          <path d={`M${x - 6} 214Q${x + 5} 196 ${x + 16} 214Z`} fill={L} />
        </g>
      ))}
      {[[8, 1], [192, -1]].map(([x, d]) => (
        <g key={x}>
          <rect x={d === 1 ? x : x - 8} y="96" width="8" height="118" fill={L} />
          <circle cx={x + d * 4 - (d === 1 ? 0 : 0)} cy="92" r="5" fill={G} />
          <rect x={d === 1 ? x : x - 30} y="156" width="30" height="7" fill={L} />
          <rect x={d === 1 ? x + 24 : x - 30} y="163" width="6" height="51" fill={L} />
        </g>
      ))}
    </>
  ),
  panel: ({ L, G }) => (
    <>
      <rect x="28" y="26" width="144" height="196" rx="6" fill={L} />
      <rect x="40" y="38" width="120" height="172" rx="3" fill={D} />
      <path d="M52 204V122A48 48 0 0 1 148 122V204" fill="none" stroke={L} strokeWidth="8" />
      {range(13).map((i) => {
        const a = Math.PI + (i / 12) * Math.PI
        const x = 100 + Math.cos(a) * 56
        const y = 122 + Math.sin(a) * 56
        return <path key={i} d={petalD(10, 3.5)} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`} fill={L} />
      })}
      <circle cx="52" cy="122" r="7" fill={L} />
      <circle cx="148" cy="122" r="7" fill={L} />
      <ellipse cx="100" cy="166" rx="24" ry="22" fill={G} />
      <rect x="88" y="138" width="24" height="10" rx="3" fill={G} />
      {range(5).map((i) => <path key={i} d={petalD(26, 6)} transform={`translate(100 140) rotate(${-60 + i * 30})`} fill={L} />)}
      <circle cx="100" cy="128" r="11" fill={L} />
      <path d="M84 166Q100 174 116 166" stroke={D} strokeWidth="1.4" fill="none" />
      <path d="M68 204Q100 186 132 204Z" fill={L} />
      {range(6).map((i) => <circle key={i} cx={52 + i * 19.2} cy="32" r="2" fill={G} />)}
    </>
  ),
  bell: ({ L, G }) => (
    <>
      <rect x="26" y="22" width="148" height="12" rx="4" fill={L} />
      <g transform="translate(100 46)">
        {range(10).map((i) => <path key={i} d={petalD(12, 5)} transform={`rotate(${90 + i * 20 - 90}) rotate(180)`} fill={L} />)}
      </g>
      {[[50, 120], [75, 160], [100, 196], [125, 160], [150, 120]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} 34V${y - 16}`} stroke={G} strokeWidth="2.2" strokeDasharray="5 2.5" />
          <Bell x={x} y={y} G={G} s={1.25} />
        </g>
      ))}
    </>
  ),
  elephant: ({ L, G, K }) => (
    <>
      <g transform="translate(20 74) scale(1.35)">
        <path d="M10 60C8 40 18 22 40 20C55 18 70 20 80 26C92 24 104 32 104 46C104 56 100 62 98 70C97 78 100 84 106 84C108 86 104 90 98 88C90 86 88 76 90 66C88 62 84 62 82 66L82 86H72V70H56V86H46V68C36 70 28 70 24 68L24 86H14L12 70C10 66 10 63 10 60Z" fill={L} />
        <path d="M76 30C66 32 64 50 70 58C78 60 84 52 84 42C84 36 80 30 76 30Z" fill={L} stroke="#4a2610" strokeWidth="1" />
        <path d="M30 24C30 40 36 50 50 52C62 50 66 40 66 24Z" fill={K} />
        <path d="M30 24C30 40 36 50 50 52C62 50 66 40 66 24" fill="none" stroke={G} strokeWidth="1.6" />
        {range(5).map((i) => <circle key={i} cx={34 + i * 7.5} cy={44 + Math.sin(i) * 2} r="1.4" fill={G} />)}
        <path d="M88 26Q96 18 100 30" fill="none" stroke={G} strokeWidth="2" />
        <path d="M92 66Q100 70 108 64" stroke="#fff4dc" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <circle cx="92" cy="42" r="1.8" fill={D} />
        <path d="M10 56Q4 62 6 70" stroke={L} strokeWidth="2" fill="none" />
      </g>
      <rect x="24" y="196" width="152" height="14" rx="3" fill={L} />
      {range(8).map((i) => <circle key={i} cx={34 + i * 19} cy="203" r="2.2" fill={G} />)}
    </>
  ),
  nandi: ({ L, G, K }) => (
    <>
      <g transform="translate(20 86) scale(1.15)">
        <path d="M128 52C136 60 138 74 136 86L134 94H112C108 94 104 92 100 90H84C80 92 76 94 70 94H46C40 94 38 90 40 86L46 78C46 72 44 66 40 58C36 62 30 64 24 62C16 60 14 52 18 46C22 40 28 36 34 36C38 34 44 32 50 30C54 26 58 22 64 24C72 26 80 34 90 42C104 42 120 44 128 52Z" fill={L} />
        <path d="M46 31C42 23 44 13 51 8C49 17 49 23 52 28Z" fill={L} stroke="#4a2610" strokeWidth="0.8" />
        <path d="M40 34C38 27 40 19 45 15C44 22 44 27 46 31Z" fill={L} opacity="0.8" />
        <ellipse cx="54" cy="36" rx="7" ry="3.5" transform="rotate(25 54 36)" fill={L} stroke="#4a2610" strokeWidth="0.8" />
        <circle cx="36" cy="44" r="1.8" fill={D} />
        <path d="M20 54Q22 58 26 58" stroke={D} strokeWidth="1.2" fill="none" />
        <path d="M40 58Q50 68 62 60" stroke={K} strokeWidth="4" fill="none" />
        <path d="M40 58Q50 68 62 60" stroke={G} strokeWidth="2" strokeDasharray="0.1 4" strokeLinecap="round" fill="none" />
        <path d="M47 64Q47 70 51 72Q55 70 55 64Z" fill={G} />
        <path d="M76 44C84 54 96 58 112 54" stroke={K} strokeWidth="9" fill="none" opacity="0.9" />
        <path d="M76 44C84 54 96 58 112 54" stroke={G} strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
        <path d="M136 70Q146 72 144 86" stroke={L} strokeWidth="2.4" fill="none" />
        <path d="M58 94L54 86M112 94L116 84" stroke="#4a2610" strokeWidth="1.2" />
      </g>
      <rect x="22" y="196" width="156" height="16" rx="3" fill={L} />
      <path d="M30 196Q100 186 170 196" {...S} />
      {range(7).map((i) => <path key={i} d={petalD(8, 3)} transform={`translate(${40 + i * 20} 210)`} fill="none" stroke="#4a2610" strokeWidth="1" />)}
    </>
  ),
  lamp: ({ G }) => (
    <>
      <path d="M56 220Q100 192 144 220Z" fill={G} />
      <rect x="64" y="216" width="72" height="6" rx="2" fill={G} />
      <path d="M86 196Q100 186 114 196L110 204H90Z" fill={G} />
      <rect x="95" y="104" width="10" height="94" fill={G} />
      {[124, 150, 176].map((y) => <ellipse key={y} cx="100" cy={y} rx="9" ry="4.5" fill={G} />)}
      <path d="M54 92Q100 124 146 92Z" fill={G} />
      <rect x="50" y="86" width="100" height="7" rx="3" fill={G} />
      <rect x="97" y="48" width="6" height="40" fill={G} />
      <ellipse cx="100" cy="68" rx="6" ry="3" fill={G} />
      <path d="M90 46Q92 30 104 32Q112 34 108 40Q102 38 102 46Z" fill={G} />
      <path d="M104 32l8-4-4 7Z" fill={G} />
      {[56, 78, 100, 122, 144].map((x) => <Flame key={x} x={x} y={80} s={0.8} />)}
    </>
  ),
  peacock: ({ L, G, K }) => (
    <>
      <g transform="translate(100 160)">
        {range(13).map((i) => (
          <g key={i} transform={`rotate(${-84 + i * 14})`}>
            <path d="M0 0L0 -96" stroke={L} strokeWidth="1.4" />
            <ellipse cy="-86" rx="9" ry="15" fill={L} />
            <ellipse cy="-88" rx="4.5" ry="7" fill={G} />
            <circle cy="-89" r="2.4" fill={K} />
          </g>
        ))}
        {range(11).map((i) => (
          <g key={i} transform={`rotate(${-75 + i * 15})`}>
            <ellipse cy="-56" rx="7" ry="11" fill={L} opacity="0.9" />
            <circle cy="-57" r="3" fill={G} />
          </g>
        ))}
      </g>
      <path d="M100 196C84 192 82 170 90 154C94 144 92 124 94 106C95 96 104 94 106 100C108 110 104 124 106 140C118 152 120 180 100 196Z" fill={L} />
      <circle cx="101" cy="104" r="2" fill={D} />
      <path d="M106 102l8 2-8 3Z" fill={G} />
      {[-6, 0, 6].map((d) => <circle key={d} cx={100 + d} cy={84 - Math.abs(d) * 0.4} r="2.2" fill={G} />)}
      <path d="M94 90L100 98M100 84V98M106 90L100 98" stroke={L} strokeWidth="1" />
      <rect x="40" y="198" width="120" height="14" rx="3" fill={L} />
    </>
  ),
  swing: ({ L, G, K }) => (
    <>
      <rect x="14" y="18" width="172" height="14" rx="4" fill={L} />
      <circle cx="14" cy="25" r="9" fill={L} />
      <circle cx="186" cy="25" r="9" fill={L} />
      <g className="swing-anim">
        {[44, 156].map((x) => <path key={x} d={`M${x} 32V150`} stroke={G} strokeWidth="3" strokeDasharray="6 3" />)}
        <path d="M34 152V112Q100 80 166 112V152Z" fill={L} />
        <path d="M46 148V118Q100 94 154 118V148Z" fill={K} opacity="0.85" />
        <g transform="translate(100 104)">
          {range(7).map((i) => <ellipse key={i} rx="2.6" ry="8" transform={`rotate(${-60 + i * 20}) translate(0 -10)`} fill={G} />)}
        </g>
        <rect x="24" y="150" width="152" height="14" rx="3" fill={L} />
        {range(9).map((i) => <path key={i} d={`M${28 + i * 16} 164q8 10 16 0`} fill={L} />)}
        {range(9).map((i) => <circle key={i} cx={36 + i * 16} cy="157" r="2" fill={G} />)}
      </g>
    </>
  ),
}

const PALETTES = [
  ['#e8b273', '#b57235', '#7a4520'],
  ['#e3a868', '#a8692f', '#6d3c1b'],
  ['#efc18a', '#c07f42', '#83491f'],
  ['#d99d5f', '#9c5c28', '#5f3216'],
]

function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

function CarvedArtBase({ motif, seed = motif, label }: { motif: Motif; seed?: string; label?: string }) {
  const M = useId().replace(/:/g, '')
  const h = hash(seed)
  const pal = PALETTES[h % PALETTES.length]
  const ids: Ids = { L: `url(#${M}L)`, G: `url(#${M}G)`, K: `url(#${M}K)`, M }
  const light = { x: 30 + (h % 40), y: 10 + (h % 30) }
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { rootMargin: '300px 300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [shown])
  return (
    <div ref={ref} className="carved-art" style={{ ['--art-angle' as string]: `${150 + (h % 40)}deg` }} role="img" aria-label={label}>
      {shown && <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id={`${M}L`} x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0" stopColor={pal[0]} />
            <stop offset="0.55" stopColor={pal[1]} />
            <stop offset="1" stopColor={pal[2]} />
          </linearGradient>
          <linearGradient id={`${M}G`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff1c4" />
            <stop offset="0.4" stopColor="#e4c06a" />
            <stop offset="1" stopColor="#8a6420" />
          </linearGradient>
          <linearGradient id={`${M}K`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b3261e" />
            <stop offset="1" stopColor="#6e1410" />
          </linearGradient>
          {!LITE && (
            <filter id={`${M}carve`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="blur" />
              <feSpecularLighting in="blur" surfaceScale="3.5" specularConstant="0.85" specularExponent="16" lightingColor="#ffe9bd" result="spec">
                <fePointLight x={light.x} y={light.y} z="140" />
              </feSpecularLighting>
              <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
              <feComposite in="SourceGraphic" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.75" k4="0" result="lit" />
              <feDropShadow dx="1.5" dy="3" stdDeviation="2.2" floodColor="#0a0402" floodOpacity="0.75" />
            </filter>
          )}
        </defs>
        <rect x="7" y="7" width="186" height="226" rx="10" fill="none" stroke="#c9a24a" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="11" y="11" width="178" height="218" rx="8" fill="none" stroke="#c9a24a" strokeOpacity="0.2" strokeDasharray="2 3" />
        <g filter={LITE ? undefined : `url(#${M}carve)`}>{MOTIFS[motif](ids)}</g>
      </svg>}
    </div>
  )
}

export const CarvedArt = memo(CarvedArtBase)

export function ProductMedia({ images, motif, seed, label, index = 0 }: { images: string[]; motif: Motif; seed: string; label: string; index?: number }) {
  const src = images[index]
  return src ? <img src={src} alt={label} loading="lazy" /> : <CarvedArt motif={motif} seed={`${seed}${index}`} label={label} />
}
