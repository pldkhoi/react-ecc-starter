import type { ZodType } from 'zod';

import { env } from '@/env';
import { ApiError } from '@/lib/api-error';
import { useAuthStore } from '@/stores/auth';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions<TResponse> {
  method?: Method;
  body?: unknown;
  signal?: AbortSignal;
  headers?: Record<string, string>;
  /** Optional Zod schema to validate and type the response body. */
  schema?: ZodType<TResponse>;
  /** Skip Authorization header injection (e.g. for /login). */
  skipAuth?: boolean;
}

async function parseJsonSafe(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function buildErrorMessage(status: number, payload: unknown): string {
  if (
    payload &&
    typeof payload === 'object' &&
    'message' in payload &&
    typeof payload.message === 'string'
  ) {
    return payload.message;
  }
  return `Request failed with status ${status}`;
}

export async function request<TResponse = unknown>(
  path: string,
  options: RequestOptions<TResponse> = {},
): Promise<TResponse> {
  const { method = 'GET', body, signal, headers = {}, schema, skipAuth = false } = options;

  const url = path.startsWith('http') ? path : `${env.apiUrl.replace(/\/$/, '')}${path}`;

  const finalHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...headers,
  };

  if (body !== undefined) {
    finalHeaders['Content-Type'] ??= 'application/json';
  }

  if (!skipAuth) {
    const token = useAuthStore.getState().token;
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    method,
    headers: finalHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  const payload = await parseJsonSafe(response);

  if (!response.ok) {
    throw new ApiError(buildErrorMessage(response.status, payload), {
      status: response.status,
      payload,
    });
  }

  if (schema) {
    return schema.parse(payload);
  }

  return payload as TResponse;
}
