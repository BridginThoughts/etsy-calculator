# AGENTS.md

These instructions apply to the entire repository. More specific `AGENTS.md` files may add constraints for a subdirectory, but they must not weaken these rules.

## Project intent

This repository is both:

1. A small Etsy profit calculator.
2. A portfolio case study demonstrating controlled, reviewable AI-assisted software engineering.

Codex is the primary implementation agent. The human owner retains authority over product requirements, business rules, architecture, dependencies, scope, and final approval.

## Current status

The requirements and architecture baseline was human-approved on 2026-09-15. F-00 and the MVP behavior for US-01 through US-06 are implemented, and automated verification passes. Human visual inspection was completed in Firefox at desktop and 320px widths, and the inspected browser console was clear. Real screen-reader testing, physical mobile decimal-keyboard testing, and testing in additional browsers remain unverified. Git working-set and merge-readiness checks remain pending because Git is unavailable in the current PowerShell environment. Work may proceed only through explicitly requested, bounded slices; baseline approval is not permission to implement unrelated or future features.

## Source-of-truth precedence

For implementation work, use this order:

1. The current explicit human request.
2. Approved acceptance criteria in `docs/acceptance-criteria.md`.
3. Approved monetary rules in `docs/calculation-rules.md`.
4. Approved architecture constraints in `docs/architecture.md`.
5. UI behaviour and hierarchy in `docs/ui-reference.md`.
6. Product scope in `docs/product-requirements.md`.
7. External reference links.

The UI reference is never a calculation authority. Example values in a design must not be reverse-engineered into business rules.

If two sources conflict or a required rule is unclear, stop before coding and report the conflict. Do not silently choose an interpretation.

## Before implementation

For every requested feature slice:

1. Identify the user story and acceptance criteria being implemented.
2. Restate the requested scope in concise terms.
3. Explain the proposed approach.
4. List the files expected to be created or changed.
5. Identify assumptions, ambiguities, dependencies, and possible business-rule effects.
6. Wait for clarification when an unresolved choice would materially affect behaviour.

Do not expand the task merely because an adjacent improvement seems useful.

## During implementation

- Work only within the requested slice.
- Do not modify unrelated code or reformat unrelated files.
- Do not change an approved formula, fee rate, fee base, rounding rule, input meaning, or scope exclusion without explicit human approval.
- Keep all financial calculations outside React components in deterministic, independently testable functions.
- Represent and calculate USD monetary values in integer cents. Do not use binary floating-point values as authoritative monetary results.
- Keep fee constants centralized and named.
- Keep React components focused on presentation and user interaction.
- Prefer straightforward code over speculative abstractions.
- Do not introduce a production dependency without explaining why it is needed and receiving approval.
- Do not introduce Tailwind CSS.
- Use Material UI for approved UI primitives and theme-controlled component appearance.
- Use SCSS Modules for page structure, non-MUI wrappers, and responsive layout.
- Do not scatter `sx` styling through components or use deep `.Mui-*` Sass overrides without explicit approval.
- Do not mix additional styling strategies into the repository without approval.
- Preserve semantic HTML, visible labels, native keyboard interaction, programmatic error associations, and accessible result announcements.
- When validation changes accessible state and moves focus, ensure error content and ARIA associations commit before focus moves. Test repeated invalid submissions.
- Never weaken tests to make an implementation pass.
- Never modify an acceptance criterion to match the code. Requirements changes require human review first.

## Testing expectations

- Unit-test every calculation rule independently from React.
- Include approved worked examples as regression tests.
- Test half-up rounding at fractional-cent boundaries.
- Test validation boundaries, including zero, `0.01`, `999999.99`, values above the maximum, negatives, blanks, non-numeric text, and more than two decimal places.
- Treat parsers as full-string contracts. Test leading and trailing whitespace, line terminators, malformed boundaries, and values around approved limits.
- Use React Testing Library for user-visible component behaviour.
- Use Vitest as the test runner with `user-event`, `jest-dom`, and jsdom for component tests.
- Prefer queries based on roles, accessible names, labels, and visible messages.
- Test initial, calculated, stale, validation, profit, break-even, and loss states.
- Test responsive behaviour at the appropriate level without asserting fragile styling details.
- For Material UI theme or state-style changes, inspect the rendered browser state and computed styles. A theme declaration or generated CSS rule is not proof that it wins the cascade.
- Run the smallest relevant test set during iteration and the full available suite before handoff.

If a requested test cannot be run, report exactly what was not verified and why.

## After implementation

Report:

1. The acceptance criteria addressed.
2. Files created or changed.
3. A concise description of the implementation.
4. Commands run and their results.
5. Assumptions made.
6. Anything not completed or not verified.
7. Items requiring human visual or business-rule review.

Do not describe work as complete when relevant tests are failing or were not run.

## Change control

Changes to fee rates, fee bases, money definitions, rounding, supported countries, currencies, taxes, quantity, or optional Etsy fees require this sequence:

1. Update and approve the product or calculation rule.
2. Update and approve affected acceptance criteria and examples.
3. Update tests.
4. Update implementation.
5. Record the decision or correction in the appropriate documentation.

External Etsy documentation may be rechecked when requested, but Codex must not silently update repository rules from a live webpage.

## Repository safety

- Preserve existing human changes.
- Do not delete, rename, or move files outside the requested scope.
- Do not commit, push, publish, deploy, or open a pull request unless explicitly requested.
- Do not add credentials, personal data, generated secrets, or environment-specific values to the repository.
- Do not claim an external action occurred unless its result was verified.
