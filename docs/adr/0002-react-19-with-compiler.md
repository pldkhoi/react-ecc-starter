# 2. React 19 with the React Compiler

- Status: Accepted
- Date: 2026-05-17

## Context

We need a baseline React version that scales from "hello world" demo to production app without imposing manual memoization tax on every contributor.

Alternatives considered:

- **React 18**: stable, well-known, but every hot path needs `useMemo` / `useCallback` / `React.memo` for performance. Forgetting one is the most common source of re-render bugs.
- **React 19 without the compiler**: same as 18 — manual memoization.
- **React 19 with the React Compiler (`babel-plugin-react-compiler`)**: compiler auto-memoizes hot paths; codebase stays clean; opt-out per-file via directive.

## Decision

Use **React 19.2 with the React Compiler enabled** in `vite.config.ts` via `babel-plugin-react-compiler@1.0.0`, target `'19'`.

Conventions enforced:

- Function components only — never `React.FC`
- No manual `useMemo` / `useCallback` / `React.memo` without a profiled reason
- `use()` for resource-like reads inside Suspense
- `useId()` for input/label pairing
- `ref` as a regular prop (no `forwardRef` wrapper needed in most cases)

## Consequences

- **Positive**: 90% less memoization boilerplate; fewer re-render bugs; smaller diffs in PRs.
- **Negative**: compiler is new — occasional edge cases where it can't optimize a mutable ref pattern. We handle these by structuring code idiomatically rather than adding manual memoization.
- **Neutral**: ESLint plugin enforces the no-manual-memo rule. Devs migrating from React 18 need a short ramp-up; the conventions in `.claude/rules/react-spa.md` cover the gotchas.
