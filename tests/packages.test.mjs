import assert from 'node:assert/strict'
import test from 'node:test'
import { packagesData } from '../src/data/prices.js'
import { hallsData } from '../src/data/halls.js'
import { createBrush } from '../src/components/Prices/pixelBrush.js'
import * as scenes from '../src/components/Prices/pixelScenes.js'

test('packages map to distinct scenes, existing halls and bookable hours', () => {
  const halls = hallsData.map(hall => hall.bookingValue)
  assert.equal(packagesData.length, 6)
  assert.equal(new Set(packagesData.map(pkg => pkg.scene)).size, packagesData.length)
  for (const pkg of packagesData) {
    assert.ok(pkg.halls.length && pkg.halls.every(hall => halls.includes(hall)))
    assert.ok(Number.isInteger(pkg.hours) && pkg.hours >= 1 && pkg.hours <= 6)
    assert.equal(typeof scenes[pkg.scene], 'function')
  }
  for (const hall of halls) assert.ok(packagesData.some(pkg => pkg.halls.includes(hall)))
})

function frame(scene, time) {
  const pixels = []
  const gradient = (...coords) => ({
    coords, stops: [],
    addColorStop,
  })
  function addColorStop(offset, color) { this.stops.push([offset, color]) }
  const brush = createBrush({
    createLinearGradient: gradient,
    createRadialGradient: gradient,
    fillRect(...rect) {
      assert.ok(rect.every(Number.isInteger))
      pixels.push(...rect, typeof this.fillStyle === 'string' ? this.fillStyle : JSON.stringify(this.fillStyle))
    },
  })
  scene(brush, time)
  return pixels
}

for (const { scene } of packagesData) {
  test(`${scene}: reproducible pixel artwork with moving elements`, () => {
    const first = frame(scenes[scene], 0)
    assert.ok(first.length > 0)
    assert.deepEqual(frame(scenes[scene], 0), first)
    assert.notDeepEqual(frame(scenes[scene], 1.25), first)
  })
}
