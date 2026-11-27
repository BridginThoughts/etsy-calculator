import { useEffect, useRef, useState } from 'react'
import { Typography } from '@mui/material'

import CalculationResults from './components/CalculationResults/CalculationResults.jsx'
import SaleDetailsForm from './components/SaleDetailsForm/SaleDetailsForm.jsx'
import { calculateEtsySale } from './domain/calculation/calculateEtsySale.js'
import { validateSaleInputs } from './domain/validation/saleInputValidation.js'
import styles from './App.module.scss'

const INITIAL_INPUTS = {
  itemPrice: '',
  buyerShipping: '0.00',
  productCost: '',
  sellerShippingCost: '',
}

const INITIAL_TOUCHED = {
  itemPrice: false,
  buyerShipping: false,
  productCost: false,
  sellerShippingCost: false,
}

const ALL_FIELDS_TOUCHED = {
  itemPrice: true,
  buyerShipping: true,
  productCost: true,
  sellerShippingCost: true,
}

export default function App() {
  const [inputs, setInputs] = useState(INITIAL_INPUTS)
  const [touched, setTouched] = useState(INITIAL_TOUCHED)
  const [focusRequest, setFocusRequest] = useState(null)
  const [calculationState, setCalculationState] = useState(null)
  const itemPriceRef = useRef(null)
  const buyerShippingRef = useRef(null)
  const productCostRef = useRef(null)
  const sellerShippingCostRef = useRef(null)
  const validation = validateSaleInputs(inputs)
  const inputRefs = {
    itemPrice: itemPriceRef,
    buyerShipping: buyerShippingRef,
    productCost: productCostRef,
    sellerShippingCost: sellerShippingCostRef,
  }
  const visibleErrors = {
    itemPrice: touched.itemPrice ? validation.errors.itemPrice : undefined,
    buyerShipping: touched.buyerShipping
      ? validation.errors.buyerShipping
      : undefined,
    productCost: touched.productCost
      ? validation.errors.productCost
      : undefined,
    sellerShippingCost: touched.sellerShippingCost
      ? validation.errors.sellerShippingCost
      : undefined,
  }

  useEffect(() => {
    if (focusRequest === null) {
      return
    }

    const refsByField = {
      itemPrice: itemPriceRef,
      buyerShipping: buyerShippingRef,
      productCost: productCostRef,
      sellerShippingCost: sellerShippingCostRef,
    }

    refsByField[focusRequest.fieldName].current?.focus()
  }, [focusRequest])

  function handleInputChange(event) {
    const { name, value } = event.target

    setInputs((currentInputs) => ({
      ...currentInputs,
      [name]: value,
    }))
    setTouched((currentTouched) => ({
      ...currentTouched,
      [name]: true,
    }))
    setCalculationState((currentCalculation) => {
      if (
        currentCalculation === null ||
        currentCalculation.status === 'outdated'
      ) {
        return currentCalculation
      }

      return {
        ...currentCalculation,
        status: 'outdated',
      }
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setTouched(ALL_FIELDS_TOUCHED)

    if (!validation.valid) {
      setFocusRequest((currentRequest) => ({
        fieldName: validation.firstInvalidField,
        sequence: (currentRequest?.sequence ?? 0) + 1,
      }))
      return
    }

    setCalculationState({
      status: 'current',
      result: calculateEtsySale(validation.values),
    })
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
            errors={visibleErrors}
            inputRefs={inputRefs}
            inputs={inputs}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            submitLabel={
              calculationState?.status === 'outdated'
                ? 'Recalculate'
                : 'Calculate profit'
            }
          />
          <CalculationResults calculationState={calculationState} />
        </div>
      </div>
    </main>
  )
}

