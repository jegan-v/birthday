import { useEffect, useRef } from 'react'

export default function BackgroundEffects({ density = 1, party = false }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let particles = []
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const count = reduced ? 0 : Math.min(90, Math.floor(46 * density + (party ? 34 : 0)))
    const glyphs = ['✦', '✧', '★', '•', '🎉']
    particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.2,
      s: 0.0004 + Math.random() * 0.0012,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.002 + Math.random() * 0.008,
      alpha: 0.25 + Math.random() * 0.55,
      hue: [45, 200, 280, 320, 150][Math.floor(Math.random() * 5)],
      glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
      twinkle: Math.random() * Math.PI * 2,
    }))

    let t = 0
    const tick = () => {
      t += 1
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.y -= p.s * (party ? 1.6 : 1)
        p.drift += p.driftSpeed
        if (p.y < -0.05) {
          p.y = 1.05
          p.x = Math.random()
        }
        const x = (p.x + Math.sin(p.drift) * 0.012) * w
        const y = p.y * h
        const tw = 0.6 + 0.4 * Math.sin(p.twinkle + t * 0.03)
        ctx.globalAlpha = p.alpha * tw
        ctx.fillStyle = `hsla(${p.hue}, 90%, 72%, 1)`
        ctx.shadowColor = `hsla(${p.hue}, 95%, 65%, 0.9)`
        ctx.shadowBlur = 12
        if (p.r > 2) {
          ctx.font = `${Math.floor(p.r * 7)}px serif`
          ctx.fillText(p.glyph, x, y)
        } else {
          ctx.beginPath()
          ctx.arc(x, y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
      if (!reduced) raf = window.requestAnimationFrame(tick)
    }
    if (!reduced) raf = window.requestAnimationFrame(tick)
    else {
      ctx.clearRect(0, 0, w, h)
    }
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [density, party])

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />
}
