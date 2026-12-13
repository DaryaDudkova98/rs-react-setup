# Decision log — Weather Dashboard (Task 1)

## 2026-12-13 - Project setup

- **Did:** Add the `typescript/ban-ts-comment` rule to `.oxlintrc.json` and forbid `@ts-ignore`.
- **Options considered:** Forbid only `@ts-ignore` or all TypeScript directives; also considered banning `any`. Compared the task's specific requirements with the need to keep other directives available (`@ts-expect-error`, etc.).
- **Decision & justification:** Forbid only `@ts-ignore` because the task explicitly requires it; leave the other directives available so legitimate cases are not blocked.
- **TODO:** Verify that the rule actually flags `@ts-ignore` when the linter runs.

## 2026-12-13 — Search structure and state access

- **Did:** Recorded the planned search-page composition and state-sharing approach before implementation.
- **Options considered:** A page composing the form and results directly, or a search widget containing both; a combined form or separate controls; props or Context for passing state. Compared component boundaries, nesting, and which components read the state. See docs/TASK.md → Feature 2 / Technical Requirements and docs/hooks.md → Basic Hooks (useState, useContext).
- **Decision & justification:** Use a search widget containing the form and results, with separate controls inside the form. Pass the `units` state through Context because it travels through several layers from the page to the selector, so props do not need to be threaded through intermediate components. `createContext` is created once, the Provider in `SearchPage` supplies `units`/`setUnits`, and `UnitsSelector` reads them via `useContext`. `citySearch` is not covered in this entry.
- **Concepts explained:** Context can provide state to nested consumers without passing props through each intermediate component.
- **TODO:** Build the search-page layout: the search area (city input, units selector, Search button) and the results area; connect the units selector to `units` through Context.

## 2026-12-13 — Choosing the folder structure

- **Did:** Recorded the planned source layout before creating folders.
- **Options considered:** A flat `src/components/` or the layered `app/pages/widgets/features/entities/shared`. Compared alignment with the recorded search-widget and context decisions and future Features 4–6.
- **Decision & justification:** Use the layered structure because the search widget, saved-locations context, and `useLocalStorage` hook already require separate layers; a flat folder would need to be reorganized later.
- **TODO:** Create the folders and migrate `App.tsx`.

## 2026-12-13 — Implementing the search layout and controlled inputs

- **Did:** Built the search-page layout with a 80/20 split between the results and saved locations. Extracted `SearchBar`, `WeatherResults`, and `SavedLocations` into separate feature components. Added controlled `city` and `units` states in `SearchPage` and shared them via `SearchContext` using `useContext`. The input clear button works.
- **Options considered:** Keep state local to `SearchBar` or lift it to `SearchPage` and share via Context. Placed the state in `SearchPage` because both the search submission (Feature 3) and the saved-locations logic (Feature 4) will need access to the selected city and units.
- **Decision & justification:** Used `useState` and a custom Context (`SearchContext`) to avoid prop drilling and align with the previously planned architecture.
- **TODO:** Fetch weather data on form submit using the selected city and units (Feature 3).

## 2026-12-13 — Implementing API integration, loading, and error states

- **Did:** Added `geocodeCity` and `fetchWeather` functions in `shared/api`. Connected the search form to fetch weather data on submit. Added `weather`, `isLoading`, and `error` states to `SearchPage` and shared them via Context. The UI now displays real weather data with dynamic icons from the Meteocons repository. Added a loader animation and a user-friendly error message for failed requests.
- **Options considered:** Use `fetch` directly with `AbortController` (as planned) vs. a data-fetching library like React Query. Stuck with native `fetch` to keep dependencies minimal and focus on React fundamentals.
- **Decision & justification:** Search is triggered strictly on form submit. A custom `isLoading` state was used with a timer to prevent loader flickering. Error states are caught and displayed visibly while keeping the console clean.
- **TODO:** Implement saved locations (Feature 4) using `useReducer`.

## 2026-12-13 — Implementing saved locations (Feature 4)

