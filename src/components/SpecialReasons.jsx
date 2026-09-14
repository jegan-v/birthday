import { motion } from 'framer-motion'
import birthdayConfig from '../birthdayConfig.js'
import RevealOnScroll from './RevealOnScroll.jsx'

export default function SpecialReasons() {
  return (
    <section id="special" className="section" aria-labelledby="special-h">
      <RevealOnScroll>
        <p className="eyebrow">chapter three · friendship committee report*</p>
        <h2 id="special-h" className="section-title">Why you&apos;re an awesome friend 🎉</h2>
        <p className="section-sub">*peer-reviewed by the official friendship committee 😌</p>
      </RevealOnScroll>
      <div className="cards">
        {birthdayConfig.reasons.map((r, i) => (
          <motion.article
            key={r.title}
            className="reason-card glass"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <span className="reason-emoji" aria-hidden="true">{r.emoji}</span>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
