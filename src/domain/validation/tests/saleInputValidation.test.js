import { describe, expect, it } from 'vitest'

import {
  parseUsdToCents,
  validateMonetaryInput,
  validateSaleInputs,
} from '../saleInputValidation.js'

const validRawInputs = {
  itemPrice: '1.00',
  buyerShipping: '0.00',
  productCost: '0.00',
  sellerShippingCost: '0.00',
}

describe('parseUsdToCents', () => {
  it.each([
    ['0', 0],
    ['0.00', 0],
    ['1', 100],
    ['1.', 100],
    ['1.2', 120],
    ['1.20', 120],
    ['1.00', 100],
    ['0001.20', 120],
    ['999999.99', 99_999_999],
  ])('parses %s into exact integer cents', (rawValue, expectedCents) => {
    expect(parseUsdToCents(rawValue)).toEqual({
      valid: true,
      cents: expectedCents,
    })
  })

  it.each([
    '.50',
    ' 1.00 ',
    '+1',
    '1e2',
    '1,000',
    '$1.00',
    'NaN',
    'Infinity',
  ])('rejects %s as an invalid numeric format', (rawValue) => {
    expect(parseUsdToCents(rawValue)).toEqual({
      valid: false,
      error: 'invalid-format',
    })
  })

  it.each(['1\n', '   ', '-abc'])(
    'strictly rejects %j as an invalid numeric format',
    (rawValue) => {
      expect(parseUsdToCents(rawValue)).toEqual({
        valid: false,
        error: 'invalid-format',
      })
    },
  )

  it('rejects a blank value as required', () => {
    expect(parseUsdToCents('')).toEqual({
      valid: false,
      error: 'required',
    })
  })

  it('rejects more than two decimal places', () => {
    expect(parseUsdToCents('1.001')).toEqual({
      valid: false,
      error: 'too-many-decimal-places',
    })
  })

  it.each(['-1.00', '-0', '-0.00', '-1.001'])(
    'rejects %s as below minimum before integer conversion',
    (rawValue) => {
      expect(parseUsdToCents(rawValue)).toEqual({
        valid: false,
        error: 'below-minimum',
      })
    },
  )

  it.each(['1000000.00', '9'.repeat(500)])(
    'rejects %s as above maximum',
    (rawValue) => {
      expect(parseUsdToCents(rawValue)).toEqual({
        valid: false,
        error: 'above-maximum',
      })
    },
  )

  it.each([undefined, null, 1, {}, []])(
    'throws TypeError for non-string input %#',
    (rawValue) => {
      expect(() => parseUsdToCents(rawValue)).toThrow(TypeError)
    },
  )
})

describe('validateMonetaryInput', () => {
  it.each([
    ['itemPrice', '', 'required'],
    ['itemPrice', '0.00', 'below-minimum'],
    ['itemPrice', '-1.00', 'below-minimum'],
    ['itemPrice', '1.001', 'too-many-decimal-places'],
    ['itemPrice', '1000000.00', 'above-maximum'],
    ['itemPrice', 'not-a-number', 'invalid-format'],
  ])('rejects %s value %s with %s', (fieldName, rawValue, error) => {
    expect(validateMonetaryInput(fieldName, rawValue)).toEqual({
      valid: false,
      error,
    })
  })

  it.each(['buyerShipping', 'productCost', 'sellerShippingCost'])(
    'accepts zero for %s',
    (fieldName) => {
      expect(validateMonetaryInput(fieldName, '0.00')).toEqual({
        valid: true,
        cents: 0,
      })
    },
  )

  it.each(['buyerShipping', 'productCost', 'sellerShippingCost'])(
    'rejects the approved invalid values for %s',
    (fieldName) => {
      expect(validateMonetaryInput(fieldName, '')).toEqual({
        valid: false,
        error: 'required',
      })
      expect(validateMonetaryInput(fieldName, '-1.00')).toEqual({
        valid: false,
        error: 'below-minimum',
      })
      expect(validateMonetaryInput(fieldName, '1.001')).toEqual({
        valid: false,
        error: 'too-many-decimal-places',
      })
      expect(validateMonetaryInput(fieldName, '1000000.00')).toEqual({
        valid: false,
        error: 'above-maximum',
      })
      expect(validateMonetaryInput(fieldName, 'not-a-number')).toEqual({
        valid: false,
        error: 'invalid-format',
      })
    },
  )

  it('accepts the minimum item price', () => {
    expect(validateMonetaryInput('itemPrice', '0.01')).toEqual({
      valid: true,
      cents: 1,
    })
  })

  it('throws RangeError for an unknown field name', () => {
    expect(() => validateMonetaryInput('unknownField', '1.00')).toThrow(
      RangeError,
    )
  })
})

describe('validateSaleInputs', () => {
  it('returns integer cents for the approved minimum boundaries', () => {
    expect(
      validateSaleInputs({
        itemPrice: '0.01',
        buyerShipping: '0.00',
        productCost: '0.00',
        sellerShippingCost: '0.00',
      }),
    ).toEqual({
      valid: true,
      values: {
        itemPriceCents: 1,
        buyerShippingCents: 0,
        productCostCents: 0,
        sellerShippingCostCents: 0,
      },
      errors: {},
      firstInvalidField: null,
    })
  })

  it('returns integer cents for every approved maximum value', () => {
    expect(
      validateSaleInputs({
        itemPrice: '999999.99',
        buyerShipping: '999999.99',
        productCost: '999999.99',
        sellerShippingCost: '999999.99',
      }),
    ).toEqual({
      valid: true,
      values: {
        itemPriceCents: 99_999_999,
        buyerShippingCents: 99_999_999,
        productCostCents: 99_999_999,
        sellerShippingCostCents: 99_999_999,
      },
      errors: {},
      firstInvalidField: null,
    })
  })

  it('returns all errors and the first invalid field in form order', () => {
    expect(
      validateSaleInputs({
        itemPrice: '1.00',
        buyerShipping: '',
        productCost: '-1.00',
        sellerShippingCost: '1.001',
      }),
    ).toEqual({
      valid: false,
      values: null,
      errors: {
        buyerShipping: 'required',
        productCost: 'below-minimum',
        sellerShippingCost: 'too-many-decimal-places',
      },
      firstInvalidField: 'buyerShipping',
    })
  })

  it.each([
    null,
    [],
    {},
    {
      itemPrice: '1.00',
      buyerShipping: '0.00',
      productCost: '0.00',
    },
    { ...validRawInputs, itemPrice: 100 },
    { ...validRawInputs, unexpected: '0.00' },
  ])('throws TypeError for an invalid sale-input object %#', (rawInputs) => {
    expect(() => validateSaleInputs(rawInputs)).toThrow(TypeError)
  })
})
