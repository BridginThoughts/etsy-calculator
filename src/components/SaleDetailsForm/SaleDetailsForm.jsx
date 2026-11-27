import { Button, TextField, Typography } from '@mui/material'

import styles from './SaleDetailsForm.module.scss'

const inputSlotProps = {
  htmlInput: {
    inputMode: 'decimal',
  },
  inputLabel: {
    shrink: true,
  },
}

const VALIDATION_MESSAGES = {
  required: 'This field is required.',
  'invalid-format': 'Enter a valid monetary amount.',
  'too-many-decimal-places': 'Enter no more than two decimal places.',
  'above-maximum': 'Enter an amount no greater than 999,999.99.',
}

function getErrorMessage(fieldName, error) {
  if (error === 'below-minimum') {
    return fieldName === 'itemPrice'
      ? 'Enter an amount of at least 0.01.'
      : 'Enter an amount of 0 or more.'
  }

  return VALIDATION_MESSAGES[error]
}

export default function SaleDetailsForm({
  errors,
  inputRefs,
  inputs,
  onInputChange,
  onSubmit,
  submitLabel,
}) {
  return (
    <form
      aria-labelledby="sale-details-title"
      className={styles.form}
      noValidate
      onSubmit={onSubmit}
    >
      <Typography
        className={styles.heading}
        component="h2"
        id="sale-details-title"
        variant="h5"
      >
        Sale details
      </Typography>

      <div className={styles.fields}>
        <TextField
          autoComplete="off"
          error={Boolean(errors.itemPrice)}
          fullWidth
          helperText={getErrorMessage('itemPrice', errors.itemPrice)}
          id="item-price"
          inputRef={inputRefs.itemPrice}
          label="Item selling price (USD)"
          name="itemPrice"
          onChange={onInputChange}
          slotProps={inputSlotProps}
          type="text"
          value={inputs.itemPrice}
        />
        <TextField
          autoComplete="off"
          error={Boolean(errors.buyerShipping)}
          fullWidth
          helperText={
            getErrorMessage('buyerShipping', errors.buyerShipping) ??
            'Enter 0 for free shipping.'
          }
          id="buyer-shipping"
          inputRef={inputRefs.buyerShipping}
          label="Shipping charged to buyer (USD)"
          name="buyerShipping"
          onChange={onInputChange}
          slotProps={inputSlotProps}
          type="text"
          value={inputs.buyerShipping}
        />
        <TextField
          autoComplete="off"
          error={Boolean(errors.productCost)}
          fullWidth
          helperText={getErrorMessage('productCost', errors.productCost)}
          id="product-cost"
          inputRef={inputRefs.productCost}
          label="Product cost (USD)"
          name="productCost"
          onChange={onInputChange}
          slotProps={inputSlotProps}
          type="text"
          value={inputs.productCost}
        />
        <TextField
          autoComplete="off"
          error={Boolean(errors.sellerShippingCost)}
          fullWidth
          helperText={getErrorMessage(
            'sellerShippingCost',
            errors.sellerShippingCost,
          )}
          id="seller-shipping-cost"
          inputRef={inputRefs.sellerShippingCost}
          label="Seller shipping cost (USD)"
          name="sellerShippingCost"
          onChange={onInputChange}
          slotProps={inputSlotProps}
          type="text"
          value={inputs.sellerShippingCost}
        />
      </div>

      <div className={styles.actions}>
        <Button
          className={styles.submitButton}
          type="submit"
          variant="contained"
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
