# Product requirements

## Document status

- Version: 0.1
- Status: human-approved baseline
- Approved: 2026-09-15
- Market model: US seller
- Currency: USD
- Calculation unit: one item sale

## Problem

An Etsy seller needs a quick way to estimate whether a proposed selling price is profitable after production cost, fulfilment shipping, and the core Etsy selling fees.

The calculation must be transparent. A seller should be able to see the sale amount, each included fee, total cost, and final result rather than receiving an unexplained profit number.

## Product goal

Provide a small responsive calculator that estimates profit or loss for one hypothetical Etsy sale using a documented US/USD fee model.

## Primary user

An Etsy seller evaluating the viability of a proposed item price before publishing or changing a listing.

## MVP assumptions

- The seller is located in the United States.
- All entered and displayed money is USD.
- The calculation represents one item sold in one order.
- The listing fee is allocated once to the calculated sale.
- Sales tax is not entered or calculated.
- Shipping charged to the buyer and shipping paid by the seller are different values.
- `0.00` shipping charged to the buyer represents free shipping for the buyer.

## Inputs

| Input | Meaning | Initial value |
| --- | --- | --- |
| Item selling price | Price charged for the item, excluding buyer shipping and tax | Blank |
| Shipping charged to buyer | Additional shipping revenue charged to the buyer | `0.00` |
| Product cost | Seller-entered cost of the product | Blank |
| Seller shipping cost | Shipping expense paid by the seller to fulfil the order | Blank |

## Results

| Result | Meaning |
| --- | --- |
| Sale total (before tax) | Item selling price plus shipping charged to the buyer |
| Listing fee | One allocated Etsy listing fee |
| Transaction fee | Approved transaction percentage applied to the sale total |
| Processing fee | Approved US percentage and fixed charge applied to the sale total |
| Total cost | Product cost, seller shipping cost, and all included Etsy fees |
| Estimated profit / Break-even / Estimated loss | Sale total minus total cost |

## User stories

### US-01 — Enter sale information

As an Etsy seller, I want to enter sale revenue and fulfilment costs so that I can estimate the result from one item sale.

### US-02 — Calculate Etsy fees

As an Etsy seller, I want the calculator to calculate the included Etsy fees so that I do not have to calculate them manually.

### US-03 — View the calculation breakdown

As an Etsy seller, I want to see the sale total, individual fees, and total cost so that I can understand how the result was calculated.

### US-04 — View profitability

As an Etsy seller, I want to see the estimated result after costs and fees so that I can decide whether the selling price is viable.

### US-05 — Correct invalid input

As an Etsy seller, I want immediate, clear feedback about invalid input so that I can correct it before calculating.

### US-06 — Revise a previous calculation

As an Etsy seller, I want to adjust inputs without losing the previous result so that an accidental edit does not immediately remove useful information.

## Functional requirements

- The user can enter all four monetary inputs.
- The calculator validates interacted-with fields in real time.
- The user explicitly starts or updates a calculation using a button.
- A valid calculation displays every included result.
- Editing an input after calculation preserves the previous result but identifies it as outdated.
- Positive, zero, and negative outcomes are presented as profit, break-even, and loss respectively.
- Results use USD formatting with exactly two decimal places.

## Quality requirements

- Financial logic is deterministic and testable independently from React.
- Displayed fee lines reconcile exactly with displayed totals.
- Meaning is not communicated using colour alone.
- All inputs have persistent visible labels.
- Errors are programmatically associated with their fields.
- Updated results are announced to assistive technology.
- The application is usable with a keyboard.
- At widths of 768px and above, form and results are presented side by side.
- Below 768px, the form appears above the results and the primary button spans the available width.
- The application remains usable at 320px without horizontal page scrolling.

## Out of scope

- More than one item or quantity-based calculations
- Sales tax
- Discounts, refunds, coupons, or gift wrapping
- Currency conversion or non-USD currencies
- Sellers outside the United States
- Offsite Ads or Etsy Ads spend
- Regulatory, deposit, subscription, shipping-label, or optional Etsy fees
- Reverse calculation from desired margin to required price
- Profit margin percentage
- Saved calculations or comparisons
- Accounts, authentication, or a backend
- Etsy API integration
- Automatic retrieval of fees or exchange rates
- Tax, accounting, or legal advice

## Disclaimer requirement

After a successful calculation, the UI must display this exact disclaimer beneath the result breakdown:

> Estimates are for a single US Etsy sale in USD. Sales tax and optional fees, including Offsite Ads, Etsy Ads, and currency conversion fees, are not included.

## Approved implementation baseline

The product, calculation, acceptance-criteria, and architecture baseline was human-approved on 2026-09-15. The selected technical foundation is documented in [`architecture.md`](architecture.md). Exact compatible dependency versions are captured in `package.json` and `package-lock.json`.
