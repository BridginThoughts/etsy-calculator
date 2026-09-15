# Agent guardrails

## Purpose

The guardrails make Codex's work reviewable and constrain it to approved product intent. `AGENTS.md` contains the operational repository instructions. This document explains the rationale and how those instructions support the portfolio case study.

## Human and agent responsibilities

| Area | Human owner | Codex |
| --- | --- | --- |
| Product problem and scope | Defines and approves | May identify gaps; must not expand silently |
| Business and fee rules | Defines and approves | Implements exactly and flags conflicts |
| Acceptance criteria | Reviews and approves | May draft and map tests to them |
| Architecture and dependencies | Approves constraints and material changes | Proposes the smallest suitable approach |
| Implementation | Reviews | Primary implementation agent |
| Automated tests | Reviews sufficiency | Writes, runs, and reports results |
| Visual verification | Performs final judgment | Implements reference and reports likely review points |
| Final acceptance | Owns | Cannot self-approve |

## Before implementation

Codex must:

- Read the repository instructions and cited story documents.
- Identify the exact ACs in scope.
- Explain the proposed approach before editing.
- Identify files likely to change.
- Surface ambiguities, assumptions, and conflicts.
- State whether a task could affect a monetary rule.
- Pause when an unresolved choice would materially change user-visible behaviour.

This creates a review point before code exists and makes scope drift easier to detect.

## During implementation

Codex must:

- Limit changes to the requested feature slice.
- Preserve unrelated human work.
- Separate deterministic calculation logic from React presentation.
- Keep fee constants centralized.
- Avoid unnecessary dependencies and premature abstraction.
- Use semantic and accessible form controls.
- Update tests alongside behaviour.
- Treat approved examples as regression cases.

Codex must not:

- Infer business rules from UI sample values.
- Change a formula, rate, rounding rule, fee base, or definition silently.
- edit acceptance criteria merely to match its implementation.
- Add a new product capability because it appears useful.
- Introduce Tailwind or another styling system without approval.
- Weaken assertions, skip tests, or delete failing tests to obtain a passing suite.
- Claim completion without disclosing failed or unrun verification.

## After implementation

Codex must report:

- Stories and scenarios addressed
- Files created or changed
- What was implemented
- Commands run
- Test, lint, and build outcomes
- Assumptions made
- Known gaps or unverified behaviour
- Human checks still required

This handoff should allow the reviewer to distinguish verified facts from agent confidence.

## Business-rule change protocol

When a fee source changes or an implementation request conflicts with the approved calculation model:

1. Codex reports the difference without modifying code.
2. The human owner decides whether the product rule changes.
3. The calculation document and examples are updated and approved.
4. Acceptance criteria and tests are updated.
5. Implementation changes last.

Live external information never overrides the repository silently.

## Assumption protocol

Classify assumptions as:

| Type | Required response |
| --- | --- |
| Behaviour-changing | Stop and request human direction |
| Architecture-changing | Propose options and request approval |
| Minor implementation detail within existing conventions | Proceed and report it |
| Unrelated improvement | Do not implement |

## Review standard

The goal is not to eliminate every agent mistake. The goal is to make mistakes visible, bounded, testable, and correctable before they become accepted behaviour.

Only genuine issues encountered during the project should appear in the case study. Do not manufacture mistakes or rewrite the history to make the process look more dramatic.
