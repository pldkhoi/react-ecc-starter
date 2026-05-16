import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';

const HomePage = lazy(() => import('@/pages/home'));
const NotFoundPage = lazy(() => import('@/pages/not-found'));

const routeFallback = (
  <div className="flex h-screen items-center justify-center text-sm text-zinc-500" role="status">
    Loading…
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Suspense fallback={routeFallback}>{<HomePage />}</Suspense>,
  },
  {
    path: '*',
    element: <Suspense fallback={routeFallback}>{<NotFoundPage />}</Suspense>,
  },
]);
