---
name: iufip-integration-testing
description: "Use for cross-repository user journey."
---
# iufip-integration-testing

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `execution/PHASE1_PLAN.md`

## Procedure
1. Use reviewed contracts and fictional fixtures.
2. run frontend against staging/test API.
3. verify role scope, state transitions, EN/FR and failures.

## Verification
- [ ] Record evidence for complete journey and negative cases.

## Prohibited patterns
- Mock-only acceptance.
- real student data.
- destructive staging tests.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
