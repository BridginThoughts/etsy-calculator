import {
  LISTING_FEE_CENTS,
  MAX_INPUT_CENTS,
  MIN_ITEM_PRICE_CENTS,
  MIN_OTHER_INPUT_CENTS,
  PROCESSING_FIXED_FEE_CENTS,
  PROCESSING_RATE_DENOMINATOR,
  PROCESSING_RATE_NUMERATOR,
  TRANSACTION_RATE_DENOMINATOR,
  TRANSACTION_RATE_NUMERATOR,
} from './constants.js'
import { roundHalfUpRatio } from './moneyMath.js'

function assertCentsInRange(name, value, minimum) {
  if (!Number.isSafeInteger(value)) {
    throw new TypeError(`${name} must be a safe integer number of cents`)
  }

  if (value < minimum || value > MAX_INPUT_CENTS) {
    throw new RangeError(
      `${name} must be between ${minimum} and ${MAX_INPUT_CENTS} cents`,
    )
  }
}

export function calculateEtsySale(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('input must be an object containing monetary cents')
  }

  const {
    itemPriceCents,
    buyerShippingCents,
    productCostCents,
    sellerShippingCostCents,
  } = input

  assertCentsInRange(
    'itemPriceCents',
    itemPriceCents,
    MIN_ITEM_PRICE_CENTS,
  )
  assertCentsInRange(
    'buyerShippingCents',
    buyerShippingCents,
    MIN_OTHER_INPUT_CENTS,
  )
  assertCentsInRange(
    'productCostCents',
    productCostCents,
    MIN_OTHER_INPUT_CENTS,
  )
  assertCentsInRange(
    'sellerShippingCostCents',
    sellerShippingCostCents,
    MIN_OTHER_INPUT_CENTS,
  )

  const saleTotalBeforeTaxCents = itemPriceCents + buyerShippingCents
  const transactionFeeCents = roundHalfUpRatio(
    saleTotalBeforeTaxCents * TRANSACTION_RATE_NUMERATOR,
    TRANSACTION_RATE_DENOMINATOR,
  )
  const processingFeeCents = roundHalfUpRatio(
    saleTotalBeforeTaxCents * PROCESSING_RATE_NUMERATOR +
      PROCESSING_FIXED_FEE_CENTS * PROCESSING_RATE_DENOMINATOR,
    PROCESSING_RATE_DENOMINATOR,
  )
  const totalCostCents =
    productCostCents +
    sellerShippingCostCents +
    LISTING_FEE_CENTS +
    transactionFeeCents +
    processingFeeCents
  const profitCents = saleTotalBeforeTaxCents - totalCostCents

  return {
    saleTotalBeforeTaxCents,
    listingFeeCents: LISTING_FEE_CENTS,
    transactionFeeCents,
    processingFeeCents,
    totalCostCents,
    profitCents,
  }
}

