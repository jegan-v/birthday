import { useCallback, useEffect, useRef, useState } from 'react'

const MELODY = [
  [261.63, 0.42], [261.63, 0.42], [293.66, 0.85], [261.63, 0.85], [349.23, 0.85], [329.63, 1.7],
  [261.63, 0.42], [261.63, 0.42], [293.66, 0.85], [261.63, 0.85], [392.0, 0.85], [349.23, 1.7],
  [261.63, 0.42], [261.63, 0.42], [523.25, 0.85], [440.0, 0.85], [349.23, 0.85], [329.63, 0.85], [293.66, 1.7],
  [466.16, 0.42], [466.16, 0.42], [440.0, 0.85], [349.23, 0.85], [392.0, 0.85], [349.23, 1.9],
]

export function useMusic() {
  const audioRef = useRef(null)
  const synthRef = useRef({ ctx: null, timer: null, step: 0 })
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [usingSynth, setUsingSynth] = useState(false)

  const stopSynth = useCallback(() => {
    const s = synthRef.current
    if (s.timer) window.clearTimeout(s.timer)
    s.timer = null
    if (s.ctx) {
      s.ctx.close().catch(() => {})
      s.ctx = null
    }
  }, [])

  const playSynthStep = useCallback(() => {
    const s = synthRef.current
    if (!s.ctx || muted) return
    const [freq, dur] = MELODY[s.step % MELODY.length]
    const t = s.ctx.currentTime
    const osc = s.ctx.createOscillator()
    const gain = s.ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.28, t + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc.connect(gain).connect(s.ctx.destination)
    osc.start(t)
    osc.stop(t + dur + 0.05)
    s.step += 1
    const gap = s.step % MELODY.length === 0 ? 900 : 60
    s.timer = window.setTimeout(playSynthStep, dur * 1000 + gap)
  }, [muted])

  const startSynth = useCallback(() => {
    const s = synthRef.current
    if (!s.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return
      s.ctx = new Ctx()
    }
    s.ctx.resume().catch(() => {})
    setUsingSynth(true)
    playSynthStep()
  }, [playSynthStep])

  const start = useCallback(() => {
    setStarted(true)
    const audio = audioRef.current
    if (audio && !usingSynth) {
      audio.muted = muted
      audio.volume = 0.8
      audio.loop = true
      audio.play().catch(() => startSynth())
    } else {
      startSynth()
    }
  }, [muted, startSynth, usingSynth])

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m
      if (audioRef.current) audioRef.current.muted = next
      const s = synthRef.current
      if (!next && started && usingSynth && s.ctx) playSynthStep()
      return next
    })
  }, [playSynthStep, started, usingSynth])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onError = () => {
      if (started) startSynth()
      else setUsingSynth(true)
    }
    audio.addEventListener('error', onError)
    return () => audio.removeEventListener('error', onError)
  }, [startSynth, started])

  useEffect(() => stopSynth, [stopSynth])

  return { audioRef, started, muted, usingSynth, start, toggleMute }
}

export default function MusicGate({ music }) {
  if (music.started) return null
  return (
    <section className="music-gate" aria-label="Start the birthday music">
      <div className="glass music-gate-card">
        <p className="eyebrow">🔇 psst… sound on for the full magic</p>
        <h2 className="section-title">A tiny universe is ready for you</h2>
        <button type="button" className="btn-primary" onClick={music.start} autoFocus>
          Play the Surprise 🎵
        </button>
      </div>
    </section>
  )
}

export function MusicFab({ music }) {
  if (!music.started) return null
  return (
    <button type="button" className="music-fab" onClick={music.toggleMute} aria-pressed={music.muted} aria-label={music.muted ? 'Unmute birthday music' : 'Mute birthday music'}>
      <span aria-hidden="true">{music.muted ? '🔇' : '🎵'}</span>
      <span className="music-eq" aria-hidden="true">
        <i /><i /><i />
      </span>
    </button>
  )
}
