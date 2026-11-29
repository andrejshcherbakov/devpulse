import 'server-only';

import { cookies } from 'next/headers';

import { ACCESS_TOKEN_COOKIE } from '@/shared/auth/constants';

import { buildApiUrl, type QueryParams, readJson } from './api-client';

interface ServerRequestOptions {
  params?: QueryParams;
  authToken?: string;
}

export async function getServerAccessToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value.trim();

  return token || undefined;
}

export async function serverGet<T>(
  endpoint: string,
  options: ServerRequestOptions = {},
): Promise<T> {
  const token = options.authToken?.trim() || (await getServerAccessToken());

  const response = await fetch(buildApiUrl(endpoint, options.params), {
    headers: {
      Accept: 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    cache: 'no-store',
  });

  return readJson<T>(response);
}
