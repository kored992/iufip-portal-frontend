---
name: iufip-frontend-testing
description: "Use for tests or bug fixes."
---
# iufip-frontend-testing

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `docs/FRONTEND_RULES.md`

## Procedure
1. Write behavior-focused unit/component tests and Playwright journeys.
2. mock network at boundary.
3. test roles and error states.

## Verification
- [ ] Run relevant tests, lint, typecheck and build.
- [ ] report failures.

## Prohibited patterns
- Snapshot-only coverage.
- claiming unrun tests passed.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
