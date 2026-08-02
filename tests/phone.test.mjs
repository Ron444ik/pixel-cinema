import assert from 'node:assert/strict'
import test from 'node:test'

import { isValidRussianPhone } from '../src/utils/phone.js'

test('phone validation accepts common Russian display formats', () => {
  for (const phone of [
    '+79991234567',
    '+7 999 123 45 67',
    '+7 (999) 123-45-67',
  ]) {
    assert.equal(isValidRussianPhone(phone), true, phone)
  }
})

test('phone validation rejects incomplete values', () => {
  assert.equal(isValidRussianPhone('+7 (999) 123-45'), false)
  assert.equal(isValidRussianPhone('89991234567'), false)
})
