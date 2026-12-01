import { refreshTokenStorage } from '../sessionStorage';

describe('refreshTokenStorage', () => {
  it('returns null when nothing is stored', async () => {
    await expect(refreshTokenStorage.load()).resolves.toBeNull();
  });

  it('persists and loads the refresh token', async () => {
    await refreshTokenStorage.save('refresh-abc');
    await expect(refreshTokenStorage.load()).resolves.toBe('refresh-abc');
  });

  it('removes the stored token', async () => {
    await refreshTokenStorage.save('refresh-abc');
    await refreshTokenStorage.remove();
    await expect(refreshTokenStorage.load()).resolves.toBeNull();
  });

  it('overwrites a previous token', async () => {
    await refreshTokenStorage.save('refresh-1');
    await refreshTokenStorage.save('refresh-2');
    await expect(refreshTokenStorage.load()).resolves.toBe('refresh-2');
  });
});
