import { useEffect, useRef } from 'react'

const COLORS = ['#f4a62a', '#ff8c1a', '#ffd166', '#fff6e0', '#e0601b']

/** Falling marigold & jasmine petals rendered on a canvas */
export function Petals({ count = 34 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0
    let h = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const petals = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h - h,
      s: 4 + Math.random() * 7,
      vy: 0.35 + Math.random() * 0.8,
      vx: -0.3 + Math.random() * 0.6,
      r: Math.random() * Math.PI,
      vr: -0.02 + Math.random() * 0.04,
      sway: Math.random() * Math.PI * 2,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      ctx.clearRect(0, 0, w, h)
      for (const p of petals) {
        p.sway += 0.02
        p.y += p.vy
        p.x += p.vx + Math.sin(p.sway) * 0.4
        p.r += p.vr
        if (p.y > h + 20) {
          p.y = -20
          p.x = Math.random() * w
        }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.r)
        ctx.scale(1, 0.55 + Math.abs(Math.sin(p.sway)) * 0.45)
        ctx.fillStyle = p.c
        ctx.globalAlpha = 0.85
        ctx.beginPath()
        ctx.moveTo(0, -p.s)
        ctx.quadraticCurveTo(p.s * 0.8, 0, 0, p.s)
        ctx.quadraticCurveTo(-p.s * 0.8, 0, 0, -p.s)
        ctx.fill()
        ctx.restore()
      }
    }
    tick()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [count])

  return <canvas ref={ref} className="petals" aria-hidden />
}
