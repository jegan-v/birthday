import { useState } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#message', label: 'Message' },
  { href: '#memories', label: 'Memories' },
  { href: '#special', label: 'Awesome Friend' },
  { href: '#wish', label: 'Make a Wish' },
  { href: '#surprise', label: 'Surprise' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a className="nav-logo" href="#home">Party Central 🎉</a>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? '✕' : '☰'}
      </button>
      <nav id="nav-menu" className={open ? 'nav-links open' : 'nav-links'} aria-label="Page sections">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