- **Did:** Implemented `savedLocationsReducer` with actions for adding, removing, and refetching locations. Created `SavedLocationsContext` using `useReducer` to manage the list. Added the "Save" button in `CurrentWeather` and per-location "Refetch" and "Remove" buttons in the UI. The list displays real data and handles duplicates by coordinates.
- **Options considered:** Use `useState` or `useReducer`. Chose `useReducer` (as planned) because the saved list has complex state transitions (idle → loading → success/error per item) that are cleaner to express with pure actions.
- **Decision & justification:** Used a custom context (`SavedLocationsProvider`) to avoid prop drilling. The reducer checks for duplicates by comparing coordinates, preventing the same location from being added twice.
- **Next steps (Features 5 & 6):** Wrap refetch requests in `useEffect` with `AbortController` cleanup, and add persistence via the `useLocalStorage` hook.

## 2026-12-13 — Implementing persistence with useLocalStorage (Feature 5)

- **Did:** Created a custom `useLocalStorage` hook that wraps `useReducer` to lazily initialize state from `localStorage` and sync it back on every change. Connected the hook to `SavedLocationsProvider` so the saved locations list persists across page reloads.
- **Options considered:** A state-like `[value, setValue]` API vs. a reducer-like `[state, dispatch]` API. Chose the reducer-like API to preserve the existing `useReducer` flow in `SavedLocationsContext` without rewriting it.
- **Decision & justification:** Implemented persistence as a reusable hook rather than inline logic, satisfying the task requirement. Used the lazy initializer argument of `useReducer` to read from storage only once on mount, avoiding unnecessary reads.
- **TODO:** Implement `useEffect` with `AbortController` for per-item refetch cleanup (Feature 6).

## 2026-12-13 — Implementing refetch with useEffect and AbortController (Feature 6)

- **Did:** Extracted the saved location UI into a new `SavedLocationCard` component. Moved the refetch logic from an event handler into a `useEffect` that watches the item's `status`. Added an `AbortController` to cancel the fetch request when the component unmounts or the status changes.
- **Options considered:** Handle the fetch directly inside an `onClick` handler vs. a `useEffect` driven by the reducer's state. Chose `useEffect` because it provides a clean cleanup mechanism (aborting the request) and decouples the fetching logic from the UI event.
- **Decision & justification:** Used `useEffect` with a dependency array of the location's data and status. The cleanup function calls `controller.abort()`, preventing state updates on unmounted components and canceling stale requests, which satisfies the task requirement for effect cleanup.
- **TODO:** Write unit tests for the reducer, hooks, and components (Feature 8). Add the Error Boundary (Feature 7).

## 2026-12-13 — Implementing Error Boundary (Feature 7)

- **Did:** Created a class-based `ErrorBoundary` component with `getDerivedStateFromError` and `componentDidCatch`. Added a custom `ErrorFallback` UI with a Retry button. Wrapped the `SearchPage` in the boundary to isolate failures. Temporarily added an `ErrorTrigger` button to verify the fallback and recovery flow.
- **Options considered:** Wrap the entire `App` or individual widgets. Chose to wrap the page (and later individual widgets as planned) so the Header and Footer remain interactive if a child throws.
- **Decision & justification:** Used the standard React class lifecycle methods. Implemented a controlled `handleReset` method to allow users to recover from the error without reloading the page. The fallback UI is styled to match the application's design.
- **TODO:** Write unit tests for the reducer, hooks, and components (Feature 8).

## 2026-12-13 — Implementing unit tests (Feature 8)

- **Did:** Added Vitest + React Testing Library tests for the reducer, custom hook, API client, and key components (SearchBar, CurrentWeather, SavedLocationCard, ErrorBoundary). Mocked external API calls to ensure test isolation. Achieved 82.89% statement coverage, surpassing the required 80%.
- **Options considered:** Test implementation details vs. user-visible behavior. Chose behavior-driven tests (e.g., checking if a button calls `dispatch`, verifying that the weather renders after a state update).
- **Decision & justification:** Used `vitest` mocks for `fetch` and custom hooks to isolate component logic. Focused on covering pure functions (reducer, API, utils) and complex UI interactions (refetch, error fallback).
- **TODO:** None. The project is fully complete and ready for review.

## 2026-12-13 — Final code cleanup

- **Did:** Ran Prettier to format all files. Fixed all `typescript(no-explicit-any)` errors in tests by replacing `as any` with `vi.mocked` and proper return types. Resolved `require-unicode-regexp` warnings by adding the `u` flag to regular expressions.
- **Decision & justification:** Ensuring the codebase passes `oxlint` with 0 errors is crucial for the final review. This avoids point deductions for using `any` or `ts-ignore`.
- **TODO:** Deploy the app and add the link to the PR.