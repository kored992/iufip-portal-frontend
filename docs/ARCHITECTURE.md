# Frontend architecture

Accepted stack: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui; Inter and Hugeicons approved visually. The following technical choices are recommendations pending team approval: feature-first modular architecture, TanStack Query, TanStack Table, React Hook Form + Zod, next-intl, MSW, openapi-typescript, Vitest, Playwright, ESLint and Prettier. Recharts as needed; Storybook optional.

## Structure
```
src/app/[locale]/(auth|public|portal)/
src/features/<module>/{components,hooks,services,schemas,types,utils,constants}/
src/components/{ui,forms,layouts,navigation,tables,feedback,charts,shared}/
src/contracts/{generated,adapters}/
src/lib/{api,auth,permissions,validation,utils}/
src/{hooks,providers,config,types,i18n,styles}/
src/messages/{en,fr}.json
src/mocks/{handlers,fixtures}/
tests/{unit,integration,e2e}/
```
Create directories only when needed. Routes compose features; features use shared UI and services; shared UI never imports feature internals. Keep feature-specific components local. Centralize tokens in styles/tokens.css and map to Tailwind/shadcn. Prefer server components where appropriate; client components for interaction.

## State and API
Native React state for local interactions, query cache for client server-state, URL for filters/pagination, providers for preferences. No redundant global store. Centralized API client and typed contracts. Agree OpenAPI endpoints, payloads, errors, pagination, permissions and transitions before parallel development. Generate types; use mock handlers against same contracts. Cover success, empty, validation, 401, 403, server error, latency and pagination. Disable mocks in production. Do not hardcode institutional business rules. Server authorization is authoritative. Session mechanism must be agreed with backend; avoid exposing secrets or sensitive data in logs. Clear sensitive cache on logout.

## Collaboration
Proposed main/develop/feature branches, short-lived PRs with milestone IDs; lint, typecheck, relevant tests and review before merge. Hosting remains university responsibility. Bank API pending; do not fabricate payment contracts.
