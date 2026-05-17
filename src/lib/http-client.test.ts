import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

import { ApiError } from '@/lib/api-error';
import { request } from '@/lib/http-client';
import { useAuthStore } from '@/stores/auth';

interface MockResponseInit {
  status?: number;
  ok?: boolean;
  body?: unknown;
}

function mockFetch(init: MockResponseInit) {
  const status = init.status ?? 200;
  const text =
    init.body === undefined
      ? ''
      : typeof init.body === 'string'
        ? init.body
        : JSON.stringify(init.body);
  const response = {
    ok: init.ok ?? (status >= 200 && status < 300),
    status,
    text: async () => text,
  } satisfies Pick<Response, 'ok' | 'status' | 'text'>;
  const fetchMock = vi.fn().mockResolvedValue(response as Response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('http-client request()', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, user: null, status: 'unauthenticated', error: null });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns parsed JSON when ok', async () => {
    mockFetch({ body: { id: '1', name: 'Demo' } });
    const result = await request('/posts');
    expect(result).toEqual({ id: '1', name: 'Demo' });
  });

  it('validates response against zod schema when provided', async () => {
    mockFetch({ body: { id: '1', email: 'a@b.com', name: 'A' } });
    const schema = z.object({ id: z.string(), email: z.string().email(), name: z.string() });
    const result = await request('/me', { schema });
    expect(result.email).toBe('a@b.com');
  });

  it('throws ApiError with parsed message on non-2xx', async () => {
    mockFetch({ status: 400, ok: false, body: { message: 'Invalid email' } });
    await expect(request('/posts')).rejects.toMatchObject({
      name: 'ApiError',
      status: 400,
      message: 'Invalid email',
    });
  });

  it('injects Authorization header from auth store when token is present', async () => {
    useAuthStore.setState({ token: 'tkn-123', status: 'authenticated' });
    const fetchMock = mockFetch({ body: {} });
    await request('/posts');
    const headers = (fetchMock.mock.calls[0]?.[1] as RequestInit | undefined)?.headers as Record<
      string,
      string
    >;
    expect(headers.Authorization).toBe('Bearer tkn-123');
  });

  it('skips Authorization header when skipAuth is true', async () => {
    useAuthStore.setState({ token: 'tkn-123', status: 'authenticated' });
    const fetchMock = mockFetch({ body: {} });
    await request('/auth/login', { method: 'POST', body: {}, skipAuth: true });
    const headers = (fetchMock.mock.calls[0]?.[1] as RequestInit | undefined)?.headers as Record<
      string,
      string
    >;
    expect(headers.Authorization).toBeUndefined();
  });

  it('throws ApiError on server error with generic message when payload has none', async () => {
    mockFetch({ status: 500, ok: false, body: 'oops' });
    await expect(request('/posts')).rejects.toBeInstanceOf(ApiError);
  });
});
