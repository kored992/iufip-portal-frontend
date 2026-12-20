# Frontend security baseline

This document records the security practices applied to the frontend and the controls that must be enforced by the backend before production launch. Client-side role checks and hidden navigation are user-experience helpers only and are **not** a security boundary.

## Implemented in this repository

- **Fail-closed API mocks** — `src/config/api.ts` enables mock services only when `NEXT_PUBLIC_API_MOCKS=1` **and** `NODE_ENV !== "production"`. Production builds never fall back to mock data.
- **Mock sign-in hardened** — `src/mocks/handlers/auth.ts` returns `null` when mocks are disabled or the identifier does not match a known mock user. It no longer falls back to an arbitrary mock account.
- **Sensitive data kept out of browser storage** — the online application form (`src/app/[locale]/(public)/apply/form/page.tsx`) no longer writes personal details to `localStorage`. Only non-sensitive program choices are stored in `sessionStorage`, and any legacy `iufip-application-draft` entry is removed on load.
- **Security response headers** — `next.config.ts` sets Content-Security-Policy, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, disables `X-Powered-By`, and enables HSTS in production. `connect-src` includes the origin of `NEXT_PUBLIC_API_URL` when configured as an absolute URL.
- **Sanitized API errors** — `src/lib/api/clients.ts` converts network failures into a generic `ApiError`, does not forward 5xx backend details to the UI, and keeps 4xx detail/field errors for form handling. Session cookies continue to use `credentials: "include"` and no tokens are stored in JavaScript-accessible storage.
- **No secrets in client code** — only `NEXT_PUBLIC_*` values are exposed to the browser; never place credentials, API keys, or signing secrets in those variables.
- **Proxy convention** — localization routing uses `src/proxy.ts` (Next.js 16 replacement for the deprecated `middleware.ts` convention).

## Required before production (backend / platform)

These controls cannot be enforced by the frontend alone and remain open until implemented in the shared API and deployment environment:

1. **Server-side authentication and authorization** for every `/api/v1` endpoint, with role checks matching the documented role model.
2. **Object-level authorization** on every record endpoint (applications, requests, messages, decisions, etc.) to prevent horizontal privilege escalation via guessed IDs.
3. **Session cookie hardening** for `iufip_session`: `HttpOnly`, `Secure`, appropriate `SameSite`, scoped `Path`, rotation after login/privilege change, idle/absolute expiry, and server-side revocation.
4. **CSRF protection** for cookie-authenticated state-changing requests: `SameSite` cookies plus server-validated CSRF token and/or `Origin`/`Referer` checks. The frontend does not invent a token header before the API contract defines one.
5. **Authorization on the route layer** — add a server-side session guard (for example in `proxy.ts` or route handlers) once the session introspection endpoint is available. Current path-derived role context in `dashboard-shell.tsx` is presentational only.
6. **Nonce-based CSP** — the current static CSP allows inline scripts/styles required by the framework. Adopt nonce-based script CSP when the app moves to dynamic rendering or a proxy that issues per-request nonces.
7. **API hardening** — rate limiting on login/verification/reset endpoints, account lockout/backoff, CSRF and input validation, safe file-upload validation (type/size/content), audit logging for privileged actions, and generic auth error responses to prevent account enumeration.
8. **Transport security** — TLS termination with HSTS enabled (already sent by the frontend config in production), and restricted CORS allowing only the portal origin with credentials.
9. **Secure secret management** — backend secrets and database credentials must live in the deployment secret store, never in the frontend repository or `NEXT_PUBLIC_*` variables.

## Known frontend gaps to close

- `src/app/[locale]/(auth)/sign-in/page.tsx` is still a starter navigation stub (no live API authentication yet).
- Notification/error strings must stay generic in EN/FR catalogs; never render raw exception text.
- Any future file-upload UI must validate on the client for UX and rely on the backend for authoritative validation.
- Re-run a dependency audit and review security headers after each major Next.js or package upgrade.
