import Constants from 'expo-constants';

import { getAppInfo } from './appInfo';
import { env } from './env';
import { resolveEnvironment, type AppEnvironment } from './environment';

interface ExpoExtra {
  env?: unknown;
  apiBaseUrl?: string;
  sentry?: { dsn?: string };
  posthog?: { key?: string };
}

const extra = (Constants.expoConfig?.extra ?? {}) as ExpoExtra;

export const config = {
  env: resolveEnvironment(extra.env),
  apiBaseUrl: extra.apiBaseUrl ?? env.apiBaseUrl,
  app: getAppInfo(),
  sentry: {
    dsn: extra.sentry?.dsn ?? env.sentryDsn,
  },
  posthog: {
    key: extra.posthog?.key ?? env.posthogKey,
  },
};

export type { AppEnvironment };

export const isDevelopment = config.env === 'development';
export const isPreview = config.env === 'preview';
export const isProduction = config.env === 'production';