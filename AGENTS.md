<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## IUFIP E-Portal (Frontend)

This repository is the Next.js 16 (App Router, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, `next-intl` EN/FR) frontend for **IUFIP International**.

### Authoritative Documentation (`docs/`)
Always consult these files before designing or modifying screens, components, or API integrations:
- `docs/DESIGN_SYSTEM.md` — Approved visual identity, palette (`#102A56` navy, `#2459A6` blue, `#F1F4F8` page, `#FFFFFF` cards), Inter typography, spacing, pill buttons, filled grey inputs, and collapsible navy sidebar with **bottom-anchored Logout**.
- `docs/templates/tokens.css` — Starter CSS custom properties.
- `docs/ARCHITECTURE.md` — Feature-first module structure (`src/features/*`), App Router route groups, and state boundaries.
- `docs/FRONTEND_RULES.md` — Coding standards, no direct networking in UI components, URL filters, and localization rules.
- `docs/IMPLEMENTATION_CHECKLIST.md` — Acceptance and quality checks.
- `docs/PHASE1_PLAN.md` & `docs/phase1-task-register.csv` — Milestone plan (M1–M5) and task IDs.
- `docs/contracts/openapi.yaml` & `docs/contracts/ENDPOINT_INVENTORY.md` — Shared REST `/api/v1` contract and mock baseline.

### Mandatory AI Skill Routing (`.agents/skills/`)
Before starting any task, read the relevant `SKILL.md` file(s) in `.agents/skills/<skill-name>/SKILL.md`:
- Visual styling, tokens, or new screens → `iufip-design-system`
- Shared UI or component variants → `iufip-ui-components`
- Routes, features, or state → `iufip-frontend-architecture`
- Layout or mobile navigation → `iufip-responsive-design`
- Network requests or MSW mocks → `iufip-api-integration`
- Forms or multi-step journeys → `iufip-forms-validation`
- Interactive UI or accessibility review → `iufip-accessibility`
- User-facing strings or EN/FR formatting → `iufip-localization`
- Transitions or feedback → `iufip-animation`
- Tests or bug fixes → `iufip-frontend-testing`
- Slow screens or large datasets → `iufip-performance`
- Milestone issue execution → `iufip-task-execution`
- Code review / docs / Git / cross-repo tests → `iufip-code-review`, `iufip-documentation`, `iufip-git-workflow`, `iufip-integration-testing`

### Git Branching & Commit Workflow
- **Base branches**: `main` (stable) and `develop` (staging integration).
- **Feature branches**: Create a dedicated branch off `develop` for every milestone task using `feature/<milestone>-<task-id>-<feature-slug>` (e.g., `feature/m1-fe-01-design-tokens`, `feature/m2-fe-05-curriculum-builder`) or `fix/<milestone>-<task-id>-<defect-slug>` for bug fixes.
- **Commits**: Use conventional commits referencing the task ID and feature (e.g., `feat(m1-fe-03): build collapsible navy sidebar with bottom logout`).
- **Verification before commit/push**: Only commit and push after the task is tested (`npx tsc --noEmit`, `npm run lint`, `npm run build`).
