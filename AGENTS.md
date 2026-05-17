<!-- BEGIN:react-agent-rules -->

# This is NOT the React you know

React 19 + the React Compiler change idioms that have been stable for years:

- **Manual memoization is mostly unnecessary.** `useMemo`, `useCallback`, and `React.memo` are auto-applied by the compiler on hot paths. Adding them by hand can actively prevent the compiler from doing better work.
- **`use()` replaces many `useEffect` data-fetch patterns** — read a promise or context directly inside Suspense.
- **`forwardRef` is no longer needed** in most cases — `ref` is a regular prop on function components.
- **`useActionState` + form actions** are the standard pattern for form submission state.
- **React Router v7** unifies the old `react-router` + `react-router-dom` into a single `react-router` package with a data-router API (`createBrowserRouter`, `loader`, `action`, `errorElement`).

Read the React 19 release notes and the React Router v7 migration guide before relying on training-data idioms. Verify with `node_modules/react/package.json` and `node_modules/react-router/package.json` if in doubt.

<!-- END:react-agent-rules -->

## Agents in this repo

This React starter ships with 11 specialist subagents curated from [Everything Claude Code](https://github.com/affaan-m/everything-claude-code). They live in `.claude/agents/` and are invoked via the `Agent` tool with `subagent_type: <name>` (or by Claude Code automatically when the agent's `description` matches the task).

### Roster

| Agent                 | When to use                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `code-reviewer`       | After any non-trivial code change — reviews the diff for quality, reuse, correctness, and security.                               |
| `code-architect`      | Architecture / system design / cross-cutting decisions. Use before significant new features.                                      |
| `typescript-reviewer` | TypeScript-specific review — types, generics, narrowing, inference, strictness.                                                   |
| `a11y-architect`      | WCAG 2.2 compliance — forms, modals, navigation, focus management, ARIA. Use after UI changes. Also exposed as `/a11y-architect`. |
| `e2e-runner`          | Playwright end-to-end testing — write or fix flaky E2E tests.                                                                     |
| `code-explorer`       | Codebase navigation — "where is X defined?" / "what touches Y?".                                                                  |
| `refactor-cleaner`    | Surgical refactors — extract helpers, remove duplication, simplify control flow.                                                  |
| `doc-updater`         | Keep README, CLAUDE.md, AGENTS.md, and inline docs in sync with code.                                                             |
| `docs-lookup`         | Fetch authoritative docs for a library or framework.                                                                              |
| `security-reviewer`   | OWASP Top 10 — input validation, authn/authz, secret handling, injection.                                                         |
| `tdd-guide`           | Enforce test-first discipline — fail a test, then make it pass. Also exposed as `/tdd`.                                           |

> **No `database-reviewer`** in this starter — there is no data layer. Copy it from the canonical ECC repo if you add one.

## Orchestration

These are the recommended chains for common workflows. Run them sequentially; each agent reads the result of the previous one when relevant.

### React-SPA pre-commit gate

1. `code-reviewer` — overall diff quality
2. `typescript-reviewer` — types deep-dive
3. `a11y-architect` — if you touched UI (`src/pages/`, `src/components/`) — invoke via `/a11y-architect`
4. `e2e-runner` — if you touched critical UI flows or added a Playwright spec
5. `security-reviewer` — if you touched anything reading user input, third-party data, or auth

### New feature

1. `code-architect` — sketch the design first
2. `tdd-guide` — write failing tests (`/tdd`)
3. (implement)
4. Pre-commit gate above

### Build is broken

Use the `/build-fix` slash command — it walks through the standard repair flow.

### Debugging

1. `code-explorer` — locate the suspect
2. `refactor-cleaner` — simplify until the bug is obvious
3. `security-reviewer` if the symptom is unauthorized data exposure

### Docs out of date

1. `doc-updater` — produces the markdown diff
2. `code-reviewer` — sanity-checks the changes

## Adding more agents

If you need an agent that isn't here (e.g., `planner`, `database-reviewer`, `network-architect`, language-specific reviewers for Go/Rust/Swift), clone [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) and copy what you need:

```bash
# One-time: clone ECC anywhere on disk
git clone https://github.com/affaan-m/everything-claude-code.git ~/everything-claude-code

# Then copy agents in
export ECC=~/everything-claude-code
cp "$ECC/agents/<name>.md" .claude/agents/
```

Or install ECC as a Claude Code plugin (`/plugin marketplace add affaan-m/everything-claude-code` then `/plugin install ecc`) to get all 60+ agents at once.
