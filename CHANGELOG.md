# Decision log — GitHub Explorer (Task 4)

## 2027-01-01 — Project setup (Feature 1) + stack choices

- **Did:** Confirmed project setup: Vite + React + TS, Oxlint + Oxfmt, Husky (pre-commit), pnpm. TypeScript throughout, no `any`/`ts-ignore`. Chose the state library and query library for Task 4.
- **Options considered:** State library: Redux Toolkit vs Zustand — criteria: familiarity from Task 3, project size, boilerplate, selective subscriptions, pairing with the query library. Query library: RTK Query vs TanStack Query — must be consistent with the state library (Redux→RTK Query, Zustand→TanStack Query); criteria: cache identity, freshness controls, invalidation model, setup, testing. Reading: `docs/state-management.md`, `docs/queries.md`.
- **Decision & justification:** Zustand — "worked with it in Task 3, and this project is also small". TanStack Query — "for the server side, since it works with Zustand".
- **Concepts explained:** coupling between the state library and the query library; server state vs client state; why the pairing matters for the cache/invalidation model.
- **TODO:** Configure TanStack Query client + provider; define cache TTL via a `VITE_*` environment variable; set up the Husky pre-commit hook (lint + format).

## 2027-01-01 — Query library setup + cache TTL (Feature 2)

- **Did:** Installed `@tanstack/react-query`; created `src/config/query.ts` that reads `VITE_CACHE_TTL` (seconds), validates it as a finite number > 0, falls back to `86400`, and exports `CACHE_TTL_MS` (seconds→ms); created `src/config/queryClient.ts` with `QueryClient` configured with `defaultOptions.queries.staleTime = CACHE_TTL_MS`; wrapped the app in `QueryClientProvider` in `src/main.tsx`; typed `VITE_CACHE_TTL` in `src/vite-env.d.ts`; added `.env.example` with `VITE_CACHE_TTL=86400`. Fixed Vite optimizeDeps issue with `@tanstack/react-query` (CJS→ESM pre-bundling) so the app renders.
- **Options considered:** TTL for `staleTime`: one hour vs one day — criteria: how fast GitHub data changes, cache reuse on repeat visits, a reasonable trade-off for a learning project. Name of the env variable, units (seconds vs milliseconds), where to convert seconds→ms, fallback/validation. Reading: `docs/queries.md` → TanStack Query (`staleTime`), Vite env docs.
- **Decision & justification:** TTL = one day, `VITE_CACHE_TTL` in seconds (default `86400`), seconds→ms conversion in `src/config/query.ts` (exports the ready-to-use `staleTime` in ms); a valid value is a finite number > 0, otherwise fall back to the default — "data freshness, better to count in days".
- **Concepts explained:** `staleTime` vs `gcTime`; TTL via `VITE_*`; units and seconds→ms conversion; validation/fallback for env; typing env in `vite-env.d.ts`; moving config into a separate module; Vite `optimizeDeps` and CJS→ESM pre-bundling for third-party packages.
- **TODO:** Use TanStack Query (`useQuery`) for all GitHub API calls (Feature 3+); add tests for `query.ts` (valid/invalid/missing env → fallback).
