import { getDefaultStore } from 'jotai';

import { apiClient } from '@/shared/api';
import { refreshTokenStorage } from '@/shared/session';
import { sessionAtom, sessionManager } from '@/shared/state';
import { backend } from '@/test/mocks/backend';

describe('apiClient auth integration', () => {
  const store = getDefaultStore();

  beforeEach(async () => {
    await sessionManager.clear();
  });

  it('replays a 401 request after refreshing the access token', async () => {
    await sessionManager.setTokens({ accessToken: 'expired', refreshToken: 'refresh-1' });

    const me = await apiClient.get<{ id: string }>('/api/v1/auth/me');

    expect(me.id).toBe('user-1');
    expect(backend.refreshCalls).toBe(1);
    expect(store.get(sessionAtom)).toBe('access-1.rot');
    await expect(refreshTokenStorage.load()).resolves.toBe('refresh-1.rot');
  });

  it('coalesces concurrent 401s into a single refresh', async () => {
    await sessionManager.setTokens({ accessToken: 'expired', refreshToken: 'refresh-1' });

    const results = await Promise.all([
      apiClient.get<{ id: string }>('/api/v1/auth/me'),
      apiClient.get<{ id: string }>('/api/v1/auth/me'),
      apiClient.get<{ id: string }>('/api/v1/auth/me'),
    ]);

    expect(results).toHaveLength(3);
    expect(backend.refreshCalls).toBe(1);
  });

  it('does not refresh for requests with skipAuthRetry', async () => {
    await sessionManager.setTokens({ accessToken: 'expired', refreshToken: 'refresh-1' });

    await expect(
      apiClient.get<{ id: string }>('/api/v1/auth/me', { skipAuthRetry: true }),
    ).rejects.toMatchObject({ status: 401 });
    expect(backend.refreshCalls).toBe(0);
  });

  it('skips auth header for refresh-like requests', async () => {
    const tokens = await apiClient.post<{ accessToken: string; refreshToken: string }>(
      '/api/v1/auth/refresh',
      { refreshToken: 'refresh-1' },
      { skipAuthHeader: true, skipAuthRetry: true },
    );

    expect(tokens.accessToken).toBe('access-1.rot');
  });
});
