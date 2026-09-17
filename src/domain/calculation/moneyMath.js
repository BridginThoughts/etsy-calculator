export function roundHalfUpRatio(numerator, denominator) {
  if (!Number.isSafeInteger(numerator)) {
    throw new TypeError('numerator must be a safe integer')
  }

  if (!Number.isSafeInteger(denominator)) {
    throw new TypeError('denominator must be a safe integer')
  }

  if (numerator < 0) {
    throw new RangeError('numerator must be non-negative')
  }

  if (denominator <= 0) {
    throw new RangeError('denominator must be positive')
  }

  const whole = Math.floor(numerator / denominator)
  const remainder = numerator % denominator
  const doubledRemainder = remainder * 2

  if (!Number.isSafeInteger(doubledRemainder)) {
    throw new RangeError('rounding intermediate must be a safe integer')
  }

  return whole + (doubledRemainder >= denominator ? 1 : 0)
}

