import { useCounterStore } from '@/stores/counter';
import { cn } from '@/lib/cn';

export default function HomePage() {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-12 px-6 py-20">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">react-ecc-starter</p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          React 19 + Vite + Claude Code
        </h1>
        <p className="max-w-prose text-base text-zinc-600">
          Client-side SPA scaffold wired with Everything Claude Code assets. Edit{' '}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm text-zinc-800">
            src/pages/home.tsx
          </code>{' '}
          and save to see HMR in action.
        </p>
      </header>

      <section
        aria-labelledby="counter-heading"
        className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm"
      >
        <h2 id="counter-heading" className="mb-6 text-lg font-medium text-zinc-900">
          Zustand store demo
        </h2>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={decrement}
            className={cn(
              'rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700',
              'hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900',
            )}
            aria-label="Decrement counter"
          >
            −
          </button>
          <output
            aria-live="polite"
            className="min-w-[3rem] text-center text-2xl font-semibold tabular-nums text-zinc-900"
          >
            {count}
          </output>
          <button
            type="button"
            onClick={increment}
            className={cn(
              'rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700',
              'hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900',
            )}
            aria-label="Increment counter"
          >
            +
          </button>
          <button
            type="button"
            onClick={reset}
            className="ml-auto text-sm text-zinc-500 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            Reset
          </button>
        </div>
      </section>

      <footer className="text-sm text-zinc-500">
        See{' '}
        <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-700">
          CLAUDE.md
        </code>{' '}
        for project conventions and{' '}
        <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-700">
          AGENTS.md
        </code>{' '}
        for the agent roster.
      </footer>
    </main>
  );
}
