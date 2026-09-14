import { useEffect, useState } from 'react'
import birthdayConfig from '../birthdayConfig.js'
import { getNextBirthday, getTimeRemaining, hasBirthdayArrived } from '../utils/date.js'

export function useBirthdayClock() {
  const { birthdayMonth, birthdayDay } = birthdayConfig
  const [now, setNow] = useState(() => new Date())
  const [isBirthday, setIsBirthday] = useState(() => hasBirthdayArrived(birthdayMonth, birthdayDay, new Date()))

  useEffect(() => {
    const id = window.setInterval(() => {
      const current = new Date()
      setNow(current)
      setIsBirthday(hasBirthdayArrived(birthdayMonth, birthdayDay, current))
    }, 1000)
    return () => window.clearInterval(id)
  }, [birthdayMonth, birthdayDay])

  const target = getNextBirthday(birthdayMonth, birthdayDay, now)
  const remaining = getTimeRemaining(target, now)
  return { now, isBirthday, target, remaining }
}
