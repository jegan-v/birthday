import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import birthdayConfig from '../birthdayConfig.js'
import RevealOnScroll from './RevealOnScroll.jsx'

export default function MemoryGallery() {
  const [lightbox, setLightbox] = useState(null)

  const close = useCallback(() => setLightbox(null), [])
  useEffect(() => {
    if (lightbox == null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') setLightbox((v) => (v + 1) % birthdayConfig.memories.length)
      if (e.key === 'ArrowLeft') setLightbox((v) => (v - 1 + birthdayConfig.memories.length) % birthdayConfig.memories.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, close])

  return (
    <section id="memories" className="section" aria-labelledby="mem-h">
      <RevealOnScroll>
        <p className="eyebrow">chapter two · the chaos archives 😂</p>
        <h2 id="mem-h" className="section-title">Little moments, big memories 📸</h2>
      </RevealOnScroll>
      <div className="masonry">
        {birthdayConfig.memories.map((m, i) => (
          <motion.button
            type="button"
            key={m.src + i}
            className="mem-card"
            onClick={() => setLightbox(i)}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            whileHover={{ scale: 1.03 }}
            aria-label={`Open photo: ${m.caption || `memory ${i + 1}`}`}
          >
            <img src={m.src} alt={m.caption || `Memory ${i + 1}`} loading="lazy" />
            {m.caption && <span className="mem-cap">{m.caption}</span>}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox != null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={birthdayConfig.memories[lightbox].caption || 'Memory photo'}
          >
            <motion.figure
              className="lightbox-fig"
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={birthdayConfig.memories[lightbox].src} alt={birthdayConfig.memories[lightbox].caption || 'Memory photo'} />
              {birthdayConfig.memories[lightbox].caption && <figcaption>{birthdayConfig.memories[lightbox].caption}</figcaption>}
              <div className="lightbox-row">
                <button type="button" className="btn-ghost" onClick={() => setLightbox((lightbox - 1 + birthdayConfig.memories.length) % birthdayConfig.memories.length)} aria-label="Previous photo">← Prev</button>
                <button type="button" className="btn-ghost" onClick={close} aria-label="Close photo">Close ✕</button>
                <button type="button" className="btn-ghost" onClick={() => setLightbox((lightbox + 1) % birthdayConfig.memories.length)} aria-label="Next photo">Next →</button>
              </div>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
