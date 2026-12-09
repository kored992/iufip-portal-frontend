---
name: iufip-forms-validation
description: "Use for forms or multi-step journeys."
---
# iufip-forms-validation

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `docs/FRONTEND_RULES.md`

## Procedure
1. Use typed schema and persistent labels.
2. map field errors by stable code.
3. preserve draft on recoverable errors.
4. validate each step and final submission.

## Verification
- [ ] Test invalid inputs, duplicate submit, keyboard, French labels and retry.

## Prohibited patterns
- Client-only business validation.
- lost input on errors.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
