# IUFIP E-Portal (Frontend)

Responsive web portal for **IUFIP International** (University Institute for Professional Training and Immersion), built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**, supporting **English** and **French** (`EN` / `FR`).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Project Structure

- `src/` — Application source code (App Router, feature modules, shared UI components)
- `messages/` — English and French localization message catalogs
- `docs/` — Architecture, design system, frontend rules, Phase 1 plan, and task register
  - `docs/DESIGN_SYSTEM.md` — Approved visual identity, palette, typography, spacing, and shell standards
  - `docs/ARCHITECTURE.md` — Frontend architecture and module boundaries
  - `docs/FRONTEND_RULES.md` — Coding, state, networking, and UI rules
  - `docs/IMPLEMENTATION_CHECKLIST.md` — Acceptance and quality checklist
  - `docs/PHASE1_PLAN.md` & `docs/phase1-task-register.csv` — Phase 1 milestones (M1–M5) and task register
  - `docs/contracts/` — Draft OpenAPI specification (`openapi.yaml`) and endpoint inventory (`ENDPOINT_INVENTORY.md`)
  - `docs/templates/` — `tokens.css` and `feature-checklist.md`
- `.agents/skills/` — Specialized AI development skills (11 frontend + 5 shared)
- `.github/` — Pull request and issue templates

## AI Skills Catalogue

All skills live in `.agents/skills/<skill-name>/SKILL.md`:

### Frontend Skills
- `iufip-design-system` — Visual styling, tokens, or new screens
- `iufip-ui-components` — Shared UI or component variants
- `iufip-frontend-architecture` — Routes, features, or state
- `iufip-responsive-design` — Layout or mobile navigation
- `iufip-api-integration` — Network requests or mocks
- `iufip-forms-validation` — Forms or multi-step journeys
- `iufip-accessibility` — Interactive UI or accessibility review
- `iufip-localization` — User-facing strings or locale formatting
- `iufip-animation` — Transitions or feedback
- `iufip-frontend-testing` — Tests or bug fixes
- `iufip-performance` — Slow screens or large datasets

### Shared Skills
- `iufip-code-review` — Reviewing changes
- `iufip-documentation` — Changing standards or contracts
- `iufip-git-workflow` — Branching, commits, or pull requests
- `iufip-integration-testing` — Cross-repository user journeys
- `iufip-task-execution` — Implementing a milestone issue
