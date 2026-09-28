import {
  MAX_INPUT_CENTS,
  MIN_ITEM_PRICE_CENTS,
  MIN_OTHER_INPUT_CENTS,
} from '../calculation/constants.js'

const FIELD_RULES = {
  itemPrice: {
    centsKey: 'itemPriceCents',
    minimumCents: MIN_ITEM_PRICE_CENTS,
  },
  buyerShipping: {
    centsKey: 'buyerShippingCents',
    minimumCents: MIN_OTHER_INPUT_CENTS,
  },
  productCost: {
    centsKey: 'productCostCents',
    minimumCents: MIN_OTHER_INPUT_CENTS,
  },
  sellerShippingCost: {
    centsKey: 'sellerShippingCostCents',
    minimumCents: MIN_OTHER_INPUT_CENTS,
  },
}

const FIELD_NAMES = Object.keys(FIELD_RULES)
const MAX_INPUT_CENTS_TEXT = String(MAX_INPUT_CENTS)
const NUMERIC_INPUT_PATTERN = /^-?\d+(?:\.\d*)?(?![\s\S])/

function invalid(error) {
  return { valid: false, error }
}

export function parseUsdToCents(rawValue) {
  if (typeof rawValue !== 'string') {
    throw new TypeError('USD input must be a string.')
  }

  if (rawValue === '') {
    return invalid('required')
  }

  if (!NUMERIC_INPUT_PATTERN.test(rawValue)) {
    return invalid('invalid-format')
  }

  if (rawValue.startsWith('-')) {
    return invalid('below-minimum')
  }

  const [wholeDigits, fractionDigits = ''] = rawValue.split('.')

  if (fractionDigits.length > 2) {
    return invalid('too-many-decimal-places')
  }

  const centsDigits = `${wholeDigits}${fractionDigits.padEnd(2, '0')}`
  const normalizedCents = centsDigits.replace(/^0+(?=\d)/, '')

  if (
    normalizedCents.length > MAX_INPUT_CENTS_TEXT.length ||
    (normalizedCents.length === MAX_INPUT_CENTS_TEXT.length &&
      normalizedCents > MAX_INPUT_CENTS_TEXT)
  ) {
    return invalid('above-maximum')
  }

  return { valid: true, cents: Number(normalizedCents) }
}

export function validateMonetaryInput(fieldName, rawValue) {
  if (!Object.hasOwn(FIELD_RULES, fieldName)) {
    throw new RangeError(`Unknown monetary field: ${fieldName}`)
  }

  const parsedValue = parseUsdToCents(rawValue)

  if (!parsedValue.valid) {
    return parsedValue
  }

  if (parsedValue.cents < FIELD_RULES[fieldName].minimumCents) {
    return invalid('below-minimum')
  }

  return parsedValue
}

export function validateSaleInputs(rawInputs) {
  if (
    rawInputs === null ||
    typeof rawInputs !== 'object' ||
    Array.isArray(rawInputs)
  ) {
    throw new TypeError('Sale inputs must be an object.')
  }

  const receivedFields = Object.keys(rawInputs)
  const hasExactFields =
    receivedFields.length === FIELD_NAMES.length &&
    FIELD_NAMES.every(
      (fieldName) =>
        Object.hasOwn(rawInputs, fieldName) &&
        typeof rawInputs[fieldName] === 'string',
    )

  if (!hasExactFields) {
    throw new TypeError(
      'Sale inputs must contain exactly four string-valued monetary fields.',
    )
  }

  const errors = {}
  const values = {}
  let firstInvalidField = null

  for (const fieldName of FIELD_NAMES) {
    const result = validateMonetaryInput(fieldName, rawInputs[fieldName])

    if (result.valid) {
      values[FIELD_RULES[fieldName].centsKey] = result.cents
    } else {
      errors[fieldName] = result.error
      firstInvalidField ??= fieldName
    }
  }

  if (firstInvalidField !== null) {
    return {
      valid: false,
      values: null,
      errors,
      firstInvalidField,
    }
  }

  return {
    valid: true,
    values,
    errors: {},
    firstInvalidField: null,
  }
}
