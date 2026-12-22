# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router choice

- **Did:** Chose the routing library for Task 2.
- **Options considered:** React Router vs TanStack Router; criteria: API familiarity, nested layouts, search params, learning cost, ecosystem.
- **Decision & justification:** React Router — simpler to understand and easier to work with; `useNavigate`/`navigate` supports programmatic navigation without page reloads, and it fits well with the two-link menu (Catalog, About) and API-driven data.
- **Concepts explained:** Declarative vs data mode, nested routes with `<Outlet />`, URL as source of truth.
- **TODO:** Decide React Router mode (declarative vs data) and URL schema for pagination/details/search.

## 2026-12-16 — React Router mode

- **Did:** Chose declarative mode (BrowserRouter) without loaders.
- **Options considered:** Declarative mode (BrowserRouter + Routes) vs data mode (createBrowserRouter + loader/action).
- **Decision & justification:** Declarative mode — loaders/data preloading aren't needed for this app; data fetching can happen inside components, which keeps setup simpler and easier to test.
- **Concepts explained:** Declarative vs data mode, when loaders make sense, how data fetching can live in components.
- **TODO:** Decide URL schema for pagination, selected item, and search (e.g. `?page=2&search=rick` vs `/:page/:id`).

## 2026-12-16 — URL schema and nested layout

- **Did:** Decided the URL structure and how nested routes render the list and detail.
- **Options considered:** All-in-path (e.g. `/catalog/page/2/details/42`) vs path for detail and query for pagination/search (`/catalog?page=2&search=rick`, `/catalog/:id?page=2&search=rick`) vs all-in-query.
- **Decision & justification:** Detail goes in the path (`/catalog/:id`), pagination and search go in query params (`?page=&search=`). Reason: pagination/search are list state, not a resource; putting them in the path complicates syncing with search and closing the detail. The detail is rendered via a nested `<Outlet />` inside the catalog layout — the selected item's data is passed into the detail view (modal). Menu uses normal top-level routes (Catalog, About).
- **Concepts explained:** `<Outlet />` as a placeholder for child routes; master-detail via nested layout; why pagination is state rather than a route.
- **TODO:** Design the component tree (Layout, CatalogLayout, List, Detail, About, NotFound) and decide data fetching/mocking approach.

## 2026-12-16 — Component tree, data fetching and mocking

- **Did:** Agreed on the component tree, where data is fetched, and how the network is mocked in unit tests.
- **Options considered:** Data fetching in a parent layout vs inside the list/detail components; mocking via `vi.mock` vs MSW vs manual fetch mock.
- **Decision & justification:** Component tree: Layout, CatalogLayout, List, Detail (modal), About, NotFound. Data is fetched in `List` (cards display there), and the full description is loaded for the modal. Network is mocked with `vi.mock`.
- **Concepts explained:** Where data fetching belongs in a component tree; mocking modules with `vi.mock`; separating list data from detail data.
- **TODO:** Define the API endpoints and data types; start implementing the router and layout.

## 2026-12-16 — API endpoints and data types

- **Did:** Inspected the Rick & Morty API response and outlined endpoints and types.
- **Decision & justification:** Use `GET /character?page=&name=` for the list (returns `{ info: { count, pages, next, prev }, results: Character[] }`) and `GET /character/:id` for the detail (returns `Character`). Types will model the response explicitly (no `any`).
- **Concepts explained:** How to read an API response to derive TypeScript types; pagination metadata in `info`.
- **TODO:** Start implementing the router and layout.

## 2026-12-19 — Route structure and NotFound behavior

