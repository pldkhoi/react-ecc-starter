# 4. Own shadcn/ui primitives in-repo (no shadcn CLI dependency)

- Status: Accepted
- Date: 2026-05-17

## Context

We need a primitive set (Button, Input, Dialog, DropdownMenu, Toast, Form, …) with strong accessibility defaults and theming. Options:

- **Radix UI raw**: best a11y, but no styling — write every variant by hand.
- **Headless UI (Tailwind Labs)**: simpler than Radix, fewer primitives.
- **shadcn/ui via the CLI**: scaffolds Radix + cva components into your repo; the canonical answer in 2025.
- **MUI / Chakra / Mantine**: heavy, opinionated, locks the design system.

shadcn/ui is the right pattern (Radix + cva + Tailwind, code owned in-repo), but the **CLI** assumes Tailwind v3 with a `tailwind.config.ts` file. This repo uses Tailwind v4 with design tokens in `@theme {}` blocks inside `src/styles/global.css` — no config file. Running `bunx shadcn@latest init` would overwrite our setup.

## Decision

**Adopt the shadcn pattern, not the CLI.** Copy primitive code by hand into `src/components/ui/` and own it like any other component. Wire `components.json` only for editor tooling / future CLI compatibility — do not run `init`.

Conventions:

- Every primitive uses `forwardRef` + cva variants where applicable
- Styling via `cn()` from `@/lib/cn` (clsx + tailwind-merge)
- Theme tokens live in `:root` / `.dark` CSS vars, exposed via `@theme inline`
- Primitives stay thin — features compose them in `src/components/<feature>/`

When upstream shadcn ships a useful new primitive, we copy the code, port the Tailwind v3 utilities to v4 (mostly identical), and own the result.

## Consequences

- **Positive**: zero CLI dependency; primitives are auditable; full control over theme tokens; works with Tailwind v4 today.
- **Negative**: manual sync when shadcn updates a primitive — but the diffs are usually trivial and we'd want to review them anyway.
- **Neutral**: contributors familiar with shadcn CLI can still recognize the patterns; `components.json` is present for IDE tooling that expects it.
