import { Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router';

import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';

function RouteFallback() {
  const { t } = useTranslation();
  return (
    <div
      className="flex flex-1 items-center justify-center py-24 text-sm text-muted-foreground"
      role="status"
    >
      {t('state.loading')}
    </div>
  );
}

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
