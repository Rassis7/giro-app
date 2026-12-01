import { sessionManager } from '@/shared/state';

import { AuthService } from './services/AuthService';

export function configureAuthSession(): void {
  sessionManager.configure(AuthService.refresh);
}
