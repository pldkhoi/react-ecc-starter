import {
  authSessionSchema,
  type AuthSession,
  type LoginCredentials,
  userSchema,
  type User,
} from '@/types/auth';
import { request } from '@/lib/http-client';

export function loginRequest(credentials: LoginCredentials): Promise<AuthSession> {
  return request('/auth/login', {
    method: 'POST',
    body: credentials,
    skipAuth: true,
    schema: authSessionSchema,
  });
}

export function meRequest(signal?: AbortSignal): Promise<User> {
  return request('/auth/me', { signal, schema: userSchema });
}
