# AI-assisted development workflow

## Goal

The project demonstrates AI-assisted engineering under explicit human direction. Codex is responsible for implementation work and evidence gathering; the human owner is responsible for requirements, business-rule approval, scope, architectural approval, and final acceptance.

```mermaid
flowchart TD
    R["Requirement"] --> A["Acceptance criteria"]
    A --> T["Agent task brief"]
    T --> I["Codex implementation"]
    I --> V["Automated verification"]
    V --> H["Human review"]
    H -->|Approved| F["Accepted slice"]
    H -->|Correction| A
```

## Feature-slice workflow

### 1. Requirement and rule approval

- Identify the user problem and desired outcome.
- Define what is in and out of scope.
- Separate product decisions from implementation choices.
- Approve affected monetary definitions and formulas before coding.

### 2. Acceptance criteria

- Write observable Given/When/Then scenarios.
- Include normal, boundary, invalid, and relevant state-transition cases.
- Add approved worked financial examples with exact outputs.
- Record unresolved decisions instead of letting the agent infer them.

### 3. Agent task brief

Every implementation prompt should include:

- Story and AC identifiers
- Exact scope of the slice
- Authoritative repository references
- Expected constraints
- Required verification
- Expected handoff format

Recommended prompt skeleton:

```text
Implement [story/scenario identifiers] only.

Read and follow:
- AGENTS.md
- docs/acceptance-criteria.md
- docs/calculation-rules.md
- docs/architecture.md
- docs/ui-reference.md, when UI is involved

Before editing:
1. Restate the scope.
2. Explain the approach.
3. List files likely to change.
4. Surface ambiguities or assumptions that could alter behaviour.

During implementation:
- Do not change approved business rules.
- Do not modify unrelated code.
- Do not add dependencies without approval.

After implementation:
- Run relevant tests.
- Summarize changed files and behaviour.
- Report test commands and results.
- List assumptions and remaining human checks.
```

### 4. Codex implementation

- Implement the smallest coherent slice that satisfies the cited ACs.
- Keep monetary logic independent from React.
- Add or update tests as part of the same slice.
- Stop on requirement conflicts rather than silently resolving them.

### 5. Automated verification

Evidence should include:

- Calculation unit-test results
- Validation unit-test results
- Relevant Vitest and React Testing Library results
- Full-suite result before handoff
- Build and lint results when scripts exist

### 6. Human review

Human review should check:

- Business-rule correctness
- Behaviour against each AC
- UI against the approved reference
- Accessibility and responsive behaviour
- Whether the agent changed unrelated code
- Whether assumptions were surfaced

### 7. Correction

When review finds a problem:

1. Determine whether code, test, AC, or business rule is wrong.
2. Update requirements first when behaviour has changed.
3. Give Codex a bounded correction task.
4. Add a regression test when appropriate.
5. Rerun verification.
6. Record the genuine learning in `lessons-learned.md` when it is useful to the case study.

## Traceability

For each implementation slice, retain a concise record with:

| Field | Example |
| --- | --- |
| Story | `US-02` |
| Acceptance criteria | `Calculate a free-shipping sale` |
| Calculation rule version | `0.1` |
| Files changed | Paths reported by Codex |
| Tests | Commands and outcomes |
| Human review | Approved or correction requested |
| Follow-up | Regression test or documentation update |

The repository should show curated evidence, not an unfiltered transcript dump.
