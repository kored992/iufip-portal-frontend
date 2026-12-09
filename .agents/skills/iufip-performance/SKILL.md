---
name: iufip-performance
description: "Use for slow screens or large datasets."
---
# iufip-performance

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `docs/FRONTEND_RULES.md`

## Procedure
1. Paginate lists.
2. defer expensive charts.
3. optimize assets.
4. avoid redundant requests and client JS.
5. measure before tuning.

## Verification
- [ ] Measure LCP, INP, CLS against targets 2.5s,200ms,0.1.
- [ ] test slow network.

## Prohibited patterns
- Unmeasured performance claims.
- caching sensitive data across accounts.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
