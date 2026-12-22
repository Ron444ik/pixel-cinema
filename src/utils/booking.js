// Calendar dates are local to the venue. Use UTC for date-only arithmetic.
const localClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Moscow',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  hourCycle: 'h23',
})

export function venueTime(now = new Date()) {
  const parts = Object.fromEntries(localClock.formatToParts(now).map(({ type, value }) => [type, value]))
  return { today: [parts.year, parts.month, parts.day].join('-'), hour: Number(parts.hour) }
}

export function addDays(date, days) {
  const result = new Date(date)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

export function monthStart(date, offset = 0) {
  const first = new Date(date)
  first.setUTCMonth(first.getUTCMonth() + offset, 1)
  return first.toISOString().slice(0, 10)
}

export function calendarDays(date) {
  const first = monthStart(date)
  const count = new Date(addDays(monthStart(first, 1), -1)).getUTCDate()
  const mondayOffset = (new Date(first).getUTCDay() + 6) % 7
  return {
    mondayOffset,
    days: Array.from({ length: count }, (_, i) => addDays(first, i)),
  }
}

export function dateLabel(date, options = { day: 'numeric', month: 'long' }) {
  return new Date(date).toLocaleDateString('ru-RU', { ...options, timeZone: 'UTC' })
}

export const clockLabel = (hour) => String(hour % 24).padStart(2, '0') + ':00'
export const startHours = [0, ...Array.from({ length: 15 }, (_, i) => 9 + i)]

export function validStart(date, hour, now = venueTime()) {
  return startHours.includes(hour) && (date > now.today || (date === now.today && hour > now.hour))
}

export function quote(hall, hours, pkg) {
  return {
    hours: pkg?.hours ?? hours,
    price: pkg?.price ?? hall.hourlyRate * hours,
    starting: !pkg && hall.startingRate,
  }
}
