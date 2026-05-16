# react-ecc-starter

A client-side React 19 + Vite + TypeScript SPA starter wired with a curated subset of [Everything Claude Code (ECC)](https://github.com/affaan-m/everything-claude-code) — 11 specialist subagents, 15 slash commands, 11 skills, layered coding rules, and a `VITE_*` secret-guard hook.

## Stack

- Vite 6 + React 19.2 (React Compiler on) + TypeScript 5.9 strict
- React Router v7 (data router, lazy routes)
- TanStack Query v5 + Zustand v5
- Tailwind CSS v4 (via `@tailwindcss/vite`, tokens in `@theme {}`)
- Vitest 2 + Testing Library + jsdom (unit + hooks)
- Playwright 1.49 (E2E)
- ESLint 9 flat config + `react-hooks` + `jsx-a11y` + `typescript-eslint`
- Prettier 3
- Bun 1.3 (runtime + package manager)
- AgentShield 1.4 (`ecc-agentshield`)

## Quickstart

```bash
bun install
cp .env.example .env.local        # fill in VITE_API_URL etc.
bun dev                            # http://localhost:5173
```

## Scripts

| Command | Purpose |
|---|---|
| `bun dev` | Vite dev server with HMR (`:5173`) |
| `bun run build` | type-check + production build to `dist/` |
| `bun run preview` | serve `dist/` on `:4173` |
| `bun run type-check` | `tsc --noEmit` |
| `bun run lint` / `lint:fix` | ESLint flat config |
| `bun run test` / `test:watch` / `test:coverage` | Vitest (80% coverage threshold) |
| `bun run test:e2e` | Playwright (run `bunx playwright install` once first) |
| `bun run format` | Prettier on the repo |
| `bun run security:scan` / `security:fix` | AgentShield |

## Project structure

```
src/
├── main.tsx               entrypoint (QueryClientProvider + RouterProvider)
├── router.tsx             React Router v7 routes (lazy + Suspense)
├── env.ts                 typed import.meta.env wrapper with startup validation
├── pages/                 route components
├── components/
│   └── ui/                primitive components (Button, Input, Dialog, …)
├── hooks/                 custom hooks (use*)
├── stores/                Zustand stores
├── api/                   fetcher modules (used by TanStack Query hooks)
├── lib/
│   ├── cn.ts              clsx + tailwind-merge helper
│   └── query-client.ts    QueryClient config
├── types/                 shared types
├── styles/
│   └── global.css         Tailwind v4 entry + @theme tokens + reduced-motion
└── test/setup.ts          Vitest jest-dom setup

tests/e2e/                 Playwright specs

.claude/                   Claude Code assets — see .claude/README.md
├── agents/                11 specialist subagents
├── commands/              15 slash commands
├── skills/                11 reusable skills
├── rules/                 common + typescript + web + react-spa.md
├── hooks/scripts/         vite-public-env-guard.mjs
└── settings.json          permissions + hook wiring

.github/workflows/
└── ci.yml                 lint + type-check + test + build + security:scan
```

## Working with Claude Code

The starter is designed for AI-assisted development. Read `CLAUDE.md` for the workflow and `AGENTS.md` for the agent roster. Most-used commands:

- `/plan` — produce an implementation plan before writing code
- `/tdd` — start a Red-Green-Refactor cycle
- `/code-review` — review the current diff or a PR
- `/a11y-architect` — WCAG 2.2 audit on UI changes
- `/aside` — quick side-question without losing task context
- `/security-scan` — AgentShield scan

## License

[MIT](LICENSE) — Copyright (c) 2026 Khoi Pham.
