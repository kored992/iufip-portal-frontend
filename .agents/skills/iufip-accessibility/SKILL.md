---
name: iufip-accessibility
description: "Use for interactive UI or accessibility review."
---
# iufip-accessibility

Read repository AGENTS.md and the task acceptance criteria first.

## References (repository-relative)
- `docs/FRONTEND_RULES.md`

## Procedure
1. Use semantic elements, visible focus, labels, focus restoration and reduced motion.
2. verify contrast 4.5:1 normal and 3:1 large.
3. prefer 44px targets.

## Verification
- [ ] Keyboard-only journey.
- [ ] automated axe plus manual checks.
- [ ] 200% zoom.

## Prohibited patterns
- Removing focus rings.
- relying on color or tooltips alone.

Report files changed, checks actually run, unresolved requirements and risks. Stop and request clarification if a required business rule or reviewed contract is missing.
