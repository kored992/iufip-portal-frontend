---
name: iufip-git-workflow
description: "Use for branch, commit or pull request."
---
# iufip-git-workflow

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `execution/GITHUB_COLLABORATION.md`

## Procedure
1. Branch from develop using task ID.
2. stage intended files only.
3. run checks.
4. open PR to develop.
5. squash after independent review.

## Verification
- [ ] Check clean diff, linked issue, CI and staging verification.

## Prohibited patterns
- Direct protected branch pushes.
- secrets.
- force push.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
