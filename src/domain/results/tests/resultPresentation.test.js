import { describe, expect, it } from 'vitest'

import {
  classifyProfit,
  formatUsdCents,
  normalizeNegativeZeroCents,
} from '../resultPresentation.js'

describe('normalizeNegativeZeroCents', () => {
  it('normalizes negative zero without changing other signed cents', () => {
    expect(normalizeNegativeZeroCents(-0)).toBe(0)
    expect(Object.is(normalizeNegativeZeroCents(-0), -0)).toBe(false)
    expect(normalizeNegativeZeroCents(-293)).toBe(-293)
    expect(normalizeNegativeZeroCents(293)).toBe(293)
  })
})

describe('formatUsdCents', () => {
  it.each([
    [0, '$0.00'],
    [-0, '$0.00'],
    [1, '$0.01'],
    [-1, '-$0.01'],
    [100, '$1.00'],
    [123_456, '$1,234.56'],
    [-293, '-$2.93'],
    [99_999_999, '$999,999.99'],
  ])('formats %s cents as %s', (cents, expected) => {
    expect(formatUsdCents(cents)).toBe(expected)
  })
})

describe('classifyProfit', () => {
  it.each([
    [
      1_056,
      {
        kind: 'profit',
        label: 'Estimated profit',
        displayCents: 1_056,
      },
    ],
    [
      0,
      {
        kind: 'break-even',
        label: 'Break-even',
        displayCents: 0,
      },
    ],
    [
      -0,
      {
        kind: 'break-even',
        label: 'Break-even',
        displayCents: 0,
      },
    ],
    [
      -293,
      {
        kind: 'loss',
        label: 'Estimated loss',
        displayCents: 293,
      },
    ],
  ])('classifies %s cents for presentation', (profitCents, expected) => {
    expect(classifyProfit(profitCents)).toEqual(expected)
  })
})

it.each([
  1.5,
  Number.NaN,
  Number.POSITIVE_INFINITY,
  Number.MAX_SAFE_INTEGER + 1,
  '100',
  null,
])(
  'rejects invalid programmer input %#',
  (cents) => {
    expect(() => normalizeNegativeZeroCents(cents)).toThrow(TypeError)
    expect(() => formatUsdCents(cents)).toThrow(TypeError)
    expect(() => classifyProfit(cents)).toThrow(TypeError)
  },
)
