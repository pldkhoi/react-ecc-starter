import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider } from 'react-router';

import { SkipLink } from '@/components/a11y/skip-link';
import { RootErrorBoundary } from '@/components/error/root-error-boundary';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { env } from '@/env';
import '@/lib/i18n';
import { queryClient } from '@/lib/query-client';
import { router } from '@/router';
import { useAuthStore } from '@/stores/auth';
import '@/styles/global.css';

async function bootstrap() {
  // Static `import.meta.env.DEV` lets Vite tree-shake the MSW worker chunk
  // out of the production bundle entirely.
  if (import.meta.env.DEV && env.useMocks) {
    const { worker } = await import('@/mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }

  // Validate persisted session against the API (no-op if no token).
  await useAuthStore.getState().hydrate();

  const rootElement = document.getElementById('root');
  if (!rootElement) throw new Error('Missing #root element in index.html');

  createRoot(rootElement).render(
    <StrictMode>
      <RootErrorBoundary>
        <ThemeProvider defaultTheme="system">
          <QueryClientProvider client={queryClient}>
            <SkipLink />
            <RouterProvider router={router} />
            <Toaster />
            {env.isDev ? <ReactQueryDevtools initialIsOpen={false} /> : null}
          </QueryClientProvider>
        </ThemeProvider>
      </RootErrorBoundary>
    </StrictMode>,
  );
}

void bootstrap();
