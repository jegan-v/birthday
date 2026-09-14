import { motion } from 'framer-motion'
import birthdayConfig from '../birthdayConfig.js'
import RevealOnScroll from './RevealOnScroll.jsx'

export default function BirthdayMessage() {
  return (
    <section id="message" className="section message" aria-labelledby="message-h">
      <RevealOnScroll>
        <p className="eyebrow">chapter one · a totally normal letter (not suspicious at all)</p>
        <h2 id="message-h" className="section-title script">{birthdayConfig.messageHeading}</h2>
      </RevealOnScroll>
      <div className="letter glass">
        {birthdayConfig.messageParagraphs.map((p, i) => (
          <motion.p
            key={i}
            className={i === birthdayConfig.messageParagraphs.length - 1 ? 'letter-sign' : 'letter-p'}
            initial={{ opacity: 0, y: 24, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: i * 0.08 }}
          >
            {p}
          </motion.p>
        ))}
      </div>
    </section>
  )
}
