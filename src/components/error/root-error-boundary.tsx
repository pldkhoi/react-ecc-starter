import { AlertTriangle, RefreshCw } from 'lucide-react';
import type { ReactNode } from 'react';
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';

function Fallback({ error, resetErrorBoundary }: FallbackProps) {
  const { t } = useTranslation();
  return (
    <div
      role="alert"
      className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center gap-4 px-6"
    >
      <div className="flex items-center gap-2 text-destructive">
        <AlertTriangle className="h-5 w-5" />
        <h1 className="text-xl font-semibold">{t('errors.title')}</h1>
      </div>
      <p className="text-sm text-muted-foreground">{t('errors.description')}</p>
      {import.meta.env.DEV ? (
        <pre className="max-h-64 w-full overflow-auto rounded-md border border-border bg-muted p-3 text-xs">
          {error instanceof Error ? `${error.message}\n\n${error.stack ?? ''}` : String(error)}
        </pre>
      ) : null}
      <div className="flex gap-2">
        <Button onClick={resetErrorBoundary}>
          <RefreshCw className="h-4 w-4" />
          {t('actions.retry')}
        </Button>
        <Button variant="outline" onClick={() => window.location.assign('/')}>
          {t('errors.reload')}
        </Button>
      </div>
    </div>
  );
}

interface RootErrorBoundaryProps {
  children: ReactNode;
}

export function RootErrorBoundary({ children }: RootErrorBoundaryProps) {
  return (
    <ErrorBoundary
      FallbackComponent={Fallback}
      onError={(error) => {
        if (import.meta.env.DEV) {
          console.error('[RootErrorBoundary]', error);
        }
      }}
    >
      {children}
    </ErrorBoundary>
  );
}
