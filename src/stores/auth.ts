import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { loginRequest, meRequest } from '@/api/auth';
import { ApiError } from '@/lib/api-error';
import type { LoginCredentials, User } from '@/types/auth';

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated';

interface AuthState {
  user: User | null;
  token: string | null;
  status: AuthStatus;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  hydrate: () => Promise<void>;
}

const STORAGE_KEY = 'react-ecc-starter:auth';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      status: 'idle',
      error: null,

      login: async (credentials) => {
        set({ status: 'loading', error: null });
        try {
          const session = await loginRequest(credentials);
          set({
            user: session.user,
            token: session.token,
            status: 'authenticated',
            error: null,
          });
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Login failed';
          set({ status: 'unauthenticated', error: message, user: null, token: null });
          throw error;
        }
      },

      logout: () => {
        set({ user: null, token: null, status: 'unauthenticated', error: null });
      },

      hydrate: async () => {
        const { token } = get();
        if (!token) {
          set({ status: 'unauthenticated' });
          return;
        }
        set({ status: 'loading' });
        try {
          const user = await meRequest();
          set({ user, status: 'authenticated', error: null });
        } catch (error) {
          if (error instanceof ApiError && error.isUnauthorized) {
            set({ user: null, token: null, status: 'unauthenticated', error: null });
          } else {
            set({ status: 'authenticated' });
          }
        }
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);
