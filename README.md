# Etsy Price Calculator

> Status: MVP behavior is implemented and automated verification passes. Human visual inspection was completed in Firefox at desktop and 320px widths, and the inspected browser console was clear. Real screen-reader testing, physical mobile decimal-keyboard testing, testing in additional browsers, and final Git working-set and merge-readiness verification remain pending.

The Etsy Price Calculator is a deliberately small React portfolio project. Its first release estimates the profit or loss from one hypothetical Etsy sale for a US seller using USD.

The repository also serves as a case study in AI-assisted software engineering. The human owner defines and approves the product rules, acceptance criteria, architecture, engineering constraints, review decisions, and validation process. Codex acts as the primary implementation agent within those boundaries.

The intended portfolio story is not "AI built this app." It is:

> I defined the product requirements, business rules, acceptance criteria, engineering constraints, AI guardrails, and validation process. Codex implemented approved slices, produced test evidence, surfaced assumptions, and responded to human review.

## MVP

The calculator accepts:

- Item selling price
- Shipping charged to the buyer, with `0.00` representing free shipping
- Product cost
- Seller shipping cost

It displays:

- Sale total before tax
- Listing fee
- Transaction fee
- Payment-processing fee
- Total cost
- Estimated profit, break-even, or estimated loss

The MVP is limited to one item, a US seller, USD, and a versioned snapshot of the approved Etsy fee rules. It does not include sales tax, quantity, advertising fees, accounts, persistence, or Etsy API integration.

## Development workflow

```text
Requirement
→ Acceptance Criteria
→ Agent task instructions
→ Codex implementation
→ Automated tests
→ Human review
→ Corrections and feedback
→ Approved implementation
```

No feature should enter implementation without approved acceptance criteria and, when applicable, an approved calculation rule.

## Documentation

| Document                                                       | Purpose                                                              |
| -------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                                       | Repository-level instructions enforced for Codex work                |
| [`docs/product-requirements.md`](docs/product-requirements.md) | Product goal, user stories, scope, and constraints                   |
| [`docs/acceptance-criteria.md`](docs/acceptance-criteria.md)   | Testable behaviour for the approved MVP                              |
| [`docs/calculation-rules.md`](docs/calculation-rules.md)       | Authoritative monetary definitions, formulas, rounding, and examples |
| [`docs/architecture.md`](docs/architecture.md)                 | Approved technology choices and responsibility boundaries            |
| [`docs/ui-reference.md`](docs/ui-reference.md)                 | UI hierarchy, states, responsiveness, and reference precedence       |
| [`docs/ai-workflow.md`](docs/ai-workflow.md)                   | Feature workflow, traceability, prompting, and evidence collection   |
| [`docs/agent-guardrails.md`](docs/agent-guardrails.md)         | Explanation and rationale for the AI guardrails                      |
| [`docs/lessons-learned.md`](docs/lessons-learned.md)           | Genuine assumptions, mistakes, reviews, and corrections              |

## Technical direction

The approved foundation is React with Vite and JavaScript, managed with npm. The UI uses Material UI with an application theme plus SCSS Modules for page layout and responsive styling. Tests use Vitest, React Testing Library, `user-event`, `jest-dom`, and jsdom. Tailwind is excluded.

Exact compatible dependency versions are recorded in `package.json` and `package-lock.json` as part of Foundation Slice F-00.

## Development

Node.js 24.15 or newer within the Node 24 release line, or Node.js 26 or newer, and npm are required.

```text
npm install
npm run dev
npm run lint
npm run test
npm run test:coverage
npm run test:watch
npm run build
```

`npm run test:coverage` generates text and HTML coverage reports for production JavaScript matching `src/domain/**/*.js` and excludes nested domain test directories. Generated reports are written to `coverage/`, which is not committed to the repository.

## Disclaimer

This project provides an estimate based on its documented rule version. Etsy may change its fees or policies, and actual charges may include taxes or other fees outside the MVP.
