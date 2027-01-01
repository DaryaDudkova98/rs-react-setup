# Decision log — GitHub Explorer (Task 4)

## 2027-01-01 — Project setup (Feature 1) + stack choices

- **Did:** Confirmed project setup: Vite + React + TS, Oxlint + Oxfmt, Husky (pre-commit), pnpm. TypeScript throughout, no `any`/`ts-ignore`. Chose the state library and query library for Task 4.
- **Options considered:** State library: Redux Toolkit vs Zustand — criteria: familiarity from Task 3, project size, boilerplate, selective subscriptions, pairing with the query library. Query library: RTK Query vs TanStack Query — must be consistent with the state library (Redux→RTK Query, Zustand→TanStack Query); criteria: cache identity, freshness controls, invalidation model, setup, testing. Reading: `docs/state-management.md`, `docs/queries.md`.
- **Decision & justification:** Zustand — "worked with it in Task 3, and this project is also small". TanStack Query — "for the server side, since it works with Zustand".
- **Concepts explained:** coupling between the state library and the query library; server state vs client state; why the pairing matters for the cache/invalidation model.
- **TODO:** Configure TanStack Query client + provider; define cache TTL via a `VITE_*` environment variable; set up the Husky pre-commit hook (lint + format).
