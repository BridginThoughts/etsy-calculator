import { describe, expect, it } from 'vitest'

import { roundHalfUpRatio } from '../moneyMath.js'

describe('roundHalfUpRatio', () => {
  it.each([
    { numerator: 13_649, expected: 136 },
    { numerator: 13_650, expected: 137 },
    { numerator: 13_651, expected: 137 },
  ])(
    'rounds $numerator hundredths of a cent to $expected cents',
    ({ numerator, expected }) => {
      expect(roundHalfUpRatio(numerator, 100)).toBe(expected)
    },
  )

  it('rejects values outside its integer-ratio contract', () => {
    expect(() => roundHalfUpRatio(1.5, 100)).toThrow(TypeError)
    expect(() => roundHalfUpRatio(-1, 100)).toThrow(RangeError)
    expect(() => roundHalfUpRatio(1, 0)).toThrow(RangeError)
  })
})
