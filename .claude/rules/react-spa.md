---
name: react-spa
description: React 19 client-side SPA conventions — components, hooks, state boundaries, React Router v7, TanStack Query, Zustand, VITE_ env-var safety, and React Compiler implications.
---

# React 19 client-side SPA conventions

Apply these rules to every file under `src/`. This is a pure client-side SPA — there is **no SSR, no Server Components, no Server Actions, no edge runtime**. Every byte ships to the browser.

## React 19 + React Compiler

- The compiler is enabled in `vite.config.ts` via `babel-plugin-react-compiler`. **Do not** add manual `useMemo` / `useCallback` / `React.memo` unless profiling shows a real win — the compiler memoizes hot paths automatically and adding manual memoization actively gets in its way.
- Prefer `use()` for resource-like reads (promises, contexts) inside Suspense boundaries over `useEffect`-then-`setState` patterns.
- `useId()` for any input/label pairing instead of hand-rolled counters.
- The `ref` is now a regular prop on function components (no `forwardRef` wrapper needed in most cases).
- Async `useActionState` is the standard pattern for form submission state — pair it with React Hook Form only when validation needs Zod schemas.

## Components

- Function components only. **Never** `React.FC` (kills generics and adds implicit `children`).
- One component per file when the file is non-trivial; co-locate tiny presentational helpers inside their parent file.
- Default export when the file is single-purpose (`src/pages/home.tsx`); named export otherwise.
- Props interface lives in the same file. Suffix `Props` (e.g., `type ButtonProps = {…}`).
- Server-only modules don't exist here — every import lands in the bundle. Mind the bundle when adding heavy libraries.

## Custom hooks

- `use*` prefix is mandatory (React lint enforces).
- One responsibility per hook. If a hook returns more than 4 values, split it or return an object.
- Return shape: tuple `[state, actions]` for two-value pairs, object for richer surfaces. Be consistent inside a hook family.
- Hooks that touch `window`, `document`, `navigator`, or `localStorage` must lazy-access those inside event handlers or `useEffect`, never during render — keeps the hook test-safe under jsdom and any future SSR adoption.

## State boundary (in priority order)

| Priority | Use it for                                                        | Tool                                       |
| -------- | ----------------------------------------------------------------- | ------------------------------------------ |
| 1        | Filters, sort, pagination, current tab, search query              | URL search params (`useSearchParams`)      |
| 2        | Anything that came from the server                                | TanStack Query (`useQuery`, `useMutation`) |
| 3        | Cross-feature client-only state (auth user cache, cart, UI theme) | Zustand (`create((set) => …)`)             |
| 4        | Component-local UI state                                          | `useState` / `useReducer`                  |

Rules:

- **Never** duplicate server state into a client store. Query is the source of truth — read it, do not mirror it.
- **Never** put list filters into `useState` if they should survive a reload — they belong in the URL.
- **Never** prop-drill more than 2 levels. Lift to context or a Zustand store.

## React Router v7 (data router)

- Routing lives in `src/router.tsx` using `createBrowserRouter`. Routes are **lazy-imported** with `React.lazy` + `<Suspense fallback={…}>` at the route element level.
- Use `loader` for prefetch-at-navigation reads when the data must be ready before the route paints. Otherwise let TanStack Query own the fetch inside the component.
- Use `errorElement` (or a route-level `<ErrorBoundary>`) per top-level route — never let an unhandled render error blank the whole app.
- Navigation: `<Link to=…>` for in-app, `<a href=…>` for external. Use `useNavigate()` only for imperative redirects after side effects.
- Search params: `useSearchParams()` returns a tuple; treat the first element as immutable and always copy before mutating.

## Data fetching (TanStack Query)

