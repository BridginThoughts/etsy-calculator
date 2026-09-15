# Calculation rules

## Document control

- Rule version: 0.1
- Status: human-approved baseline
- Approved: 2026-09-15
- Sources last checked: 2026-09-09
- Seller country: United States
- Calculation currency: USD
- Calculation unit: one item sale

This document is the authoritative source for monetary behaviour. UI examples are illustrative and must not be used to infer or alter formulas.

## External provenance

The approved snapshot was derived from Etsy's official documentation:

- [Etsy Fees & Payments Policy](https://www.etsy.com/legal/fees/)
- [Etsy payment-processing fees by country](https://help.etsy.com/hc/en-gb/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy)

At the source-check date, Etsy documented a USD 0.20 listing fee, a 6.5% transaction fee on the listing price plus shipping charged to the buyer, and a US payment-processing fee of 3% plus USD 0.25.

These links provide provenance, not live configuration. If Etsy changes a rule, update this document through human review before changing tests or implementation.

## Definitions

| Term | Definition |
| --- | --- |
| `itemPrice` | Price charged for the item, excluding shipping charged to the buyer and sales tax |
| `buyerShipping` | Shipping amount charged to the buyer; `0.00` means free shipping for the buyer |
| `productCost` | Product cost entered by the seller |
| `sellerShippingCost` | Shipping expense paid by the seller |
| `saleTotalBeforeTax` | `itemPrice + buyerShipping` |
| `listingFee` | One USD 0.20 listing fee allocated to the sale |
| `transactionFee` | 6.5% of `saleTotalBeforeTax`, rounded half-up to cents |
| `processingFee` | 3% of `saleTotalBeforeTax` plus USD 0.25, rounded half-up to cents |
| `totalCost` | Product cost, seller shipping cost, and all included rounded fees |
| `profit` | `saleTotalBeforeTax - totalCost` |

Shipping charged to the buyer and seller shipping cost are independent. Never derive one from the other.

## Constants

| Constant | Approved value |
| --- | ---: |
| Listing fee | USD 0.20 |
| Transaction rate | 6.5% |
| US processing rate | 3% |
| US fixed processing fee | USD 0.25 |
| Maximum value per monetary input | USD 999,999.99 |
| Minimum item price | USD 0.01 |
| Minimum value for every other input | USD 0.00 |

## Money representation

- Parse accepted input into integer cents before performing business calculations.
- Keep all authoritative monetary outputs in integer cents.
- Do not use a displayed rounded value as input to another rule unless this document explicitly requires it.
- Do not use binary floating-point values as authoritative money.

## Rounding

Round each percentage-based fee to the nearest cent using half-up rounding before calculating totals.

For a non-negative fee expressed in cents:

```text
roundHalfUp(whole cents + fractional cents)
```

Examples:

```text
136.49 cents → 136 cents → $1.36
136.50 cents → 137 cents → $1.37
136.51 cents → 137 cents → $1.37
```

Use the individually rounded transaction and processing fees in `totalCost`. This ensures that displayed fee components add up exactly to the displayed total.

## Formulas

```text
saleTotalBeforeTax = itemPrice + buyerShipping

listingFee = $0.20

transactionFee = roundHalfUp(saleTotalBeforeTax × 0.065)

processingFee = roundHalfUp((saleTotalBeforeTax × 0.03) + $0.25)

totalCost =
  productCost
  + sellerShippingCost
  + listingFee
  + transactionFee
  + processingFee

profit = saleTotalBeforeTax - totalCost
```

## Result classification

| Condition | Label | Displayed amount |
| --- | --- | --- |
| `profit > 0` | Estimated profit | Positive profit amount |
| `profit = 0` | Break-even | `$0.00` |
| `profit < 0` | Estimated loss | Absolute value of the negative profit |

A negative profit is a valid calculation result, not a validation error.

## Display formatting

- Format calculated monetary results as USD using a leading `$`, thousands separators when applicable, and exactly two decimal places.
- Display a negative profit using the label `Estimated loss` and the absolute loss amount; for example, a calculated profit of `-$40.00` is presented as `Estimated loss: $40.00`.
- Normalize a defensive negative-zero result to `$0.00` and classify it as break-even. With authoritative integer-cent calculations, negative zero should not ordinarily occur.
- Keep input fields easy to edit as numeric values and identify their currency through persistent USD labels.

## Validation rules

- `itemPrice` is required and must be from USD 0.01 through USD 999,999.99.
- The other inputs are required and must be from USD 0.00 through USD 999,999.99.
- Accepted values contain no more than two decimal places.
- Blank, negative, non-numeric, non-finite, or out-of-range values are invalid.
- `buyerShipping` initially contains `0.00`; if the user clears it, it is invalid until a valid value is entered.
- A calculation must not run unless all inputs are valid.

## Approved worked examples

### Example A — Free shipping and positive profit

| Value | Amount |
| --- | ---: |
| Item price | $21.00 |
| Shipping charged to buyer | $0.00 |
| Product cost | $2.00 |
| Seller shipping cost | $5.99 |
| Sale total before tax | $21.00 |
| Listing fee | $0.20 |
| Transaction fee: $21.00 × 6.5% = $1.365 | $1.37 |
| Processing fee: ($21.00 × 3%) + $0.25 | $0.88 |
| Total cost | $10.44 |
| Estimated profit | $10.56 |

### Example B — Buyer-paid shipping

| Value | Amount |
| --- | ---: |
| Item price | $20.00 |
| Shipping charged to buyer | $5.00 |
| Product cost | $2.00 |
| Seller shipping cost | $5.99 |
| Sale total before tax | $25.00 |
| Listing fee | $0.20 |
| Transaction fee | $1.63 |
| Processing fee | $1.00 |
| Total cost | $10.82 |
| Estimated profit | $14.18 |

### Example C — Break-even

| Value | Amount |
| --- | ---: |
| Item price | $10.00 |
| Shipping charged to buyer | $0.00 |
| Product cost | $8.60 |
| Seller shipping cost | $0.00 |
| Listing fee | $0.20 |
| Transaction fee | $0.65 |
| Processing fee | $0.55 |
| Total cost | $10.00 |
| Result | Break-even: $0.00 |

### Example D — Loss

| Value | Amount |
| --- | ---: |
| Item price | $5.00 |
| Shipping charged to buyer | $0.00 |
| Product cost | $4.00 |
| Seller shipping cost | $3.00 |
| Listing fee | $0.20 |
| Transaction fee: $5.00 × 6.5% = $0.325 | $0.33 |
| Processing fee | $0.40 |
| Total cost | $7.93 |
| Result | Estimated loss: $2.93 |

## Exclusions and approximation

- Sales tax is excluded from inputs, fee bases, and results.
- Etsy states that US payment processing can apply to applicable sales tax. Because tax is excluded from this MVP, an actual Etsy processing charge may differ.
- Optional, advertising, subscription, deposit, regulatory, shipping-label, and other fees are excluded.
- The model allocates one listing fee to the sale for pricing purposes even though Etsy charges listing fees when a listing is created or renewed.

## Change control

Do not change a constant, definition, fee base, formula, rounding rule, example, or exclusion silently. A change requires human approval followed by coordinated updates to this document, affected acceptance criteria, tests, and implementation.
