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
