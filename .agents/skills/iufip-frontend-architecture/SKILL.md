---
name: iufip-frontend-architecture
description: "Use for routes, features or state."
---
# iufip-frontend-architecture

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `docs/ARCHITECTURE.md`

## Procedure
1. Keep routes as composition.
2. isolate feature services and hooks.
3. use server components where appropriate.
4. URL state for filters.
5. query cache for server state.

## Verification
- [ ] Typecheck.
- [ ] inspect dependency direction and client bundle.

## Prohibited patterns
- Feature imports from shared UI.
- redundant global stores.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
