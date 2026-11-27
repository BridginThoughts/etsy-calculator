# Architecture

## Document control

- Version: 0.1
- Status: human-approved baseline
- Approved: 2026-09-15
- Implementation status: F-00 and the MVP behavior for US-01 through US-06 are implemented, and automated verification passes. Human visual inspection was completed in Firefox at desktop and 320px widths, and the inspected browser console was clear. Real screen-reader testing, physical mobile decimal-keyboard testing, and testing in additional browsers remain unverified. Git working-set and merge-readiness checks remain pending because Git is unavailable in the current PowerShell environment.

## Selected foundation

| Area | Approved choice |
| --- | --- |
| UI framework | React with JavaScript |
| Build tool | Vite |
| Package manager | npm |
| Component library | Material UI |
| Application styling | SCSS Modules |
| Test runner | Vitest |
| Component testing | React Testing Library and `user-event` |
| DOM assertions | `jest-dom` |
| Test DOM environment | jsdom |

Tailwind CSS is excluded. No end-to-end testing framework is required for the MVP.

## Responsibility boundaries

### Financial domain

- Financial calculations live outside React components.
- Approved monetary inputs and outputs are represented as integer cents within the calculation boundary.
- Fee constants, half-up rounding, validation, result classification, and calculation functions remain deterministic and independently unit-testable.
- React, Material UI, browser APIs, and presentation formatting must not become dependencies of the financial calculation functions.

### React presentation

- React components collect user input, present validation, invoke the calculation boundary, and render results.
- Components should have clear form, result, and page-layout responsibilities without introducing speculative abstractions.
- The MVP does not require a global state-management dependency.

### Styling

- Material UI supplies approved form and action primitives.
- The Material UI theme owns palette, typography, and reusable component-level appearance.
- SCSS Modules own page structure, panel layout, non-MUI wrappers, and responsive rules.
- Avoid scattered `sx` objects and deep `.Mui-*` selectors. A required exception must be explained before implementation.
- Global styles are limited to foundational concerns such as document defaults and shared design tokens.

### Testing

- Vitest unit tests verify money parsing, validation, fee calculations, rounding, totals, formatting, and result classification without rendering React.
- React Testing Library tests verify observable behaviour described by the acceptance criteria.
- `user-event` represents user interaction, `jest-dom` supplies DOM-focused assertions, and jsdom supplies the component-test environment.
- Tests should query by role, label, accessible name, or visible message rather than implementation details.

## Dependency control

The selected foundation is approved, but individual packages must still be limited to what the scaffold and accepted feature slices require. Any additional production dependency requires an explanation and human approval. Exact compatible versions are captured in `package.json` and `package-lock.json`.

## Change control

A change to the UI framework, build tool, package manager, component library, styling ownership, test runner, or money representation is architecture-changing. Codex must propose the change and obtain human approval before editing the implementation or dependency manifest.
