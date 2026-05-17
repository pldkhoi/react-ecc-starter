import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useLocation } from 'react-router';

import { useAuth } from '@/hooks/use-auth';

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, status } = useAuth();
  const location = useLocation();
  const { t } = useTranslation();

  if (status === 'loading' || status === 'idle') {
    return (
      <div
        className="flex flex-1 items-center justify-center py-24 text-sm text-muted-foreground"
        role="status"
      >
        {t('state.checkingSession')}
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}
