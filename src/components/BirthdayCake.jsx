import { motion } from 'framer-motion'
import { useState } from 'react'
import RevealOnScroll from './RevealOnScroll.jsx'
import { burstBig, burstSmall } from '../utils/confetti.js'

const flames = [0, 1, 2]

export default function BirthdayCake() {
  const [wished, setWished] = useState(false)

  const blow = () => {
    if (wished) return
    setWished(true)
    burstSmall({ y: 0.6 })
    window.setTimeout(burstBig, 450)
  }

  const relight = () => setWished(false)

  return (
    <section id="wish" className={`section cake-section ${wished ? 'dimmed' : ''}`} aria-labelledby="wish-h">
      <RevealOnScroll>
        <p className="eyebrow">chapter four · wish time (chaos paused briefly)</p>
        <h2 id="wish-h" className="section-title">Make a wish… 🎂✨</h2>
        <p className="section-sub">Tap a candle to blow it out. (Keyboard: Tab to a candle, Enter to blow.)</p>
      </RevealOnScroll>

      <div className={`cake-wrap ${wished ? 'glowing' : ''}`}>
        <div className="cake" role="img" aria-label={wished ? 'Birthday cake with blown-out candles, glowing softly' : 'Birthday cake with three lit candles'}>
          <div className="candles">
            {flames.map((i) => (
              <button
                key={i}
                type="button"
                className={`candle ${wished ? 'out' : 'lit'}`}
                onClick={blow}
                aria-label={wished ? `Candle ${i + 1}, already out` : `Blow out candle ${i + 1}`}
              >
                <span className="flame" aria-hidden="true" />
                <span className="wick" aria-hidden="true" />
                <span className="stick" aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="tier tier-top" aria-hidden="true"><span>🍓</span><span>🫐</span><span>🍓</span></div>
          <div className="tier tier-mid" aria-hidden="true" />
          <div className="tier tier-bottom" aria-hidden="true" />
          <div className="plate" aria-hidden="true" />
        </div>
        {wished && (
          <motion.div className="sparkles" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.span key={i} className="spark" style={{ left: `${(i * 23) % 100}%`, top: `${(i * 37) % 100}%` }} animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.15 }}>
                ✨
              </motion.span>
            ))}
          </motion.div>
        )}
      </div>

      {wished ? (
        <motion.div className="wish-made" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} role="status">
          <p className="wish-text">Wish officially submitted! 🎉</p>
          <button type="button" className="btn-ghost" onClick={relight}>Relight the candles 🕯️</button>
        </motion.div>
      ) : (
        <button type="button" className="btn-primary" onClick={blow}>Blow the candles 🎂</button>
      )}
    </section>
  )
}
