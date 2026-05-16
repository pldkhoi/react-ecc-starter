# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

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
