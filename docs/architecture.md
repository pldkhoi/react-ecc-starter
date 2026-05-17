# Architecture

A high-level map of how the pieces fit together. For decisions and trade-offs, see [docs/adr/](./adr/).

## Bird's-eye view

```
┌─────────────────────────────────────────────────────────────────┐
│                     Browser (pure SPA)                           │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │  React 19    │  │ Tailwind v4  │  │  TanStack Query v5   │   │
│  │  + Compiler  │  │ + shadcn/ui  │  │  (server state)      │   │
│  └──────┬───────┘  └──────────────┘  └──────────┬───────────┘   │
│         │                                       │                │
│         ▼                                       ▼                │
│  ┌────────────────────────┐         ┌───────────────────────┐   │
│  │  React Router v7       │◄───────►│   src/lib/http-client │   │
│  │  (data router, lazy)   │         │   (typed fetch)       │   │
│  └────────┬───────────────┘         └──────────┬────────────┘   │
│           │                                    │                 │
│           ▼                                    ▼                 │
│  ┌──────────────────┐               ┌──────────────────────┐   │
│  │  Zustand stores  │               │  MSW (dev only)      │   │
│  │  (auth, counter) │               │  /api/* handlers     │   │
│  └──────────────────┘               └──────────┬───────────┘   │
└─────────────────────────────────────────────────┼───────────────┘
                                                  │
                                                  ▼
                                          [ your backend ]
```

## Folder layout

```
src/
├── main.tsx              entry — wires providers, bootstraps MSW + auth hydration
├── router.tsx            React Router v7 routes (lazy + Suspense + errorElement)
├── env.ts                typed import.meta.env wrapper with startup validation
│
├── pages/                route components (one file per route, default export)
│   ├── home.tsx
│   ├── contact.tsx
│   ├── login.tsx
│   ├── dashboard.tsx
│   ├── not-found.tsx
│   └── posts/{list,detail,new}.tsx
│
├── components/
│   ├── ui/               shadcn-pattern primitives (Button, Card, Dialog, …)
│   ├── layout/           AppLayout, Header, Footer, Theme + Language toggles
│   ├── theme/            ThemeProvider context
│   ├── auth/             ProtectedRoute, LoginForm
│   ├── posts/            PostList, PostForm, PostCard
│   ├── error/            Root + Route error boundaries
│   └── a11y/             SkipLink
│
├── hooks/                custom hooks (use* prefix, one responsibility each)
├── stores/               Zustand stores — one domain per file
├── api/                  typed API wrappers — pure functions calling httpClient
├── lib/                  http-client, api-error, query-client, cn, i18n
├── types/                shared types + Zod schemas
├── locales/{en,vi}/      i18n JSON resources (values localized, keys English)
├── mocks/                MSW handlers + worker setup (dev only, tree-shaken in prod)
└── styles/global.css     Tailwind v4 entry + @theme tokens + focus styles

tests/e2e/                Playwright specs
public/                   static assets + MSW service worker
```

## Data flow: a typical authenticated request

```
Component (e.g. PostList)
    └─► usePostsQuery()  ──► TanStack Query cache (hit? return; miss? continue)
            └─► listPosts()  ──► request('/posts', { schema: postListSchema })
                    └─► fetch(`${env.apiUrl}/posts`, {
                              headers: { Authorization: `Bearer ${authStore.token}` }
                          })
                              ├─► 2xx ──► JSON ──► postListSchema.parse() ──► Post[]
                              └─► !ok ──► throw ApiError({ status, payload })
                                      └─► query.isError ──► <PostList /> shows retry UI
                                      └─► 5xx ──► throwOnError ──► RouteErrorBoundary
```

## State ownership (in priority order)

| State kind                               | Tool              | Example                         |
| ---------------------------------------- | ----------------- | ------------------------------- |
| URL-shareable (filters, sort, page, tab) | `useSearchParams` | `?tag=ai&page=2`                |
| Server data                              | TanStack Query    | `usePostsQuery()`               |
| Cross-feature client state               | Zustand           | `useAuthStore`, `useThemeStore` |
| Component-local UI state                 | `useState`        | `isOpen` for a Dialog           |

See [ADR-0003](./adr/0003-tanstack-query-as-server-state.md) for the rules.

## Error handling

Three layers:

1. **`ApiError`** thrown by `http-client` on non-2xx — typed, narrowable, carries status + payload
2. **`RouteErrorBoundary`** wired to React Router `errorElement` — per-route fallback so one bad route doesn't blank the app
3. **`RootErrorBoundary`** from `react-error-boundary` — catches anything that escapes (provider errors, render-time crashes outside the router)

`queryClient` is configured with `throwOnError: (error) => isApiError(error) && error.isServerError`, so 5xx errors propagate to the nearest boundary while 4xx errors stay local and let the component show inline retry UI.

## Security

- **No secrets ship to the browser.** `VITE_*` variables are public by definition. The `pre:edit-write:vite-public-env-guard` hook in `.claude/settings.json` blocks accidental leaks.
- **AgentShield** scans `.claude/` and the repo for prompt injection, dangerous tool grants, and secret patterns (`bun run security:scan`).
- **Headers**: see `vercel.json` / `netlify.toml` — HSTS, CSP-friendly defaults, no-sniff, no-frame, restrictive Permissions-Policy.
- **Auth**: tokens persisted via Zustand `persist` middleware (`localStorage`). `hydrate()` revalidates against `/auth/me` on boot and clears the session on 401.

## Code splitting

- **Routes** lazy-loaded via `React.lazy(() => import('@/pages/…'))`.
- **MSW worker** dynamic-imported only when `import.meta.env.DEV && env.useMocks`, so the chunk is tree-shaken from production builds.
- **Heavy libraries** (charts, rich text, 3D, markdown rendering) should be lazy-loaded inside the component that needs them.

## Testing pyramid

```
       ┌──────────────────┐
       │   Playwright     │   critical user flows, both light + dark themes
       │     (E2E)        │   visual regression on key breakpoints
       └──────────────────┘
       ┌──────────────────┐
       │   Vitest         │   stores, hooks, http-client, api-error
       │   (unit + hook)  │   coverage threshold ≥ 80%
       └──────────────────┘
       ┌──────────────────┐
       │   TypeScript     │   compile-time guarantees, strict mode
       │   (type-check)   │   verbatimModuleSyntax, no any
       └──────────────────┘
```
