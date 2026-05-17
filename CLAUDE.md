# react-ecc-starter — Claude Code project guide

React 19 + Vite + TypeScript SPA wired with a curated subset of [Everything Claude Code (ECC)](https://github.com/affaan-m/everything-claude-code) plugin assets and AgentShield for AI-agent security scanning.

> See `AGENTS.md` for the React 19 + React Compiler warning that applies to every code-writing pass.

## Session start

1. `git log --oneline -5` — orient.
2. Read task-specific files only (no speculative pre-loading).
3. Prefer the slash commands and agents in `.claude/` over manual reasoning.

## Workflow (MANDATORY)

Every non-trivial task follows this order. Skipping a step requires an explicit reason in chat.

1. **Plan** — `/plan` or write a TodoWrite list. State assumptions, files to read/edit, and the success check.
2. **Test** — write or update tests first (`/tdd`). Bug fixes always get a regression test.
3. **Code** — implement against the plan and failing tests. Surgical edits only.
4. **Verify** — `bun run type-check`, `bun run lint`, `bun run build`, `bun run test`, `bun run security:scan`. Start `bun dev` and exercise the change in a browser; for UI work also invoke `/a11y-architect`. Capture proof (screenshot, request log) for UI changes.
5. **Commit** — only after (4) is green. Stage by name (no `-A`/`.`). Never `--no-verify`. Don't push unless asked.

## Tech stack

- **Vite 6** (dev server on :5173, preview on :4173)
- **React 19.2** with React Compiler (`babel-plugin-react-compiler`) — no manual `useMemo` / `useCallback`
- **TypeScript 5.9** strict (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`)
- **React Router v7** (data router, lazy routes with `<Suspense>`)
- **TanStack Query v5** for server state
- **Zustand v5** for global client state
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no PostCSS config; tokens live in `@theme {}` blocks in `src/styles/global.css`)
- **Vitest 2** + Testing Library + jsdom for unit & hook tests (80% coverage threshold)
- **Playwright 1.49** for E2E (`tests/e2e/`)
- **ESLint 9** flat config + `react-hooks` + `jsx-a11y` + `typescript-eslint`
- **Bun 1.3** package manager and runtime
- **AgentShield 1.4** (`ecc-agentshield`) for AI-agent security audits

## Path alias

`@/*` → `./src/*` (mirrored in `vite.config.ts` and `tsconfig.json` — keep both in sync).

## Environment variables

`.env.local` for local development. **Public** variables (bundled into client JS) MUST be prefixed `VITE_`. **Never** assign a secret-looking value to a `VITE_*` var — the `pre:edit-write:vite-public-env-guard` hook in `.claude/settings.json` blocks the write.

Access env vars through the typed `env` object in `src/env.ts` so missing values fail at startup, not at runtime.

A pure client-side SPA cannot carry runtime secrets. Anything sensitive must sit behind a backend you proxy to.

See `.env.example` for the public/private split.

## Key commands

```bash
bun dev                  # Vite dev server with HMR, http://localhost:5173
bun run build            # tsc -b && vite build → dist/
bun run preview          # serve dist/ on http://localhost:4173
bun run lint             # ESLint flat config
bun run lint:fix         # ESLint --fix
bun run type-check       # tsc --noEmit
bun run test             # Vitest (jsdom)
bun run test:watch       # Vitest watch mode
bun run test:coverage    # Vitest + v8 coverage report (80% threshold)
bun run test:e2e         # Playwright
bun run format           # Prettier on the repo
bun run security:scan    # AgentShield scan of .claude/ + repo
bun run security:fix     # AgentShield auto-fix where supported
```

For Playwright first run: `bunx playwright install` to download browsers.

## Claude Code assets (`.claude/`)

| Folder                                            | Contents                                                          |
| ------------------------------------------------- | ----------------------------------------------------------------- |
| `.claude/commands/`                               | 15 slash commands (13 ECC + `/tdd` + `/a11y-architect` shortcuts) |
| `.claude/agents/`                                 | 11 specialist subagents                                           |
| `.claude/skills/`                                 | 11 reusable skills                                                |
| `.claude/rules/`                                  | common + typescript + web rules + `react-spa.md`                  |
| `.claude/hooks/scripts/vite-public-env-guard.mjs` | `VITE_*` secret-guard hook                                        |
| `.claude/settings.json`                           | permissions + hook wiring                                         |
| `.claude/README.md`                               | full inventory and orchestration notes                            |

See `.claude/README.md` for the full inventory.

## Most-used slash commands

- `/plan` — restate requirements, surface risks, produce step-by-step plan
- `/tdd` — start a Red-Green-Refactor cycle via the `tdd-guide` agent
- `/aside` — quick side-question that won't pollute the working context
- `/code-review` — review the current diff or a PR
- `/a11y-architect` — WCAG 2.2 audit on UI changes via the `a11y-architect` agent
- `/build-fix` — detect build system, fix errors iteratively
- `/security-scan` — run AgentShield against the repo
- `/feature-dev` — guided feature development flow
- `/checkpoint` — commit a workflow checkpoint
- `/skill-create` — generate a new SKILL.md from recent git activity
- `/learn` — extract reusable patterns from the current session
- `/harness-audit` — score the repo's AI-agent setup
- `/ecc-guide` — interactive docs navigator for ECC
- `/auto-update` — pull latest ECC into your plugin tree
- `/cost-report` — token/cost report

## Agent orchestration

- **Pre-commit gate (engineering):** `code-reviewer` → `typescript-reviewer` → `a11y-architect` (UI only) → `e2e-runner` (if UI flows changed) → `security-reviewer`
- **New feature:** `code-architect` → `tdd-guide` → implement → pre-commit gate
- **Architecture decisions:** `code-architect`
- **Build broken:** use `/build-fix` slash command
- **Debug:** `code-explorer` → `refactor-cleaner`
- **Docs drift:** `doc-updater` / `docs-lookup`

> This starter is intentionally client-side only. There is no `database-reviewer` agent — add it back (and a backend) when you introduce a data layer. See `AGENTS.md` for the full roster.

## React-SPA conventions

| Topic               | Rule                                                                                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Components          | PascalCase function components. **Never** `React.FC`. Default export for single-purpose files, named export otherwise.                                     |
| Custom hooks        | `use*` prefix. One responsibility per hook. Lazy-access `window`/`localStorage` inside effects, not during render.                                         |
| Stores              | One Zustand store per domain (`useAuthStore`, `useCartStore`). Slice pattern past ~100 lines. Actions, not setters.                                        |
| Queries             | `useXyzQuery` / `useXyzMutation`. Query keys are arrays starting with the domain: `['users', userId]`. Mutations invalidate affected lists in `onSuccess`. |
| Reusable components | `src/components/ui/*` for primitives (Button, Input, Dialog). `src/components/<feature>/*` for feature-bound.                                              |
| Imports             | `@/` alias only. Never `../../`.                                                                                                                           |
| Styling             | Tailwind via `className`. Use `cn()` from `@/lib/cn` for conditional classes. Design tokens in `@theme {}`.                                                |
| Forms               | React Hook Form + Zod once forms get past trivial.                                                                                                         |
| Routing             | React Router v7 data router. `React.lazy` + `<Suspense>` at the route element. `errorElement` per top-level route.                                         |
| State boundary      | URL > TanStack Query > Zustand > component `useState`. Pick the highest-priority one that fits.                                                            |
| Code splitting      | Route-level via `React.lazy`. Component-level for heavy libraries (charts, rich text, 3D).                                                                 |
| Memoization         | The React Compiler handles it. **Do not** add manual `useMemo` / `useCallback` / `React.memo` without a profiled reason.                                   |

See `.claude/rules/react-spa.md` for the full conventions list, including anti-patterns.

## Known guardrails

- **No `--no-verify`** on commits (denied in `.claude/settings.json`).
- **No `git push --force`** to `main`.
- **`pre:edit-write:vite-public-env-guard`** blocks `VITE_*` secret leaks.
- **80% coverage threshold** enforced by `vitest.config.ts`.

## Adding more ECC assets

This starter ships a curated subset of [Everything Claude Code](https://github.com/affaan-m/everything-claude-code). When you need a skill or agent that isn't here, clone ECC once and copy what you need:

```bash
# One-time: clone ECC anywhere on disk
git clone https://github.com/affaan-m/everything-claude-code.git ~/everything-claude-code

# Then point ECC at your clone and copy assets in
export ECC=~/everything-claude-code
cp -R "$ECC/skills/<skill-name>" .claude/skills/
cp "$ECC/agents/<agent-name>.md" .claude/agents/
```

Or install ECC as a Claude Code plugin (`/plugin marketplace add affaan-m/everything-claude-code` then `/plugin install ecc`) to get all 230+ skills, 60+ agents, and 75+ commands at once.
