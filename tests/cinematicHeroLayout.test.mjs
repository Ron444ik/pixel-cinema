import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const heroCss = readFileSync(
  new URL('../src/components/CinematicHero/CinematicHero.css', import.meta.url),
  'utf8',
)

test('desktop cinematic hero is compact and does not show a scroll hint', () => {
  assert.match(heroCss, /min-height:\s*clamp\(600px, 78svh, 780px\)/)
  assert.match(heroCss, /min-height:\s*600px/)
  assert.match(heroCss, /\.hero-cinematic__content\.container\s*\{[^}]*padding-top:\s*132px/s)
  assert.match(heroCss, /\.hero-cinematic__scroll\s*\{[^}]*display:\s*none/s)
})
