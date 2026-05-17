export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          Built with React 19 + Vite. See{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">CLAUDE.md</code>.
        </p>
        <p>© {new Date().getFullYear()} react-ecc-starter</p>
      </div>
    </footer>
  );
}
