import { useId, type CSSProperties } from 'react'

/* ---------- Brand logo (replace public/images/logo.webp + logo-192.webp to change it) ---------- */
export function NandiEmblem({ className, style, small = false }: { className?: string; style?: CSSProperties; small?: boolean }) {
  return (
    <img
      src={small ? '/images/logo-192.webp' : '/images/logo.webp'}
      decoding="async"
      alt="Nandi Wood Antique logo"
      className={className}
      style={{ borderRadius: '50%', aspectRatio: '1', objectFit: 'contain', ...style }}
      draggable={false}
    />
  )
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand">
      <NandiEmblem className="brand-emblem" small />
      {!compact && (
        <span className="brand-text">
          <span className="brand-name gold-text">Nandi Wood Antique</span>
          <span className="brand-sub">நந்தி வுட் ஆண்டிக்</span>
        </span>
      )}
    </span>
  )
}

/* ---------- Kolam / lotus mandala ---------- */
const petal = (len: number, w: number) => `M0 0C${w} ${-len * 0.3} ${w} ${-len * 0.7} 0 ${-len}C${-w} ${-len * 0.7} ${-w} ${-len * 0.3} 0 0Z`

export function Kolam({ className, style }: { className?: string; style?: CSSProperties }) {
  const ring = (n: number, r: number, len: number, w: number, off = 0) =>
    Array.from({ length: n }, (_, i) => (
      <path key={i} d={petal(len, w)} transform={`rotate(${(360 / n) * i + off}) translate(0 ${-r})`} />
    ))
  const dots = (n: number, r: number, size: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2
      return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={size} fill="currentColor" stroke="none" />
    })
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="0.5" aria-hidden>
      <circle r="98" />
      <circle r="94" strokeDasharray="1 2" />
      {dots(72, 90, 0.7)}
      {ring(24, 60, 26, 6)}
      {ring(24, 60, 18, 3.5, 7.5)}
      <circle r="58" />
      {ring(16, 30, 26, 8)}
      <circle r="30" strokeDasharray="2 2" />
      {ring(8, 0, 28, 9, 22.5)}
      {ring(8, 0, 20, 6)}
      <circle r="6" />
      {dots(16, 44, 1.1)}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M0 -64C10 -74 10 -84 0 -88C-10 -84 -10 -74 0 -64Z" transform={`rotate(${i * 30 + 15})`} />
      ))}
    </svg>
  )
}

/* ---------- Carved border strip (bead & lotus) ---------- */
export function BorderStrip({ className = 'border-strip', flip = false }: { className?: string; flip?: boolean }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} preserveAspectRatio="none" style={flip ? { transform: 'scaleY(-1)' } : undefined} aria-hidden>
      <defs>
        <pattern id={`bp${id}`} width="44" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 2.5H44M0 23.5H44" stroke="currentColor" strokeWidth="1" opacity="0.8" />
          <circle cx="11" cy="6.5" r="1.4" fill="currentColor" />
          <circle cx="33" cy="6.5" r="1.4" fill="currentColor" />
          <circle cx="11" cy="19.5" r="1.4" fill="currentColor" />
          <circle cx="33" cy="19.5" r="1.4" fill="currentColor" />
          <path d="M22 5C26 9 26 17 22 21C18 17 18 9 22 5Z" fill="currentColor" opacity="0.9" />
          <path d="M22 13C28 9 34 11 36 13C34 15 28 17 22 13ZM22 13C16 9 10 11 8 13C10 15 16 17 22 13Z" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="0" cy="13" r="2.2" fill="currentColor" />
          <circle cx="44" cy="13" r="2.2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="26" fill={`url(#bp${id})`} />
    </svg>
  )
}

/* ---------- Lotus divider ---------- */
export function LotusDivider({ color = 'var(--gold-500)', width = 220 }: { color?: string; width?: number }) {
  return (
    <svg width={width} height="28" viewBox="0 0 220 28" fill="none" stroke={color} strokeWidth="1.1" aria-hidden>
      <path d="M0 18H78M142 18H220" />
      <circle cx="82" cy="18" r="2" fill={color} />
      <circle cx="138" cy="18" r="2" fill={color} />
      <path d="M110 2C116 8 116 18 110 24C104 18 104 8 110 2Z" fill={color} fillOpacity="0.35" />
      <path d="M110 24C102 22 94 16 92 8C100 10 106 16 110 24ZM110 24C118 22 126 16 128 8C120 10 114 16 110 24Z" fill={color} fillOpacity="0.2" />
      <path d="M110 24C100 26 92 24 86 20M110 24C120 26 128 24 134 20" />
    </svg>
  )
}

