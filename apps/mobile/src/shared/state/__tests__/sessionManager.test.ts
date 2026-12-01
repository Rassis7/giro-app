import { getDefaultStore } from 'jotai';
import { Platform } from 'react-native';

import { refreshTokenStorage } from '@/shared/session';
import { sessionAtom, sessionHydratedAtom, sessionManager } from '@/shared/state';

describe('sessionManager', () => {
  const store = getDefaultStore();
  const platformOS = Platform.OS;

  beforeEach(async () => {
    await sessionManager.clear();
    store.set(sessionHydratedAtom, false);
  });

  afterEach(() => {
    Platform.OS = platformOS;
  });

  describe('web (cookie refresh)', () => {
    beforeEach(() => {
      Platform.OS = 'web';
    });

    it('refreshes via cookie even without a stored refresh token', async () => {
      sessionManager.configure(async (refreshToken?) => {
        expect(refreshToken).toBeUndefined();
        return { accessToken: 'cookie-access', refreshToken: 'cookie-refresh' };
      });

      const accessToken = await sessionManager.refreshAccessToken();

      expect(accessToken).toBe('cookie-access');
      expect(store.get(sessionAtom)).toBe('cookie-access');
    });

    it('clears session when the cookie refresh fails on web', async () => {
      sessionManager.configure(async () => {
        throw new Error('cookie refresh failed');
      });

      await expect(sessionManager.refreshAccessToken()).resolves.toBeNull();
      expect(store.get(sessionAtom)).toBeNull();
    });

    it('hydrate attempts a refresh via the cookie on web', async () => {
      sessionManager.configure(async () => ({
        accessToken: 'cookie-hydrated',
        refreshToken: 'cookie-hydrated-rt',
      }));

      await sessionManager.hydrate();

      expect(store.get(sessionAtom)).toBe('cookie-hydrated');
      expect(store.get(sessionHydratedAtom)).toBe(true);
    });
  });

  it('stores access token in memory and refresh token in storage', async () => {
    await sessionManager.setTokens({ accessToken: 'access-1', refreshToken: 'refresh-1' });

    expect(store.get(sessionAtom)).toBe('access-1');
    await expect(refreshTokenStorage.load()).resolves.toBe('refresh-1');
  });

  it('clear removes both memory and storage', async () => {
    await sessionManager.setTokens({ accessToken: 'access-1', refreshToken: 'refresh-1' });
    await sessionManager.clear();

    expect(store.get(sessionAtom)).toBeNull();
    await expect(refreshTokenStorage.load()).resolves.toBeNull();
  });

  it('getAccessToken reads from memory', async () => {
    await sessionManager.setTokens({ accessToken: 'access-9', refreshToken: 'refresh-9' });
    expect(sessionManager.getAccessToken()).toBe('access-9');
  });

  it('refreshAccessToken rotates tokens via the configured refresh fn', async () => {
    sessionManager.configure(async (rt) => {
      expect(rt).toBe('refresh-1');
      return { accessToken: 'access-2', refreshToken: 'refresh-2' };
    });
    await sessionManager.setTokens({ accessToken: 'access-1', refreshToken: 'refresh-1' });

    const accessToken = await sessionManager.refreshAccessToken();

    expect(accessToken).toBe('access-2');
    expect(store.get(sessionAtom)).toBe('access-2');
    await expect(refreshTokenStorage.load()).resolves.toBe('refresh-2');
  });

  it('coalesces concurrent refreshes into a single call (single-flight)', async () => {
    let calls = 0;
    let resolveRefresh!: (tokens: { accessToken: string; refreshToken: string }) => void;
    const pending = new Promise<{ accessToken: string; refreshToken: string }>((resolve) => {
      resolveRefresh = resolve;
    });

    sessionManager.configure(async () => {
      calls += 1;
      return pending;
    });
    await sessionManager.setTokens({ accessToken: 'access-1', refreshToken: 'refresh-1' });

    const p1 = sessionManager.refreshAccessToken();
    const p2 = sessionManager.refreshAccessToken();
    const p3 = sessionManager.refreshAccessToken();

    resolveRefresh({ accessToken: 'access-2', refreshToken: 'refresh-2' });

    const results = await Promise.all([p1, p2, p3]);
    expect(calls).toBe(1);
    expect(results).toEqual(['access-2', 'access-2', 'access-2']);
  });

  it('clears session when refresh fails', async () => {
    sessionManager.configure(async () => {
      throw new Error('refresh failed');
    });
    await sessionManager.setTokens({ accessToken: 'access-1', refreshToken: 'refresh-1' });

    await expect(sessionManager.refreshAccessToken()).resolves.toBeNull();
    expect(store.get(sessionAtom)).toBeNull();
    await expect(refreshTokenStorage.load()).resolves.toBeNull();
  });

  it('returns null and clears when no refresh token is stored', async () => {
    await expect(sessionManager.refreshAccessToken()).resolves.toBeNull();
    expect(store.get(sessionAtom)).toBeNull();
  });

  it('hydrate sets hydrated flag even with no stored token', async () => {
    await sessionManager.hydrate();
    expect(store.get(sessionHydratedAtom)).toBe(true);
  });

  it('hydrate restores session when a refresh token exists', async () => {
    sessionManager.configure(async () => ({
      accessToken: 'restored',
      refreshToken: 'restored-rt',
    }));
    await refreshTokenStorage.save('refresh-stored');

    await sessionManager.hydrate();

    expect(store.get(sessionAtom)).toBe('restored');
    expect(store.get(sessionHydratedAtom)).toBe(true);
  });
});
