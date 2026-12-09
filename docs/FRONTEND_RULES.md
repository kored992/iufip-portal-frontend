# Frontend development standards

- Inspect existing components, tokens and approved prototype before implementation. Reuse rather than duplicate. Do not redesign approved screens without approval.
- Strict TypeScript; avoid unnecessary any. Kebab-case files, PascalCase components/types, camelCase functions/hooks, uppercase constants. Keep routes lightweight and API calls out of presentational components.
- Centralize all user-facing text in English/French messages; locale-aware dates and numbers. No hardcoded brand colours or arbitrary spacing.
- Permission-driven navigation and actions; backend enforcement mandatory. Hide unavailable future modules. No invented roles or business rules.
- Include loading, empty, error, forbidden, success and retry states as applicable. Preserve search/filter/pagination on return. Validate forms and preserve input on recoverable errors.
- WCAG 2.2 AA target: normal text 4.5:1, large 3:1, keyboard access, visible focus, semantic labels, accessible dialogs, 200% zoom, 320px layout, reduced motion, preferably 44px touch targets. Verify actual rendered contrast; borderless styling never overrides accessibility.
- Performance targets (not measured): LCP <=2.5s, INP <=200ms, CLS <=0.1 at 75th percentile. Optimize assets, paginate data, lazy-load expensive charts, avoid unnecessary client JS.
- Never expose secrets, real personal data in mocks, or trust client permissions as security. Do not log credentials or tokens.
- Test critical flows, error paths, permissions, EN/FR, responsive layouts and logout. Report tests actually run and limitations. Document new shared components and approved exceptions.
