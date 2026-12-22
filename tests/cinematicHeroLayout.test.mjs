import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { hallsData } from '../src/data/halls.js'

const css = readFileSync(new URL('../src/components/CinematicHero/CinematicHero.css', import.meta.url), 'utf8')

test('cinematic hero fills the viewport and respects reduced motion', () => {
  assert.match(css, /min-height:\s*100svh/)
  assert.match(css, /prefers-reduced-motion:\s*reduce/)
})

test('every selectable hall has a local photo and a distinct booking value', () => {
  assert.ok(hallsData.some(room => room.id === 3))
  assert.equal(new Set(hallsData.map(room => room.bookingValue)).size, hallsData.length)
  for (const room of hallsData) {
    assert.ok(room.bookingValue)
    assert.ok(readFileSync(new URL('../public' + room.image, import.meta.url)).length)
  }
})
