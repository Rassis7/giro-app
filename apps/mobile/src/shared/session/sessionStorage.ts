import { secureStore } from './secureStore';

const REFRESH_TOKEN_KEY = 'auth.refreshToken';

export const refreshTokenStorage = {
  load(): Promise<string | null> {
    return secureStore.getItem(REFRESH_TOKEN_KEY);
  },

  save(refreshToken: string): Promise<void> {
    return secureStore.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },

  remove(): Promise<void> {
    return secureStore.deleteItem(REFRESH_TOKEN_KEY);
  },
};
