import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import birthdayConfig from '../birthdayConfig.js'
import RevealOnScroll from './RevealOnScroll.jsx'
import { burstBig, heartRain } from '../utils/confetti.js'

const PETALS = ['🌹', '🌸', '❤️', '💗', '✨']

function Petals({ count = 16 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        glyph: PETALS[i % PETALS.length],
        left: Math.round(Math.random() * 100),
        size: 14 + Math.round(Math.random() * 16),
        dur: 9 + Math.random() * 9,
        delay: -Math.random() * 14,
      })),
    [count]
  )
  return (
    <div className="petals" aria-hidden="true">
      {items.map((p) => (
        <span key={p.id} className="petal" style={{ left: `${p.left}%`, fontSize: p.size, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}>
          {p.glyph}
        </span>
      ))}
    </div>
  )
}

function Celebration({ onClose }) {
  const p = birthdayConfig.proposal
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div className="celebrate" role="dialog" aria-modal="true" aria-labelledby="cel-h" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <Petals count={26} />
      <motion.div className="celebrate-inner" initial={{ scale: 0.8, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
        <motion.div className="big-heart" aria-hidden="true" animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.4 }}>❤️</motion.div>
        <h2 id="cel-h" className="celebrate-title glow-title">{p.yesTitle}</h2>
        <p className="celebrate-text">{p.yesText}</p>
        <p className="script celebrate-sign">{birthdayConfig.name} ❤️</p>
        <button type="button" className="btn-ghost" onClick={onClose} autoFocus>Continue ✨</button>
      </motion.div>
    </motion.div>
  )
}

export default function Proposal() {
  const p = birthdayConfig.proposal
  const [answer, setAnswer] = useState(null) // null | 'moment' | 'yes'
  const [celebrating, setCelebrating] = useState(false)

  const sayYes = () => {
    setAnswer('yes')
    setCelebrating(true)
    burstBig()
    heartRain(4500)
    window.setTimeout(burstBig, 1800)
  }

  return (
    <>
      <section id="proposal" className="section proposal" aria-labelledby="prop-h">
        <Petals />
        <div className="proposal-glow" aria-hidden="true" />
        <RevealOnScroll className="proposal-inner">
          <p className="eyebrow rose">{p.eyebrow}</p>
          <h2 id="prop-h" className="proposal-title glow-title">{p.heading}</h2>
          <p className="proposal-text">{p.text}</p>

          <div className="hero-cta">
            <motion.button type="button" className="btn-primary btn-rose" onClick={sayYes} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
              {p.yesLabel}
            </motion.button>
            <motion.button type="button" className="btn-ghost" onClick={() => answer !== 'yes' && setAnswer('moment')} whileTap={{ scale: 0.96 }}>
              {p.momentLabel}
            </motion.button>
          </div>

          <div aria-live="polite">
            <AnimatePresence>
              {answer === 'moment' && (
                <motion.div className="glass moment-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <h3>{p.momentTitle}</h3>
                  <p>{p.momentText}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </RevealOnScroll>
      </section>

      <AnimatePresence>{celebrating && <Celebration onClose={() => setCelebrating(false)} />}</AnimatePresence>

      <section id="closing" className={`section closing ${answer === 'yes' ? 'is-yes' : ''}`} aria-labelledby="close-h">
        <Petals count={10} />
        <RevealOnScroll>
          <h2 id="close-h" className="closing-title glow-title">{p.closingHeading}</h2>
          <p className="script closing-note">{p.closingNote}</p>
        </RevealOnScroll>
      </section>
    </>
  )
}
