function pad(n) {
  return String(n).padStart(2, '0')
}

export default function Countdown({ remaining, compact = false }) {
  const units = [
    { value: String(remaining.days), label: 'Days' },
    { value: pad(remaining.hours), label: 'Hours' },
    { value: pad(remaining.minutes), label: 'Minutes' },
    { value: pad(remaining.seconds), label: 'Seconds' },
  ]
  return (
    <div className={compact ? 'countdown compact' : 'countdown'} role="timer" aria-live="off" aria-label={`${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds remaining`}>
      {units.map((u) => (
        <div className="count-cell" key={u.label}>
          <span className="count-num" aria-hidden="true">{u.value}</span>
          <span className="count-label">{u.label}</span>
        </div>
      ))}
    </div>
  )
}
