# Decision log — Mini-shop (Task 3)

## 2026-12-25 — State library choice

- **Did:** Chose the global state management library for Task 3.
- **Options considered:** Redux Toolkit vs Zustand; criteria: structure vs boilerplate, selective subscriptions, immutability model, persistence middleware, testing/resetting the store between tests; reminder that the choice pairs with the query library in Task 4 (Redux → RTK Query, Zustand → TanStack Query). Reading: `docs/state-management.md` → _Theory_ and _Questions to weigh_.
- **Decision & justification:** Zustand — simpler, faster, and less code for a small project.
- **Concepts explained:** selective subscriptions, immutability, persistence approach in Zustand.
- **TODO:** Decide store shape / slices (cart items, quantities, derived totals).

## 2026-12-25 — Store shape / slices

- **Did:** Decided what lives in the Zustand store and the shape of a cart item.
- **Options considered:** (1) only cart (client state) in the store, products (server data) kept locally in component/hook; (2) both products and cart in the store. Cart item shape: `{ id, quantity }` vs a copy of product data `{ id, title, price, image, quantity }`. Derived vs stored: item count, total, per-item quantity. Criteria: server vs client separation, duplication, testability, Task 4 pairing. Reading: `docs/state-management.md` → Zustand store shape / selectors / derived state.
- **Decision & justification:** Option 1 — only cart in the store; products stay as server data locally. Justification (student's words): "to separate server state from client state; to make the data easier to use later, it is better to keep a copy in client state for passing data around". Cart item stores a copy of the product data (not just id+quantity) so the cart can render without re-fetching.
- **Concepts explained:** server vs client state; copying product data into the cart vs storing only id+quantity; derived state (item count, total) computed via selectors rather than stored.
- **TODO:** Define selectors (selectItemCount, selectTotal, selectItemQuantity) and confirm derived-vs-stored for totals.

## 2026-12-25 — Store shape: selectors & cart UI surfaces

- **Did:** Confirmed derived vs stored values, the selector list, and the cart UI surfaces.
- **Options considered:** Derived (count, total, per-item quantity) computed via selectors vs stored in the store. Cart UI: flyout panel only vs page only vs both. Criteria: duplication/sync risk, testability, task requirement (Feature 4: cart summary/flyout persists across navigation), simplicity.
- **Decision & justification:** Derived values are NOT stored — computed by selectors. Justification (student's words): "it would clutter the store, and it is not state when it can be computed"; storing total separately risks it not updating when quantity changes. Selectors: `selectItemCount` (total units, header counter), `selectTotal` (money total, flyout/page), `selectCartItems` (list in flyout/page), `selectItemQuantity(id)` (quantity of a specific item, cart row). Cart UI: both a flyout for quick view and a `/cart` page for full view — the task does not forbid the page and it adds no conflict with Feature 4.
- **Concepts explained:** derived vs stored state; why manually syncing a stored total is error-prone; primitive selectors and selective re-renders in Zustand; flyout vs cart page as two surfaces over the same store.
- **TODO:** Decide Context vs store (theme vs cart) and the Context-vs-store rationale (Feature 6).

## 2026-12-25 — Context vs store (theme vs cart) + rationale (Feature 6)

- **Did:** Decided what goes in React Context vs the Zustand store, and drafted the written rationale for Feature 6.
- **Options considered:** Theme in Context vs store; cart in store vs Context. Criteria: how often the value changes, how many components read it, and the key fact that Context has no selective subscription (every consumer re-renders on any value change). Reading: `docs/context-api.md` → _Understanding Context API_.
- **Decision & justification:** Theme → Context; cart → Zustand store. Rationale (student's words): theme changes rarely but is needed by many components, so Context is convenient — re-rendering all consumers on a rare change is fine; the cart changes often, so re-rendering every consumer each time is pointless — the store's selective subscription lets only the relevant components update ("work with the cart specifically").
- **Concepts explained:** Context has no selective subscription — all consumers re-render on any value change; store selectors give selective subscriptions; prop drilling vs cross-cutting concerns; why "how often it changes" + "no selective subscription" is the decisive pair.
- **TODO:** Decide cart persistence approach (Feature 7); implement store + Context.

## 2026-12-25 — Cart persistence (Feature 7)

- **Did:** Chose the approach for persisting the cart to `localStorage` across reloads.
- **Options considered:** Zustand `persist` middleware vs a custom hook / `store.subscribe` + `localStorage`. Criteria: where the sync logic lives, rehydration on load, testability, amount of code vs explicitness. Reading: `docs/state-management.md` → Zustand persistence.
- **Decision & justification:** Custom hook / store subscription — the student wants more control and easier testing of her own code; it is easier for her to explain her own subscription to the store than the middleware's behavior.
- **Concepts explained:** where sync logic lives in each approach; rehydration on load; how a store subscription writes to `localStorage`; why resetting `localStorage` between tests matters.
- **TODO:** Implement the cart store with the persistence subscription; reset logic for tests.

## 2026-12-25 — Router choice

- **Did:** Decided whether to use a router and which one.
- **Options considered:** React Router vs TanStack Router vs no router. Criteria: what Feature 4 ("cart summary persists across navigation") actually requires; setup cost vs what the student already knows from the Routing task (Task 2); fit with the rest of the stack. Reading: `docs/router.md`.
- **Decision & justification:** Router needed — the app has a catalog page and a separate cart page (`/cart`); React Router is already known from Task 2. Justification (student's words): "router is needed because there will be a main catalog page and then the cart".
- **Concepts explained:** routing for multi-page SPA; why a separate `/cart` route needs a router; React Router as a familiar choice.
- **TODO:** Define routes (catalog, cart) and the layout; set up router.

## 2026-12-25 — Product source & product/cart item shape

- **Did:** Chose the product data source and the product / cart item shape.
- **Options considered:** FakeStore API vs local products data (`products.json`). Criteria: task suggestion, realism of fetching, stability in tests/CI, ease of mocking. Reading: `docs/TASK.md` → _What you'll build_ (FakeStore API or local `products.json`).
- **Decision & justification:** FakeStore API — the task suggests it and it gives realistic fetch behavior.
- **Concepts explained:** server data vs client state; why products stay out of the global store; which product fields the cart needs (`id`, `title`, `price`, `image`, `quantity`).
- **TODO:** Define `CartItem` (`{ id, title, price, image, quantity }`), store state, actions, and the product-fetch hook.
