---
name: iufip-localization
description: "Use for user-facing strings or locale formatting."
---
# iufip-localization

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `docs/FRONTEND_RULES.md`

## Procedure
1. Add matching en/fr message keys.
2. use locale date and number formatting.
3. keep enums stable.
4. persist locale.

## Verification
- [ ] Check missing keys and long French text.
- [ ] switch locale in current workflow.

## Prohibited patterns
- Hardcoded English.
- translating API enum values.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
