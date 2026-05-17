---
description: Start a Red-Green-Refactor TDD cycle via the tdd-guide agent. Pass the feature, function, or bug to drive tests-first.
argument-hint: '[feature description | path/to/file | bug summary]'
---

# TDD Command

Drive a test-first cycle through the `tdd-guide` subagent. Use this whenever you start a new feature, fix a bug, or refactor anything non-trivial.

## What this command does

1. **Dispatches the `tdd-guide` agent** with the user's argument as context.
2. The agent walks the Red-Green-Refactor cycle:
   - **RED** — write the failing test first (Vitest for unit/hook, Playwright for E2E).
   - **GREEN** — minimal implementation to flip the test green.
   - **REFACTOR** — improve names / structure with tests staying green.
3. Reports coverage against the 80% threshold defined in `vitest.config.ts`.

## Behavior

- Invoke `Task(subagent_type: "tdd-guide")` passing the user's `$ARGUMENTS` as the task description.
- If `$ARGUMENTS` is empty, ask "What should we test-first?" — do NOT start writing code without a target.
- Test files live next to the unit they cover: `src/foo/bar.ts` → `src/foo/bar.test.ts`. E2E tests live in `tests/e2e/`.
- For bug fixes: the first commit must be the failing regression test. Implementation follows in a second commit.
- Mocks: vetted libraries only (`vi.mock`, `msw` for network). Never reach into internals.

## Example invocations

```text
/tdd a sum(a, b) utility in src/lib/math.ts that handles negative numbers
/tdd useDebounce hook that delays a value by N ms in src/hooks/use-debounce.ts
/tdd bug: counter store reset() also clears the last-action timestamp — should preserve it
```

## When NOT to use

- One-line typo fixes — just fix it.
- Pure CSS / styling tweaks with no behavior — visual regression is the right tool.
- Removing dead code — verify with the type checker, not a new test.

## Related

- Skill `tdd-workflow` — detailed mocking patterns and framework specifics.
- Agent `tdd-guide` — the underlying enforcement loop.
- Rule `rules/common/testing.md` — 80% coverage baseline and AAA structure.
