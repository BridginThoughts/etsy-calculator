import { Typography } from '@mui/material'

import styles from './CalculationResults.module.scss'

export default function CalculationResults() {
  return (
    <section
      aria-labelledby="calculation-results-title"
      aria-live="polite"
      className={styles.results}
    >
      <Typography
        className={styles.heading}
        component="h2"
        id="calculation-results-title"
        variant="h5"
      >
        Calculation results
      </Typography>

      <div className={styles.empty}>
        <Typography className={styles.message} color="text.secondary">
          Enter your sale details and select Calculate profit.
        </Typography>
      </div>
    </section>
  )
}
