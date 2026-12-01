import { beforeEach } from 'vitest';
import { getDefaultStore } from 'jotai';

import { AuthService } from '@/modules/auth/services/AuthService';
import { sessionAtom, sessionHydratedAtom, sessionManager } from '@/shared/state';

import { resetBackend } from '@/test/mocks/backend';
import { __backing } from '@/test/mocks/expo-secure-store';
import { mockFetch } from '@/test/mocks/handlers';

sessionManager.configure(AuthService.refresh);
globalThis.fetch = mockFetch as typeof fetch;

beforeEach(() => {
  __backing.clear();
  const store = getDefaultStore();
  store.set(sessionAtom, null);
  store.set(sessionHydratedAtom, false);
  resetBackend();
});
