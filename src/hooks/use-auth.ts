import { useShallow } from 'zustand/react/shallow';

import { useAuthStore } from '@/stores/auth';

export function useAuth() {
  return useAuthStore(
    useShallow((state) => ({
      user: state.user,
      token: state.token,
      status: state.status,
      error: state.error,
      isAuthenticated: state.status === 'authenticated' && state.user !== null,
      login: state.login,
      logout: state.logout,
    })),
  );
}
