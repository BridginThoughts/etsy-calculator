# Lessons learned

## Document status

This is a living record covering requirements, implementation, review, and correction work.

Entries should document genuine decisions, mistakes, reviews, and corrections. They should not be invented for portfolio effect.

## 1. A visual reference is not a calculation specification

### Observation

The initial visual example showed a USD 21.00 sale, a displayed USD 1.36 transaction fee, USD 10.44 total cost, and USD 10.56 profit.

The displayed cost components added up to USD 10.43 rather than USD 10.44. The likely cause was calculating totals with an unrounded USD 1.365 fee while displaying the fee differently.

### Decision

The project now defines half-up rounding for each individual fee before totals are calculated. The same rounded fee appears in the breakdown and participates in the total.

### Learning

An image can communicate layout and hierarchy but cannot safely define financial behaviour. Exact formulas, fee bases, and rounding need a separate authoritative document and approved examples.

## 2. Similar shipping labels can describe different money flows

### Observation

The original three-input concept included only one shipping value. Etsy percentage fees apply to shipping charged to the buyer, while seller fulfilment shipping is an expense. Treating them as one value would produce incorrect results whenever the buyer pays shipping separately.

### Decision

The UI now uses two independent values:

- Shipping charged to buyer
- Seller shipping cost

Buyer shipping defaults to `0.00`, which represents free shipping for the buyer. Seller shipping may still be greater than zero.

### Learning

Domain language must identify the direction of money, not merely use a generic label such as "shipping."

## 3. Approval must be traced to the exact proposed rule

### Observation

After the human owner approved profit, break-even, and loss result states, Codex incorrectly summarized a different, unreviewed initial-state rule as approved.

### Correction

Codex identified the mismatch before acceptance criteria were finalized, withdrew the unapproved rule, and returned the initial-state behaviour to human review.

### Learning

A short confirmation such as "yes" applies to the specific preceding proposal. An agent must not attach that approval to a different rule. Decision summaries need to restate exactly what was approved.

## 4. Preventing stale data should not destroy useful context

### Initial proposal

Codex proposed clearing the entire calculation result as soon as any input changed.

### Human review

The human owner pointed out that a single accidental input change would make the entire result disappear.

### Correction

The approved behaviour retains the previous calculation, labels it as outdated, and changes the action to `Recalculate`. Invalid revised inputs cannot replace the earlier valid result.

### Learning

Data freshness and preservation are separate concerns. The interface can warn that a result is stale without removing information the user may still need.

## Runtime requirement was broader than dependency support

### Context or initial implementation

The approved F-00 instruction declared Node support as `>=24`.

### Review finding

During handoff, Codex reported that jsdom 30.0.1 does not support every Node 24 release. The approved range therefore allowed unsupported environments.

### Correction

The requirement in `package.json`, `package-lock.json`, and `README.md` was changed to `^24.15.0 || >=26.0.0`.

### Evidence

Lint, tests, production build, and dependency validation passed after the correction. Both manifests were also confirmed to contain the same engine requirement.

### Learning

Agent handoffs should report compatibility limitations even when the implementation follows an approved instruction. Requirements themselves may require correction during human review.

## Passing tests did not fully demonstrate the approved calculation contract

### Context or initial implementation

Codex implemented the US-02 calculation domain and reported passing tests for invalid programmer inputs, fee rounding, and the use of individually rounded fees in subsequent calculations.

### Review finding

Human review found that the production calculation was correct, but two parts of the planned test coverage were not directly demonstrated:

- Unsafe integer input was handled by the implementation but was not explicitly tested.
- Fee-boundary tests verified the rounded fee values but did not prove that individually rounded fees were used when calculating total cost and profit.

The passing test suite therefore covered less than the implementation handoff suggested.

### Correction

A test-only correction added:

- An unsafe-integer case using `Number.MAX_SAFE_INTEGER + 1`, expected to throw `TypeError`.
- A 24-cent sale case that distinguishes individual fee rounding from rounding combined unrounded fees and verifies the resulting total cost and profit.

No production code or business rules changed.

### Evidence

The additional assertions are contained in `src/domain/calculation/tests/calculateEtsySale.test.js`. The focused domain tests, complete test suite, lint check, and production build passed after the correction. After the missing assertions were added, npm run test:coverage reported 95% statement and line coverage, 91.3% branch coverage, and 100% function coverage for the calculation domain.

### Learning

A passing test suite does not by itself prove that all promised scenarios are covered. Human review should compare the implemented tests against the approved test plan and acceptance criteria, including whether assertions demonstrate downstream effects rather than only intermediate values.

## Human visual review caught CSS integration defects

### Context or initial implementation

The US-01 initial-state UI passed its React Testing Library tests, linting, coverage run, and production build. The implementation included theme-controlled button styling, a custom keyboard-focus indicator, and spacing between the form heading and fields.

### Review finding

Human code and visual review identified issues that the automated checks did not detect:

- The original focus outline had insufficient contrast against the dark form background.
- The `Sale details` heading collided with the first field label because its margin could lose to Material UI’s generated Typography styles.
- The `Calculate profit` button rendered with the primary colour instead of the approved action colour because the `containedPrimary` override was not applied by Material UI 9.

