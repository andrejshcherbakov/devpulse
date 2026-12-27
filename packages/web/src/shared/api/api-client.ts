import { env } from '@devpulse/env/client';
import { type ApiErrorResponse, type ApiSuccessResponse } from '@devpulse/lib';

export type QueryParams = Record<string, string | number | boolean | null | undefined>;

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.details = details;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isApiSuccess<T>(body: unknown): body is ApiSuccessResponse<T> {
  return isRecord(body) && body.success === true && 'data' in body;
}

function isApiError(body: unknown): body is ApiErrorResponse {
  return isRecord(body) && body.success === false && isRecord(body.error);
}

async function safeJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function describeError(response: Response, body: unknown): { message: string; details?: unknown } {
  if (isApiError(body)) {
    return { message: body.error.message, details: body.error.details };
  }
  return { message: `Request failed (${String(response.status)})` };
}

function trimTrailingSlashes(value: string): string {
  return value.replace(/\/+$/, '');
}

export function buildApiUrl(path: string, params?: QueryParams): string {
  const baseUrl = trimTrailingSlashes(env.NEXT_PUBLIC_API_URL);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${baseUrl}${normalizedPath}`);

  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== null && value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

export interface RequestOptions {
  authToken?: string;
  signal?: AbortSignal;
}

export interface GetOptions extends RequestOptions {
  params?: QueryParams;
}

function buildHeaders(options: RequestOptions, withBody: boolean): HeadersInit {
  const headers: Record<string, string> = {};
  if (withBody) headers['Content-Type'] = 'application/json';
  if (options.authToken) headers.Authorization = `Bearer ${options.authToken}`;
  return headers;
}

export async function readJson<TResponse>(response: Response): Promise<TResponse> {
  const body = await safeJson(response);

  if (!response.ok || !isApiSuccess<TResponse>(body)) {
    const { message, details } = describeError(response, body);
    throw new ApiClientError(message, response.status, details);
  }

  return body.data;
}

export async function postJson<TResponse, TRequest>(
  path: string,
  payload: TRequest,
  options: RequestOptions = {},
): Promise<TResponse> {
  const response = await fetch(buildApiUrl(path), {
    method: 'POST',
    headers: buildHeaders(options, true),
    credentials: 'include',
    body: JSON.stringify(payload),
    signal: options.signal,
  });

  return readJson<TResponse>(response);
}

export async function getJson<TResponse>(
  path: string,
  options: GetOptions = {},
): Promise<TResponse> {
  const response = await fetch(buildApiUrl(path, options.params), {
    method: 'GET',
    headers: buildHeaders(options, false),
    credentials: 'include',
    signal: options.signal,
  });

  return readJson<TResponse>(response);
}

export async function deleteJson<TResponse>(
  path: string,
  options: RequestOptions = {},
): Promise<TResponse> {
  const response = await fetch(buildApiUrl(path), {
    method: 'DELETE',
    headers: buildHeaders(options, false),
    credentials: 'include',
    signal: options.signal,
  });

  return readJson<TResponse>(response);
}

export async function patchJson<TResponse, TRequest>(
  path: string,
  payload: TRequest,
  options: RequestOptions = {},
): Promise<TResponse> {
  const response = await fetch(buildApiUrl(path), {
    method: 'PATCH',
    headers: buildHeaders(options, true),
    credentials: 'include',
    body: JSON.stringify(payload),
    signal: options.signal,
  });

  return readJson<TResponse>(response);
}

export async function getBlob(path: string, options: GetOptions = {}): Promise<Blob> {
  const response = await fetch(buildApiUrl(path, options.params), {
    method: 'GET',
    headers: buildHeaders(options, false),
    credentials: 'include',
    signal: options.signal,
  });

  if (!response.ok) {
    const body = await safeJson(response);
    const { message, details } = describeError(response, body);
    throw new ApiClientError(message, response.status, details);
  }

  return response.blob();
}
