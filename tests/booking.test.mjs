import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays, calendarDays, clockLabel, monthStart, quote, validStart, venueTime } from '../src/utils/booking.js'
import { hallsData } from '../src/data/halls.js'
import { packagesData } from '../src/data/prices.js'

test('hourly quotes preserve fixed and starting prices', () => {
  assert.deepEqual(quote(hallsData[0], 2), { hours: 2, price: 1400, starting: false })
  assert.deepEqual(quote(hallsData[1], 3), { hours: 3, price: 3600, starting: true })
  assert.deepEqual(quote(hallsData[2], 6), { hours: 6, price: 7800, starting: true })
})

test('calendar uses Monday as the first column and includes leap days', () => {
  assert.equal(calendarDays('2026-06-18').mondayOffset, 0)
  assert.equal(calendarDays('2026-11-01').mondayOffset, 6)
  const { days } = calendarDays('2028-02-26')
  assert.equal(days.length, 29)
  assert.equal(days[0], '2028-02-01')
  assert.equal(days.at(-1), '2028-02-29')
})

test('month navigation crosses years without skipping short months', () => {
  assert.equal(monthStart('2026-12-31', 1), '2027-01-01')
  assert.equal(monthStart('2027-01-01', -1), '2026-12-01')
  assert.equal(monthStart('2027-01-31', 1), '2027-02-01')
})

test('package duration and fixed price override hourly choices', () => {
  for (const pkg of packagesData) {
    for (const hall of hallsData.filter(h => pkg.halls.includes(h.bookingValue))) {
      assert.deepEqual(quote(hall, 1, pkg), { price: pkg.price, hours: pkg.hours, starting: false })
    }
  }
})

test('start times follow the venue clock across midnight', () => {
  const now = venueTime(new Date('2026-12-31T21:30:00Z'))
  assert.deepEqual(now, { today: '2027-01-01', hour: 0 })
  assert.equal(validStart('2026-12-31', 23, now), false)
  assert.equal(validStart(now.today, 0, now), false)
  assert.equal(validStart(now.today, 9, now), true)
  assert.equal(validStart('2027-01-02', 0, now), true)
  assert.equal(validStart('2027-01-02', 7, now), false)
  assert.equal(clockLabel(23 + 3), '02:00')
  assert.equal(addDays('2026-12-31', 1), now.today)
  assert.equal(addDays('2028-03-01', -1), '2028-02-29')
})