/* ---------- Gopuram silhouettes ---------- */
function gopuramPath(cx: number, baseY: number, baseW: number, tiers: number, tierH: number) {
  let body = ''
  let holes = ''
  let y = baseY
  // base storey (adhisthana)
  const bw = baseW
  body += `M${cx - bw / 2} ${y}h${bw}v${-tierH * 1.6}h${-bw}Z`
  holes += `M${cx - 7} ${y}v${-tierH * 1.1}q7 -9 14 0v${tierH * 1.1}Z`
  y -= tierH * 1.6
  for (let i = 0; i < tiers; i++) {
    const w = baseW * (1 - (i / tiers) * 0.58)
    const nw = baseW * (1 - ((i + 1) / tiers) * 0.58)
    body += `M${cx - w / 2 - 3} ${y}h${w + 6}v-3h${-w - 6}Z`
    body += `M${cx - w / 2} ${y - 3}L${cx + w / 2} ${y - 3}L${cx + nw / 2} ${y - tierH}L${cx - nw / 2} ${y - tierH}Z`
    const niches = Math.max(2, Math.round(w / 22))
    for (let n = 0; n < niches; n++) {
      const nx = cx - w / 2 + ((n + 0.5) * w) / niches
      holes += `M${nx - 2.2} ${y - 4}v${-tierH * 0.5}q2.2 -3 4.4 0v${tierH * 0.5}Z`
    }
    y -= tierH
  }
  const topW = baseW * 0.42
  body += `M${cx - topW / 2 - 4} ${y}h${topW + 8}v-4h${-topW - 8}Z`
  body += `M${cx - topW / 2} ${y - 4}Q${cx - topW / 2} ${y - tierH * 1.7} ${cx} ${y - tierH * 1.8}Q${cx + topW / 2} ${y - tierH * 1.7} ${cx + topW / 2} ${y - 4}Z`
  const kal = 5
  for (let k = 0; k < kal; k++) {
    const kx = cx - topW / 2 + 4 + (k * (topW - 8)) / (kal - 1)
    const ky = y - tierH * 1.75 + Math.abs(k - 2) * 2.5
    body += `M${kx - 2.5} ${ky}q2.5 -7 5 0Z M${kx - 0.8} ${ky - 5}v-6h1.6v6Z`
  }
  holes += `M${cx - 5} ${y - 6}a5 6 0 0 1 10 0Z`
  return { body, holes }
}

export function Gopurams({ className, layer = 'front' }: { className?: string; layer?: 'far' | 'mid' | 'front' }) {
  const configs = {
    far: { fill: '#5a3219', hole: '#3a2011', towers: [[140, 150, 7, 22], [520, 120, 6, 20], [900, 140, 7, 22], [1290, 160, 8, 22]] },
    mid: { fill: '#3a2011', hole: '#22120a', towers: [[330, 190, 8, 26], [1100, 200, 8, 27], [720, 120, 5, 22]] },
    front: { fill: '#1a0d06', hole: '#2c180d', towers: [[60, 220, 9, 30], [1380, 230, 9, 31], [560, 150, 6, 26], [900, 170, 7, 26]] },
  }[layer]
  return (
    <svg className={className} viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden>
      {configs.towers.map(([cx, w, t, h], i) => {
        const g = gopuramPath(cx, 520, w, t, h)
        return (
          <g key={i}>
            <path d={g.body} fill={configs.fill} />
            <path d={g.holes} fill={configs.hole} />
          </g>
        )
      })}
      <rect x="0" y="500" width="1440" height="20" fill={configs.fill} />
    </svg>
  )
}

/* ---------- Diya (oil lamp) with flickering flame ---------- */
export function Diya({ size = 54 }: { size?: number }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden>
      <defs>
        <radialGradient id={`f${id}`} cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset="0.4" stopColor="#ffc54d" />
          <stop offset="1" stopColor="#e2571b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`b${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e4c06a" />
          <stop offset="1" stopColor="#7a5c1c" />
        </linearGradient>
      </defs>
      <circle cx="30" cy="28" r="22" fill={`url(#f${id})`} opacity="0.55" className="diya-glow" />
      <path className="flame" d="M30 12C34 20 36 26 30 34C24 26 26 20 30 12Z" fill={`url(#f${id})`} />
      <path d="M8 38Q30 58 52 38Q46 34 30 35Q14 34 8 38Z" fill={`url(#b${id})`} />
      <path d="M22 37Q30 33 38 37" stroke="#3a1d0b" strokeWidth="1" fill="none" />
    </svg>
  )
}
