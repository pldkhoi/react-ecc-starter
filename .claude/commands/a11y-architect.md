---
description: Run a WCAG 2.2 audit on UI changes or a specified component via the a11y-architect agent.
argument-hint: "[file path | component name | 'diff' for current uncommitted changes]"
---

# a11y-architect Command

Explicit shortcut to dispatch the `a11y-architect` subagent for an accessibility audit. Use this whenever you ship UI — `a11y-architect` evaluates Perceivable / Operable / Understandable / Robust (POUR) compliance under WCAG 2.2 Level AA and returns a remediation list with code.

## What this command does

1. Resolves the audit target:
   - If `$ARGUMENTS` is a file path (e.g., `src/pages/home.tsx`) → audit that file.
   - If `$ARGUMENTS` is a component name (e.g., `LoginForm`) → grep for the file, then audit.
   - If `$ARGUMENTS` is `diff` or empty → audit `git diff --name-only` filtered to UI files (`*.tsx`, `*.jsx`, `*.css`).
2. Dispatches `Task(subagent_type: "a11y-architect")` with the resolved file list and the explicit instruction to apply the WCAG 2.2 checklist.
3. Returns:
   - The audited file paths.
   - Findings grouped by POUR category, each with severity and a concrete fix.
   - A compliance matrix mapping fixes to WCAG 2.2 success criteria.

## Behavior

- The agent **reads** the target files, **writes** nothing by default — it returns the fix as code in chat.
- If the user asks for an automatic fix, the agent may edit the file, but it must respect the surrounding pattern (Tailwind classes, custom hooks, `cn()` helper).
- Empty target with no diff → respond "No UI changes to audit." and exit.

## When to use

- After any change under `src/components/`, `src/pages/`, or a new form / modal / menu / dialog.
- Before merging UI changes — invoke as the last step of the pre-commit gate (see `AGENTS.md`).
- When designing a new component from scratch — pass the requirement and the agent returns an accessible scaffold.

## Example invocations

```text
/a11y-architect
/a11y-architect src/pages/home.tsx
/a11y-architect LoginForm
/a11y-architect diff
```

## Related

- Agent `a11y-architect` — the underlying auditor (WCAG 2.2 POUR enforcement, focus management, semantic ARIA).
- Skill `accessibility` — design and code-generation reference (Web + iOS + Android).
- Rule `rules/web/testing.md` — runs automated a11y checks alongside visual regression in CI.
