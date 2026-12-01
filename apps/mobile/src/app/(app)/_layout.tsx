import { Redirect, Stack } from 'expo-router';

import { useSession } from '@/shared/state';

export default function AppLayout() {
  const { hydrated, isAuthenticated } = useSession();

  if (!hydrated) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="settings" options={{ presentation: 'modal' }} />
      <Stack.Screen name="history" />
    </Stack>
  );
}
