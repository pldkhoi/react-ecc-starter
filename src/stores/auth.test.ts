import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/api/auth', () => ({
  loginRequest: vi.fn(),
  meRequest: vi.fn(),
}));

import { loginRequest, meRequest } from '@/api/auth';
import { ApiError } from '@/lib/api-error';
import { useAuthStore } from '@/stores/auth';

const loginMock = vi.mocked(loginRequest);
const meMock = vi.mocked(meRequest);

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, token: null, status: 'idle', error: null });
    window.localStorage.clear();
    loginMock.mockReset();
    meMock.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('login() stores session and sets status to authenticated', async () => {
    loginMock.mockResolvedValueOnce({
      token: 'tkn',
      user: { id: 'u1', email: 'a@b.com', name: 'A' },
    });
    await useAuthStore.getState().login({ email: 'a@b.com', password: 'secret-pass' });
    const state = useAuthStore.getState();
    expect(state.token).toBe('tkn');
    expect(state.user?.email).toBe('a@b.com');
    expect(state.status).toBe('authenticated');
  });

  it('login() captures error message and sets status to unauthenticated', async () => {
    loginMock.mockRejectedValueOnce(new Error('Wrong credentials'));
    await expect(
      useAuthStore.getState().login({ email: 'a@b.com', password: 'secret-pass' }),
    ).rejects.toThrow();
    const state = useAuthStore.getState();
    expect(state.status).toBe('unauthenticated');
    expect(state.error).toBe('Wrong credentials');
    expect(state.token).toBeNull();
  });

  it('logout() clears state', () => {
    useAuthStore.setState({
      user: { id: 'u1', email: 'a@b.com', name: 'A' },
      token: 'tkn',
      status: 'authenticated',
      error: null,
    });
    useAuthStore.getState().logout();
    expect(useAuthStore.getState()).toMatchObject({
      user: null,
      token: null,
      status: 'unauthenticated',
    });
  });

  it('hydrate() with no token resolves to unauthenticated without calling meRequest', async () => {
    await useAuthStore.getState().hydrate();
    expect(meMock).not.toHaveBeenCalled();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
  });

  it('hydrate() with valid token populates user', async () => {
    useAuthStore.setState({ token: 'tkn' });
    meMock.mockResolvedValueOnce({ id: 'u1', email: 'a@b.com', name: 'A' });
    await useAuthStore.getState().hydrate();
    expect(useAuthStore.getState().user?.email).toBe('a@b.com');
    expect(useAuthStore.getState().status).toBe('authenticated');
  });

  it('hydrate() with 401 clears the session', async () => {
    useAuthStore.setState({ token: 'tkn-bad' });
    meMock.mockRejectedValueOnce(new ApiError('Unauthorized', { status: 401 }));
    await useAuthStore.getState().hydrate();
    const state = useAuthStore.getState();
    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
    expect(state.status).toBe('unauthenticated');
  });
});
