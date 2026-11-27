# UI reference

## Purpose

The UI reference establishes visual hierarchy, content order, interaction states, and responsive intent. It is not a pixel-perfect contract and is never a source for fee values or formulas.

The inspectable reference is located at [`reference/ui-reference.html`](reference/ui-reference.html).

## Authority and conflict handling

Use these sources in order:

1. `acceptance-criteria.md` for user-visible behaviour.
2. `calculation-rules.md` for all monetary rules.
3. This document and the visual reference for layout and presentation.

If the image or inspectable reference contradicts an acceptance criterion or calculation rule, do not imitate the contradiction. Stop and report it for human review.

Do not infer calculations from example values shown in a visual.

## Page structure

The page contains:

1. A page heading and short description.
2. A sale-details form.
3. A calculation-results region.

### Sale-details form

Fields appear in this order:

1. Item selling price (USD)
2. Shipping charged to buyer (USD)
3. Product cost (USD)
4. Seller shipping cost (USD)

Shipping charged to the buyer initially contains `0.00` and includes the helper text `Enter 0 for free shipping.` The other fields begin blank.

The primary button initially reads `Calculate profit`. After a calculated result becomes outdated, it reads `Recalculate`.

### Results region

Before the first calculation, the results region displays:

> Enter your sale details and select Calculate profit.

After a successful calculation, rows appear in this order:

1. Sale total (before tax)
2. Listing fee
3. Transaction fee
4. Processing fee
5. Total cost
6. Estimated profit, Break-even, or Estimated loss

The final outcome has stronger visual emphasis than the supporting rows. Its visible label identifies the state, so the meaning never depends on colour alone.

The following disclaimer appears beneath the calculated result breakdown:

> Estimates are for a single US Etsy sale in USD. Sales tax and optional fees, including Offsite Ads, Etsy Ads, and currency conversion fees, are not included.

The disclaimer remains outside the changing live-region content so recalculations do not unnecessarily announce it again.

## Interaction states

### Initial

- No validation messages are visible.
- Results show the initial instruction.
- The calculation button is enabled.

### Editing and validation

- An interacted-with field validates while the user types.
- An inline message appears when its current value is invalid.
- The message disappears immediately when the value becomes valid.
- Untouched blank fields do not show errors on initial load.

### Calculated

- All calculation rows are visible.
- The result label and amount reflect profit, break-even, or loss.
- The result region communicates updates to assistive technology.

### Outdated

- Existing results remain visible after an input changes.
- The message `Inputs have changed. Recalculate to update these results.` is displayed.
- The primary button reads `Recalculate`.
- Text, rather than colour alone, identifies the outdated state.

### Invalid recalculation

- The previous result remains visible and identified as outdated.
- Invalid inputs show associated messages.
- Submission focuses the first invalid input and does not replace the result.

## Responsive behaviour

- At 768px and above, form and results appear side by side.
- Below 768px, the form appears above the results.
- Below 768px, the primary action spans the available form width.
- The full experience remains available down to 320px without horizontal page scrolling.

## Accessibility intent

- Use native, keyboard-operable form controls.
- Give each input a persistent visible label.
- Associate helper and error text with the relevant input.
- Move focus to the first invalid field after an invalid submission.
- Announce updated results and outdated-result status without producing excessive announcements while typing.

## Prompt usage

When attaching or citing the UI reference in an implementation prompt, include:

```text
Use docs/ui-reference.md and docs/reference/ui-reference.html for visual
hierarchy, states, and responsive intent only. Do not infer field meaning,
fee values, formulas, rounding, or expected outputs from the visual.
Use docs/acceptance-criteria.md for behaviour and
docs/calculation-rules.md for monetary rules. Report any conflict before coding.
```