### Correction

The focus outline was changed to a high-contrast white outline. Heading separation was moved to the plain SCSS layout wrapper, avoiding reliance on competing Material UI Typography styles. The obsolete compound button override was replaced with a contained-primary theme variant.

Desktop and mobile screenshots then confirmed the corrected spacing, button colour, responsive layout, and absence of visible horizontal overflow.

### Evidence

- `src/theme.js`
- `src/components/SaleDetailsForm/SaleDetailsForm.module.scss`
- React test suite: 31 tests passed
- Lint, coverage, and production build passed
- Human desktop and mobile visual review passed

### Learning

Passing component tests does not prove that generated styles, theme overrides, focus indicators, or responsive spacing render correctly in a browser. Material UI integration requires inspection of the computed result, and human visual review remains part of the acceptance process.

## Layered review caught defects despite high automated coverage

### Context or initial implementation

The partial US-05 parsing and validation slice initially passed its domain tests, React Testing Library tests, linting, coverage run, and production build. Domain coverage exceeded 96%, and the implementation included exact string-to-cents parsing, real-time validation, accessible error associations, and first-invalid-field focus.

### Review finding

Human code and browser review identified issues that the automated results had not exposed:

- The parser’s `$` regex anchor could match before a final line terminator, allowing the grammar check to consume only part of the input.
- Invalid-submit focus occurred immediately after the touched-state update, before React had committed the error text and updated ARIA associations.
- The intended Material UI helper-error colour was present in the theme but lost to MUI’s more-specific `.MuiFormHelperText-root.Mui-error` rule.
- Browser review also found that the original error colour, label size, message weight, and field spacing did not provide sufficient readability.

### Correction

The parser now requires an actual end-of-input match and includes regression coverage for trailing line terminators and related grammar cases. Invalid-submit focus now runs after the error DOM commits and supports repeated submissions.

The Material UI override now targets the actual helper error-state class. Error styling uses surface-specific colours, a pale-red invalid-field background, a stronger label and border, larger and heavier labels and messages, and increased field-group spacing.

### Evidence

- `src/domain/validation/saleInputValidation.js`
- `src/domain/validation/tests/saleInputValidation.test.js`
- `src/App.jsx`
- `src/App.test.jsx`
- `src/theme.js`
- `src/components/SaleDetailsForm/SaleDetailsForm.module.scss`
- Full suite: 93 tests passed
- Domain coverage: 97.72% statements and lines, 96.66% branches, and 100% functions
- Human code review and real-browser visual inspection

### Learning

Coverage measures which code executed, not whether every important input, lifecycle sequence, CSS cascade interaction, or usability concern was considered. Parser correctness, accessible focus timing, and state-dependent Material UI styling require layered validation through automated tests, human code review, computed-style inspection, and browser review.

## Signed domain values and presentation amounts are different contracts

### Context or initial implementation

The result-presentation slice needed to preserve a signed calculation-domain profit while presenting profit, break-even, and loss states according to the approved UI rules.

### Review finding

Review feedback proposed displaying a loss with its negative sign. Codex checked that proposal against the approved calculation rules, worked Example D, and US-04 loss acceptance criterion and found that it conflicted with all three sources.

### Correction

The approved rules were preserved. The domain continues to return signed `profitCents`, the generic USD formatter preserves a negative sign, and the presentation classifier converts a loss to its positive magnitude for display beside the `Estimated loss` label.

### Evidence

- `docs/calculation-rules.md`
- `docs/acceptance-criteria.md`
- `src/domain/results/resultPresentation.js`
- `src/domain/results/tests/resultPresentation.test.js`

### Learning

Signed domain values and classified presentation amounts serve different contracts. Review feedback must be checked against authoritative rules before it changes either contract.

## Final readiness review must include documentation synchronization

### Context or initial implementation

The MVP behavior was implemented and automated verification passed, but several repository overview and status statements still described earlier project phases.

### Review finding

The closeout review found that the README still said calculator implementation had not started and described coverage as calculation-only. Product requirements referred to dependency versions as future work, the lessons record said implementation had not started, and repository status documents did not reflect the completed Firefox visual and console review.

### Correction

The affected documentation was synchronized without changing requirements or implementation. It now distinguishes implemented MVP behavior and passing automation from the remaining unverified screen-reader, physical mobile keyboard, additional-browser, and Git working-set checks.

### Evidence

- `README.md`
- `AGENTS.md`
- `docs/architecture.md`
- `docs/product-requirements.md`
- `docs/lessons-learned.md`

### Learning

Final readiness checklists should explicitly compare overview, status, coverage, and verification documentation with the delivered implementation. Documentation synchronization is part of release readiness, not an optional cleanup after code review.

## Entry template

Use this structure for future entries:

```text
## Title

### Context or initial implementation
What happened and which story or AC was involved?

### Review finding
What did automated or human review identify?

### Correction
Which requirement, test, or implementation changed?

### Evidence
Which files, tests, or results demonstrate the correction?

### Learning
What reusable engineering lesson came from it?
```
