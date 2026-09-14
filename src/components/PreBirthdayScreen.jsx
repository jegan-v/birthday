import { motion, useReducedMotion } from 'framer-motion'
import birthdayConfig from '../birthdayConfig.js'
import { birthdayLabel } from '../utils/date.js'
import BackgroundEffects from './BackgroundEffects.jsx'
import Countdown from './Countdown.jsx'

const balloons = ['🎈', '🎈', '🎈', '🎈', '🎈', '🎈']
const sparkles = ['🎉', '⭐', '✨', '🎊', '💫', '🍰']

export default function PreBirthdayScreen({ remaining, target, music }) {
  const reduce = useReducedMotion()
  const dateStr = target
    ? target.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })
    : birthdayLabel(birthdayConfig.birthdayMonth, birthdayConfig.birthdayDay)

  return (
    <section id="home" className="hero" aria-label="Birthday countdown">
      <BackgroundEffects density={0.9} />
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />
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

      <motion.div
        className="hero-inner hero-countdown"
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : -24, filter: 'blur(8px)' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">A little surprise for you 🎁</p>
        <h1 className="hero-title">
          Advance Happy Birthday, <span className="glow-title">{birthdayConfig.name}</span>! 🎂
        </h1>
        <p className="hero-sub">Your special day is almost here…</p>
        {remaining && <Countdown remaining={remaining} />}
        <p className="hero-sub">
          See you on <strong>{birthdayLabel(birthdayConfig.birthdayMonth, birthdayConfig.birthdayDay)} ✨</strong>
          <span className="waiting-date">({dateStr} · your local time · unlocks automatically at midnight)</span>
        </p>
        <p className="sealed" aria-hidden="true">🎁 sealed with chaos 😂 🎁</p>
      </motion.div>

      {music && !music.started && (
        <button
          type="button"
          className="music-dot"
          onClick={music.start}
          aria-label="Play a little birthday tune while you wait"
          title="Play a tune 🎵"
        >
          🎵
        </button>
      )}
    </section>
  )
}
