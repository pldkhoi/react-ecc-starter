import { AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, isRouteErrorResponse, useRouteError } from 'react-router';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function describeError(error: unknown): { title: string; detail: string } {
  if (isRouteErrorResponse(error)) {
    return {
      title: `${error.status} ${error.statusText}`,
      detail: typeof error.data === 'string' ? error.data : 'Route error',
    };
  }
  if (error instanceof Error) {
    return { title: error.name, detail: error.message };
  }
  return { title: 'Error', detail: 'Unknown error' };
}

export function RouteErrorBoundary() {
  const { t } = useTranslation();
  const error = useRouteError();
  const { title, detail } = describeError(error);

  return (
    <div className="mx-auto w-full max-w-xl px-6 py-20">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <CardTitle>{t('errors.routeTitle')}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="text-sm text-muted-foreground">{detail}</p>
          {import.meta.env.DEV && error instanceof Error && error.stack ? (
            <pre className="max-h-48 overflow-auto rounded-md border border-border bg-muted p-3 text-xs">
              {error.stack}
            </pre>
          ) : null}
          <Button asChild>
            <Link to="/">{t('actions.back')}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
