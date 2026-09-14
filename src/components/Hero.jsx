import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import birthdayConfig from '../birthdayConfig.js'
import { birthdayLabel } from '../utils/date.js'
import BackgroundEffects from './BackgroundEffects.jsx'
import { burstSmall, heartRain } from '../utils/confetti.js'

const balloons = ['🎈', '🎈', '🎈', '🎈', '🎈', '🎈']
const sparkles = ['🎉', '⭐', '✨', '🎊', '💫', '🍰']

export default function Hero() {
  const reduce = useReducedMotion()
  const [taps, setTaps] = useState(0)
  const [secret, setSecret] = useState(false)

  const onNameClick = () => {
    const next = taps + 1
    setTaps(next)
    if (next === 5) {
      setSecret(true)
      burstSmall({ y: 0.4 })
      heartRain(2200)
      window.setTimeout(() => setSecret(false), 4200)
      setTaps(0)
    }
  }

  return (
    <section id="home" className="hero" aria-label="Happy birthday hero">
      <BackgroundEffects density={1.2} party />
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-c" aria-hidden="true" />
      <div className="float-layer" aria-hidden="true">
        {balloons.map((b, i) => (
          <motion.span
            key={`b${i}`}
            className="float-item balloon"
            style={{ left: `${6 + i * 15}%` }}
            animate={reduce ? {} : { y: [0, -640], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 11 + (i % 3) * 3, repeat: Infinity, delay: i * 1.4, ease: 'linear' }}
          >
            {b}
          </motion.span>
        ))}
        {sparkles.map((h, i) => (
          <motion.span
            key={`h${i}`}
            className="float-item heart"
            style={{ left: `${10 + i * 14}%` }}
            animate={reduce ? {} : { y: [40, -60, 40], rotate: [-8, 8, -8] }}
            transition={{ duration: 5 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          >
            {h}
          </motion.span>
        ))}
      </div>

      <div className="hero-inner hero-birthday">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          {birthdayLabel(birthdayConfig.birthdayMonth, birthdayConfig.birthdayDay)} · officially YOUR day 🎂
        </motion.p>
        <motion.h1 className="hero-title" initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9 }}>
          HAPPY BIRTHDAY,{' '}
          <button type="button" className="name-btn glow-title" onClick={onNameClick} aria-label={`${birthdayConfig.name} — psst, try tapping 5 times`}>
            {birthdayConfig.name} <span className="birthday-emoji" aria-hidden="true">🎂🎉</span>
          </button>
        </motion.h1>
        <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          {birthdayConfig.heroSubtitle}
        </motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <a className="btn-primary" href="#message">Begin the journey ✨</a>
          <a className="btn-ghost" href="#wish">Skip to the cake 🎂</a>
        </motion.div>
        {secret && (
          <motion.p role="status" className="secret" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            Okay okay… you found the secret 😏🎉 — certified chaos-friend behavior.
          </motion.p>
        )}
      </div>
    </section>
  )
}
