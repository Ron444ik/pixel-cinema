import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const heroCss = readFileSync(
  new URL('../src/components/CinematicHero/CinematicHero.css', import.meta.url),
  'utf8',
)

test('desktop cinematic hero is compact and does not show a scroll hint', () => {
  assert.match(heroCss, /height:\s*78svh/)
  assert.match(heroCss, /min-height:\s*600px/)
  assert.match(heroCss, /max-height:\s*780px/)
  assert.match(heroCss, /\.hero-cinematic__scroll\s*\{[^}]*display:\s*none/s)
})
