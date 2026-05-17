# `.claude/` — react-ecc-starter

Curated subset of [Everything Claude Code (ECC)](https://github.com/affaan-m/everything-claude-code) assets, adapted for a client-side React 19 + Vite SPA.

## Inventory

| Folder                                    | Contents                                                                                             |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `agents/`                                 | 11 specialist subagents (Next.js' `database-reviewer` excluded — no backend)                         |
| `commands/`                               | 15 slash commands (13 from ECC + `/tdd` shortcut + `/a11y-architect` shortcut)                       |
| `skills/`                                 | 11 reusable skills (Next.js-only `nextjs-turbopack` and `prisma-patterns` excluded)                  |
| `rules/common/`                           | 10 cross-language baseline rules (coding-style, testing, security, …)                                |
| `rules/typescript/`                       | 5 TypeScript-specific rules                                                                          |
| `rules/web/`                              | 7 web-frontend rules (patterns, testing, performance, security, hooks, design-quality, coding-style) |
| `rules/react-spa.md`                      | React 19 client-side SPA conventions (replaces Next.js' `nextjs-app-router.md`)                      |
| `hooks/scripts/vite-public-env-guard.mjs` | PreToolUse guard that blocks writing secret-like values to `VITE_*` env vars                         |
| `settings.json`                           | permissions + hook wiring (Vite/Vitest/Playwright commands)                                          |

## Agents

| Agent                 | When to use                                                                |
| --------------------- | -------------------------------------------------------------------------- |
| `code-reviewer`       | After any non-trivial change — diff quality, reuse, correctness, security. |
| `code-architect`      | Architecture / system design / cross-cutting decisions.                    |
| `typescript-reviewer` | TS-specific review — types, generics, narrowing, strictness.               |
| `a11y-architect`      | WCAG 2.2 compliance on forms, modals, navigation, focus management.        |
| `e2e-runner`          | Playwright E2E flakiness / new specs.                                      |
| `code-explorer`       | Codebase navigation — "where is X / what touches Y?".                      |
| `refactor-cleaner`    | Surgical refactors and dead-code removal.                                  |
| `doc-updater`         | Keep README, CLAUDE.md, AGENTS.md, inline docs in sync with code.          |
| `docs-lookup`         | Fetch authoritative library/framework docs via Context7.                   |
| `security-reviewer`   | OWASP Top 10 — input validation, authn/authz, secret handling, injection.  |
| `tdd-guide`           | Enforce test-first — RED → GREEN → REFACTOR.                               |

## Slash commands

- `/plan` — restate, surface risks, produce step-by-step plan; wait for confirm.
- `/tdd` — start a Red-Green-Refactor cycle via `tdd-guide`.
- `/code-review` — review the current diff or a GitHub PR.
- `/a11y-architect` — WCAG 2.2 audit on a file, component, or diff via `a11y-architect`.
- `/aside` — quick side-question without losing task context.
- `/build-fix` — detect build system, fix errors iteratively.
- `/security-scan` — AgentShield scan of repo + `.claude/`.
- `/feature-dev` — guided feature development flow.
- `/checkpoint` — commit a workflow checkpoint.
- `/skill-create` — generate a new SKILL.md from recent git activity.
- `/learn` — extract reusable patterns from the current session.
- `/harness-audit` — score the repo's AI-agent setup.
- `/ecc-guide` — interactive docs navigator for ECC.
- `/auto-update` — pull the latest ECC into your plugin tree.
- `/cost-report` — token/cost report.

## Skills

- `accessibility` — WCAG 2.2 Web + Native code generation.
- `agent-architecture-audit` — 12-layer agent stack diagnostic.
- `api-connector-builder` — match the existing integration pattern when adding a new connector.
- `api-design` — REST resource naming, pagination, error envelopes, versioning.
- `architecture-decision-records` — ADR capture template.
- `coding-standards` — baseline naming / immutability / quality.
- `error-handling` — typed errors, error boundaries, retries, circuit breakers.
- `security-review` — application + cloud security checklists.
- `security-scan` — AgentShield runner.
- `tdd-workflow` — detailed mocking patterns and framework-specific examples.
- `verification-loop` — comprehensive build / lint / test / type-check loop.

## Rules tree

```
rules/
├── common/        cross-language baseline
├── typescript/    TS-specific (coding-style, patterns, testing, hooks, security)
├── web/           web-frontend (patterns, performance, design-quality, …)
└── react-spa.md   React 19 SPA conventions — replaces Next.js' nextjs-app-router.md
```

## Adding more assets

If you need an agent, skill, command, or rule that isn't here, clone [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) and copy what you need:

```bash
# One-time: clone ECC anywhere on disk
git clone https://github.com/affaan-m/everything-claude-code.git ~/everything-claude-code

# Then point ECC at your clone and copy assets in
export ECC=~/everything-claude-code
cp "$ECC/agents/<name>.md" .claude/agents/
cp -R "$ECC/skills/<name>" .claude/skills/
```

Or install ECC as a Claude Code plugin (`/plugin marketplace add affaan-m/everything-claude-code` then `/plugin install ecc`) to get the full 230+ skills, 60+ agents, and 75+ commands stack.
