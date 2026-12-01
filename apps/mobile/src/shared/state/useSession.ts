import { useAtomValue } from 'jotai';
import { useCallback } from 'react';

import type { AuthTokens } from '@/shared/session';

import { sessionAtom, sessionHydratedAtom } from './sessionAtom';
import { sessionManager } from './sessionManager';

export function useSession() {
  const accessToken = useAtomValue(sessionAtom);
  const hydrated = useAtomValue(sessionHydratedAtom);

  const hydrate = useCallback(() => sessionManager.hydrate(), []);
  const signIn = useCallback((tokens: AuthTokens) => sessionManager.setTokens(tokens), []);
  const signOut = useCallback(() => sessionManager.clear(), []);

  return {
    accessToken,
    isAuthenticated: accessToken !== null,
    hydrated,
    hydrate,
    signIn,
    signOut,
  };
}
