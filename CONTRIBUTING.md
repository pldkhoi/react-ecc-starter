# Contributing

Thanks for considering a contribution. This project is a batteries-included React 19 boilerplate with Claude Code agent orchestration baked in. Whether you're fixing a bug, adding a primitive, or extending the agent toolkit, the workflow below keeps the bar high without slowing you down.

## Quick start

```bash
git clone https://github.com/<your-fork>/react-ecc-starter
cd react-ecc-starter
bun install                       # installs deps + sets up Husky
cp .env.example .env.local        # fill in VITE_APP_NAME, VITE_API_URL
bun dev                            # http://localhost:5173
```

You also need [Bun ≥ 1.3](https://bun.com) and [Node ≥ 20](https://nodejs.org) (matches `.nvmrc`).

## Branching strategy

- `main` — always green; protected; only merges from PRs that pass CI
- `feat/<short-slug>` — new feature
- `fix/<short-slug>` — bug fix
- `refactor/<short-slug>` — internal cleanup
- `docs/<short-slug>` — docs only
- `chore/<short-slug>` — tooling / build / CI

Branch off `main`, push, open a PR. Squash-merge into `main` to keep history flat.

## Workflow (MANDATORY)

Every non-trivial change goes through:

1. **Plan** — `/plan` slash command or a TodoWrite list. State assumptions and the verification check.
2. **Test** — write or update tests first (`/tdd`). Bug fixes always get a regression test.
3. **Code** — surgical edits only; don't rewrite adjacent code.
4. **Verify** — run all checks (see below). Capture screenshots / Loom for UI changes.
5. **Commit** — conventional commits, stage by name, never `--no-verify`.

## Commit convention

Conventional Commits, enforced by commitlint (commit-msg hook):

```
<type>(<scope>): <subject>

<body — optional, wrap at your discretion>

<footer — optional: Closes #123>
```

Types: `feat, fix, refactor, docs, test, chore, perf, ci, build, style, revert`.

Examples:

- `feat(auth): add password reset flow`
- `fix(posts): rollback optimistic delete on 500`
- `chore(deps): bump @tanstack/react-query to 5.66`

## Verification before pushing

```bash
bun run type-check    # tsc --noEmit
bun run lint          # ESLint flat config
bun run test          # Vitest (must hit 80% coverage)
bun run build         # tsc -b && vite build
bun run security:scan # AgentShield
bun run test:e2e      # Playwright (optional for tiny changes)
```

For UI work also run:

```bash
bun dev               # exercise the change in a browser
```

And invoke `/a11y-architect` for WCAG 2.2 audit.

## Code style

- TypeScript strict, no `any` (use `unknown` + narrow)
- Function components only — never `React.FC`
- No manual `useMemo` / `useCallback` (React Compiler handles it)
- URL > TanStack Query > Zustand > component state — pick the highest priority that fits
- Imports use `@/…` alias, never `../../`
- All files English; chat with Claude in your preferred language (project rule lives in CLAUDE.md)

Detailed rules:

- [.claude/rules/common/coding-style.md](./.claude/rules/common/coding-style.md)
- [.claude/rules/web/coding-style.md](./.claude/rules/web/coding-style.md)
- [.claude/rules/react-spa.md](./.claude/rules/react-spa.md)

## Pull request etiquette

- Keep PRs small. If it touches > 400 lines, split it.
- Fill out the PR template — yes, all of it.
- Link the issue you're closing.
- For UI: screenshots, both light + dark mode.
- For API/data: include the schema diff.
- Self-review the diff before requesting review.
- CI must be green before requesting review.

## Working with Claude Code

This repo is built for AI-assisted development. The bundled slash commands and subagents are documented in [.claude/README.md](./.claude/README.md). Common workflows:

- `/plan` — plan a non-trivial change
- `/tdd` — start a Red-Green-Refactor cycle
- `/code-review` — review the current diff or a PR
- `/a11y-architect` — WCAG 2.2 audit on UI
- `/security-scan` — AgentShield scan
- `/aside` — quick side-question without losing context

See [CLAUDE.md](./CLAUDE.md) for the full session protocol.

## Reporting bugs / requesting features

Use the GitHub issue templates (`.github/ISSUE_TEMPLATE/`). For security vulnerabilities, see [SECURITY.md](./SECURITY.md) — do NOT open a public issue.

## License

By contributing you agree your changes are released under the [MIT License](./LICENSE).
