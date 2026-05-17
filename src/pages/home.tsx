import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCounterStore } from '@/stores/counter';

const features = [
  {
    title: 'React 19 + Compiler',
    description: 'Automatic memoization, no manual useMemo/useCallback.',
  },
  {
    title: 'TanStack Query + Zustand',
    description: 'Server state and client state with clear boundaries.',
  },
  {
    title: 'Tailwind v4 + shadcn/ui',
    description: 'Design tokens via @theme {} and headless Radix primitives.',
  },
  {
    title: 'TDD + 80% coverage',
    description: 'Vitest + Testing Library + Playwright wired in.',
  },
];

export default function HomePage() {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16">
      <section className="space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Production-grade React SPA boilerplate
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Ship React apps faster, the right way.
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          A batteries-included starter with auth scaffolding, shadcn/ui primitives, theme, i18n,
          forms, and a typed HTTP layer. Wired with Claude Code agents and security guards out of
          the box.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/contact">
              Try the form demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <a
              href="https://github.com/affaan-m/everything-claude-code"
              target="_blank"
              rel="noopener noreferrer"
            >
              View ECC docs
            </a>
          </Button>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="space-y-6">
        <h2 id="features-heading" className="text-2xl font-semibold tracking-tight">
          What&apos;s included
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Zustand store demo</CardTitle>
          <CardDescription>
            Counter state managed by a Zustand store. Persisted across HMR reloads in dev.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" onClick={decrement} aria-label="Decrement">
              −
            </Button>
            <output
              aria-live="polite"
              className="min-w-[3rem] text-center text-2xl font-semibold tabular-nums"
            >
              {count}
            </output>
            <Button variant="outline" size="icon" onClick={increment} aria-label="Increment">
              +
            </Button>
            <Button variant="ghost" size="sm" onClick={reset} className="ml-auto">
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
