import { useMutation } from '@tanstack/react-query';

import { useSession } from '@/shared/state';

import { AuthService } from '../services/AuthService';
import type { LoginCredentials } from '../types/auth';

export function useLogin() {
  const { signIn } = useSession();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => AuthService.login(credentials),
    onSuccess: (tokens) => {
      void signIn(tokens);
    },
  });
}