- **Did:** Finalized the SPA route structure and the behavior of the NotFound page.
- **Options considered:** For unknown URLs: a separate `/not-found` route with redirect vs a catch-all `path="*"` route. For data-loading errors: redirect to `/not-found` vs keeping the URL and rendering NotFound in place (localized in the component that fetched the data).
- **Decision & justification:** Unknown URLs are caught by `path="*"` inside the shared `Layout`; data-loading errors keep the current URL and render `NotFound` in place — in `List` for a list error, in `Detail` (inside `<Outlet />`) for a detail error, with the list staying on screen. `/` leads to the catalog. `about` is `/about`. `catalog` is the parent route: `CatalogLayout` renders `List` + `<Outlet />`, and `/catalog/:id` renders `Detail` in the `<Outlet />` (variant A). Justification (student's words): "чтобы лишний раз не отрисовывать страницу и была возможность вернуться к предыдущему варианту" — keeping the URL and localizing the error avoids re-rendering the whole page and lets the user go back to the previous view.
- **Concepts explained:** 404 (unknown URL via `path="*"`) vs data-loading error state; localizing an error in the component that fetched the data; `<Outlet />` as a placeholder for child routes; master-detail via nested layout; URL as source of truth.
- **TODO:** Implement the router and layout: `Layout`, `CatalogLayout`, `List`, `Detail`, `About`, `NotFound`; wire up routes.

## 2026-12-19 — Catalog list: data, pagination, search

- **Did:** Decided how the catalog list reads/writes URL state and fetches data.
- **Options considered:** URL state via `useSearchParams` vs `useLocation`+`URLSearchParams` vs `useState`+`useEffect`; URL updates via `setSearchParams` vs `navigate`; search via debounce/Enter; data state in component `useState` vs custom hook; NotFound on error in place (already decided); list layout: full reference (hero + search + grid + pagination) vs minimal.
- **Decision & justification:** (1) `useSearchParams` — keeps URL as the source of truth and stays reactive to back/forward; (2) `setSearchParams` — built-in way to update query params; (3) search with debounce + Enter (as in reference), and changing search resets `page` to 1; (4) data fetching state (data/loading/error) moved to a custom hook — reusable and keeps `List` clean; (5) on load error, `NotFound` renders in place, URL stays (as decided earlier); (6) full reference layout for the list (hero, search console, card grid, pagination) — do it now.
- **Concepts explained:** `useSearchParams` and syncing URL ↔ state; `setSearchParams` vs `navigate`; debounce; custom hook for data fetching; URL as single source of truth.
- **TODO:** Implement API types, fetch hook, `List` with pagination/search synced to URL.

## 2026-12-19 — Pagination component

- **Did:** Finalized the Pagination component API.
- **Options considered:** Controlled (props `currentPage`/`totalPages`/`onPageChange`) vs reading/writing URL via `useSearchParams`.
- **Decision & justification:** Controlled — so the component doesn't depend on the router and is easy to test; URL logic lives in one place — `List`.
- **Concepts explained:** controlled component pattern, single responsibility.
- **TODO:** Write `Pagination.tsx` in `src/pages/Catalog/`, then `List` with `useSearchParams` + `useCharacters`.

## 2026-12-19 — Catalog hero section

- **Did:** Added the hero section to the catalog list (left part + featured card).
- **Options considered:** Left part only (kicker, title, subtitle, stats) vs full hero (left + featured card); featured — random from `data.results` vs fixed vs separate request; featured button — clickable vs not yet; stats — 2 blocks vs 3 blocks (SPECIMENS / TOTAL / PAGES); class names — reference vs renamed BEM-like.
- **Decision & justification:** Full hero (left part + featured). Featured — random character from `data.results`; its button is not clickable yet (will become clickable when the detail modal is added). Stats — three blocks: `SPECIMENS` (data.results.length — on the page), `TOTAL` (data.info.count — total), `PAGES` (data.info.pages — total pages). Classes renamed (BEM-like).
- **Concepts explained:** hero section, featured card, stats from API data, BEM naming.
- **TODO:** Implement hero markup + CSS in `list.css`; search next.

## 2026-12-19 — Catalog search

- **Did:** Added the search console to the catalog list (Enter + SCAN button), synced with the URL.
- **Options considered:** debounce vs Enter-only vs Enter+SCAN; reset `page=1` vs remove `page`.
- **Decision & justification:** Enter + SCAN button (no debounce) — the user decides when to search. Search in the `?search=` query; on search change, the page resets to 1 in the URL. Loading — `return null` (as now).
- **Concepts explained:** URL sync via `setSearchParams`, resetting the page on search.
- **TODO:** Implement the search console markup + CSS; verify page reset + URL update.

## 2026-12-20 — Feature 4: detail Outlet end-to-end

- Did: Finalized all decisions for the detail Outlet: placement, open/close navigation, router mode re-check, loading state model, and spinner test. Declarative mode kept; the Outlet is a bottom panel sliding up above the footer; closing returns to /catalog?page=…&search=…; detail loading lives in a custom hook; the spinner is tied to the request state and tested in RTL.
- Options considered:
  - Placement: fixed panel over the footer (bottom: 0) vs panel above the footer (bottom: footer height, footer stays visible) vs centered modal / separate page. Criteria: what the reference shows, whether the footer stays visible, z-index and scroll behavior, how it is tested via E2E on user-visible behavior.
  - Open/close navigation: (A) click → /catalog/:id with query kept, close → /catalog?page=…&search=…; (B) click → /catalog/:id?page=…&search=…, close → navigate(-1); (C) click → /catalog/:id without query, close → /catalog with reset. Criteria: direct entry on /catalog/42 without history, shareable link to the list after close, returning to the same page after paginating, consistency with "URL as source of truth".
  - Router mode re-check: declarative (BrowserRouter, fetch in component/hook) vs data mode (createBrowserRouter + loader, useNavigation/navigation.location). Criteria: app size, where loading/error is handled, testability (mock fetch vs loader), consistency with already logged decisions (List with useSearchParams, NotFound in place, vi.mock, list data in List), cost of rewriting.
  - Loading state model: local useState + useEffect in Detail vs custom hook useCharacter(id) vs shared hook with List. Criteria: reuse, testability, Detail staying thin, consistency with "list data in List, full description via a separate request".
  - Spinner test: RTL with a manually resolved promise vs E2E (page.route with network delay) vs both. Criteria: what each level verifies, stability, speed.
  - Reading: docs/router.md → nested routes and <Outlet />, useNavigate, useSearchParams, useParams, hooks; docs/README.md → Vitest/RTL.
- Decision & justification:
  - Placement: bottom panel sliding up above the footer, footer stays visible (bottom: footer height).
  - Open/close navigation: A — "the URL shows page + selected item, as the task requires; on open we show page + selected item, on close we return to the same page." Option B re-checked and rejected: "a user may open /catalog/42 directly; with navigate(-1) closing would take them, for example, to the browser's search page; A always returns to the catalog with the same page/search."
  - Router mode: declarative kept — "for a small app loaders are not needed; loading/error is better in a hook; mocking fetch is what vi.mock already does." Switching to data mode would have rewritten the router, List, Detail and tests without a task-level benefit.
  - Loading state model: custom hook useCharacter(id) — "better to move it into a hook."
  - Spinner test: RTL with a manually resolved promise — "A".
- Concepts explained: <Outlet /> as a placeholder for child routes; fixed positioning offset by footer height; why the footer stays in the flow; navigate with a path vs navigate(-1) (history dependency, unsafe for direct-entry links); keeping list state in query params across detail open/close; URL as source of truth; declarative vs data mode; useNavigation / navigation.location only reflect router navigation (loaders/actions), not component fetch; the spinner is tied to the request state — isLoading is set before fetch and cleared in then/catch/finally, not to an artificial delay; how a reviewer verifies a loading indicator — code review, RTL with a controllable promise, demo with DevTools throttling; custom hook as a reusable loading/error boundary for one resource; controllable promise in RTL to observe the spinner before resolution; RTL vs E2E — what each level is for.
- TODO: Implement useCharacter(id), Detail with the Outlet above the footer, open/close navigation (A), RTL spinner test.

## 2026-12-20 — Feature 6: About page — content and course link

- **Did:** Finalized the About page: what goes into its `main` and how the RS School React course link is presented. The `/about` route and the nav link in the `Header` already exist.
- **Options considered:** Content — (A) minimal: author name + course link; (B) extended: name, short bio, GitHub/contacts links, course link, short project description. Course link — external link to the course page with `target="_blank" rel="noopener noreferrer"` vs same tab vs something else. Nav link to About — Header vs Footer vs both. Criteria: what the task requires (author info + link to the RS School React course, reachable via a nav link), what is already in the footer (GitHub/Discord links exist), not overloading the page, security of external links (`rel="noopener noreferrer"`), UX (not losing the app), each block defensible. Reading: `docs/TASK.md` → Feature 6; `docs/router.md` → `Link`/`NavLink`, nested routes; `docs/README.md` → Vitest/RTL.
- **Decision & justification:** Content — extended (B), narrowed: author name, short bio, short description of the task, course link duplicated under the text (the task requires it); contacts not duplicated because they are already in the footer. Nav link to About — in the `Header` (already implemented). Course link — external, `target="_blank" rel="noopener noreferrer"` (A), already in the footer and additionally under the text on the About page.
- **Concepts explained:** Difference between a nav link to About (in the Header) and a link to the course (external, duplicated in About because the task requires it); external link security (`rel="noopener noreferrer"`); where a nav link lives (`<nav>`, `<Link>`/`<NavLink>`); not duplicating contacts already present in the footer.
- **TODO:** Implement the About `main` markup and styles; tests for About — deferred by student, revisit when writing tests (Feature 8).

## 2026-12-20 — Feature 7: 404 page — content and back link

- **Did:** Chose the 404 page content and the behavior of the "back to the app" control. Unknown-URL handling via `path="*"` inside `Layout` and the in-place `NotFound` for data-loading errors are already decided (2026-12-19); `NotFound.tsx` exists but is untested (0% coverage).
- **Options considered:** Content — (A) minimal: "404" + short message + "Back to catalog" link; (B) extended, as in the reference: large 404, heading, message, `BACK TO CATALOG` button; (C) something else. Back control — (A) fixed route `/catalog` via `<Link>`; (B) `navigate(-1)`; (C) hybrid — `navigate(-1)` if there is history, otherwise `/catalog`. Criteria: what the task requires ("a clear message and a **link** back to the app"), what the reference shows, direct entry on an unknown URL without history, consistency with the earlier decision for the detail close button (fixed route, `navigate(-1)` rejected for direct-entry safety), simplicity of detecting "is there history". Reading: `docs/router.md` → `path="*"`, `Link`/`NavLink`; `docs/TASK.md` → Feature 7.
- **Decision & justification:** Content — extended (B), as in the reference: large 404, heading, message, `BACK TO CATALOG` button. Back control — fixed route `/catalog` via `<Link>` (A): "simpler to always go to the catalog"; the hybrid was re-considered and rejected because detecting "is there history" is non-trivial and imprecise.
- **Concepts explained:** Unknown URL via `path="*"` vs data-loading error rendered in place; "clear message" and "link back to the app" as the task's minimum; why the word "link" in the task suggests `<Link>` rather than `navigate(-1)`; why `window.history.length > 1` does not reliably mean "came from inside the app"; consistency with the detail close choice.
- **TODO:** Decide how "works on localhost" is verified (dev vs preview/build, SPA fallback for deploy); tests for 404 — deferred by student

## 2026-12-20 — Feature 8: Unit tests and coverage strategy

- **Did:** Finalized the Vitest + React Testing Library (RTL) unit/integration testing plan covering routing, pagination, search, detail view (`<Outlet />` + spinner), About, and 404 pages, meeting the project coverage thresholds (≥80% statements/lines, ≥50% branches/functions).
- **Options considered:**
  - _Mocking strategy:_ **(A)** `vi.spyOn(globalThis, 'fetch')` vs **(B)** `vi.mock('../api/characters')` + `vi.spyOn` for API module unit tests vs **(C)** MSW (Mock Service Worker).
  - _Router wrapper in tests:_ **(A)** `MemoryRouter` with `initialEntries` per test suite vs **(B)** rendering full `<App />` (`BrowserRouter`) with `window.history.pushState`.
  - _Test organization:_ **(A)** single monolithic `App.test.tsx` vs **(B)** feature-focused test files (`App.test.tsx`, `Catalog.test.tsx`, `Detail.test.tsx`, `characters.test.ts`).
- **Decision & justification:**
  - _Mocking:_ `vi.spyOn` / `vi.mock` on the API layer (and `fetch` in `characters.test.ts`) — lightweight, zero extra dependencies, already aligned with the 2026-12-16 decision, and allows controllable promises to assert loading spinners before resolution.
  - _Router:_ `MemoryRouter` for isolated route/parameter/query assertions (`Detail`, `NotFound`, `About`, pagination, search) and `<App />` smoke test for top-level navigation.
  - _Organization:_ split by feature (B) to stay within `oxlint` `max-lines-per-function` limits and keep failure diagnostics clear.
- **Concepts explained:** `MemoryRouter` with `initialEntries` for testing URL params and query strings; controllable promises in RTL (`<output>` / `role="status"`) to test async loading indicators; mocking `fetch` vs mocking API modules to cover both UI components and `src/api/characters.ts` error/success branches; v8 coverage thresholds (statements, branches, functions, lines).
- **TODO:** Write unit tests in `src/test/`, run `pnpm coverage` to verify all thresholds pass, and confirm `CI / check` is green.

## 2026-12-20 — Feature 9: End-to-end tests (Playwright)

- **Did:** Finalized the Playwright E2E test suite in `e2e/` covering all critical user journeys against the production build (`pnpm build && pnpm preview`): catalog startup, URL-synced pagination, opening and closing the detail dossier panel (`<Outlet />`), search resetting to page 1, About navigation, and 404 fallback behavior.
- **Options considered:**
  - _Network handling in E2E:_ **(A)** `page.route('**/api/character**', ...)` with deterministic mock payloads vs **(B)** hitting the live Rick & Morty API over the internet.
  - _Target server:_ **(A)** built production bundle (`vite preview` via Playwright `webServer`) vs **(B)** dev server (`vite`).
  - _Spec structure:_ **(A)** replacing the template smoke test in `e2e/example.spec.ts` with comprehensive user-journey specs vs **(B)** keeping a separate smoke file alongside multiple spec files.
- **Decision & justification:**
  - _Network:_ `page.route` interception (A) — eliminates external network flakiness and rate-limit failures in CI while verifying real browser fetch requests, URL updates, and DOM rendering end-to-end.
  - _Target server:_ built production bundle (`tsc --noEmit && vite build` + `vite preview`, A) — directly fulfills the task requirement to test the built app headlessly and verifies SPA routing fallback on direct routes like `/non-existent-portal`.
  - _Spec structure:_ expanded `e2e/example.spec.ts` (A) into focused user-journey tests (catalog/pagination/detail/search/about flow + 404 flow) to stay within `oxlint` `max-lines-per-function` limits.
- **Concepts explained:** E2E testing against a production build (`vite preview`) vs dev server; intercepting network traffic in Playwright with `page.route`; verifying URL state (`toHaveURL`) and user-visible accessibility roles (`getByRole`) across full browser navigation; headless CI execution.
- **TODO:** Verify `pnpm e2e` passes locally and in GitHub Actions (`CI / e2e`) across the final PR commit.
