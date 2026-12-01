import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';

import { useSession } from '@/shared/state';

import { AuthService } from '../services/AuthService';

export function useLogout() {
  const queryClient = useQueryClient();
  const { signOut } = useSession();

  return useMutation({
    mutationFn: () => AuthService.logout(),
    onSettled: async () => {
      await signOut();
      queryClient.clear();
      router.replace('/login');
    },
  });
}
