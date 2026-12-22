import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const navbarCss = readFileSync(
  new URL('../src/components/Navbar/Navbar.css', import.meta.url),
  'utf8',
)

test('cinematic mobile contacts follow the menu instead of sticking to the viewport bottom', () => {
  assert.match(
    navbarCss,
    /\.navbar__mobile-menu--cinematic\s*\{[^}]*justify-content:\s*flex-start/s,
  )
})

test('cinematic mobile booking button keeps a readable compact label', () => {
  const appCss = readFileSync(new URL('../src/App.css', import.meta.url), 'utf8')
  assert.match(appCss, /--type-small:\s*0?\.875rem;/)
  assert.match(
    navbarCss,
    /\.navbar__mobile-menu--cinematic \.navbar__booking-btn\s*\{[^}]*font-size:\s*var\(--type-small\)[^}]*letter-spacing:\s*0\.04em/s,
  )
})
