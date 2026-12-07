import { useState } from 'react'
import birthdayConfig from './birthdayConfig.js'
import BirthdayCake from './components/BirthdayCake.jsx'
import BirthdayMessage from './components/BirthdayMessage.jsx'
import FinalSurprise from './components/FinalSurprise.jsx'
import Hero from './components/Hero.jsx'
import MemoryGallery from './components/MemoryGallery.jsx'
import MusicGate, { MusicFab, useMusic } from './components/MusicPlayer.jsx'
import Navbar from './components/Navbar.jsx'
import PreBirthdayScreen from './components/PreBirthdayScreen.jsx'
import StoryTimeline from './components/StoryTimeline.jsx'
import HeartLetter from './components/HeartLetter.jsx'
import Proposal from './components/Proposal.jsx'
import SpecialReasons from './components/SpecialReasons.jsx'
import { birthdayLabel } from './utils/date.js'
import { useBirthdayClock } from './hooks/useBirthdayClock.js'

function getPreviewMode() {
  const q = new URLSearchParams(window.location.search).get('preview')
  if (q === 'birthday') return 'birthday'
  if (q === 'waiting') return 'waiting'
  return null
}

function BirthdayExperience({ music }) {
  if (!music.started) return <MusicGate music={music} />
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BirthdayMessage />
        <MemoryGallery />
        <SpecialReasons />
        <BirthdayCake />
        <FinalSurprise />
        <StoryTimeline />
        <HeartLetter />
        <Proposal />
      </main>
      <footer className="footer">
            <p>Over-engineered with 🎉 by an awesome friend · {birthdayLabel(birthdayConfig.birthdayMonth, birthdayConfig.birthdayDay)}</p>
      </footer>
    </>
  )
}

export default function App() {
  const { isBirthday, target, remaining } = useBirthdayClock()
  const music = useMusic()
  const [preview] = useState(getPreviewMode)

  const showBirthday = preview ? preview === 'birthday' : isBirthday

  return (
    <div className="app">
      <audio ref={music.audioRef} src={birthdayConfig.song} preload="auto" loop aria-hidden="true" />
      {!showBirthday ? (
        <PreBirthdayScreen remaining={remaining} target={target} music={music} />
      ) : (
        <BirthdayExperience music={music} />
      )}
      <MusicFab music={music} />
    </div>
  )
}
