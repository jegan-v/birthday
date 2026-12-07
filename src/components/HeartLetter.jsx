import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import birthdayConfig from '../birthdayConfig.js'
import RevealOnScroll from './RevealOnScroll.jsx'
import { burstSmall } from '../utils/confetti.js'

export default function HeartLetter() {
  const p = birthdayConfig.proposal
  const [open, setOpen] = useState(false)

  const toggle = () => {
    if (!open) burstSmall({ y: 0.55 })
    setOpen(true)
  }

  return (
    <section id="heart-letter" className="section love-letter" aria-labelledby="hl-h">
      <RevealOnScroll>
        <h2 id="hl-h" className="section-title glow-title love-title">{p.letterHeading}</h2>
      </RevealOnScroll>

      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="env"
            type="button"
            className="envelope"
            onClick={toggle}
            aria-label="Open the envelope"
            whileHover={{ scale: 1.04, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
          >
            <span className="envelope-icon" aria-hidden="true">💌</span>
            <span className="envelope-hint">{p.letterOpenLabel}</span>
          </motion.button>
        ) : (
          <motion.article
            key="letter"
            className="glass heart-letter"
            initial={{ opacity: 0, y: 40, scale: 0.94, rotateX: 25 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {p.letterParagraphs.map((t, i) => (
              <motion.p
                key={i}
                className="heart-letter-p"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.5, duration: 0.7 }}
              >
                {t}
              </motion.p>
            ))}
            <motion.p
              className="letter-sign"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + p.letterParagraphs.length * 0.5 }}
            >
              {p.letterSign}
            </motion.p>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  )
}
