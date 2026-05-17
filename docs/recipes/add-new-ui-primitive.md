# Recipe: add a new UI primitive (shadcn pattern)

We own primitive code in `src/components/ui/`. We do NOT run the shadcn CLI ([ADR-0004](../adr/0004-shadcn-ui-pattern-without-cli.md)). When you need a primitive shadcn ships but we don't have yet:

## Workflow

### 1. Find the source on shadcn

Browse https://ui.shadcn.com/docs/components — every primitive has a "Manual" tab with the full source.

### 2. Install the Radix package (if needed)

Most shadcn primitives wrap a Radix package:

```bash
bun add @radix-ui/react-<primitive-name>
```

### 3. Copy the component into `src/components/ui/`

Adjust imports:

- `@/lib/utils` → `@/lib/cn`
- `@/registry/new-york/ui/<x>` → `@/components/ui/<x>`

Use the kebab-case filename: `popover.tsx`, `tooltip.tsx`, `command.tsx`.

### 4. Verify the theme tokens

shadcn references CSS vars (`bg-popover`, `text-muted-foreground`, etc.). These are already wired in `src/styles/global.css` under the `@theme inline { }` block. If the primitive uses a token that doesn't exist yet, add it to both `:root` and `.dark` blocks, then expose it under `@theme inline`.

### 5. Tailwind v4 sanity check

Almost every Tailwind v3 utility works unchanged in v4. The exceptions:

- Arbitrary values: same syntax
- `data-[state=open]:…` variants: same syntax
- `group-data-[…]:…` variants: same syntax
- Custom variants (e.g. `aria-current=true`): may need a `@custom-variant` declaration in `global.css`

### 6. Test the primitive

Add a quick render test:

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

describe('Popover', () => {
  it('opens when trigger is clicked', async () => {
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Body</PopoverContent>
      </Popover>,
    );
    screen.getByRole('button', { name: /open/i }).click();
    expect(await screen.findByText('Body')).toBeVisible();
  });
});
```

But note: primitives are excluded from coverage in `vitest.config.ts` (they're thin wrappers around Radix). E2E tests are the primary signal.

### 7. Document usage

If the primitive is non-trivial (compound component, accepts a render prop, etc.) add a snippet in the relevant ADR or a new recipe.

## Anti-patterns

- ❌ Running `bunx shadcn init` — overwrites the v4 Tailwind setup
- ❌ Wrapping in `React.FC` — drops generics
- ❌ Hardcoding colors instead of using theme tokens
- ❌ Adding manual `useMemo` / `useCallback` — React Compiler handles it
- ❌ Importing from `@radix-ui/react-*` in feature code — feature code uses `@/components/ui/*`
