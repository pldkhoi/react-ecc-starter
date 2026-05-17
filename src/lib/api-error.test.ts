import { describe, expect, it } from 'vitest';

import { ApiError, isApiError } from '@/lib/api-error';

describe('ApiError', () => {
  it('captures status, code, and payload', () => {
    const error = new ApiError('Bad request', {
      status: 400,
      code: 'INVALID',
      payload: { field: 'email' },
    });
    expect(error.message).toBe('Bad request');
    expect(error.name).toBe('ApiError');
    expect(error.status).toBe(400);
    expect(error.code).toBe('INVALID');
    expect(error.payload).toEqual({ field: 'email' });
  });

  it.each([
    [401, 'isUnauthorized'],
    [403, 'isForbidden'],
    [404, 'isNotFound'],
    [500, 'isServerError'],
    [503, 'isServerError'],
  ] as const)('flags status %i as %s', (status, flag) => {
    const error = new ApiError('x', { status });
    expect(error[flag]).toBe(true);
  });

  it('distinguishes ApiError from other errors with isApiError', () => {
    expect(isApiError(new ApiError('x', { status: 400 }))).toBe(true);
    expect(isApiError(new Error('x'))).toBe(false);
    expect(isApiError('not-an-error')).toBe(false);
    expect(isApiError(null)).toBe(false);
  });
});
