import '../global.css';

import { DarkTheme, DefaultTheme, Stack, ThemeProvider, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, useColorScheme, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { configureAuthSession } from '@/modules/auth/bootstrap';
import { addBreadcrumb, initSentry } from '@/shared/observability';
import { AppProviders } from '@/shared/providers';
import { useSession } from '@/shared/state';

initSentry();
configureAuthSession();

function NavigationBreadcrumbs() {
  const pathname = usePathname();

  useEffect(() => {
    addBreadcrumb('navigation', { screen: pathname });
  }, [pathname]);

  return null;
}

function RootNavigator() {
  const { hydrated } = useSession();

  if (!hydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={__DEV__}>
        <Stack.Screen name="storybook" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProviders>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <NavigationBreadcrumbs />
            <RootNavigator />
            <StatusBar style="auto" />
          </ThemeProvider>
        </AppProviders>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
