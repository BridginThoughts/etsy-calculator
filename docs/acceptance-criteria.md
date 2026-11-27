# Acceptance criteria

## Document status

- Version: 0.1
- Status: human-approved baseline
- Approved: 2026-09-15
- Calculation authority: [`calculation-rules.md`](calculation-rules.md)
- UI authority: [`ui-reference.md`](ui-reference.md)

These acceptance criteria form the approved MVP behavioural baseline. Changes to user-visible behaviour require human review before tests or implementation are changed.

## US-01 — Enter sale information

**User story:** As an Etsy seller, I want to enter sale revenue and fulfilment costs so that I can estimate the result from one item sale.

### Scenario: Initial calculator state

```gherkin
Given the user opens the calculator
Then the item selling price is blank
And shipping charged to the buyer contains "0.00"
And the product cost is blank
And the seller shipping cost is blank
And the "Calculate profit" button is enabled
And the results area says "Enter your sale details and select Calculate profit."
And no validation errors are displayed
```

### Scenario: Free shipping for the buyer

```gherkin
Given shipping charged to the buyer is "0.00"
When a valid calculation is performed
Then the sale total before tax does not add buyer shipping revenue
And the seller shipping cost remains part of total cost
```

### Scenario: Buyer pays additional shipping

```gherkin
Given the user enters an item selling price
And shipping charged to the buyer is greater than zero
When a valid calculation is performed
Then the sale total before tax includes the item price and buyer shipping
And the transaction and processing fees use that sale total as their fee base
```

## US-02 — Calculate Etsy fees

**User story:** As an Etsy seller, I want the calculator to calculate the included Etsy fees so that I do not have to calculate them manually.

### Scenario: Calculate a free-shipping sale

```gherkin
Given the item selling price is "21.00"
And shipping charged to the buyer is "0.00"
And the product cost is "2.00"
And the seller shipping cost is "5.99"
When the user selects "Calculate profit"
Then the sale total before tax is "$21.00"
And the listing fee is "$0.20"
And the transaction fee is "$1.37"
And the processing fee is "$0.88"
And the total cost is "$10.44"
And the estimated profit is "$10.56"
```

### Scenario: Calculate a sale with buyer-paid shipping

```gherkin
Given the item selling price is "20.00"
And shipping charged to the buyer is "5.00"
And the product cost is "2.00"
And the seller shipping cost is "5.99"
When the user selects "Calculate profit"
Then the sale total before tax is "$25.00"
And the listing fee is "$0.20"
And the transaction fee is "$1.63"
And the processing fee is "$1.00"
And the total cost is "$10.82"
And the estimated profit is "$14.18"
```

### Scenario: Round an individual fee

```gherkin
Given an individual fee calculation produces "$1.365"
When the fee is finalized
Then it is rounded half-up to "$1.37"
And the rounded fee is used to calculate total cost and profit
```

## US-03 — View the calculation breakdown

**User story:** As an Etsy seller, I want to see the sale total, individual fees, and total cost so that I can understand how the result was calculated.

### Scenario: Display successful calculation results

```gherkin
Given the user submits valid inputs
When the calculation completes
Then the results display "Sale total (before tax)"
And the results display "Listing fee"
And the results display "Transaction fee"
And the results display "Processing fee"
And the results display "Total cost"
And the results display the final profit, break-even, or loss value
```

### Scenario: Format monetary results

```gherkin
Given a calculation produces monetary results
Then every displayed result includes the USD symbol
And every displayed result uses exactly two decimal places
And results of one thousand dollars or more use thousands separators
And negative zero is displayed as "$0.00"
```

### Scenario: Explain estimate scope

```gherkin
Given a successful calculation is displayed
Then the disclaimer beneath the result breakdown says "Estimates are for a single US Etsy sale in USD. Sales tax and optional fees, including Offsite Ads, Etsy Ads, and currency conversion fees, are not included."
And the disclaimer is outside the changing calculation-results live region
```

## US-04 — View profitability

**User story:** As an Etsy seller, I want to see the estimated result after costs and fees so that I can decide whether the selling price is viable.

### Scenario: Profitable sale

```gherkin
Given the calculated profit is greater than zero
Then the result is labelled "Estimated profit"
And the positive amount is displayed
```

### Scenario: Break-even sale

```gherkin
Given the item selling price is "10.00"
And shipping charged to the buyer is "0.00"
And the product cost is "8.60"
And the seller shipping cost is "0.00"
When the user selects "Calculate profit"
Then the total cost is "$10.00"
And the result is labelled "Break-even"
And the displayed result is "$0.00"
```

