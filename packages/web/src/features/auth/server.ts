import { ApiClientError } from '@/shared/api/api-client';
import { getServerAccessToken, serverGet } from '@/shared/api/server-client';
import type { User } from '@/shared/types';

export async function getServerUser(): Promise<User | null> {
  const token = await getServerAccessToken();

  if (!token) return null;

  try {
    return await serverGet<User>('/auth/me', { authToken: token });
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 401) {
      return null;
    }

    throw error;
  }
}
