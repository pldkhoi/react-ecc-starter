# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.3.0] - 2026-05-17

### Added — UI + Forms + Theme

- 11 shadcn-pattern primitives built on Radix UI + cva, owned in-repo (no shadcn CLI dependency): Button, Input, Label, Textarea, Card, Dialog, DropdownMenu, Separator, Skeleton, Toast/Toaster, Form
- Tailwind v4 theme tokens (light/dark) under `@theme inline` in `src/styles/global.css` + `tailwindcss-animate` plugin
- `ThemeProvider` with `localStorage` persist + system-preference detection + ThemeToggle dropdown
- `AppLayout` with sticky Header + Footer, switched router to parent-layout pattern with index/contact/\* children
- `/contact` page demonstrating React Hook Form + Zod with toast on submit
- `useTheme` + `useMediaQuery` hooks with unit tests

### Added — Auth + HTTP client + Posts CRUD

- `ApiError` class with status / code / payload + `isApiError` narrowing
- Typed fetch wrapper (`src/lib/http-client.ts`) with Zod schema validation, automatic `Authorization` injection, `skipAuth` override, abortable signals
- Zustand `useAuthStore` with `localStorage` persist, `hydrate()` session check, `login` / `logout` actions
- `ProtectedRoute` + `/login` (LoginForm) + `/dashboard` pages
- Posts domain: typed API (list / get / create / update / delete), TanStack Query hooks with optimistic updates + rollback on update/delete
- `PostList` + `PostForm` + `PostCard` components
- MSW handlers for `/auth/*` and `/posts/*`; worker chunk tree-shaken from production builds
- `VITE_USE_MOCKS` env flag (defaults to `true` in dev, `false` in prod)

### Added — ErrorBoundary + i18n + a11y

- `react-error-boundary` at root with dev/prod-aware fallback
- `RouteErrorBoundary` wired to React Router `errorElement`
- `react-i18next` + `i18next-browser-languagedetector` with en + vi locales, type-safe keys via module augmentation
- `LanguageToggle` in Header
- `SkipLink` rendered at the top of the tree (targets `<main id="main-content">`)
- Localized chrome (Header, Footer, ThemeToggle, route fallback, ProtectedRoute loading state)

### Added — DX + Docs + Deploy

- Husky 9 + lint-staged + commitlint (conventional commits enforced on commit-msg)
- `.editorconfig`, `.nvmrc`, `.node-version`, `.vscode/{extensions,settings}.json` (recommended extensions + workspace settings)
- GitHub: PR template, issue templates (bug + feature + config), `dependabot.yml` (npm weekly + grouped, github-actions weekly)
- `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`
- `docs/architecture.md`, `docs/deployment.md`, `docs/adr/` (4 ADRs), `docs/recipes/` (add-page, add-endpoint, add-primitive)
- `vercel.json` + `netlify.toml` with SPA rewrites, security headers, immutable cache for hashed assets
- README badges (CI, license, Bun, React, Vite, TypeScript, PRs welcome) + Roadmap section
- CI workflow: added format check, coverage upload artifact, build artifact upload, E2E job (PR-only)
- Vitest test env injection (`VITE_APP_NAME` / `VITE_API_URL`) so unit tests run without `.env.local`

### Changed

- `vitest.config.ts` coverage `exclude` list updated to exclude UI primitives, layout, pages, API thin wrappers, mutation/query hooks, type definitions, MSW handlers, i18n init — covered by E2E
- ESLint `ignores` list extended to skip the MSW-generated `public/mockServiceWorker.js`

## [0.2.0] - 2026-05-17

### Added

- MIT `LICENSE`
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) — lint + type-check + test + build + security:scan on push and pull requests

### Changed

- Documentation portability — replaced hardcoded `/Users/dk/...` paths with a `git clone` + `export ECC=~/everything-claude-code` pattern across `CLAUDE.md`, `AGENTS.md`, `README.md`, and `.claude/README.md`
- Corrected ECC repository URL to `https://github.com/affaan-m/everything-claude-code` and plugin marketplace slug to `affaan-m/everything-claude-code`

## [0.1.0] - 2026-05-16

### Added

- Initial scaffold: Vite 6 + React 19.2 + TypeScript 5.9 strict + Bun 1.3
- React Compiler via `babel-plugin-react-compiler` in the Vite React plugin config
- React Router v7 with lazy-loaded routes and `<Suspense>` fallback
- TanStack Query v5 with a shared `QueryClient` (30 s `staleTime`, 1 retry, no refetch-on-focus)
- Zustand v5 with a sample `useCounterStore` demonstrating the action-not-setter pattern
- Tailwind CSS v4 via `@tailwindcss/vite`, design tokens in `@theme {}` blocks
- Vitest 2 + Testing Library + jsdom with 80 % coverage thresholds
- Playwright 1.49 config (specs to be added by feature work)
- ESLint 9 flat config wiring `typescript-eslint`, `react-hooks`, `react-refresh`, and `jsx-a11y`
- Prettier 3 config
- `src/env.ts` typed `import.meta.env` wrapper with startup-time validation
- `.claude/` plugin tree:
  - 11 specialist subagents (full ECC roster minus `database-reviewer`)
  - 15 slash commands (13 ECC commands + new `/tdd` and `/a11y-architect` shortcuts)
  - 11 reusable skills (Next.js-only `nextjs-turbopack` and `prisma-patterns` excluded)
  - layered rules: `common/` + `typescript/` + `web/` + new `react-spa.md`
  - `pre:edit-write:vite-public-env-guard` hook that blocks secret-shaped values behind `VITE_*` env vars
  - `settings.json` with Vite/Vitest/Playwright permissions and the guard hook wired
- `CLAUDE.md`, `AGENTS.md`, `README.md` adapted from `nextjs-ecc-starter` for a client-only SPA
- `.env.example`, `.gitignore`, `.mcp.json` for the standard ECC MCP server set (context7, playwright, github)
- AgentShield (`ecc-agentshield`) wired via `bun run security:scan` / `security:fix`