### Scenario: Loss-making sale

```gherkin
Given the item selling price is "5.00"
And shipping charged to the buyer is "0.00"
And the product cost is "4.00"
And the seller shipping cost is "3.00"
When the user selects "Calculate profit"
Then the total cost is "$7.93"
And the result is labelled "Estimated loss"
And the displayed loss is "$2.93"
And the loss is not treated as a validation error
```

### Scenario: Communicate the result without relying on colour

```gherkin
Given a profit, break-even, or loss result is displayed
Then the result state is identified using visible text
And colour is not the only way its meaning is communicated
```

## US-05 — Correct invalid input

**User story:** As an Etsy seller, I want immediate, clear feedback about invalid input so that I can correct it before calculating.

### Scenario: Do not show errors on initial load

```gherkin
Given the user has not interacted with the calculator
Then no validation errors are displayed
```

### Scenario: Validate an interacted-with field in real time

```gherkin
Given the user has begun editing a monetary input
When its current value is invalid
Then an inline error associated with that input is displayed without requiring submission
When the value becomes valid
Then its inline error is removed immediately
```

### Scenario Outline: Reject an invalid item selling price

```gherkin
Given the user has interacted with the item selling price
When its value is <value>
Then the item selling price is invalid

Examples:
| value        |
| blank        |
| "0.00"       |
| "-1.00"      |
| "1.001"      |
| "1000000.00" |
| non-numeric  |
```

### Scenario Outline: Reject an invalid cost or shipping value

```gherkin
Given the user has interacted with a cost or shipping input
When its value is <value>
Then that input is invalid

Examples:
| value        |
| blank        |
| "-1.00"      |
| "1.001"      |
| "1000000.00" |
| non-numeric  |
```

### Scenario: Accept boundary values

```gherkin
Given the item selling price is "0.01"
And every other monetary input is "0.00"
When the user selects "Calculate profit"
Then the inputs pass validation
And a calculation is performed
```

### Scenario: Accept the maximum value

```gherkin
Given each monetary input is "999999.99"
When the user selects "Calculate profit"
Then the inputs pass validation
And a calculation is performed
```

### Scenario: Submit an invalid form

```gherkin
Given one or more inputs are invalid
When the user selects "Calculate profit" or "Recalculate"
Then all currently invalid inputs display associated errors
And keyboard focus moves to the first invalid input
And no new calculation replaces the current result
```

## US-06 — Revise a previous calculation

**User story:** As an Etsy seller, I want to adjust inputs without losing the previous result so that an accidental edit does not immediately remove useful information.

### Scenario: Change an input after calculation

```gherkin
Given valid calculation results are displayed
When the user changes any calculation input
Then the previous results remain visible
And the previous results are identified as outdated
And the message "Inputs have changed. Recalculate to update these results." is displayed
And the calculation button is labelled "Recalculate"
```

### Scenario: Recalculate updated inputs

```gherkin
Given previous results are marked as outdated
And all current inputs are valid
When the user selects "Recalculate"
Then the results are replaced with values calculated from the current inputs
And the outdated-results message is removed
```

### Scenario: Updated inputs are invalid

```gherkin
Given previous results are displayed
And the user changes an input to an invalid value
When the user selects "Recalculate"
Then the previous results remain visible
And the previous results remain identified as outdated
And the invalid input displays an associated error
```

## Cross-cutting acceptance criteria

### Scenario: Use the calculator with a keyboard

```gherkin
Given the user is operating the calculator with a keyboard
Then every field and action is reachable in a logical order
And the calculation can be submitted without a pointing device
```

### Scenario: Provide programmatic labels and updates

```gherkin
Given the user is using assistive technology
Then every input has a persistent visible and programmatically associated label
And every validation error is programmatically associated with its input
And calculation and stale-result status changes are announced appropriately
```

### Scenario: Display the desktop layout

```gherkin
Given the viewport width is at least 768 pixels
Then the form and results are displayed side by side
```

### Scenario: Display the narrow layout

```gherkin
Given the viewport width is below 768 pixels
Then the form is displayed above the results
And the calculation button spans the available form width
And no functionality or result is hidden
```

### Scenario: Support the minimum width

```gherkin
Given the viewport width is 320 pixels
Then all content and controls remain usable
And the page does not require horizontal scrolling
```
