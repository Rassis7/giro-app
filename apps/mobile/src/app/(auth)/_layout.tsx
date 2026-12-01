import { Redirect, Stack } from 'expo-router';

import { useSession } from '@/shared/state';

export default function AuthLayout() {
  const { hydrated, isAuthenticated } = useSession();

  if (hydrated && isAuthenticated) {
    return <Redirect href="/" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
