---
name: iufip-code-review
description: "Use for reviewing changes."
---
# iufip-code-review

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `execution/GITHUB_COLLABORATION.md`

## Procedure
1. Review acceptance criteria, security, contract compatibility, migrations, UI and tests.
2. classify findings by severity with file locations.

## Verification
- [ ] Resolve blockers and rerun checks before approval.

## Prohibited patterns
- Approving own PR.
- style-only review that misses correctness.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
