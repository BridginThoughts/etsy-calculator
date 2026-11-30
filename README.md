# Etsy Price Calculator

A React application that estimates the profit or loss from a single-item Etsy sale for a US seller using USD.

This is also a case study in AI-assisted software engineering: human-defined requirements, calculation rules, acceptance criteria, and architecture guided implementation by Codex. Changes were delivered in bounded slices, tested, reviewed, and corrected before approval.

**Status:** MVP behavior is implemented. Recorded verification and remaining limitations are listed below.

## Features

- **Four monetary inputs:** item selling price, shipping charged to the buyer, product cost, and seller shipping cost. All inputs use USD; buyer shipping defaults to `0.00` for free shipping.
- **Immediate validation after editing begins:** required fields, numeric format, decimal precision, and approved minimum/maximum values are checked without changing the user's entered text.
- **Calculation breakdown:** sale total before tax, listing fee, transaction fee, processing fee, total cost, and estimated profit, break-even, or estimated loss.
- **Exact monetary handling:** integer cents within the calculation boundary, individually rounded fees, and consistent USD display formatting.
- **Explicit outdated results:** editing an input preserves the previous result, displays a warning, and changes the action to `Recalculate`. Invalid recalculation cannot replace the previous valid result.
- **Responsive, keyboard-operable UI:** side-by-side panels from 768px, stacked panels on narrower screens, persistent labels, associated validation messages, first-invalid-field focus, and a polite results live region.

## Scope and calculation rules

The MVP models one item, a US seller, USD, and the repository's documented snapshot of approved Etsy fee rules. It does not calculate sales tax, multiple quantities, advertising fees, or currency conversion. Accounts, saved calculations, and Etsy API integration are outside its scope.

The authoritative definitions, fee bases, formulas, half-up rounding rules, input ranges, and worked examples live in [Calculation rules](docs/calculation-rules.md). Displayed losses use a positive magnitude with the explicit label `Estimated loss`; the underlying profit remains signed.

## Technology and architecture

| Area                            | Implementation                                                 |
| ------------------------------- | -------------------------------------------------------------- |
| Application                     | React and JavaScript                                           |
| Build and package management    | Vite and npm                                                   |
| UI components and appearance    | Material UI and an application theme                           |
| Structure and responsive layout | SCSS Modules                                                   |
| Tests                           | Vitest, React Testing Library, user-event, jest-dom, and jsdom |
| Static checks and coverage      | ESLint and Vitest's V8 coverage provider                       |

Financial calculations remain in deterministic functions outside React. Components collect raw input strings, present validation, invoke the calculation boundary, and render results. Dependency versions are captured in [package.json](package.json) and [package-lock.json](package-lock.json).

## Run locally

Requirements:

- Node.js 24.15.0 or newer within the Node 24 release line, or Node.js 26 or newer. The declared engine range is `^24.15.0 || >=26.0.0`.
- npm.

From the repository root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

### Available commands

| Command                 | Purpose                                  |
| ----------------------- | ---------------------------------------- |
| `npm run dev`           | Start the development server             |
| `npm run lint`          | Run ESLint                               |
| `npm run test`          | Run the full test suite once             |
| `npm run test:watch`    | Run tests in watch mode                  |
| `npm run test:coverage` | Run tests with domain coverage reporting |
| `npm run build`         | Create the production build in `dist/`   |

Coverage includes production JavaScript matching `src/domain/**/*.js`, excluding nested domain test directories. Reports appear in the terminal and in `coverage/index.html`. The generated `coverage/` and `dist/` directories are ignored by Git.

## Verification and known limitations

The latest recorded local verification used **Node.js 26.8.2 and npm 11.19.1**:

| Check                           | Recorded result           |
| ------------------------------- | ------------------------- |
| Lint                            | Passed                    |
| Test suite                      | 5 files, 119 tests passed |
| Production build                | Passed                    |
| Top-level dependency validation | Passed                    |
| Domain statements / lines       | 98.09%                    |
| Domain branches                 | 97.14%                    |
| Domain functions                | 100%                      |

Tests cover approved calculation examples, fee-rounding boundaries, parsing and validation, monetary limits, result formatting and classification, initial UI state, keyboard interaction, invalid-submission focus, and outdated/recalculated results. Coverage figures apply to production domain code, not the entire application.

The final recorded source and documentation review found no actionable defects or material acceptance-test gaps. Human visual inspection was completed in Firefox at desktop and 320px widths, including the reviewed UI states, with a clear inspected browser console.

These are recorded local and human-review results, not a claim of passing GitHub CI checks. The recorded review leaves the following unverified:

- Real screen-reader announcement behavior.
- Physical mobile decimal-keyboard behavior.
- Behavior in browsers beyond Firefox.
- Git command-line whitespace checks and final merge-readiness verification.

The declared Node 24 support range was not tested in the recorded verification. This README does not claim deployment, full cross-browser compatibility, or complete accessibility conformance.

## AI-assisted engineering approach

The human owner retained authority over product scope, business rules, acceptance criteria, architecture, dependencies, and final approval. Codex acted as the primary implementation agent within those approved boundaries.

Each slice began with an explicit scope and acceptance criteria, followed by an implementation plan, code and tests, a verification report, and human review. Corrections were handled as bounded follow-up changes. Calculation rules and acceptance criteria were not changed simply to make an implementation pass.

The review history includes corrections to the Node engine range, stronger regression tests, MUI styling and keyboard-focus fixes, and documentation-status synchronization. These decisions and their reusable lessons are recorded in [Lessons learned](docs/lessons-learned.md).

## Project documentation

| Document                                             | Purpose                                                            |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| [Agent instructions](AGENTS.md)                      | Repository-level instructions for Codex work                       |
| [Product requirements](docs/product-requirements.md) | Product goals, user stories, scope, and constraints                |
| [Acceptance criteria](docs/acceptance-criteria.md)   | Testable behavior for the approved MVP                             |
| [Calculation rules](docs/calculation-rules.md)       | Monetary definitions, formulas, rounding, and worked examples      |
| [Architecture](docs/architecture.md)                 | Technology choices and responsibility boundaries                   |
| [UI reference](docs/ui-reference.md)                 | UI hierarchy, states, responsiveness, and reference precedence     |
| [AI workflow](docs/ai-workflow.md)                   | Feature workflow, traceability, prompting, and evidence collection |
| [Agent guardrails](docs/agent-guardrails.md)         | Rationale for the AI guardrails                                    |
| [Lessons learned](docs/lessons-learned.md)           | Review findings, corrections, and reusable engineering lessons     |

## Disclaimer

Estimates are for a single US Etsy sale in USD. Sales tax and optional fees, including Offsite Ads, Etsy Ads, and currency conversion fees, are not included.

This project uses its documented rule version. Etsy may change its fees or policies, and actual charges may differ from the estimate.
