import { useState } from 'react'
import { Typography } from '@mui/material'

import CalculationResults from './components/CalculationResults/CalculationResults.jsx'
import SaleDetailsForm from './components/SaleDetailsForm/SaleDetailsForm.jsx'
import styles from './App.module.scss'

const INITIAL_INPUTS = {
  itemPrice: '',
  buyerShipping: '0.00',
  productCost: '',
  sellerShippingCost: '',
}

export default function App() {
  const [inputs, setInputs] = useState(INITIAL_INPUTS)

  function handleInputChange(event) {
    const { name, value } = event.target

    setInputs((currentInputs) => ({
      ...currentInputs,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <main className={styles.root}>
      <div className={styles.page}>
        <header className={styles.header}>
          <Typography component="h1" variant="h3">
            Etsy profit calculator
          </Typography>
          <Typography className={styles.intro} color="text.secondary">
            Estimate the profit from a single US sale.
          </Typography>
        </header>

        <div className={styles.calculator}>
          <SaleDetailsForm
            inputs={inputs}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
          />
          <CalculationResults />
        </div>
      </div>
    </main>
  )
}

