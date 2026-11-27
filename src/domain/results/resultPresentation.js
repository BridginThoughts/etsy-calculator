function assertSafeIntegerCents(cents) {
  if (!Number.isSafeInteger(cents)) {
    throw new TypeError('cents must be a safe integer')
  }
}

export function normalizeNegativeZeroCents(cents) {
  assertSafeIntegerCents(cents)

  return Object.is(cents, -0) ? 0 : cents
}

export function formatUsdCents(cents) {
  const normalizedCents = normalizeNegativeZeroCents(cents)
  const sign = normalizedCents < 0 ? '-' : ''
  const absoluteCents = Math.abs(normalizedCents)
  const wholeDollars = Math.floor(absoluteCents / 100)
  const fractionalCents = String(absoluteCents % 100).padStart(2, '0')
  const groupedDollars = String(wholeDollars).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ',',
  )

  return `${sign}$${groupedDollars}.${fractionalCents}`
}

export function classifyProfit(profitCents) {
  const normalizedProfitCents = normalizeNegativeZeroCents(profitCents)

  if (normalizedProfitCents > 0) {
    return {
      kind: 'profit',
      label: 'Estimated profit',
      displayCents: normalizedProfitCents,
    }
  }

  if (normalizedProfitCents < 0) {
    return {
      kind: 'loss',
      label: 'Estimated loss',
      displayCents: Math.abs(normalizedProfitCents),
    }
  }

  return {
    kind: 'break-even',
    label: 'Break-even',
    displayCents: 0,
  }
}
