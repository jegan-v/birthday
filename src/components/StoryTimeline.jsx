import { motion } from 'framer-motion'
import birthdayConfig from '../birthdayConfig.js'
import RevealOnScroll from './RevealOnScroll.jsx'

export default function StoryTimeline() {
  const p = birthdayConfig.proposal
  return (
    <section id="story" className="section love-story" aria-labelledby="story-h">
      <RevealOnScroll className="love-transition">
        <p className="eyebrow rose">{p.transitionEyebrow}</p>
        {p.transitionLines.map((l, i) => (
          <p key={i} className="love-line script">{l}</p>
        ))}
      </RevealOnScroll>

      <RevealOnScroll>
        <h2 id="story-h" className="section-title glow-title love-title">{p.storyHeading}</h2>
        <p className="section-sub love-center">{p.storySub}</p>
      </RevealOnScroll>

      <ol className="timeline">
        {p.story.map((s, i) => (
          <motion.li
            key={s.title}
            className={`timeline-item ${i % 2 ? 'right' : 'left'}`}
            initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="timeline-dot" aria-hidden="true">{s.emoji}</span>
            <div className="glass timeline-card">
              <p className="eyebrow rose">{s.when}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
