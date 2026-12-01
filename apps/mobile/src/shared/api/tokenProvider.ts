import { sessionManager } from '@/shared/state';

import type { TokenProvider } from './types';

export const sessionTokenProvider: TokenProvider = {
  getAccessToken: () => Promise.resolve(sessionManager.getAccessToken()),

  refreshAccessToken: () => sessionManager.refreshAccessToken(),
};
