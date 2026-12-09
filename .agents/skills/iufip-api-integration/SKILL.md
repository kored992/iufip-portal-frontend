---
name: iufip-api-integration
description: "Use for network requests or mocks."
---
# iufip-api-integration

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `docs/ARCHITECTURE.md`

## Procedure
1. Read reviewed OpenAPI operation.
2. generate types.
3. use centralized client and query keys.
4. implement MSW handler matching contract.
5. invalidate scoped queries after mutations.

## Verification
- [ ] Test success, empty, 401,403,422,409,500 and latency.

## Prohibited patterns
- Invented response fields.
- production mocks.
- localStorage tokens.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
