import { QueryClient } from '@tanstack/react-query';

import { isApiError } from '@/lib/api-error';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: (failureCount, error) => {
        if (isApiError(error) && error.status < 500) return false;
        return failureCount < 1;
      },
      refetchOnWindowFocus: false,
      // Surface server errors to the nearest errorElement / ErrorBoundary.
      throwOnError: (error) => isApiError(error) && error.isServerError,
    },
    mutations: {
      retry: 0,
    },
  },
});
