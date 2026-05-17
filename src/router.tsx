import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';

import { ProtectedRoute } from '@/components/auth/protected-route';
import { RouteErrorBoundary } from '@/components/error/route-error-boundary';
import { AppLayout } from '@/components/layout/app-layout';

const HomePage = lazy(() => import('@/pages/home'));
const ContactPage = lazy(() => import('@/pages/contact'));
const LoginPage = lazy(() => import('@/pages/login'));
const DashboardPage = lazy(() => import('@/pages/dashboard'));
const PostsListPage = lazy(() => import('@/pages/posts/list'));
const PostDetailPage = lazy(() => import('@/pages/posts/detail'));
const NewPostPage = lazy(() => import('@/pages/posts/new'));
const NotFoundPage = lazy(() => import('@/pages/not-found'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'login', element: <LoginPage /> },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'posts',
        element: (
          <ProtectedRoute>
            <PostsListPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'posts/new',
        element: (
          <ProtectedRoute>
            <NewPostPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'posts/:id',
        element: (
          <ProtectedRoute>
            <PostDetailPage />
          </ProtectedRoute>
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
