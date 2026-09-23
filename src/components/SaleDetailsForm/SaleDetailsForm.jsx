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

export default function SaleDetailsForm({ inputs, onInputChange, onSubmit }) {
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
          fullWidth
          id="item-price"
          label="Item selling price (USD)"
          name="itemPrice"
          onChange={onInputChange}
          slotProps={inputSlotProps}
          type="text"
          value={inputs.itemPrice}
        />
        <TextField
          autoComplete="off"
          fullWidth
          helperText="Enter 0 for free shipping."
          id="buyer-shipping"
          label="Shipping charged to buyer (USD)"
          name="buyerShipping"
          onChange={onInputChange}
          slotProps={inputSlotProps}
          type="text"
          value={inputs.buyerShipping}
        />
        <TextField
          autoComplete="off"
          fullWidth
          id="product-cost"
          label="Product cost (USD)"
          name="productCost"
          onChange={onInputChange}
          slotProps={inputSlotProps}
          type="text"
          value={inputs.productCost}
        />
        <TextField
          autoComplete="off"
          fullWidth
          id="seller-shipping-cost"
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
          Calculate profit
        </Button>
      </div>
    </form>
  )
}
