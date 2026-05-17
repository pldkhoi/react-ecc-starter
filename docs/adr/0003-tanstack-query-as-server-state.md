# 3. TanStack Query owns server state; Zustand owns client state

- Status: Accepted
- Date: 2026-05-17

## Context

The most common state-management mistake in React SPAs is conflating two distinct concerns:

- **Server state** — cached snapshots of remote data with their own loading / error / stale lifecycle
- **Client state** — UI-only state the server doesn't know about (theme, cart, "is sidebar open")

Putting server state into a Redux/Zustand store leads to manual cache invalidation, stale-data bugs, and duplicated source-of-truth. Putting client state into TanStack Query is awkward — `useQuery` for `isSidebarOpen` is overkill.

## Decision

Apply a strict state boundary, in priority order:

| Priority | State kind                                     | Tool                      |
| -------- | ---------------------------------------------- | ------------------------- |
| 1        | URL-shareable state (filters, sort, page, tab) | `useSearchParams`         |
| 2        | Server data                                    | TanStack Query            |
| 3        | Cross-feature client state (auth, theme, cart) | Zustand                   |
| 4        | Component-local UI state                       | `useState` / `useReducer` |

Rules:

- **Never** duplicate server state into a Zustand store
- **Never** put filters / pagination into `useState` if they should survive a reload
- Mutations always invalidate the affected list queries in `onSuccess`
- Optimistic updates use `onMutate` snapshot + `onError` rollback + `onSettled` invalidate

## Consequences

- **Positive**: clear ownership; no cache-invalidation rituals; URL state is shareable by default; tests are simpler because each store has one responsibility.
- **Negative**: contributors moving from a Redux background need to unlearn "one global store" instincts.
- **Neutral**: the rule is enforced socially (code review + ADR) rather than mechanically; the patterns are documented in `.claude/rules/react-spa.md`.
