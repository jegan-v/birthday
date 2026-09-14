import confetti from 'canvas-confetti'

const defaults = { disableForReducedMotion: true, ticks: 220, zIndex: 90 }

export function burstBig() {
  confetti({ ...defaults, particleCount: 160, spread: 100, origin: { y: 0.6 }, colors: ['#ff5d8f', '#a855f7', '#ffd166', '#ffffff', '#ff3b5c'] })
  window.setTimeout(() => confetti({ ...defaults, particleCount: 90, angle: 60, spread: 60, origin: { x: 0 } }), 250)
  window.setTimeout(() => confetti({ ...defaults, particleCount: 90, angle: 120, spread: 60, origin: { x: 1 } }), 400)
}

export function burstSmall(origin) {
  confetti({ ...defaults, particleCount: 45, spread: 70, startVelocity: 32, scalar: 0.9, origin: origin || { y: 0.7 } })
}

export function heartRain(durationMs = 2500) {
  const end = Date.now() + durationMs
  const colors = ['#ff5d8f', '#ff3b5c', '#ffd166']
  ;(function frame() {
    confetti({ ...defaults, particleCount: 3, angle: 90, spread: 60, startVelocity: 28, gravity: 0.9, ticks: 300, scalar: 1.1, colors, shapes: ['circle'], origin: { x: Math.random(), y: -0.05 } })
    if (Date.now() < end) window.requestAnimationFrame(frame)
  })()
}
