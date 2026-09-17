import { describe, expect, it } from 'vitest'

import {
  MAX_INPUT_CENTS,
  PROCESSING_FIXED_FEE_CENTS,
  PROCESSING_RATE_DENOMINATOR,
  PROCESSING_RATE_NUMERATOR,
  TRANSACTION_RATE_NUMERATOR,
} from '../constants.js'
import { calculateEtsySale } from '../calculateEtsySale.js'

const validInput = {
  itemPriceCents: 1,
  buyerShippingCents: 0,
  productCostCents: 0,
  sellerShippingCostCents: 0,
}

describe('calculateEtsySale', () => {
  it.each([
    {
      name: 'Example A: free shipping and positive profit',
      input: {
        itemPriceCents: 2_100,
        buyerShippingCents: 0,
        productCostCents: 200,
        sellerShippingCostCents: 599,
      },
      expected: {
        saleTotalBeforeTaxCents: 2_100,
        listingFeeCents: 20,
        transactionFeeCents: 137,
        processingFeeCents: 88,
        totalCostCents: 1_044,
        profitCents: 1_056,
      },
    },
    {
      name: 'Example B: buyer-paid shipping',
      input: {
        itemPriceCents: 2_000,
        buyerShippingCents: 500,
        productCostCents: 200,
        sellerShippingCostCents: 599,
      },
      expected: {
        saleTotalBeforeTaxCents: 2_500,
        listingFeeCents: 20,
        transactionFeeCents: 163,
        processingFeeCents: 100,
        totalCostCents: 1_082,
        profitCents: 1_418,
      },
    },
    {
      name: 'Example C: break-even domain result',
      input: {
        itemPriceCents: 1_000,
        buyerShippingCents: 0,
        productCostCents: 860,
        sellerShippingCostCents: 0,
      },
      expected: {
        saleTotalBeforeTaxCents: 1_000,
        listingFeeCents: 20,
        transactionFeeCents: 65,
        processingFeeCents: 55,
        totalCostCents: 1_000,
        profitCents: 0,
      },
    },
    {
      name: 'Example D: signed loss domain result',
      input: {
        itemPriceCents: 500,
        buyerShippingCents: 0,
        productCostCents: 400,
        sellerShippingCostCents: 300,
      },
      expected: {
        saleTotalBeforeTaxCents: 500,
        listingFeeCents: 20,
        transactionFeeCents: 33,
        processingFeeCents: 40,
        totalCostCents: 793,
        profitCents: -293,
      },
    },
  ])('matches the approved $name', ({ input, expected }) => {
    expect(calculateEtsySale(input)).toEqual(expected)
  })

  it.each([
    { saleTotalCents: 99, expectedFeeCents: 6 },
    { saleTotalCents: 100, expectedFeeCents: 7 },
    { saleTotalCents: 101, expectedFeeCents: 7 },
  ])(
    'rounds the transaction fee for $saleTotalCents cents to $expectedFeeCents cents',
    ({ saleTotalCents, expectedFeeCents }) => {
      const result = calculateEtsySale({
        ...validInput,
        itemPriceCents: saleTotalCents,
      })

      expect(result.transactionFeeCents).toBe(expectedFeeCents)
    },
  )

  it.each([
    { saleTotalCents: 49, expectedFeeCents: 26 },
    { saleTotalCents: 50, expectedFeeCents: 27 },
    { saleTotalCents: 51, expectedFeeCents: 27 },
  ])(
    'rounds the processing fee for $saleTotalCents cents to $expectedFeeCents cents',
    ({ saleTotalCents, expectedFeeCents }) => {
      const result = calculateEtsySale({
        ...validInput,
        itemPriceCents: saleTotalCents,
      })

      expect(result.processingFeeCents).toBe(expectedFeeCents)
    },
  )

  it('uses individually rounded fees to calculate total cost and profit', () => {
    expect(
      calculateEtsySale({
        itemPriceCents: 24,
        buyerShippingCents: 0,
        productCostCents: 0,
        sellerShippingCostCents: 0,
      }),
    ).toEqual({
      saleTotalBeforeTaxCents: 24,
      listingFeeCents: 20,
      transactionFeeCents: 2,
      processingFeeCents: 26,
      totalCostCents: 48,
      profitCents: -24,
    })
  })

  it('keeps maximum-input calculations within the safe-integer range', () => {
    const result = calculateEtsySale({
      itemPriceCents: MAX_INPUT_CENTS,
      buyerShippingCents: MAX_INPUT_CENTS,
      productCostCents: MAX_INPUT_CENTS,
      sellerShippingCostCents: MAX_INPUT_CENTS,
    })
    const saleTotalBeforeTaxCents = MAX_INPUT_CENTS * 2
    const transactionScaledAmount =
      saleTotalBeforeTaxCents * TRANSACTION_RATE_NUMERATOR
    const processingScaledAmount =
      saleTotalBeforeTaxCents * PROCESSING_RATE_NUMERATOR +
      PROCESSING_FIXED_FEE_CENTS * PROCESSING_RATE_DENOMINATOR

    expect(result).toEqual({
      saleTotalBeforeTaxCents: 199_999_998,
      listingFeeCents: 20,
      transactionFeeCents: 13_000_000,
      processingFeeCents: 6_000_025,
      totalCostCents: 219_000_043,
      profitCents: -19_000_045,
    })
    expect(
      [
        transactionScaledAmount,
        processingScaledAmount,
        ...Object.values(result),
      ].every(Number.isSafeInteger),
    ).toBe(true)
  })

  it.each([0, MAX_INPUT_CENTS + 1])(
    'rejects item prices outside 1 through 99,999,999 cents: %s',
    (itemPriceCents) => {
      expect(() =>
        calculateEtsySale({ ...validInput, itemPriceCents }),
      ).toThrow(RangeError)
    },
  )

  it.each([
    'buyerShippingCents',
    'productCostCents',
    'sellerShippingCostCents',
  ])(
    'accepts zero and rejects out-of-range values for %s',
    (fieldName) => {
      expect(() =>
        calculateEtsySale({ ...validInput, [fieldName]: 0 }),
      ).not.toThrow()
      expect(() =>
        calculateEtsySale({ ...validInput, [fieldName]: -1 }),
      ).toThrow(RangeError)
      expect(() =>
        calculateEtsySale({
          ...validInput,
          [fieldName]: MAX_INPUT_CENTS + 1,
        }),
      ).toThrow(RangeError)
    },
  )

  it.each([
    undefined,
    '100',
    1.5,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.MAX_SAFE_INTEGER + 1,
  ])(
    'rejects non-safe-integer cent values: %s',
    (itemPriceCents) => {
      expect(() =>
        calculateEtsySale({ ...validInput, itemPriceCents }),
      ).toThrow(TypeError)
    },
  )

  it('rejects a non-object input', () => {
    expect(() => calculateEtsySale(null)).toThrow(TypeError)
  })
})