- One query key array per query, **always** starting with the domain: `['users', userId]`, `['posts', { tag, page }]`. Never key with a serialized string.
- Hooks named `useXyzQuery` / `useXyzMutation`. Co-locate in `src/api/<domain>.ts` or `src/hooks/use-xyz.ts`.
- Mutations always declare `onSuccess: () => queryClient.invalidateQueries({ queryKey: [...] })` for the affected lists. Optimistic updates use `onMutate` + `onError` rollback.
- Default `staleTime` is 30 s (see `src/lib/query-client.ts`); override per query when the data is more or less volatile.
- Never `fetch()` inside `useEffect` — that's what TanStack Query is for.

## Global client state (Zustand)

- One store per domain (`useAuthStore`, `useCartStore`, `useThemeStore`). When a store crosses ~100 lines, split into slices.
- Stores expose actions, not setters: `incrementCount()` not `setCount(c + 1)`. Keeps mutations atomic and testable.
- Persist with `zustand/middleware/persist` only when survival across reloads is a real requirement. Default to ephemeral.
- For computed values, use selector functions in the component, not derived state inside the store.

## Forms

- React Hook Form + Zod once forms get past trivial. For one-input flows, plain `<form onSubmit={…}>` + `FormData` is fine.
- Validate on `onBlur` for fields, `onSubmit` for the whole form. Never alert(), always inline error messages tied via `aria-describedby`.

## Styling (Tailwind v4)

- Tailwind via the Vite plugin (`@tailwindcss/vite`). Design tokens go in `@theme {}` blocks inside `src/styles/global.css`, not in `tailwind.config.ts`.
- Conditional classes: `cn()` from `@/lib/cn` (clsx + tailwind-merge). Never string-concatenate classes by hand.
- Component classes live in the component. No separate `.module.css` files unless an actual cascade problem forces it.
- Honor `prefers-reduced-motion` globally (already wired in `global.css`).

## Path alias

- `@/*` → `./src/*`. **Never** `../../`. Configured in `vite.config.ts` AND `tsconfig.json` — keep both in sync.

## Environment variables

- **`VITE_*` is shipped to the browser.** Public only, never secrets. The `pre:edit-write:vite-public-env-guard` hook in `.claude/settings.json` will block Write/Edit calls that try to put a secret-shaped value behind a `VITE_*` prefix.
- Access via `import.meta.env.VITE_…`, but go through the typed `env` object in `src/env.ts` so missing vars fail fast at startup.
- Non-prefixed env vars are available only at build time / to Node scripts. In a pure SPA they cannot carry runtime secrets.

## Code splitting

- Route-level: `React.lazy(() => import('@/pages/xyz'))` wrapped in `<Suspense>` at the route's `element`.
- Component-level: lazy-load heavy libraries (charting, rich text, 3D, markdown rendering) on demand inside the component that needs them.
- Vite emits separate chunks automatically — verify with `bun run build` and check `dist/assets/*.js` sizes against `web/performance.md` budgets.

## Testing

- Unit + hook: Vitest + `@testing-library/react`. Test files: co-located `*.test.ts` / `*.test.tsx`.
- E2E: Playwright in `tests/e2e/`. Reuse the dev server (`bun dev`) — `playwright.config.ts` is wired for this.
- For components, test behavior (what the user sees / does), not internal state. For hooks, render in a small probe component and assert outputs.

## Anti-patterns

- ❌ `useEffect` for data fetching — use TanStack Query.
- ❌ `useState` for filters/pagination — use URL search params.
- ❌ `useState` for server data — query owns it.
- ❌ Prop drilling past 2 levels — context or store.
- ❌ Manual `useMemo` / `useCallback` everywhere — the compiler does this.
- ❌ `React.FC` — drops generics, adds implicit `children`.
- ❌ Putting a secret behind `VITE_*` — it ships to every visitor.
- ❌ `<img>` without explicit `width` / `height` — causes CLS.
- ❌ Direct `fetch()` for app data — use the query layer.
- ❌ `localStorage.getItem()` during render — read in `useEffect` / event handlers only.
- ❌ Disabling React Strict Mode to silence a real bug.
