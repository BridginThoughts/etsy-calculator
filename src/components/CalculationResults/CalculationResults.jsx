import { Typography } from '@mui/material'

import {
  classifyProfit,
  formatUsdCents,
} from '../../domain/results/resultPresentation.js'
import styles from './CalculationResults.module.scss'

const DISCLAIMER =
  'Estimates are for a single US Etsy sale in USD. Sales tax and optional fees, including Offsite Ads, Etsy Ads, and currency conversion fees, are not included.'

function ResultRow({ emphasis = false, isLoss = false, label, value }) {
  return (
    <div
      className={`${styles.row} ${emphasis ? styles.outcome : ''} ${
        isLoss ? styles.loss : ''
      }`}
    >
      <Typography className={styles.term} component="dt">
        {label}
      </Typography>
      <Typography className={styles.amount} component="dd">
        {value}
      </Typography>
    </div>
  )
}

export default function CalculationResults({ calculationState }) {
  const result = calculationState?.result
  const outcome = result ? classifyProfit(result.profitCents) : null

  return (
    <section
      aria-labelledby="calculation-results-title"
      className={styles.results}
    >
      <Typography
        component="h2"
        id="calculation-results-title"
        variant="h5"
      >
        Calculation results
      </Typography>

      <div aria-atomic="false" aria-live="polite" className={styles.dynamic}>
        {result ? (
          <div className={styles.calculated}>
            {calculationState.status === 'outdated' ? (
              <Typography className={styles.outdated}>
                Inputs have changed. Recalculate to update these results.
              </Typography>
            ) : null}

            <dl
              className={`${styles.breakdown} ${
                calculationState.status === 'outdated'
                  ? styles.outdatedBreakdown
                  : ''
              }`}
            >
              <ResultRow
                label="Sale total (before tax)"
                value={formatUsdCents(result.saleTotalBeforeTaxCents)}
              />
              <ResultRow
                label="Listing fee"
                value={formatUsdCents(result.listingFeeCents)}
              />
              <ResultRow
                label="Transaction fee"
                value={formatUsdCents(result.transactionFeeCents)}
              />
              <ResultRow
                label="Processing fee"
                value={formatUsdCents(result.processingFeeCents)}
              />
              <ResultRow
                label="Total cost"
                value={formatUsdCents(result.totalCostCents)}
              />
              <ResultRow
                emphasis
                isLoss={outcome.kind === 'loss'}
                label={outcome.label}
                value={formatUsdCents(outcome.displayCents)}
              />
            </dl>
          </div>
        ) : (
          <div className={styles.empty}>
            <Typography className={styles.message} color="text.secondary">
              Enter your sale details and select Calculate profit.
            </Typography>
          </div>
        )}
      </div>

      {result ? (
        <div className={styles.disclaimer}>
          <Typography color="text.secondary" component="p" variant="body2">
            {DISCLAIMER}
          </Typography>
        </div>
      ) : null}
    </section>
  )
}
