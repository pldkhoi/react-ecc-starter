import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';

import { AppLayout } from '@/components/layout/app-layout';

const HomePage = lazy(() => import('@/pages/home'));
const ContactPage = lazy(() => import('@/pages/contact'));
const NotFoundPage = lazy(() => import('@/pages/not-found'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
