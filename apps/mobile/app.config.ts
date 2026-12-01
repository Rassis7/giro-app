import type { ConfigContext, ExpoConfig } from 'expo/config';

type AppEnvironment = 'development' | 'preview' | 'production';

function resolveBuildEnvironment(value: string | undefined): AppEnvironment {
  if (value === 'preview' || value === 'production') {
    return value;
  }
  return 'development';
}

const ENVIRONMENT = resolveBuildEnvironment(process.env.EXPO_PUBLIC_ENV);
const BUNDLE_BASE = process.env.APP_BUNDLE_IDENTIFIER_BASE ?? 'com.baseweb.mobile';

const API_URLS: Record<AppEnvironment, string> = {
  development: 'http://localhost:3000',
  preview: 'https://PREVIEW_API_URL',
  production: 'https://PRODUCTION_API_URL',
};

const IDENTIFIERS: Record<AppEnvironment, string> = {
  development: `${BUNDLE_BASE}.dev`,
  preview: `${BUNDLE_BASE}.preview`,
  production: BUNDLE_BASE,
};

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'mobile',
  slug: 'mobile',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'mobile',
  userInterfaceStyle: 'automatic',

  ios: {
    ...config.ios,
    icon: './assets/expo.icon',
    bundleIdentifier: IDENTIFIERS[ENVIRONMENT],
  },

  android: {
    ...config.android,
    package: IDENTIFIERS[ENVIRONMENT],
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },

  web: {
    output: 'static',
    favicon: './assets/images/favicon.png',
  },

  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#208AEF',
        image: './assets/images/splash-icon.png',
        imageWidth: 76,
      },
    ],
    [
      '@sentry/react-native',
      {
        organization: 'PLACEHOLDER_ORG',
        project: 'PLACEHOLDER_PROJECT',
      },
    ],
  ],

  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },

  updates: {
    url: 'https://u.expo.dev/PLACEHOLDER_EAS_PROJECT_ID',
    enabled: ENVIRONMENT !== 'development',
    fallbackToCacheTimeout: 0,
  },
  runtimeVersion: { policy: 'fingerprint' },

  extra: {
    env: ENVIRONMENT,
    apiBaseUrl: process.env.EXPO_PUBLIC_API_URL ?? API_URLS[ENVIRONMENT],
    sentry: {
      dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
    },
    posthog: {
      key: process.env.EXPO_PUBLIC_POSTHOG_KEY,
    },
  },
});