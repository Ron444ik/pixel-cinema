import assert from 'node:assert/strict'
import test from 'node:test'

import { getComparedSections } from '../src/utils/heroVariant.js'

test('final site always uses the new polished sections', () => {
  const expectedSections = {
    navbar: 'cinematic',
    hero: 'cinematic',
    about: 'polished',
    halls: 'polished',
    prices: 'polished',
    reviews: 'polished',
    gallery: 'polished',
    booking: 'polished',
    footer: 'polished',
  }

  assert.deepEqual(getComparedSections(), expectedSections)
  assert.deepEqual(getComparedSections('classic'), expectedSections)
})
