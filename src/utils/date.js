export function getNextBirthday(month, day, now = new Date()) {
  let year = now.getFullYear()
  let target = new Date(year, month - 1, day, 0, 0, 0, 0)
  const endOfBirthday = new Date(year, month - 1, day, 23, 59, 59, 999)
  if (now > endOfBirthday) target = new Date(year + 1, month - 1, day, 0, 0, 0, 0)
  return target
}

export function isBirthdayToday(month, day, now = new Date()) {
  return now.getMonth() === month - 1 && now.getDate() === day
}

export function hasBirthdayArrived(month, day, now = new Date()) {
  return now >= new Date(now.getFullYear(), month - 1, day, 0, 0, 0, 0)
}

export function birthdayLabel(month, day) {
  return new Date(2000, month - 1, day).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })
}

export function getTimeRemaining(target, now = new Date()) {
  const diff = Math.max(0, target.getTime() - now.getTime())
  const totalSeconds = Math.floor(diff / 1000)
  return {
    totalMs: diff,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}
