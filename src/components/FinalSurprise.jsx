import { motion } from 'framer-motion'
import { useState } from 'react'
import birthdayConfig from '../birthdayConfig.js'
import RevealOnScroll from './RevealOnScroll.jsx'
import { burstBig, heartRain } from '../utils/confetti.js'

export default function FinalSurprise() {
  const [opened, setOpened] = useState(false)

  const open = () => {
    if (opened) return
    setOpened(true)
    burstBig()
    heartRain(3000)
  }

  return (
    <section id="surprise" className={`section finale ${opened ? 'opened' : ''}`} aria-labelledby="fin-h">
      <RevealOnScroll>
        <p className="eyebrow">final chapter · no crying (okay, maybe a little) 😌</p>
        <h2 id="fin-h" className="section-title">Okay… one last thing.</h2>
      </RevealOnScroll>

      {!opened ? (
        <motion.button
          type="button"
          className="gift"
          onClick={open}
          whileHover={{ scale: 1.05, rotate: -1 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Open your surprise gift"
        >
          <span className="gift-box" aria-hidden="true">
            <span className="gift-lid">🎀</span>
            🎁
          </span>
          <span className="btn-primary">Open the final surprise 🎁</span>
        </motion.button>
      ) : (
        <motion.div className="final-card glass" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8 }} role="status">
          <div className="final-glow" aria-hidden="true" />
          <h3 className="final-title glow-title">Happy Birthday, {birthdayConfig.name}! 🎉</h3>
          <p className="final-msg">{birthdayConfig.finalMessage}</p>
          <p className="final-sig script">— made with friendship, laughter & a little chaos 🎉</p>
        </motion.div>
      )}
    </section>
  )
}
